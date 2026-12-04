// Loads every file in src/content/projects (except _TEMPLATE.js) at build time.
// Adding a project = adding a file. Nothing here needs to change.
const modules = import.meta.glob('../content/projects/[!_]*.js', { eager: true });

export const projects = Object.values(modules)
  .map((m) => m.default)
  .sort((a, b) => (b.date || '').localeCompare(a.date || ''));

export const featuredProjects = projects.filter((p) => p.featured);

export const getProject = (slug) => projects.find((p) => p.slug === slug);

export const allTech = [...new Set(projects.flatMap((p) => p.stack))].sort((a, b) =>
  a.localeCompare(b)
);

export const allCategories = [...new Set(projects.map((p) => p.category))];

export const STATUS = {
  live: { label: 'Live', hint: 'Running in production' },
  repo: { label: 'Source on GitHub', hint: 'Code is public' },
  local: { label: 'Runs locally', hint: 'Desktop / VS Code project' },
  private: { label: 'Private', hint: 'Demo on request' },
  archived: { label: 'Archived', hint: 'Deployment retired' },
};

// Resolves a file in /public to the correct URL wherever the site is hosted.
export const asset = (path) => `${import.meta.env.BASE_URL}${path.replace(/^\//, '')}`;
