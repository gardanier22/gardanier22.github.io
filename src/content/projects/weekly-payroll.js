export default {
  slug: 'weekly-payroll',
  title: 'Weekly Payroll Calculator',
  tagline: 'A Python command-line tool that totals a team’s weekly pay.',
  date: '2022-09',
  displayDate: '', // TODO: add the year you wrote this
  category: 'Python',
  featured: false,
  status: 'local',
  role: 'Solo developer',
  team: '',
  stack: ['Python'],
  accent: 48,
  summary:
    'Collects each worker’s name, hours and hourly rate, totals the week’s payroll, and reports it in a natural-language sentence.',
  problem: 'Early programming exercise in loops, user input, type conversion and list handling.',
  built: [
    'Prompts for any number of workers, then their hours and hourly rate',
    'Accumulates each worker’s pay into a running weekly total',
    'Joins the names into readable English (“Ann, Ben, and Cal made…”), working through two approaches to the one-, two- and many-name cases',
  ],
  outcome: 'An early step in Python fundamentals that later grew into Django and data work.',
  links: {
    live: '',
    repo: '',
    demoNote: 'Runs locally: python WeeklySalary.py',
  },
  images: [],
};
