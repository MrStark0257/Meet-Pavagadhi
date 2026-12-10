// URL patterns shared by the browser entry (main.jsx) and the build-time
// pre-renderer (entry-server.jsx).
export const PROJECT_ROUTE = /^\/projects\/([^/]+)\/?$/;

export const projectSlugFromPath = (pathname) => pathname.match(PROJECT_ROUTE)?.[1] ?? null;
