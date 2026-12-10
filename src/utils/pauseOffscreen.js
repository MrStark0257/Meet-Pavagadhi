/**
 * Pauses CSS animations inside page sections that are scrolled out of view.
 * Dozens of infinite pulse/ping/marquee animations otherwise keep running
 * on every frame, which made the page stutter.
 */
export function initPauseOffscreen() {
  if (typeof window === 'undefined' || !('IntersectionObserver' in window)) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        entry.target.classList.toggle('offscreen-paused', !entry.isIntersecting);
      });
    },
    { rootMargin: '200px 0px' }
  );

  const isSection = (node) => node.nodeType === 1 && (node.tagName === 'SECTION' || node.tagName === 'FOOTER');

  document.querySelectorAll('section, footer').forEach((el) => observer.observe(el));

  // Sections are lazy-loaded, so start watching each one as it mounts.
  new MutationObserver((mutations) => {
    for (const m of mutations) {
      m.addedNodes.forEach((node) => {
        if (isSection(node)) observer.observe(node);
        else if (node.nodeType === 1 && node.firstElementChild) {
          node.querySelectorAll('section, footer').forEach((el) => observer.observe(el));
        }
      });
    }
  }).observe(document.getElementById('root') || document.body, { childList: true, subtree: true });
}
