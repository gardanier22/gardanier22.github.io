import { Link } from 'react-router-dom';
import ProjectCover from './ProjectCover.jsx';
import StatusBadge from './StatusBadge.jsx';

export default function ProjectCard({ project, featured = false }) {
  return (
    <article className={`card project-card ${featured ? 'is-featured' : ''}`}>
      <Link to={`/projects/${project.slug}`} className="card-link" aria-label={`${project.title}: read more`}>
        <ProjectCover project={project} />
      </Link>
      <div className="card-body">
        <div className="card-meta">
          <span>{project.category}</span>
          {project.displayDate && <span>{project.displayDate}</span>}
        </div>
        <h3>
          <Link to={`/projects/${project.slug}`}>{project.title}</Link>
        </h3>
        <p>{featured ? project.summary : project.tagline}</p>
        <ul className="chips" aria-label="Tech stack">
          {project.stack.slice(0, featured ? 7 : 4).map((t) => (
            <li key={t} className="chip">{t}</li>
          ))}
        </ul>
        <div className="card-foot">
          <StatusBadge status={project.status} />
          <Link to={`/projects/${project.slug}`} className="more">Case study →</Link>
        </div>
      </div>
    </article>
  );
}
