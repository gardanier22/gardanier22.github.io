# Andrew Gardanier — Portfolio

A living portfolio built with **React 18 + Vite**, deployed to **GitHub Pages**. No backend and no database: every project, job and skill is a plain JavaScript file you edit in VS Code.

---

## 1. One-time setup

1. **Install Node.js 20 LTS or newer** from <https://nodejs.org>. Check it:
   ```bash
   node -v   # v20.x or higher
   npm -v
   ```
2. **Open the folder in VS Code** (File → Open Folder → `andrew-gardanier-portfolio`). Accept the recommended extensions (Prettier, React snippets).
3. **Install dependencies** in the VS Code terminal (`` Ctrl+` ``):
   ```bash
   npm install
   ```

## 2. Run it locally

```bash
npm run dev
```

Opens <http://localhost:5173>. Every save reloads the page instantly. Stop the server with `Ctrl+C`.

To check the production build exactly as GitHub Pages will serve it:

```bash
npm run build     # outputs to /dist
npm run preview   # serves /dist at http://localhost:4173
```

## 3. Where everything lives

```
src/content/                ← THE ONLY FOLDER YOU NEED FOR CONTENT
  profile.js                Name, headline, bio, hero facts, stats, contact links
  experience.js             Jobs, education, service & leadership
  skills.js                 Skill groups
  projects/                 One file per project
    _TEMPLATE.js            Copy source for new projects (ignored by the site)
    akros.js, intex-2.js …

public/                     Files served as-is
  Andrew-Gardanier-Resume.pdf
  profile.jpg
  projects/<slug>/          Screenshots for each project

src/pages/                  Home, Projects, ProjectDetail, NotFound
src/components/             Nav, cards, covers, theme toggle …
src/styles/global.css       All styling. Colors and fonts are tokens at the top.
src/lib/projects.js         Loads every project file automatically
scripts/new-project.js      `npm run new-project` scaffolder
.github/workflows/deploy.yml  Builds and publishes to GitHub Pages on push
```

## 4. Making changes

### Add a project
```bash
npm run new-project
```
Answer the prompts (title, slug). It creates `src/content/projects/<slug>.js` and `public/projects/<slug>/`. Fill in the fields; the comments explain each one.

Key fields:
| Field | What it does |
|---|---|
| `featured: true` | Shows the project on the home page. The newest featured project becomes the large spotlight card. |
| `status` | `live`, `repo`, `local`, `private`, or `archived`. Drives the colored badge. |
| `stack` | Technologies. These power the Technology filter, so match spelling with `skills.js` (e.g. `'HTML / CSS'`). |
| `date` | `YYYY-MM`, used for sort order (newest first). `displayDate` is what visitors see. |
| `accent` | Hue (0–360) for the auto-generated cover when there are no screenshots. |
| `images` | Screenshot paths like `'projects/akros/dashboard.png'`. The first one replaces the generated cover. |

### Add screenshots
Drop PNG/JPG files into `public/projects/<slug>/` and list them in that project's `images` array. Aim for 1600×900 (16:9).

### Update the résumé PDF
Export the latest résumé from Word as PDF and save it over `public/Andrew-Gardanier-Resume.pdf` (keep the file name).

### New job, new skill, new stat
Edit `experience.js`, `skills.js` or `profile.js`. Newest job goes at the **top** of the `experience` array.

### Change colors or fonts
Edit the tokens at the top of `src/styles/global.css`. The light theme is in `:root`; the two dark blocks below it must stay in sync with each other.

## 5. Deploying to GitHub Pages

### First time
1. On GitHub, create a **public** repo named **`gardanier22.github.io`** (that exact name gives the clean URL `https://gardanier22.github.io`; any other name works too and serves at `https://gardanier22.github.io/<repo-name>/`).
2. From this folder:
   ```bash
   git init
   git add .
   git commit -m "Initial portfolio"
   git branch -M main
   git remote add origin https://github.com/gardanier22/gardanier22.github.io.git
   git push -u origin main
   ```
3. In the repo: **Settings → Pages → Build and deployment → Source: GitHub Actions**.
4. Open the **Actions** tab and watch "Deploy to GitHub Pages" go green (about a minute). The site is live.

### Every update after that
```bash
git add .
git commit -m "Add <project name>"
git push
```
The workflow rebuilds and republishes automatically. The footer's "Updated" date changes with each deploy.

### Custom domain (optional, later)
Buy a domain, add it under Settings → Pages → Custom domain, and add a `public/CNAME` file containing the domain.

## 6. How it works (talking points for interviews)

- **Static by design.** Content is data, not markup. `import.meta.glob` loads every file in `src/content/projects/` at build time, so adding a project never touches component code.
- **Hash routing** (`/#/projects/akros`) gives every project a shareable URL on static hosting with no server rewrites.
- **Relative base path** (`base: './'` in `vite.config.js`) means the same build works at any GitHub Pages URL.
- **CI/CD**: GitHub Actions runs `npm ci && npm run build` and publishes `dist/` to Pages.
- **Theming**: CSS custom properties with light/dark tokens, following the OS setting with a manual toggle saved to `localStorage`.
- **Self-hosted fonts** via Fontsource, so there are no third-party requests at runtime.

## 7. Content still to fill in

- [ ] Screenshots for Akros, the budget app and the INTEX projects (biggest visual upgrade)
- [ ] A demo login for Akros so recruiters can try it
- [ ] Year for the Weekly Payroll Calculator (`weekly-payroll.js`)
- [ ] Confirm INTEX I date (`intex-1.js`) and add personal contributions to both INTEX write-ups
- [ ] Optional `openTo` line in `profile.js` (e.g. "Open to data engineering and full-stack roles")
- [ ] Replace the PDF résumé with an export from Word (the current one was auto-converted)
