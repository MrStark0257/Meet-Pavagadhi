import { StrictMode } from 'react';
import { prerender } from 'react-dom/static';
import App from './App.jsx';

/**
 * Renders the whole app to static HTML at build time (see scripts/prerender.mjs).
 * `prerender` waits for the lazy-loaded sections, so every section's text ends
 * up in dist/index.html for search engines and link previews.
 */
export async function render() {
  const { prelude } = await prerender(
    <StrictMode>
      <App />
    </StrictMode>
  );

  const reader = prelude.getReader();
  const decoder = new TextDecoder();
  let html = '';
  for (;;) {
    const { done, value } = await reader.read();
    if (done) break;
    html += decoder.decode(value, { stream: true });
  }
  return html + decoder.decode();
}
