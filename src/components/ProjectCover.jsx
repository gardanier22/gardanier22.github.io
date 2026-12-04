import { asset } from '../lib/projects.js';

// Shows the first screenshot if there is one; otherwise a generated
// "spec sheet" cover in the project's accent hue, so cards never look empty.
export default function ProjectCover({ project, large = false }) {
  const img = project.images?.[0];
  if (img) {
    return (
      <div className={`cover has-image ${large ? 'cover-lg' : ''}`}>
        <img src={asset(img)} alt={`${project.title} screenshot`} loading="lazy" />
      </div>
    );
  }
  return (
    <div className={`cover ${large ? 'cover-lg' : ''}`} style={{ '--hue': project.accent ?? 220 }} aria-hidden="true">
      <div className="cover-grid" />
      <div className="cover-body">
        <span className="cover-path">~/projects/{project.slug}</span>
        <span className="cover-title">{project.title}</span>
        <span className="cover-stack">{project.stack.slice(0, 4).join('  ·  ')}</span>
      </div>
    </div>
  );
}
