import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { initPauseOffscreen } from './utils/pauseOffscreen.js'
import { initSmoothScroll } from './utils/smoothScroll.js'

initPauseOffscreen()
initSmoothScroll()

const container = document.getElementById('root')
const app = (
  <StrictMode>
    <App />
  </StrictMode>
)

// Production builds ship pre-rendered HTML (scripts/prerender.mjs): hydrate it.
// The dev server serves an empty #root, so render from scratch there.
if (container.hasChildNodes()) {
  hydrateRoot(container, app)
} else {
  createRoot(container).render(app)
}
