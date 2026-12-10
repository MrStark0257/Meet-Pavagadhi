import Lenis from 'lenis';
import 'lenis/dist/lenis.css';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

/**
 * Smooth (eased) mouse-wheel scrolling with Lenis, driven by GSAP's ticker so
 * the pinned ScrollTrigger sections move in step with the page.
 * Touch scrolling stays native. Skipped when the visitor asks for reduced motion.
 */
let lenisInstance = null;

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
  lenisInstance = lenis;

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

/**
 * On arrival with a hash (e.g. /#projects from a project page), the browser
 * jumps before the pinned ScrollTrigger sections add their height, landing in
 * the wrong place. Re-scroll to the target once layout has settled.
 */
export function scrollToHashWhenReady() {
  const id = decodeURIComponent(window.location.hash.slice(1));
  if (!id) return;

  let userScrolled = false;
  const markUserScroll = () => { userScrolled = true; };
  window.addEventListener('wheel', markUserScroll, { passive: true, once: true });
  window.addEventListener('touchmove', markUserScroll, { passive: true, once: true });

  const jump = () => {
    const target = document.getElementById(id);
    if (!target || userScrolled) return;
    ScrollTrigger.refresh();
    const top = target.getBoundingClientRect().top + window.scrollY;
    if (lenisInstance) lenisInstance.scrollTo(top, { immediate: true, force: true });
    else window.scrollTo(0, top);
  };

  const start = () => {
    setTimeout(jump, 300);
    setTimeout(jump, 1500);
  };
  if (document.readyState === 'complete') start();
  else window.addEventListener('load', start, { once: true });
}
