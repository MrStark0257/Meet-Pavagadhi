import nodemailer from 'nodemailer';

// Best-effort in-memory rate limiter (5 requests per 15 mins per IP).
// Serverless instances do not share memory, so this only slows down a burst
// hitting one warm instance; the real limit is a Vercel Firewall rate-limit
// rule on /api/send-email.
const rateLimitMap = new Map();
const RATE_LIMIT_WINDOW_MS = 15 * 60 * 1000;
const MAX_REQUESTS_PER_WINDOW = 5;

function isRateLimited(ip) {
  const now = Date.now();

  // Inline cleanup of expired IP records (replaces top-level setInterval for serverless)
  for (const [key, record] of rateLimitMap.entries()) {
    if (now > record.resetTime) {
      rateLimitMap.delete(key);
    }
  }

  const userRecord = rateLimitMap.get(ip) || { count: 0, resetTime: now + RATE_LIMIT_WINDOW_MS };

  if (now > userRecord.resetTime) {
    userRecord.count = 1;
    userRecord.resetTime = now + RATE_LIMIT_WINDOW_MS;
    rateLimitMap.set(ip, userRecord);
    return false;
  }

  if (userRecord.count >= MAX_REQUESTS_PER_WINDOW) {
    return true;
  }

  userRecord.count += 1;
  rateLimitMap.set(ip, userRecord);
  return false;
}

