import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import fetcImg from '../assets/projects/fetc-presentation.webp';
import auraVoyageImg from '../assets/projects/auravoyage-presentation.webp';
import verdoraImg from '../assets/projects/verdora-presentation.webp';
import aetherImg from '../assets/projects/aether-presentation.webp';
import havenixImg from '../assets/projects/havenix-presentation.webp';
import atelierVesperImg from '../assets/projects/atelier-vesper-presentation.webp';

/**
 * =======================================================================
 * VERIFIED WORK ARCHIVE
 * -----------------------------------------------------------------------
 * Verified client & production projects designed and built by Meet Pavagadhi.
 * =======================================================================
 */
const projectsData = [
  {
    id: 'fetc-portal',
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
    id: 'auravoyage-platform',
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
  },
  {
    id: 'atelier-vesper',
    title: 'Atelier Vesper',
    category: 'WordPress & CMS',
    subtitle: 'WordPress theme for interior design studios',
    badge: 'LIVE THEME',
    clientTag: '2026 • WORDPRESS',
    description: 'A custom WordPress theme for interior design and architecture studios. No page builder: it is hand-written PHP, CSS and JavaScript, with a custom post type for projects and smooth scroll animations.',
    fullDescription: 'Atelier Vesper is a WordPress theme I wrote from scratch, without Elementor or any other page builder, so it stays fast and easy to manage. Studios add each project as its own post with location, area and materials. It has warm colours, magazine-style typography, smooth scrolling (Lenis) and parallax effects (GSAP ScrollTrigger). The enquiry form works without any plugin.',
    image: atelierVesperImg,
    tags: ['WordPress 6.0+', 'PHP 8.2', 'GSAP ScrollTrigger', 'Lenis Smooth Scroll', 'theme.json', 'CSS3 & Vanilla JS'],
    highlights: [
      'Warm, magazine-style design with page-reveal animations',
      'Custom Projects post type with location, area and materials fields',
      'Smooth scrolling (Lenis) and parallax (GSAP ScrollTrigger)',
      'Built-in enquiry form with spam protection (nonce check and honeypot)'
    ],
    liveUrl: 'https://past-table.localsite.io',
    demoCredentials: {
      username: 'friction',
      password: 'gifted'
    },
    year: '2026'
  }
];

