import { Analytics } from '@vercel/analytics/react';
import { SpeedInsights } from '@vercel/speed-insights/react';
import CustomCursor from '../components/CustomCursor';
import Footer from '../components/Footer';
import Contact from '../components/Contact';
import { projectsData, projectPath } from '../data/projects';

const SectionLabel = ({ children }) => (
  <div className="text-xs font-mono text-cyan-400 uppercase tracking-widest font-bold">{children}</div>
);

/**
 * Standalone page for one project (/projects/<slug>), pre-rendered at build
 * time so search engines and AI assistants can read and link to it.
 */
const ProjectPage = ({ project }) => {
  const others = projectsData.filter((p) => p.slug !== project.slug);

  return (
    <main className="bg-[#050505] min-h-screen text-white relative selection:bg-blue-600 selection:text-white">
      <div className="hidden md:block">
        <CustomCursor />
      </div>

      {/* Top bar */}
      <header className="sticky top-0 z-50 bg-[#050505]/90 backdrop-blur-md border-b border-white/10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 md:px-8 h-16 flex items-center justify-between gap-4">
          <a href="/" className="text-base sm:text-lg font-black tracking-tighter flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-cyan-400 shadow-[0_0_10px_#00F0FF]"></span>
            MEET <span className="text-cyan-400">//</span> PAVAGADHI
          </a>
          <nav className="flex items-center gap-3 sm:gap-5 text-[11px] sm:text-xs font-mono uppercase tracking-widest">
            <a href="/#projects" className="text-white/70 hover:text-cyan-300 transition-colors">← All projects</a>
            <a
              href="#contact"
              className="hidden sm:inline-flex px-4 py-2 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-500 text-white font-bold hover:from-blue-500 hover:to-cyan-400 transition-colors"
            >
              Hire me
            </a>
          </nav>
        </div>
      </header>

      <article className="relative overflow-hidden">
        {/* Background */}
        <div
          className="absolute inset-0 pointer-events-none opacity-20"
          style={{
            backgroundImage: 'radial-gradient(rgba(0, 240, 255, 0.35) 1px, transparent 1px)',
            backgroundSize: '32px 32px',
          }}
        />
        <div className="absolute -top-40 left-1/4 w-[600px] h-[600px] bg-blue-600/15 rounded-full blur-[200px] pointer-events-none" />

        <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 md:px-8 pt-8 sm:pt-12 pb-20 space-y-12 sm:space-y-16">
          {/* Breadcrumb */}
          <nav aria-label="Breadcrumb" className="text-[11px] font-mono uppercase tracking-widest text-white/40">
            <ol className="flex flex-wrap items-center gap-2">
              <li><a href="/" className="hover:text-cyan-300 transition-colors">Home</a></li>
              <li aria-hidden="true">/</li>
              <li><a href="/#projects" className="hover:text-cyan-300 transition-colors">Projects</a></li>
              <li aria-hidden="true">/</li>
              <li className="text-cyan-300" aria-current="page">{project.title}</li>
            </ol>
          </nav>

          {/* Title block */}
          <div className="space-y-5 max-w-3xl">
            <div className="flex flex-wrap items-center gap-2 text-[10px] sm:text-xs font-mono uppercase tracking-widest">
              <span className="px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-400/40 text-cyan-300 font-bold">
                {project.category}
              </span>
              <span className="px-3 py-1 rounded-full bg-white/[0.04] border border-white/10 text-white/70">
                {project.clientTag}
              </span>
            </div>
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-black tracking-tight leading-[1.05]">
              {project.title}
            </h1>
            <p className="text-base sm:text-lg text-cyan-300/90 font-mono">{project.subtitle}</p>
            <div className="flex flex-wrap items-center gap-3 pt-2">
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-6 py-3 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-500 hover:to-cyan-400 text-white font-mono text-xs font-bold uppercase tracking-wider transition-colors shadow-[0_0_20px_rgba(0,240,255,0.35)]"
                >
                  Visit live site ↗
                </a>
              )}
              <a
                href="#contact"
                className="px-6 py-3 rounded-xl bg-white/[0.04] border border-white/15 hover:border-cyan-400/50 text-white/80 hover:text-white font-mono text-xs font-bold uppercase tracking-wider transition-colors"
              >
                Start a similar project
              </a>
            </div>
          </div>

          {/* Main image */}
          <figure className="rounded-3xl overflow-hidden border border-cyan-400/30 bg-black/80 shadow-[0_30px_80px_rgba(0,0,0,0.8)]">
            <img
              src={project.image}
              alt={`${project.title}: ${project.subtitle}`}
              className="w-full h-auto object-cover"
              loading="eager"
              decoding="async"
              fetchPriority="high"
            />
          </figure>

          {/* About + details */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-12">
            <section className="lg:col-span-2 space-y-4">
              <SectionLabel>// About the project</SectionLabel>
              <h2 className="text-2xl sm:text-3xl font-black tracking-tight">What I built</h2>
              <p className="text-sm sm:text-base text-white/80 font-light leading-relaxed">{project.description}</p>
              <p className="text-sm sm:text-base text-white/70 font-light leading-relaxed">{project.fullDescription}</p>
            </section>

            <aside className="p-6 rounded-3xl bg-[#080f20]/80 border border-blue-500/30 space-y-5 h-fit">
              <SectionLabel>// Project details</SectionLabel>
              <dl className="space-y-4 text-sm">
                <div>
                  <dt className="text-[11px] font-mono uppercase tracking-widest text-white/40">Type</dt>
                  <dd className="text-white/90">{project.category}</dd>
                </div>
                <div>
                  <dt className="text-[11px] font-mono uppercase tracking-widest text-white/40">Year</dt>
                  <dd className="text-white/90">{project.year}</dd>
                </div>
                <div>
                  <dt className="text-[11px] font-mono uppercase tracking-widest text-white/40">Built by</dt>
                  <dd className="text-white/90">Meet Pavagadhi</dd>
                </div>
                {project.liveUrl && (
                  <div>
                    <dt className="text-[11px] font-mono uppercase tracking-widest text-white/40">Live site</dt>
                    <dd>
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-cyan-300 hover:text-cyan-200 underline underline-offset-4 break-all"
                      >
                        {project.liveUrl.replace(/^https?:\/\//, '').replace(/\/$/, '')}
                      </a>
                    </dd>
                  </div>
                )}
              </dl>
              <div className="space-y-2 pt-4 border-t border-white/10">
                <div className="text-[11px] font-mono uppercase tracking-widest text-white/40">Built with</div>
                <ul className="flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <li
                      key={tag}
                      className="px-3 py-1.5 rounded-lg bg-cyan-500/10 border border-cyan-400/30 text-xs font-mono text-cyan-200"
                    >
                      {tag}
                    </li>
                  ))}
                </ul>
              </div>
            </aside>
          </div>

          {/* Highlights */}
          <section className="space-y-5">
            <SectionLabel>// What it includes</SectionLabel>
            <h2 className="text-2xl sm:text-3xl font-black tracking-tight">Key features</h2>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {project.highlights.map((highlight) => (
                <li
                  key={highlight}
                  className="p-4 rounded-2xl bg-blue-950/30 border border-cyan-400/20 flex items-start gap-3"
                >
                  <span className="w-5 h-5 rounded-full bg-cyan-400/20 border border-cyan-400 flex items-center justify-center text-cyan-300 text-xs flex-shrink-0 mt-0.5">
                    ✓
                  </span>
                  <span className="text-sm text-white/80 font-light leading-snug">{highlight}</span>
                </li>
              ))}
            </ul>
          </section>

          {/* Call to action */}
          <section className="p-6 sm:p-10 rounded-3xl bg-gradient-to-r from-blue-950/50 via-cyan-950/30 to-blue-950/50 border border-cyan-400/30 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="space-y-2">
              <h2 className="text-2xl sm:text-3xl font-black tracking-tight">Need something similar?</h2>
              <p className="text-sm text-white/70 font-light max-w-xl">
                Tell me what you need. I usually reply within 2 hours.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <a
                href="#contact"
                className="px-6 py-3 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-500 hover:to-cyan-400 text-white font-mono text-xs font-bold uppercase tracking-wider transition-colors"
              >
                Send a message
              </a>
              <a
                href="https://calendly.com/haneypavagadhi1234/30min"
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3 rounded-xl bg-white/[0.04] border border-white/15 hover:border-cyan-400/50 text-white/80 hover:text-white font-mono text-xs font-bold uppercase tracking-wider transition-colors"
              >
                Book a call ↗
              </a>
            </div>
          </section>

          {/* Other projects */}
          <section className="space-y-5">
            <SectionLabel>// More work</SectionLabel>
            <h2 className="text-2xl sm:text-3xl font-black tracking-tight">Other projects</h2>
            <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {others.map((p) => (
                <li key={p.slug}>
                  <a
                    href={projectPath(p)}
                    className="group block h-full rounded-2xl overflow-hidden bg-[#070e1c]/90 border border-white/10 hover:border-cyan-400/50 transition-colors"
                  >
                    <div className="aspect-[16/10] overflow-hidden bg-black">
                      <img
                        src={p.image}
                        alt={p.title}
                        loading="lazy"
                        decoding="async"
                        className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                      />
                    </div>
                    <div className="p-4 space-y-1">
                      <div className="text-sm font-bold text-white group-hover:text-cyan-300 transition-colors">{p.title}</div>
                      <div className="text-[11px] font-mono text-white/50">{p.subtitle}</div>
                    </div>
                  </a>
                </li>
              ))}
            </ul>
          </section>
        </div>
      </article>

      {/* Contact form right on this page, so visitors never lose their place */}
      <Contact defaultService="FULL-STACK WEB DEV" />

      <Footer linkBase="/" />

      <Analytics />
      <SpeedInsights />
    </main>
  );
};

export default ProjectPage;