// HTML sanitization helper function
function sanitizeHtml(str = '') {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#x27;')
    .replace(/\//g, '&#x2F;');
}

// Services offered in the contact form (src/components/Contact.jsx)
const ALLOWED_SERVICES = new Set([
  '3D ANIMATION & RIGGING',
  'FULL-STACK WEB DEV',
  'GAME DEVELOPMENT',
  'GRAPHIC DESIGN & VIDEO',
]);

// Only accept submissions sent by a browser from this site (production,
// Vercel preview deployments of this project, or local development).
function isAllowedOrigin(origin) {
  if (!origin) return false;
  try {
    const { protocol, hostname } = new URL(origin);
    if (hostname === 'localhost' || hostname === '127.0.0.1') return true;
    return protocol === 'https:' && hostname.startsWith('meet-pavagadhi') && hostname.endsWith('.vercel.app');
  } catch {
    return false;
  }
}

// Strip newlines to prevent Header Injection
function stripNewlines(str = '') {
  return String(str).replace(/[\r\n]/g, ' ').trim();
}

export default async function handler(req, res) {
  // 1. Strict Method Check
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method Not Allowed' });
  }

  // 2. Same-site check: browsers always send Origin on a POST
  if (!isAllowedOrigin(req.headers.origin)) {
    return res.status(403).json({ error: 'Forbidden' });
  }

  // 3. IP Rate Limiting (x-real-ip is set by Vercel and cannot be spoofed by the client)
  const clientIp = String(
    req.headers['x-real-ip'] || req.headers['x-forwarded-for'] || req.socket?.remoteAddress || 'unknown'
  )
    .split(',')[0]
    .trim();

  if (isRateLimited(clientIp)) {
    return res.status(429).json({
      error: 'Too many messages sent. Please wait 15 minutes before trying again.'
    });
  }

  const { name, email, service, message, website_url_hp } = req.body || {};

  // 4. Honeypot Anti-Bot Trap (If filled out, pretend success without sending)
  if (website_url_hp) {
    return res.status(200).json({ success: true, message: 'Message sent successfully!' });
  }

  // 5. Every field must be plain text
  const isText = (v) => typeof v === 'string';
  if (!isText(name) || !isText(email) || !isText(message) || (service !== undefined && !isText(service))) {
    return res.status(400).json({ error: 'Invalid form data.' });
  }

  // 6. Input Presence Validation
  if (!name.trim() || !email.trim() || !message.trim()) {
    return res.status(400).json({ error: 'Missing required fields' });
  }

  // 7. Input Length Caps (Prevent Buffer Overflow / DoS payloads)
  if (name.length > 100 || email.length > 100 || message.length > 3000) {
    return res.status(400).json({ error: 'Input payload exceeds maximum character limits.' });
  }

  // 8. Email syntax: ordinary address characters only (no quotes, brackets or spaces)
  const emailRegex = /^[A-Za-z0-9._%+-]+@[A-Za-z0-9-]+(\.[A-Za-z0-9-]+)*\.[A-Za-z]{2,}$/;
  if (!emailRegex.test(email.trim())) {
    return res.status(400).json({ error: 'Invalid email address format.' });
  }

  // 9. Service must be one of the options in the form
  const chosenService = ALLOWED_SERVICES.has(service) ? service : 'General Inquiry';

  // 10. Sanitize all user inputs (everything placed in the email HTML is escaped)
  const safeName = sanitizeHtml(stripNewlines(name));
  const replyToEmail = stripNewlines(email);
  const safeEmail = sanitizeHtml(replyToEmail);
  const safeService = sanitizeHtml(chosenService);
  const safeMessage = sanitizeHtml(message);

  try {
    const smtpHost = process.env.SMTP_HOST || 'smtp.gmail.com';
    const smtpPort = Number(process.env.SMTP_PORT) || 465;
    const smtpUser = process.env.SMTP_USER?.trim();
    // Auto-strip spaces from Gmail App Passwords (Google displays them in groups of 4)
    const smtpPass = process.env.SMTP_PASS?.replace(/\s+/g, '').trim();
    const toEmail = process.env.TO_EMAIL?.trim() || 'haneypavagadhi1234@gmail.com';

    if (!smtpUser || !smtpPass) {
      console.error('SMTP credentials missing: set SMTP_USER and SMTP_PASS in Vercel Environment Variables.');
      return res.status(500).json({
        error: 'Message could not be sent right now. Please try again later or email me directly.'
      });
    }

    // Configure Nodemailer transporter optimized for Vercel Serverless
    const transporterConfig = smtpHost.includes('gmail')
      ? {
          service: 'gmail',
          auth: {
            user: smtpUser,
            pass: smtpPass,
          },
          connectionTimeout: 8000,
          greetingTimeout: 8000,
          socketTimeout: 8000,
        }
      : {
          host: smtpHost,
          port: smtpPort,
          secure: smtpPort === 465,
          auth: {
            user: smtpUser,
            pass: smtpPass,
          },
          connectionTimeout: 8000,
          greetingTimeout: 8000,
          socketTimeout: 8000,
        };

    const transporter = nodemailer.createTransport(transporterConfig);

    const mailOptions = {
      from: `"Meet Pavagadhi Portfolio" <${smtpUser}>`,
      to: toEmail,
      replyTo: replyToEmail,
      subject: `[Portfolio] Message from ${stripNewlines(name)} (${chosenService})`,
      html: `
        <div style="font-family: Arial, sans-serif; background-color: #050b17; color: #ffffff; padding: 24px; border-radius: 12px; border: 1px solid #00F0FF;">
          <h2 style="color: #00F0FF; margin-top: 0;">New message from your portfolio</h2>
          <p><strong>Name:</strong> ${safeName}</p>
          <p><strong>Email Address:</strong> <a href="mailto:${safeEmail}" style="color: #38bdf8;">${safeEmail}</a></p>
          <p><strong>Service:</strong> ${safeService}</p>
          <hr style="border: 0; border-top: 1px solid #1e293b; margin: 20px 0;" />
          <h4 style="color: #38bdf8;">Message:</h4>
          <p style="white-space: pre-wrap; background: #030712; padding: 16px; border-radius: 8px; border-left: 4px solid #00F0FF; color: #e2e8f0;">${safeMessage}</p>
          <br />
          <span style="font-size: 11px; color: #64748b;">Sent from the contact form on meet-pavagadhi.vercel.app</span>
        </div>
      `,
    };

    await transporter.sendMail(mailOptions);

    return res.status(200).json({ success: true, message: 'Message sent successfully!' });
  } catch (error) {
    // Full details stay in the Vercel logs; visitors only get a generic message
    console.error('SMTP send error:', error);
    return res.status(500).json({
      error: 'Message could not be sent right now. Please try again later or email me directly.'
    });
  }
}
