export default {
  slug: 'dice-roll-simulator',
  title: 'Dice Roll Simulator',
  tagline: 'A C# console app that simulates thousands of rolls and charts the distribution.',
  date: '2024-01',
  displayDate: 'Jan 2024',
  category: 'C# / .NET',
  featured: false,
  status: 'repo',
  role: 'Solo developer',
  team: '',
  stack: ['C#'],
  accent: 280,
  summary:
    'Asks how many times to roll two dice, simulates every roll, and prints a text histogram showing the percentage of rolls landing on each total from 2 to 12.',
  problem: 'Coursework: practice classes, arrays, input validation and separating logic from presentation in C#.',
  built: [
    'Input validated with int.TryParse, rejecting non-numeric and non-positive values',
    'Simulation logic isolated in its own DiceRoller class that returns a results array',
    'Histogram output scaled to percentages so any number of rolls fits on screen',
  ],
  outcome: 'Shows the bell curve of two-dice totals emerging as the roll count grows.',
  links: {
    live: '',
    repo: 'https://github.com/gardanier22/Mission2Assignment',
    demoNote: '',
  },
  images: [],
};
