// Project data shared by the homepage Projects section and the
// per-project pages (/projects/<slug>).
import fetcImg from '../assets/projects/fetc-presentation.webp';
import auraVoyageImg from '../assets/projects/auravoyage-presentation.webp';
import verdoraImg from '../assets/projects/verdora-presentation.webp';
import aetherImg from '../assets/projects/aether-presentation.webp';
import havenixImg from '../assets/projects/havenix-presentation.webp';
import lumaImg from '../assets/projects/luma-presentation.webp';

export const projectsData = [
  {
    id: 'fetc-portal',
    slug: 'fetc',
    title: 'FETC Official Portal',
    category: 'Web Development',
    subtitle: 'Website for an English test coaching and study abroad centre in Surat',
    badge: 'LIVE PRODUCTION',
    clientTag: '2024 • CLIENT WORK',
    description: 'Official website for FETC, an English test coaching and study abroad centre in Surat. Students can see every course (IELTS, PTE, TOEFL, SELT, GRE, GMAT), read guides for each country and send an enquiry.',
    fullDescription: 'FETC (Foreign English Testing Capital) trains students for English exams and helps them apply to universities abroad. I designed and built their website as a single-page React app. It lists every course, has a guide for each study destination, and sends counselling and visa enquiries straight to their team. It is built mobile-first, so it works on any phone or laptop.',
    image: fetcImg,
    tags: ['React', 'JavaScript', 'Tailwind CSS', 'Single Page App', 'Responsive'],
    highlights: [
      'Course pages for IELTS, PTE, TOEFL, SELT, GRE and GMAT',
      'Study abroad guides for the UK, USA, Canada, Australia, Europe and more',
      'Enquiry and admission forms that go straight to the team',
      'Mobile-first layout that works on every screen size'
    ],
    liveUrl: 'https://fetc.in/',
    year: '2024'
  },
  {
    id: 'luma-refreshment',
    slug: 'luma',
    title: 'LUMA Refreshment Spectrum',
    category: 'E-Commerce',
    subtitle: 'Drinks shop where every product is a live 3D model',
    badge: 'LIVE 3D DEMO',
    clientTag: '2026 • DEMO PROJECT',
    description: 'A 3D drinks shop for a made-up brand, built with React 19, TypeScript and Three.js. All 31 drinks (sodas, juices, energy drinks, iced tea, mocktails and more) are 3D models made in code, with labels drawn live in the browser.',
    fullDescription: 'LUMA is a demo shop for a made-up drinks brand. There are no downloaded 3D files: every can, bottle, cup and glass is built in code, and each label (name, flavour, nutrition panel, barcode) is drawn on the fly from the product data. The liquid stays level when a drink tilts and fizzy drinks get rising bubbles. On the home page, a bottle pours into a glass as you scroll. In the Mix Lab you pick a base and up to three flavours and watch your drink build in 3D. The shop has filters, quick view, compare, favourites and a bag with a demo checkout. There is no backend: the bag and favourites are saved in your browser. Built with React 19, TypeScript, Three.js and Vite 8.',
    image: lumaImg,
    tags: ['React 19', 'TypeScript', 'Three.js', 'Vite 8', 'WebGL', 'Responsive'],
    highlights: [
      '31 drinks as live 3D models, made in code with no downloaded files',
      'Labels, nutrition panels and barcodes drawn live from the product data',
      'Scroll story: a bottle tips and fills a glass as you scroll',
      'Mix Lab to build your own drink in 3D, with its own name, label and price',
      'Shop with filters, compare, favourites, bag and a demo checkout',
      'Works without WebGL too, using SVG drawings instead'
    ],
    liveUrl: 'https://mrstark0257.github.io/luma-refreshment/',
    year: '2026'
  },
  {
    id: 'auravoyage-platform',
    slug: 'auravoyage',
    title: 'AuraVoyage Tours & Travel',
    category: 'Web Development',
    subtitle: 'Tour packages, hotels and a build-your-own trip tool',
    badge: 'LIVE WEB APP',
    clientTag: '2026 • PRODUCTION',
    description: 'A travel website built with React 19, TypeScript and Tailwind CSS v4. It has 38 tour itineraries, 72 places to stay from hostels to 5★ hotels, restaurant bookings, and a tool to build your own package with live prices in your currency.',
    fullDescription: 'AuraVoyage is a travel website for trips in India and abroad. It lists 38 multi-day tours, 72 places to stay (from backpacker hostels to heritage palaces) and 64 restaurants and cafes. In the Custom Package Studio, visitors pick what they want and the price updates straight away, in their own currency. The menu is built separately for phone and desktop so it is easy to use on both. Built with React 19, TypeScript, Vite 8 and Tailwind CSS v4.',
    image: auraVoyageImg,
    tags: ['React 19', 'TypeScript', 'Tailwind CSS v4', 'Vite 8', 'Lucide Icons'],
    highlights: [
      '38 multi-day tours in India and abroad',
      '72 places to stay, from hostels to 5★ heritage palaces',
      '64 restaurants and cafes with table booking',
      'Build-your-own package with live pricing and currency conversion'
    ],
    liveUrl: 'https://mrstark0257.github.io/AuraVoyage-Tours-And-Travel/',
    year: '2026'
  },
  {
    id: 'verdora-maison',
    slug: 'verdora',
    title: 'VERDORA Botanical Maison',
    category: 'E-Commerce',
    subtitle: 'Online plant shop',
    badge: 'LIVE STOREFRONT',
    clientTag: '2026 • PRODUCTION',
    description: 'An online plant shop built with React 19, Tailwind CSS and Framer Motion, with Supabase as the backend. Visitors can browse and filter plants, read care guides and check out from a slide-out cart.',
    fullDescription: 'VERDORA is a plant shop where the focus is on design: a dark, earthy colour palette, clean product pages and small animations that make browsing feel smooth. Each plant has its own care guide, and the cart opens as a side drawer so you never leave the page. Built with React 19, Tailwind CSS, Framer Motion and Supabase.',
    image: verdoraImg,
    tags: ['React 19', 'Tailwind CSS', 'Framer Motion', 'Supabase', 'Vite', 'Lucide Icons'],
    highlights: [
      'Dark, earthy design with its own colours and type styles',
      'Plant catalogue with filters and a care guide for each plant',
      'Slide-out cart and checkout, backed by Supabase',
      'Smooth page and product animations with Framer Motion'
    ],
    liveUrl: 'https://sanchitsharma217-arch.github.io/verdora/',
    year: '2026'
  },
  {
    id: 'aether-exchange',
    slug: 'aether',
    title: 'AETHER // Universal Exchange',
    category: 'E-Commerce',
    subtitle: 'Tech store with no ads and no clutter',
    badge: 'LIVE PLATFORM',
    clientTag: '2026 • PRODUCTION',
    description: 'A minimal online store for tech products, built with Next.js 16, React 19 and Tailwind CSS v4. The idea is the opposite of a big marketplace: no ads, no sponsored listings, just a short list of chosen products.',
    fullDescription: 'AETHER is an online store that only shows a short, chosen list of products. There are no ads, no "recommended for you" rows and no third-party sellers. The design borrows from Swiss print design: black and white, strong type and lots of space. Built with Next.js 16 (App Router and Turbopack), React 19, TypeScript and Tailwind CSS v4.',
    image: aetherImg,
    tags: ['Next.js 16', 'React 19', 'TypeScript', 'Tailwind CSS v4', 'Framer Motion', 'Turbopack'],
    highlights: [
      'No ads and no sponsored listings, only chosen products',
      'Next.js 16 App Router with Turbopack for fast page changes',
      'Black-and-white Swiss-style design with simple, sharp animations',
      'Product catalogue with detailed specs for each item'
    ],
    liveUrl: 'https://sanchitsharma217-arch.github.io/aether/',
    year: '2026'
  },
  {
    id: 'havenix-studio',
    slug: 'havenix',
    title: 'Havenix Architectural Studio',
    category: '3D & Architecture',
    subtitle: 'Website for an architecture and interior design studio, with 3D',
    badge: 'LIVE 3D WEB APP',
    clientTag: '2026 • PRODUCTION',
    description: 'A website for an architecture and interior design studio, built with Next.js 16, Three.js, React Three Fiber, GSAP and Lenis. The home page opens with an interactive 3D scene.',
    fullDescription: 'Havenix is a portfolio site for an architecture and interior design studio. The home page opens with an interactive 3D scene made with Three.js and React Three Fiber. Further down, projects are shown with large full-width photos, and text and images slide in as you scroll (GSAP). Lenis keeps the scrolling smooth. Built with Next.js 16, React 19 and Tailwind CSS v4.',
    image: havenixImg,
    tags: ['Next.js 16', 'React 19', 'Three.js / R3F', 'GSAP', 'Lenis Scroll', 'Tailwind CSS v4'],
    highlights: [
      'Interactive 3D scene on the home page (Three.js, React Three Fiber)',
      'Smooth scrolling with Lenis',
      'Text and gallery animations on scroll with GSAP',
      'Project pages with large, full-width photos'
    ],
    liveUrl: 'https://sanchitsharma217-arch.github.io/Havenix/',
    year: '2026'
  }
];

export const getProjectBySlug = (slug) => projectsData.find((p) => p.slug === slug);

export const projectPath = (project) => `/projects/${project.slug}`;
