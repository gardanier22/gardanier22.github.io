export default {
  slug: 'portfolio',
  title: 'This Portfolio',
  tagline: 'A data-driven React site, deployed to GitHub Pages on every push.',
  date: '2026-11',
  displayDate: '2026',
  category: 'Front-end',
  featured: false,
  status: 'repo',
  role: 'Solo developer',
  team: '',
  stack: ['React', 'JavaScript', 'Node.js', 'HTML / CSS'],
  accent: 228,
  summary:
    'The site you’re on. Every project, job and skill is a plain JavaScript data file, so adding a project means adding one file. A GitHub Actions workflow builds it with Vite and publishes it to GitHub Pages.',
  problem:
    'I wanted a portfolio I could keep current for years without redesigning it, and a reason to deepen my JavaScript after a lot of Python and Django.',
  built: [
    'React 18 + Vite single-page app with hash routing, so every project has a shareable URL on static hosting',
    'Content separated from code: profile, experience, skills and one file per project, loaded with import.meta.glob',
    'Node script (npm run new-project) that scaffolds a new project file and image folder',
    'Tech filter that links skills to the projects that use them',
    'Light and dark themes, responsive down to phone width, no backend or database',
    'CI/CD with GitHub Actions to GitHub Pages',
  ],
  outcome: 'A living portfolio that takes minutes to update.',
  links: {
    live: '',
    repo: 'https://github.com/gardanier22/gardanier22.github.io',
    demoNote: '',
  },
  images: [],
};
