import { Link, useParams } from 'react-router-dom';
import { projects, getProject, asset } from '../lib/projects.js';
import ProjectCover from '../components/ProjectCover.jsx';
import StatusBadge from '../components/StatusBadge.jsx';
import { ArrowIcon, GitHubIcon } from '../components/Icons.jsx';
import NotFound from './NotFound.jsx';

export default function ProjectDetail() {
  const { slug } = useParams();
  const project = getProject(slug);
  if (!project) return <NotFound />;

  const i = projects.indexOf(project);
  const prev = projects[i - 1];
  const next = projects[i + 1];
  const { links } = project;

  return (
    <article className="section page-top">
      <div className="container">
        <Link to="/projects" className="back">← All projects</Link>

        <header className="detail-head">
          <div className="card-meta">
            <span>{project.category}</span>
            {project.displayDate && <span>{project.displayDate}</span>}
            <StatusBadge status={project.status} />
          </div>
          <h1>{project.title}</h1>
          <p className="lede">{project.tagline}</p>
          <div className="actions">
            {links.live && <a href={links.live} target="_blank" rel="noopener" className="btn btn-primary">Open live app <ArrowIcon /></a>}
            {links.repo && <a href={links.repo} target="_blank" rel="noopener" className="btn"><GitHubIcon /> View source</a>}
          </div>
          {links.demoNote && <p className="note">{links.demoNote}</p>}
        </header>

        <ProjectCover project={project} large />
        {project.images?.length > 1 && (
          <div className="gallery">
            {project.images.slice(1).map((src) => (
              <a key={src} href={asset(src)} target="_blank" rel="noopener"><img src={asset(src)} alt={`${project.title} screenshot`} loading="lazy" /></a>
            ))}
          </div>
        )}

        <div className="detail-grid">
          <div className="detail-main prose">
            <h2>Overview</h2>
            <p>{project.summary}</p>
            <h2>The problem</h2>
            <p>{project.problem}</p>
            <h2>What I built</h2>
            <ul className="bullets">{project.built.map((b) => <li key={b}>{b}</li>)}</ul>
            <h2>Outcome</h2>
            <p>{project.outcome}</p>
          </div>
          <aside className="detail-side">
            <dl>
              <div><dt>Role</dt><dd>{project.role}</dd></div>
              {project.team && <div><dt>Team</dt><dd>{project.team}</dd></div>}
              {project.displayDate && <div><dt>When</dt><dd>{project.displayDate}</dd></div>}
              <div>
                <dt>Stack</dt>
                <dd>
                  <ul className="chips">
                    {project.stack.map((t) => (
                      <li key={t}><Link className="chip chip-link" to={`/projects?tech=${encodeURIComponent(t)}`}>{t}</Link></li>
                    ))}
                  </ul>
                </dd>
              </div>
            </dl>
          </aside>
        </div>

        <nav className="pager" aria-label="More projects">
          {prev ? <Link to={`/projects/${prev.slug}`}><span className="muted small">Newer</span>{prev.title}</Link> : <span />}
          {next ? <Link to={`/projects/${next.slug}`} className="pager-next"><span className="muted small">Older</span>{next.title}</Link> : <span />}
        </nav>
      </div>
    </article>
  );
}
