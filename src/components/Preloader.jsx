import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';

const Preloader = ({ onComplete }) => {
  const preloaderRef = useRef(null);
  const contentRef = useRef(null);
  const reactorRef = useRef(null);

  useEffect(() => {
    // Already seen in this tab session (see index.html): hidden by CSS, finish at once
    if (document.documentElement.classList.contains('intro-seen')) {
      if (onComplete) onComplete();
      return;
    }

    const tl = gsap.timeline({
      onComplete: () => {
        if (onComplete) onComplete();
      }
    });

    const spin = gsap.to(reactorRef.current, {
      rotation: 360,
      duration: 3,
      repeat: -1,
      ease: "none"
    });

    tl.set(preloaderRef.current, { autoAlpha: 1 })
      .fromTo(
        contentRef.current,
        { scale: 0.9, opacity: 0, filter: "blur(8px)" },
        { scale: 1, opacity: 1, filter: "blur(0px)", duration: 0.4, ease: "power3.out" }
      )
      .to(contentRef.current, {
        scale: 1.05,
        opacity: 0,
        filter: "blur(8px)",
        duration: 0.3,
        ease: "power2.in",
        delay: 0.3
      })
      .to(preloaderRef.current, {
        opacity: 0,
        duration: 0.3,
        ease: "power2.inOut"
      });

    // Stop the endless reactor spin once the preloader is gone
    return () => {
      tl.kill();
      spin.kill();
    };
  }, [onComplete]);

  return (
    <div
      ref={preloaderRef}
      data-preloader
      aria-hidden="true"
      className="fixed inset-0 z-[9999] bg-[#030712] flex items-center justify-center select-none overflow-hidden"
    >
      <div ref={contentRef} className="flex flex-col items-center gap-6 text-center px-4">
        {/* Core Icon */}
        <div className="relative w-24 h-24 flex items-center justify-center group">
          {/* Outer Blue Arc Glow */}
          <div className="absolute inset-0 rounded-full bg-blue-500/30 blur-2xl animate-pulse group-hover:bg-cyan-400/40"></div>
          {/* Rotating Blue HUD Ring */}
          <div 
            ref={reactorRef}
            className="w-20 h-20 rounded-full border-2 border-dashed border-cyan-400 p-1 flex items-center justify-center shadow-[0_0_30px_#3B82F6] group-hover:border-white transition-colors"
          >
            <div className="w-12 h-12 rounded-full border border-blue-400/60 p-1 flex items-center justify-center shadow-[0_0_20px_#2563EB]">
              <div className="w-6 h-6 rounded-full bg-gradient-to-tr from-blue-500 via-cyan-400 to-indigo-500 shadow-[0_0_25px_#3B82F6]"></div>
            </div>
          </div>
        </div>

        {/* Blue Typography */}
        <div className="space-y-2">
          <div className="text-[10px] font-mono uppercase tracking-[0.4em] text-cyan-400 font-bold">
            // NEXVEDA TECHNOLOGY
          </div>
          <div
            className="text-3xl md:text-5xl font-black uppercase tracking-[0.25em] text-white drop-shadow-[0_0_30px_rgba(59,130,246,0.7)]"
            style={{ fontFamily: "'Bebas Neue', 'Impact', sans-serif" }}
          >
            MEET PAVAGADHI
          </div>
          <div className="text-[11px] font-mono uppercase tracking-widest text-blue-400 font-medium flex items-center justify-center gap-2">
            <span>LOADING PORTFOLIO...</span>
          </div>
        </div>

      </div>
    </div>
  );
};

export default Preloader;