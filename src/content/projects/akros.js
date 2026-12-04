export default {
  slug: 'akros',
  title: 'Akros',
  tagline: 'A mobile-first strength-training tracker with an AI coach built in.',
  date: '2026-11',
  displayDate: '2026',
  category: 'Full-stack web',
  featured: true,
  status: 'live',
  role: 'Full-stack developer / AI engineer',
  team: '',
  stack: ['Python', 'Django', 'PostgreSQL', 'Agentic AI', 'Azure', 'HTML / CSS', 'JavaScript'],
  accent: 2,
  summary:
    'Akros replaced the shared Google Sheet my training partners and I used to log lifts. It runs on a phone between sets, keeps every session in PostgreSQL, and uses agentic AI to analyze training history and turn it into next steps.',
  problem:
    'Logging workouts in a shared spreadsheet was slow on a phone, easy to break, and impossible to analyze. We wanted something we could open at the gym, trust with years of history, and ask questions of.',
  built: [
    'Invite-only accounts with multi-factor authentication; each lifter sees only their own data',
    'Fast CRUD workout logging designed for one-handed use on a phone, plus a desktop view for review',
    'Installable to the iPhone home screen as a full-screen web app with a dark, red, Greek-mythology-inspired theme',
    'Progress photos and an inspiration board alongside training history',
    'Agentic AI layer that reads a lifter’s history, analyzes trends and generates actionable insights',
    'Deployed on Azure App Service with a serverless PostgreSQL database, with existing workout history migrated in; every git push to main redeploys',
  ],
  outcome:
    'Live and in daily use by a small group of lifters, hosted at near-zero cost. Building it meant owning the whole stack: data model, authentication, AI integration, cloud deployment and data migration.',
  links: {
    live: 'https://akros-abe7fkfmgdeyfqa9.eastus-01.azurewebsites.net/',
    repo: '',
    demoNote: 'Accounts are invite-only. Contact me for a demo login.',
  },
  images: [],
};
