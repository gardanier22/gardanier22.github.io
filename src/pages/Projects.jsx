import { useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { projects, allTech, allCategories, STATUS } from '../lib/projects.js';
import ProjectCard from '../components/ProjectCard.jsx';

export default function Projects() {
  const [params, setParams] = useSearchParams();
  const tech = params.get('tech') || '';
  const category = params.get('category') || '';

  const set = (key, value) => {
    const next = new URLSearchParams(params);
    value ? next.set(key, value) : next.delete(key);
    setParams(next, { replace: true });
  };

  const list = useMemo(
    () => projects.filter((p) => (!tech || p.stack.includes(tech)) && (!category || p.category === category)),
    [tech, category]
  );

  return (
    <section className="section page-top">
      <div className="container">
        <header className="page-head">
          <p className="eyebrow">Portfolio</p>
          <h1>Projects</h1>
          <p className="lede">
            Personal full-stack builds, BYU’s INTEX competitions and coursework. Every card opens a case study covering the problem, what I built, and what came of it.
          </p>
        </header>

        <div className="filters">
          <div className="filter-row" role="group" aria-label="Filter by category">
            <button type="button" className="filter" aria-pressed={!category} onClick={() => set('category', '')}>All</button>
            {allCategories.map((c) => (
              <button key={c} type="button" className="filter" aria-pressed={category === c} onClick={() => set('category', category === c ? '' : c)}>
                {c}
              </button>
            ))}
          </div>
          <label className="select">
            <span>Technology</span>
            <select id="tech-filter" value={tech} onChange={(e) => set('tech', e.target.value)}>
              <option value="">Any</option>
              {allTech.map((t) => <option key={t} value={t}>{t}</option>)}
            </select>
          </label>
        </div>

        <div className="result-line">
          <span>{list.length} of {projects.length} projects{tech && ` using ${tech}`}</span>
          <span className="legend">
            {Object.entries(STATUS).map(([k, v]) => <span key={k} className={`status status-${k}`} title={v.hint}>{v.label}</span>)}
          </span>
        </div>

        {list.length ? (
          <div className="grid-3">{list.map((p) => <ProjectCard key={p.slug} project={p} />)}</div>
        ) : (
          <div className="empty">
            <p>No projects match those filters.</p>
            <button type="button" className="btn" onClick={() => setParams({}, { replace: true })}>Clear filters</button>
          </div>
        )}
      </div>
    </section>
  );
}
