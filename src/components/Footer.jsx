const Footer = ({ linkBase = "" }) => {
  return (
    <footer className="bg-[#050505] text-white py-16 px-6 md:px-12 border-t border-white/10 relative z-10">
      <div className="max-w-7xl mx-auto flex flex-col space-y-12">

        {/* Top Section: Brand & Quick Links */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-8 pb-12 border-b border-white/10">
          <div className="space-y-2">
            <div className="text-2xl font-black text-white tracking-tighter flex items-center gap-2 drop-shadow-[0_0_20px_rgba(59,130,246,0.8)]">
              <span className="w-2.5 h-2.5 rounded-full bg-cyan-400 shadow-[0_0_10px_#00F0FF] animate-pulse"></span>
              MEET <span className="text-cyan-400">//</span> PAVAGADHI
            </div>
            <p className="text-xs font-mono text-cyan-400/80 tracking-widest uppercase">
              // 3D ANIMATOR &bull; WEB DEVELOPER &bull; FOUNDER @ NEXVEDA
            </p>
          </div>

          {/* Quick Navigation Links */}
          <nav className="flex flex-wrap gap-6 md:gap-8 text-xs font-mono uppercase tracking-widest text-white/70">
            <a href={`${linkBase}#home`} className="hover:text-blue-400 transition-colors">Home</a>
            <a href={`${linkBase}#about`} className="hover:text-blue-400 transition-colors">About</a>
            <a href={`${linkBase}#expertise`} className="hover:text-blue-400 transition-colors">Expertise</a>
            <a href={`${linkBase}#skills`} className="hover:text-blue-400 transition-colors">Skills</a>
            <a href={`${linkBase}#projects`} className="hover:text-blue-400 transition-colors">Projects</a>
            <a href={`${linkBase}#graphics`} className="hover:text-blue-400 transition-colors">Graphics</a>
            <a href={`${linkBase}#contact`} className="hover:text-blue-400 transition-colors">Contact</a>
          </nav>
        </div>

        {/* Middle Section: Socials & External Profiles */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 text-xs font-mono text-white/60">
          <div className="flex flex-wrap items-center gap-6">
            <a
              href="https://github.com/MrStark0257"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-cyan-400 transition-colors uppercase tracking-wider font-bold text-cyan-300 flex items-center gap-2"
            >
              <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
              </svg>
              GitHub //
            </a>
            <a
              href="https://www.linkedin.com/in/meet-pavagadhi-66087a205/"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-cyan-400 transition-colors uppercase tracking-wider font-bold text-cyan-300 flex items-center gap-2"
            >
              <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
              </svg>
              LinkedIn //
            </a>
            <a
              href="https://calendly.com/haneypavagadhi1234/30min"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-cyan-400 transition-colors uppercase tracking-wider font-bold text-cyan-300 flex items-center gap-2"
            >
              <svg className="w-4 h-4 fill-none stroke-current" viewBox="0 0 24 24">
                <rect x="3" y="4" width="18" height="18" rx="2" ry="2" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                <line x1="16" y1="2" x2="16" y2="6" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                <line x1="8" y1="2" x2="8" y2="6" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                <line x1="3" y1="10" x2="21" y2="10" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              Calendly //
            </a>
            <a
              href="https://nexvedatechnology.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-cyan-400 transition-colors uppercase tracking-wider font-bold text-cyan-300 flex items-center gap-2"
            >
              <svg className="w-4 h-4 fill-none stroke-current" viewBox="0 0 24 24">
                <circle cx="12" cy="12" r="10" strokeWidth="2" />
                <line x1="2" y1="12" x2="22" y2="12" strokeWidth="2" />
                <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" strokeWidth="2" />
              </svg>
              Nexveda //
            </a>
          </div>

          <div className="flex flex-wrap items-center gap-6 text-white/50 tracking-widest uppercase">
            <a href="tel:+919824999054" className="hover:text-blue-400 transition-colors">+91-9824999054</a>
            <span>//</span>
            <a href="mailto:haneypavagadhi1234@gmail.com" className="hover:text-blue-400 transition-colors">haneypavagadhi1234@gmail.com</a>
            <span>//</span>
            <span>LOCATION: SURAT, GUJARAT, INDIA</span>
          </div>
        </div>

        {/* Bottom Copyright & Cinematic Tagline */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-4 pt-6 border-t border-white/5 text-[11px] font-mono text-white/40 uppercase tracking-widest">
          <p>&copy; {new Date().getFullYear()} Meet Pavagadhi. All Rights Reserved.</p>
          <p className="text-cyan-400/80">DESIGNED & BUILT BY ME WITH REACT & TAILWIND CSS</p>
        </div>

      </div>
    </footer>
  );
};

export default Footer;
