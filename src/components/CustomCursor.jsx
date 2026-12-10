import { useEffect, useRef } from 'react';

/**
 * Soft blue glow that follows the mouse on desktop.
 * The normal system cursor stays visible; this only adds ambient light.
 */
const CustomCursor = () => {
  const glowRef = useRef(null);

  useEffect(() => {
    const glow = glowRef.current;
    if (!glow) return;

    let frame = 0;
    let x = 0;
    let y = 0;

    const handleMouseMove = (e) => {
      x = e.clientX;
      y = e.clientY;
      if (!frame) {
        frame = requestAnimationFrame(() => {
          glow.style.transform = `translate3d(${x - 300}px, ${y - 300}px, 0)`;
          frame = 0;
        });
      }
    };
    const show = () => { glow.style.opacity = '1'; };
    const hide = () => { glow.style.opacity = '0'; };

    window.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseenter', show);
    document.addEventListener('mouseleave', hide);
    window.addEventListener('mousemove', show, { once: true });

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mousemove', show);
      document.removeEventListener('mouseenter', show);
      document.removeEventListener('mouseleave', hide);
    };
  }, []);

  return (
    <div
      ref={glowRef}
      aria-hidden="true"
      className="fixed top-0 left-0 w-[600px] h-[600px] rounded-full pointer-events-none z-[9998] opacity-0 transition-opacity duration-500"
      style={{
        background: 'radial-gradient(circle, rgba(59,130,246,0.12) 0%, rgba(6,182,212,0.05) 40%, transparent 70%)',
      }}
    />
  );
};

export default CustomCursor;