const Projects = () => {
  // Dynamically derive categories from current projectsData
  const dynamicCategories = ['All Work', ...new Set(projectsData.map((p) => p.category))];

  const [activeCategory, setActiveCategory] = useState('All Work');
  const [selectedProject, setSelectedProject] = useState(null);

  // Filter projects based on selected tab
  const filteredProjects = activeCategory === 'All Work'
    ? projectsData
    : projectsData.filter((p) => p.category === activeCategory);

  // Lock body scroll when modal is active
  useEffect(() => {
    if (selectedProject) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [selectedProject]);

  // Handle escape key to close modal
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setSelectedProject(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const handleOpenModal = (project) => {
    setSelectedProject(project);
  };

  const handleCloseModal = () => {
    setSelectedProject(null);
  };

  const handleTabClick = (category) => {
    setActiveCategory(category);
  };

  return (
    <section 
      id="projects" 
      className="bg-[#02050b] w-full min-h-screen relative overflow-hidden py-28 px-4 sm:px-6 md:px-12"
    >
      {/* Background Matrix Grid */}
      <div 
        className="absolute inset-0 pointer-events-none opacity-20 z-0"
        style={{
          backgroundImage: 'radial-gradient(rgba(0, 240, 255, 0.35) 1px, transparent 1px)',
          backgroundSize: '32px 32px'
        }}
      />

      {/* Cyber Ambient Glow Orbs */}
      <div className="absolute top-1/4 left-1/4 w-[600px] h-[600px] bg-blue-600/15 rounded-full blur-[200px] pointer-events-none z-0" />
      <div className="absolute bottom-10 right-10 w-[550px] h-[550px] bg-cyan-500/10 rounded-full blur-[190px] pointer-events-none z-0" />

      <div className="relative z-10 max-w-7xl mx-auto space-y-12">

        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-blue-500/20">
          <div className="space-y-4">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-950/40 backdrop-blur-md border border-cyan-400/40 text-xs font-mono uppercase tracking-widest text-cyan-300 shadow-[0_0_15px_rgba(0,240,255,0.2)]">
              <span className="w-2 h-2 rounded-full bg-cyan-400 shadow-[0_0_8px_#00F0FF] animate-pulse"></span>
              <span>// SELECTED WORK</span>
            </div>

            <h2 className="text-3xl sm:text-5xl md:text-6xl font-black text-white tracking-tight leading-tight">
              FEATURED WORK <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-cyan-300 to-indigo-400 drop-shadow-[0_0_30px_rgba(59,130,246,0.5)]">
                LIVE WEBSITES.
              </span>
            </h2>
          </div>

          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 text-xs font-mono text-white/60">
            <div className="px-4 py-2 rounded-xl bg-[#080f20]/80 border border-blue-500/30 flex items-center gap-2">
              <span className="text-cyan-400 font-bold">{projectsData.length}</span>
              <span>LIVE PROJECTS</span>
            </div>
            <div className="px-4 py-2 rounded-xl bg-[#080f20]/80 border border-cyan-400/30 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-emerald-400"></span>
              <span className="text-emerald-300 font-bold">ALL LIVE</span>
            </div>
          </div>
        </div>

        {/* Category Filter Tab Bar */}
        <div className="flex items-center gap-2 sm:gap-3 overflow-x-auto pb-2 scrollbar-none">
          {dynamicCategories.map((category) => {
            const count = category === 'All Work' 
              ? projectsData.length 
              : projectsData.filter((p) => p.category === category).length;
            const isActive = activeCategory === category;

            return (
              <button
                key={category}
                onClick={() => handleTabClick(category)}
                className={`relative px-4 sm:px-5 py-2.5 rounded-xl text-xs font-mono uppercase tracking-wider whitespace-nowrap transition-all duration-300 flex items-center gap-2 border ${
                  isActive
                    ? 'text-white border-cyan-400 bg-gradient-to-r from-blue-600/90 via-cyan-500/90 to-blue-700/90 shadow-[0_0_20px_rgba(0,240,255,0.4)] font-bold scale-[1.02]'
                    : 'text-white/70 border-white/10 bg-[#060c18]/80 hover:border-cyan-400/40 hover:text-white'
                }`}
              >
                <span>{category}</span>
                <span className={`px-1.5 py-0.5 rounded-md text-[10px] ${
                  isActive ? 'bg-black/40 text-cyan-200' : 'bg-white/10 text-white/50'
                }`}>
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Projects Responsive Grid */}
        <motion.div 
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8"
        >
          <AnimatePresence>
            {filteredProjects.map((project) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.35 }}
                className="group relative rounded-3xl bg-[#070e1c]/90 border border-blue-500/30 overflow-hidden hover:border-cyan-400/80 transition-all duration-500 hover:shadow-[0_15px_45px_rgba(0,240,255,0.15)] flex flex-col justify-between"
              >
                {/* Top Section: Media Preview Banner */}
                <div className="relative w-full h-56 sm:h-60 overflow-hidden bg-black/60">
                  <img
                    src={project.image}
                    alt={project.title}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover object-top group-hover:scale-108 transition-transform duration-700 filter brightness-95 group-hover:brightness-105"
                  />

                  {/* Dark Radial Gradient Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#070e1c] via-transparent to-black/50 pointer-events-none" />

                  {/* Top Badges */}
                  <div className="absolute top-3.5 inset-x-3.5 flex items-center justify-between z-10">
                    <span className="px-2.5 py-1 rounded-md bg-black/85 backdrop-blur-md border border-emerald-400/50 text-[10px] font-mono text-emerald-300 font-bold uppercase tracking-widest shadow-lg flex items-center gap-1.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
                      {project.badge}
                    </span>
                    <span className="px-2.5 py-1 rounded-md bg-blue-950/80 border border-blue-500/30 backdrop-blur-md text-[10px] font-mono text-cyan-200 font-bold uppercase tracking-wider">
                      {project.clientTag}
                    </span>
                  </div>

                  {/* Category Pill Tag */}
                  <div className="absolute bottom-3 left-4 z-10">
                    <span className="text-[10px] font-mono uppercase tracking-widest text-cyan-300 font-bold bg-[#070e1c]/90 px-3 py-1 rounded-md border border-cyan-400/30">
                      // {project.category}
                    </span>
                  </div>
                </div>

                {/* Card Content Body */}
                <div className="p-6 space-y-4 flex-1 flex flex-col justify-between">
                  <div className="space-y-2">
                    <h3 className="text-xl font-bold text-white tracking-tight group-hover:text-cyan-300 transition-colors leading-snug">
                      {project.title}
                    </h3>
                    <p className="text-xs font-mono text-cyan-400/80 tracking-wider">
                      {project.subtitle}
                    </p>
                    <p className="text-xs sm:text-sm text-white/70 font-light leading-relaxed line-clamp-3 pt-1">
                      {project.description}
                    </p>
                  </div>

                  {/* Tech Stack Badges */}
                  <div className="space-y-4 pt-3 border-t border-white/5">
                    <div className="flex flex-wrap gap-1.5">
                      {project.tags.map((tag, idx) => (
                        <span
                          key={idx}
                          className="px-2.5 py-1 rounded-md bg-white/[0.04] border border-white/10 text-[10px] font-mono text-white/75 group-hover:border-cyan-400/30 transition-colors"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    {/* Optional Demo Credentials Badge */}
                    {project.demoCredentials && (
                      <div className="px-3 py-2 rounded-xl bg-amber-500/10 border border-amber-400/30 flex flex-wrap items-center justify-between gap-1 text-[10px] sm:text-[11px] font-mono text-amber-300">
                        <span className="flex items-center gap-1.5 font-bold shrink-0">
                          <span className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-pulse"></span>
                          DEMO LOGIN:
                        </span>
                        <span className="text-white/90">
                          ID: <strong className="text-amber-200 font-bold">{project.demoCredentials.username}</strong> &bull; PASS: <strong className="text-amber-200 font-bold">{project.demoCredentials.password}</strong>
                        </span>
                      </div>
                    )}

                    {/* Bottom Action Bar */}
                    <div className="flex items-center justify-between gap-3 pt-1">
                      <button
                        onClick={() => handleOpenModal(project)}
                        className="flex-1 py-2.5 px-4 rounded-xl bg-gradient-to-r from-blue-600/80 to-cyan-500/80 hover:from-blue-500 hover:to-cyan-400 text-white font-mono text-xs font-bold uppercase tracking-wider transition-all duration-300 shadow-[0_0_15px_rgba(59,130,246,0.3)] hover:scale-[1.02] active:scale-95 flex items-center justify-center gap-2"
                      >
                        <span>VIEW DETAILS</span>
                        <span className="text-xs">→</span>
                      </button>

                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label="Visit Live Website"
                          title="Visit Live Website"
                          className="px-3.5 py-2.5 rounded-xl bg-cyan-500/10 border border-cyan-400/30 text-cyan-300 hover:text-white hover:border-cyan-400 hover:bg-cyan-500/20 transition-all flex items-center gap-1.5 text-xs font-mono font-bold"
                        >
                          <span>LIVE</span>
                          <svg className="w-3.5 h-3.5 fill-none stroke-current stroke-2" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                          </svg>
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}

            {/* Coming Soon Card */}
            <motion.div
              layout
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, delay: 0.1 }}
              className="rounded-3xl bg-[#050b17]/60 border border-dashed border-cyan-400/30 p-8 flex flex-col justify-between items-center text-center space-y-6 hover:border-cyan-400/60 transition-colors"
            >
              <div className="w-16 h-16 rounded-2xl bg-cyan-500/10 border border-cyan-400/30 flex items-center justify-center text-cyan-400 shadow-[0_0_25px_rgba(0,240,255,0.2)]">
                <span className="w-3 h-3 rounded-full bg-cyan-400"></span>
              </div>

              <div className="space-y-2">
                <div className="text-[10px] font-mono text-cyan-400 uppercase tracking-widest font-bold">
                  // IN PROGRESS
                </div>
                <h3 className="text-lg font-bold text-white">
                  More work coming soon
                </h3>
                <p className="text-xs text-white/50 font-light leading-relaxed max-w-xs">
                  My 3D animation, game and video work will be added here soon.
                </p>
              </div>

              <a
                href="#contact"
                className="px-5 py-2.5 rounded-xl bg-white/[0.04] border border-white/10 hover:border-cyan-400/50 hover:bg-cyan-500/10 text-xs font-mono text-cyan-300 hover:text-white uppercase tracking-wider transition-all"
              >
                START A PROJECT →
              </a>
            </motion.div>
          </AnimatePresence>
        </motion.div>

        {/* Bottom Note */}
        <div className="pt-6 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-white/40 uppercase tracking-widest">
          <p>// DESIGNED & BUILT BY MEET PAVAGADHI</p>
          <a 
            href="#contact" 
            className="text-cyan-400 hover:text-white transition-colors flex items-center gap-1.5"
          >
            <span>HAVE A PROJECT IN MIND?</span>
            <span>→</span>
          </a>
        </div>

      </div>

      {/* =======================================================================
          INTERACTIVE DETAIL MODAL
         ======================================================================= */}
      <AnimatePresence>
        {selectedProject && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
            {/* Backdrop Blur */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={handleCloseModal}
              className="fixed inset-0 bg-black/85 backdrop-blur-xl"
            />

            {/* Modal Dialog Box */}
            <motion.div
              initial={{ scale: 0.9, opacity: 0, y: 30 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 30 }}
              transition={{ type: 'spring', damping: 25, stiffness: 300 }}
              className="relative w-full max-w-3xl rounded-3xl bg-[#070e1c] border border-cyan-400/50 shadow-[0_0_80px_rgba(0,240,255,0.25)] overflow-hidden z-10 max-h-[90vh] flex flex-col my-auto"
            >
              {/* Modal Top Header Bar */}
              <div className="px-6 py-4 bg-[#0a1426] border-b border-white/10 flex items-center justify-between z-20">
                <div className="flex items-center gap-2.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-cyan-400 shadow-[0_0_10px_#00F0FF] animate-pulse"></span>
                  <span className="text-xs font-mono font-bold text-white/90 uppercase tracking-widest">
                    PROJECT DETAILS <span className="text-cyan-400">//</span> {selectedProject.title}
                  </span>
                </div>

                <button
                  onClick={handleCloseModal}
                  className="w-8 h-8 rounded-xl bg-white/5 hover:bg-red-500/20 text-white/70 hover:text-red-400 transition-all border border-white/10 flex items-center justify-center text-xs font-mono"
                  aria-label="Close Project Modal"
                >
                  ✕
                </button>
              </div>

              {/* Scrollable Modal Content */}
              <div className="overflow-y-auto p-6 sm:p-8 space-y-6 scrollbar-thin">
                
                {/* Media Banner */}
                <div className="relative w-full h-64 sm:h-80 rounded-2xl overflow-hidden border border-cyan-400/30 bg-black/80">
                  <img
                    src={selectedProject.image}
                    alt={selectedProject.title}
                    className="w-full h-full object-cover object-top"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#070e1c] via-transparent to-black/30 pointer-events-none" />

                  <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between">
                    <div>
                      <span className="px-3 py-1 rounded-full bg-black/85 backdrop-blur-md border border-cyan-400/40 text-[10px] font-mono text-cyan-300 font-bold uppercase tracking-widest">
                        {selectedProject.category}
                      </span>
                      <h3 className="text-2xl sm:text-3xl font-black text-white tracking-tight mt-2 drop-shadow-md">
                        {selectedProject.title}
                      </h3>
                    </div>

                    {selectedProject.liveUrl && (
                      <a
                        href={selectedProject.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-3.5 py-1.5 rounded-xl bg-cyan-500/20 border border-cyan-400/50 text-xs font-mono text-cyan-300 font-bold hover:bg-cyan-500/30 transition-colors flex items-center gap-1.5"
                      >
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
                        <span>VISIT SITE ↗</span>
                      </a>
                    )}
                  </div>
                </div>

                {/* Optional Demo Credentials Notice */}
                {selectedProject.demoCredentials && (
                  <div className="p-4 rounded-2xl bg-gradient-to-r from-amber-950/40 via-yellow-950/20 to-amber-950/40 border border-amber-400/50 shadow-[0_0_25px_rgba(251,191,36,0.15)] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div className="flex items-center gap-2.5">
                      <span className="w-2.5 h-2.5 rounded-full bg-amber-400"></span>
                      <div>
                        <span className="text-xs font-mono font-bold text-amber-300 uppercase tracking-widest block">
                          🔒 LIVE DEMO LOGIN CREDENTIALS
                        </span>
                        <span className="text-[11px] font-mono text-white/60">
                          Enter these credentials when prompted by the site:
                        </span>
                      </div>
                    </div>
                    <div className="flex items-center gap-2 text-xs font-mono shrink-0">
                      <span className="px-3 py-1.5 rounded-lg bg-black/70 border border-amber-400/40 text-white font-bold">
                        USER: <span className="text-amber-300">{selectedProject.demoCredentials.username}</span>
                      </span>
                      <span className="px-3 py-1.5 rounded-lg bg-black/70 border border-amber-400/40 text-white font-bold">
                        PASS: <span className="text-amber-300">{selectedProject.demoCredentials.password}</span>
                      </span>
                    </div>
                  </div>
                )}

                {/* Subtitle & Deep Description */}
                <div className="space-y-3">
                  <div className="text-xs font-mono text-cyan-400 uppercase tracking-widest font-bold">
                    // ABOUT THE PROJECT
                  </div>
                  <p className="text-sm sm:text-base text-white/80 font-light leading-relaxed">
                    {selectedProject.fullDescription}
                  </p>
                </div>

                {/* Technical Highlights Checklist */}
                <div className="space-y-3 pt-2">
                  <div className="text-xs font-mono text-cyan-400 uppercase tracking-widest font-bold">
                    // WHAT IT INCLUDES
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {selectedProject.highlights.map((highlight, idx) => (
                      <div 
                        key={idx}
                        className="p-3 rounded-xl bg-blue-950/30 border border-cyan-400/20 flex items-start gap-3"
                      >
                        <span className="w-5 h-5 rounded-full bg-cyan-400/20 border border-cyan-400 flex items-center justify-center text-cyan-300 text-xs flex-shrink-0 mt-0.5">
                          ✓
                        </span>
                        <span className="text-xs text-white/80 font-light leading-snug">
                          {highlight}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Tech Stack Badges */}
                <div className="space-y-3 pt-2">
                  <div className="text-xs font-mono text-cyan-400 uppercase tracking-widest font-bold">
                    // TECHNOLOGIES & TOOLS DEPLOYED
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {selectedProject.tags.map((tag, idx) => (
                      <span
                        key={idx}
                        className="px-3 py-1.5 rounded-lg bg-cyan-500/10 border border-cyan-400/30 text-xs font-mono text-cyan-200"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

              </div>

              {/* Modal Footer Action Buttons */}
              <div className="p-6 bg-[#0a1426] border-t border-cyan-400/30 flex flex-wrap items-center justify-between gap-4">
                <div className="flex flex-wrap items-center gap-3">
                  {selectedProject.liveUrl && (
                    <a
                      href={selectedProject.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-500 hover:to-cyan-400 text-white font-mono text-xs font-bold uppercase tracking-wider transition-all duration-300 shadow-[0_0_20px_rgba(0,240,255,0.4)] flex items-center gap-2 hover:scale-105"
                    >
                      <span>VISIT LIVE SITE</span>
                      <span>↗</span>
                    </a>
                  )}
                  {selectedProject.demoCredentials && (
                    <div className="px-3 py-1.5 rounded-lg bg-amber-500/10 border border-amber-400/30 text-xs font-mono text-amber-300 flex items-center gap-2">
                      <span className="text-white/60">LOGIN:</span>
                      <span>ID: <strong className="text-amber-200">{selectedProject.demoCredentials.username}</strong></span>
                      <span className="text-white/30">|</span>
                      <span>PASS: <strong className="text-amber-200">{selectedProject.demoCredentials.password}</strong></span>
                    </div>
                  )}
                </div>

                <button
                  onClick={handleCloseModal}
                  className="px-5 py-2.5 rounded-xl bg-white/5 hover:bg-white/10 text-white/60 hover:text-white font-mono text-xs font-bold uppercase tracking-wider transition-colors"
                >
                  CLOSE
                </button>
              </div>

            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </section>
  );
};

export default Projects;
