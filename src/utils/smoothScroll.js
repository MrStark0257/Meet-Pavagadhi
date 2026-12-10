import Lenis from 'lenis';
import 'lenis/dist/lenis.css';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

/**
 * Smooth (eased) mouse-wheel scrolling with Lenis, driven by GSAP's ticker so
 * the pinned ScrollTrigger sections move in step with the page.
 * Touch scrolling stays native. Skipped when the visitor asks for reduced motion.
 */
export function initSmoothScroll() {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  gsap.registerPlugin(ScrollTrigger);

  const lenis = new Lenis({
    lerp: 0.1,
    smoothWheel: true,
    anchors: true,
    allowNestedScroll: true,
    autoRaf: false,
  });

  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add((time) => lenis.raf(time * 1000));
  gsap.ticker.lagSmoothing(0);

  // Modals lock the page with body overflow: hidden; pause Lenis while they are open.
  const syncWithBodyLock = () => {
    if (document.body.style.overflow === 'hidden') lenis.stop();
    else lenis.start();
  };
  new MutationObserver(syncWithBodyLock).observe(document.body, {
    attributes: true,
    attributeFilter: ['style'],
  });
}
