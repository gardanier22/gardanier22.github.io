import { Link } from 'react-router-dom';
import { profile } from '../content/profile.js';
import { experience, education, service } from '../content/experience.js';
import { skills } from '../content/skills.js';
import { projects, featuredProjects, allTech, asset } from '../lib/projects.js';
import ProjectCard from '../components/ProjectCard.jsx';
import ProjectCover from '../components/ProjectCover.jsx';
import StatusBadge from '../components/StatusBadge.jsx';
import CopyEmail from '../components/CopyEmail.jsx';
import { GitHubIcon, LinkedInIcon, ArrowIcon, FileIcon } from '../components/Icons.jsx';

export default function Home() {
  const [spotlight, ...restFeatured] = featuredProjects;
  const techSet = new Set(allTech);

  return (
    <>
      {/* ── Hero ───────────────────────────────────── */}
      <section className="hero">
        <div className="container hero-grid">
          <div className="hero-copy">
            <p className="eyebrow">{profile.headline}</p>
            <h1>{profile.name}</h1>
            <p className="lede">{profile.tagline}</p>
            <div className="actions">
              <Link to="/projects" className="btn btn-primary">View projects</Link>
              <a href={profile.links.github} target="_blank" rel="noopener" className="btn"><GitHubIcon /> GitHub</a>
              <a href={asset(profile.links.resume)} target="_blank" rel="noopener" className="btn"><FileIcon /> Résumé</a>
            </div>
          </div>
          <aside className="id-card" aria-label="At a glance">
            <img src={asset(profile.photo)} alt={profile.name} className="id-photo" width="400" height="392" />
            <dl>
              {profile.facts.map((f) => (
                <div key={f.label}>
                  <dt>{f.label}</dt>
                  <dd>{f.value}</dd>
                </div>
              ))}
            </dl>
          </aside>
        </div>
      </section>

      {/* ── Stats ──────────────────────────────────── */}
      <section className="stats" aria-label="Highlights">
        <div className="container stats-grid">
          {profile.stats.map((s) => (
            <div key={s.label} className="stat">
              <span className="stat-value">{s.value}</span>
              <span className="stat-label">{s.label}</span>
            </div>
          ))}
        </div>
      </section>

      {/* ── Featured work ──────────────────────────── */}
      <section className="section" id="work">
        <div className="container">
          <header className="section-head">
            <div>
              <p className="eyebrow">Selected work</p>
              <h2>Featured projects</h2>
            </div>
            <Link to="/projects" className="more">All {projects.length} projects →</Link>
          </header>

          {spotlight && (
            <article className="spotlight card">
              <Link to={`/projects/${spotlight.slug}`} className="spotlight-cover" aria-label={`${spotlight.title} case study`}>
                <ProjectCover project={spotlight} large />
              </Link>
              <div className="spotlight-body">
                <div className="card-meta"><span>{spotlight.category}</span><StatusBadge status={spotlight.status} /></div>
                <h3>{spotlight.title}</h3>
                <p className="spotlight-tagline">{spotlight.tagline}</p>
                <p>{spotlight.summary}</p>
                <ul className="chips">{spotlight.stack.map((t) => <li key={t} className="chip">{t}</li>)}</ul>
                <div className="actions">
                  {spotlight.links.live && (
                    <a href={spotlight.links.live} target="_blank" rel="noopener" className="btn btn-primary">Open live app <ArrowIcon /></a>
                  )}
                  <Link to={`/projects/${spotlight.slug}`} className="btn">Case study</Link>
                </div>
                {spotlight.links.demoNote && <p className="note">{spotlight.links.demoNote}</p>}
              </div>
            </article>
          )}

          <div className="grid-2">
            {restFeatured.map((p) => <ProjectCard key={p.slug} project={p} featured />)}
          </div>
        </div>
      </section>

      {/* ── About ──────────────────────────────────── */}
      <section className="section section-alt" id="about">
        <div className="container about-grid">
          <header>
            <p className="eyebrow">About</p>
            <h2>Data, automation and the apps around them</h2>
          </header>
          <div className="prose">
            {profile.bio.map((para, i) => <p key={i}>{para}</p>)}
            {profile.openTo && <p className="open-to">{profile.openTo}</p>}
          </div>
        </div>
      </section>

      {/* ── Experience ─────────────────────────────── */}
      <section className="section" id="experience">
        <div className="container">
          <header className="section-head">
            <div>
              <p className="eyebrow">Career</p>
              <h2>Experience</h2>
            </div>
            <a href={asset(profile.links.resume)} target="_blank" rel="noopener" className="more">Full résumé (PDF) →</a>
          </header>
          <ol className="timeline">
            {experience.map((job) => (
              <li key={job.company + job.start} className="timeline-item">
                <div className="timeline-when">
                  <span>{job.start} – {job.end}</span>
                  <span className="muted">{job.location}</span>
                </div>
                <div className="timeline-body">
                  <h3>{job.role}</h3>
                  <p className="company">{job.company}</p>
                  <ul className="bullets">{job.points.map((pt) => <li key={pt}>{pt}</li>)}</ul>
                  {job.tech?.length > 0 && (
                    <ul className="chips">{job.tech.map((t) => <li key={t} className="chip chip-quiet">{t}</li>)}</ul>
                  )}
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ── Skills ─────────────────────────────────── */}
      <section className="section section-alt" id="skills">
        <div className="container">
          <header className="section-head">
            <div>
              <p className="eyebrow">Toolbox</p>
              <h2>Technical skills</h2>
            </div>
            <p className="muted small">Linked skills open the projects that use them.</p>
          </header>
          <div className="skills-grid">
            {skills.map((g) => (
              <div key={g.group} className="skill-group">
                <h3>{g.group}</h3>
                <ul className="chips">
                  {g.items.map((s) =>
                    techSet.has(s) ? (
                      <li key={s}><Link className="chip chip-link" to={`/projects?tech=${encodeURIComponent(s)}`}>{s}</Link></li>
                    ) : (
                      <li key={s} className="chip">{s}</li>
                    )
                  )}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Education & service ────────────────────── */}
      <section className="section" id="education">
        <div className="container edu-grid">
          <div>
            <p className="eyebrow">Education</p>
            {education.map((e) => (
              <div key={e.school} className="edu">
                <h3>{e.degree}</h3>
                <p className="company">{e.school}</p>
                <p className="muted small">{e.date} · {e.location}</p>
                <ul className="bullets">{e.points.map((pt) => <li key={pt}>{pt}</li>)}</ul>
              </div>
            ))}
          </div>
          <div>
            <p className="eyebrow">Service & leadership</p>
            <ul className="service">
              {service.map((s) => (
                <li key={s.role + s.org}>
                  <h3>{s.role}</h3>
                  <p className="company">{s.org}{s.location && ` · ${s.location}`}</p>
                  <p>{s.text}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* ── Contact ────────────────────────────────── */}
      <section className="section contact" id="contact">
        <div className="container contact-inner">
          <div>
            <p className="eyebrow">Contact</p>
            <h2>Let’s talk</h2>
            <p className="lede">The fastest way to reach me is email. I’m happy to walk through any of these projects live.</p>
          </div>
          <div className="contact-links">
            <CopyEmail email={profile.links.email} />
            <a href={profile.links.linkedin} target="_blank" rel="noopener" className="contact-link"><LinkedInIcon /> linkedin.com/in/andrew-gardanier</a>
            <a href={profile.links.github} target="_blank" rel="noopener" className="contact-link"><GitHubIcon /> github.com/gardanier22</a>
            <a href={asset(profile.links.resume)} target="_blank" rel="noopener" className="contact-link"><FileIcon /> Résumé (PDF)</a>
          </div>
        </div>
      </section>
    </>
  );
}
