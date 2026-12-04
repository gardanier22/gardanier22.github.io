// ─────────────────────────────────────────────────────────────
// PROJECT TEMPLATE — don't edit this file directly.
// Run `npm run new-project` to copy it, or duplicate it by hand
// and rename it to <slug>.js. Files starting with "_" are ignored.
// ─────────────────────────────────────────────────────────────

export default {
  slug: '__SLUG__', // URL id: #/projects/__SLUG__  (lowercase, dashes)
  title: '__TITLE__',
  tagline: 'One sentence: what it is and who it is for.',
  date: '2026-01', // YYYY-MM, used for sorting (newest first)
  displayDate: 'Jan 2026',
  category: 'Full-stack web', // e.g. Full-stack web · Data & analytics · Python · C# / .NET · Front-end
  featured: false, // true = shown on the home page
  status: 'repo', // 'live' | 'repo' | 'local' | 'private' | 'archived'
  role: 'Solo developer',
  team: '', // e.g. 'Team of 4' — leave '' for solo work
  stack: ['JavaScript'], // names here power the tech filter; match skills.js spelling
  accent: 220, // hue 0–360 for the generated cover art
  summary: 'Two or three sentences for the project card.',
  problem: 'What problem were you solving, or what was the assignment?',
  built: ['Key feature or technical decision', 'Another one'],
  outcome: 'Results, numbers, or what you learned. Interviewers ask about this.',
  links: {
    live: '', // https://… running app
    repo: '', // https://github.com/gardanier22/…
    demoNote: '', // shown when there's no public link, e.g. "Demo login on request"
  },
  // Screenshots: put files in public/projects/__SLUG__/ and list them here,
  // e.g. ['projects/__SLUG__/home.png']. The first one becomes the card image.
  images: [],
};
