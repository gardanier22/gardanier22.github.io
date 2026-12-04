export default {
  slug: 'household-budget',
  title: 'Household Budget App',
  tagline: 'A Django budgeting platform that replaced a year of Excel tabs.',
  date: '2026-09',
  displayDate: '2026',
  category: 'Full-stack web',
  featured: true,
  status: 'private',
  role: 'Full-stack developer / AI engineer',
  team: '',
  stack: ['Python', 'Django', 'PostgreSQL', 'Agentic AI'],
  accent: 152,
  summary:
    'A database-backed budgeting app for my household. Expenses and income are entered nightly, category targets are managed by an admin, and dashboards show the past twelve months at a glance with an AI assistant that automates expense tracking.',
  problem:
    'Our budget lived in an Excel workbook with a tab per month. It was hard to share, easy to break, and offered no view across months.',
  built: [
    'PostgreSQL data model for transactions, categories and monthly targets, migrated from the original Excel workbook',
    'Multi-user sign-in with MFA and an admin role that manages category budgets',
    'Financial dashboard covering the past year, with drill-down tabs for each month',
    'Full create, edit and delete on entries, including backdated months',
    'Renameable categories and tools to clean up uncategorized history',
    'Agentic AI features that categorize expenses and surface insights from spending data',
  ],
  outcome:
    'Replaced the spreadsheet for day-to-day budgeting. Runs privately on a home computer, so a walkthrough is available on request.',
  links: {
    live: '',
    repo: '',
    demoNote: 'Runs privately at home. Walkthrough or screenshots on request.',
  },
  images: [],
};
