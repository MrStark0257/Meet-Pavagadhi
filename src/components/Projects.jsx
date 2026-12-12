import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { projectsData, projectPath } from '../data/projects';

const Projects = () => {
  // Dynamically derive categories from current projectsData
  const dynamicCategories = ['All Work', ...new Set(projectsData.map((p) => p.category))];

  const [activeCategory, setActiveCategory] = useState('All Work');

  // Filter projects based on selected tab
  const filteredProjects = activeCategory === 'All Work'
    ? projectsData
    : projectsData.filter((p) => p.category === activeCategory);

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
                      <a href={projectPath(project)} className="hover:underline underline-offset-4 decoration-cyan-400/50">
                        {project.title}
                      </a>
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
                      <a
                        href={projectPath(project)}
                        className="flex-1 py-2.5 px-4 rounded-xl bg-gradient-to-r from-blue-600/80 to-cyan-500/80 hover:from-blue-500 hover:to-cyan-400 text-white font-mono text-xs font-bold uppercase tracking-wider transition-all duration-300 shadow-[0_0_15px_rgba(59,130,246,0.3)] hover:scale-[1.02] active:scale-95 flex items-center justify-center gap-2"
                      >
                        <span>VIEW PROJECT</span>
                        <span className="text-xs">→</span>
                      </a>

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

            {/* Coming Soon Card: only fills a gap in the 3-column grid */}
            {filteredProjects.length % 3 !== 0 && (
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
            )}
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


    </section>
  );
};

export default Projects;
