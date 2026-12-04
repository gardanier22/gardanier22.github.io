export default {
  slug: 'movie-collection',
  title: 'Movie Collection Manager',
  tagline: 'An ASP.NET Core MVC app for cataloging a film library.',
  date: '2024-02',
  displayDate: 'Feb 2024',
  category: 'C# / .NET',
  featured: false,
  status: 'repo',
  role: 'Solo developer',
  team: '',
  stack: ['C#', 'ASP.NET Core MVC', 'Entity Framework Core', 'SQLite'],
  accent: 200,
  summary:
    'A data-entry app for a personal movie collection. Users add films through a validated form; Entity Framework Core persists them to SQLite.',
  problem:
    'Coursework: build a database-backed MVC application with a model, validation, migrations and a working create flow.',
  built: [
    'MovieInfo model with data annotations: required fields, nullable optional fields and length limits',
    'Entity Framework Core DbContext with code-first migrations to SQLite',
    'GET/POST form actions with server-side model binding, plus a confirmation view',
    'Razor views with a shared layout',
  ],
  outcome:
    'First hands-on work with an ORM, migrations and the request lifecycle in ASP.NET Core.',
  links: {
    live: '',
    repo: 'https://github.com/gardanier22/Mission6-AndrewGardanier',
    demoNote: '',
  },
  images: [],
};
