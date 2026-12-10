import { StrictMode } from 'react';
import { prerender } from 'react-dom/static';
import App from './App.jsx';
import ProjectPage from './pages/ProjectPage.jsx';
import { projectsData, projectPath } from './data/projects.js';

const SITE = 'https://meet-pavagadhi.vercel.app';
const PERSON_ID = `${SITE}/#person`;

async function renderToString(element) {
  const { prelude } = await prerender(<StrictMode>{element}</StrictMode>);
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

const projectHead = (project) => {
  const url = `${SITE}${projectPath(project)}`;
  const title = `${project.title} | ${project.category} project by Meet Pavagadhi`;
  const description = project.description;
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'CreativeWork',
        '@id': `${url}#work`,
        name: project.title,
        headline: `${project.title}: ${project.subtitle}`,
        description: project.fullDescription,
        url,
        image: `${SITE}${project.image}`,
        dateCreated: project.year,
        genre: project.category,
        keywords: project.tags.join(', '),
        creator: { '@type': 'Person', '@id': PERSON_ID, name: 'Meet Pavagadhi', url: `${SITE}/` },
        ...(project.liveUrl ? { sameAs: project.liveUrl } : {}),
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE}/` },
          { '@type': 'ListItem', position: 2, name: 'Projects', item: `${SITE}/#projects` },
          { '@type': 'ListItem', position: 3, name: project.title, item: url },
        ],
      },
    ],
  };
  return { url, title, description, jsonLd };
};

/**
 * Every page to pre-render at build time (see scripts/prerender.mjs).
 * `head` is null for the homepage, which keeps the tags in index.html.
 */
export const pages = [
  { path: '/', file: 'index.html', head: null, render: () => renderToString(<App />) },
  ...projectsData.map((project) => ({
    path: projectPath(project),
    file: `projects/${project.slug}/index.html`,
    head: projectHead(project),
    render: () => renderToString(<ProjectPage project={project} />),
  })),
];
