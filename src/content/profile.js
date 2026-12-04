// ─────────────────────────────────────────────────────────────
// PROFILE — who Andrew is. Edit this file to update the hero,
// bio, headline stats and contact links.
// ─────────────────────────────────────────────────────────────

export const profile = {
  name: 'Andrew Gardanier',
  headline: 'SQL & Python Developer',
  tagline: 'I build the data pipelines, apps and automation that teams rely on every day.',

  // Shown in the hero card. Keep it to facts a recruiter scans in five seconds.
  facts: [
    { label: 'Currently', value: 'SQL/Python Developer, Bank of America' },
    { label: 'Based in', value: 'Dallas–Fort Worth, TX' },
    { label: 'Education', value: 'B.S. Information Systems, BYU ’25' },
    { label: 'Languages', value: 'English · Spanish (professional)' },
  ],

  // Optional: what you're open to. Set to '' to hide the line.
  openTo: '',

  // Paragraphs for the About section.
  bio: [
    'I’m a SQL and Python developer at Bank of America, where I write the code behind 50+ marketing campaigns and customer-segmentation efforts. I automate Teradata SQL workflows with AutoSys to build campaign audiences of more than a million customer records, and I build and support a Copilot-based AI agent that helps 135+ teammates learn Python, troubleshoot code and automate their own work.',
    'Outside of work I build full-stack applications with agentic AI built in. Akros, a mobile-first fitness tracker, is live on Azure and used by my training partners and me. A household budgeting app with financial dashboards and automated expense tracking runs on the same Django and PostgreSQL stack.',
    'I graduated from BYU’s Marriott School of Business with a STEM-certified B.S. in Information Systems (3.77 GPA). Before that I led 275+ volunteers supporting refugees at the U.S.–Mexico border, and I work professionally in Spanish.',
  ],

  // Headline numbers. Only use figures you can speak to in an interview.
  stats: [
    { value: '1M+', label: 'customer records in automated campaign audiences' },
    { value: '135+', label: 'teammates using the AI coding agent I support' },
    { value: '50+', label: 'marketing campaigns backed by my Python & SQL' },
    { value: '3.77', label: 'GPA, BYU Information Systems' },
  ],

  links: {
    github: 'https://github.com/gardanier22',
    linkedin: 'https://www.linkedin.com/in/andrew-gardanier/',
    email: 'agardanier22@gmail.com',
    // File lives in /public. Replace it with a fresh export whenever the résumé changes.
    resume: 'Andrew-Gardanier-Resume.pdf',
  },

  photo: 'profile.jpg',
};
