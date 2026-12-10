import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import './index.css'
import { initPauseOffscreen } from './utils/pauseOffscreen.js'
import { initSmoothScroll, scrollToHashWhenReady } from './utils/smoothScroll.js'
import { projectSlugFromPath } from './routes.js'

initPauseOffscreen()
initSmoothScroll()

// Load only the code for the page being viewed: a project page or the homepage.
async function loadPage() {
  const slug = projectSlugFromPath(window.location.pathname)
  if (slug) {
    const [{ default: ProjectPage }, { getProjectBySlug }] = await Promise.all([
      import('./pages/ProjectPage.jsx'),
      import('./data/projects.js'),
    ])
    const project = getProjectBySlug(slug)
    if (project) return <ProjectPage project={project} />
  }
  const { default: App } = await import('./App.jsx')
  return <App />
}

const container = document.getElementById('root')
const app = <StrictMode>{await loadPage()}</StrictMode>

// Production builds ship pre-rendered HTML (scripts/prerender.mjs): hydrate it.
// The dev server serves an empty #root, so render from scratch there.
if (container.hasChildNodes()) {
  hydrateRoot(container, app)
} else {
  createRoot(container).render(app)
}

// Links like /#projects from a project page: scroll there once the pinned
// sections have their final size.
scrollToHashWhenReady()
