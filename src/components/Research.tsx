import { useState } from 'react';
import { categories, type Project } from '../data/profile';

export default function Research({ projects }: { projects: Project[] }) {
  const [active, setActive] = useState<(typeof categories)[number]>('All');
  const filtered = projects.filter(project => active === 'All' || project.categories.includes(active));

  return (
    <>
      <div className="filters" role="group" aria-label="Filter research">
        {categories.map(category => (
          <button type="button" key={category} aria-pressed={active === category} onClick={() => setActive(category)}>
            {category}
          </button>
        ))}
      </div>
      <p className="sr-only" role="status">{filtered.length} projects</p>
      <div className="project-grid">
        {filtered.map(project => (
          <article className="project" key={project.title}>
            <p className="meta">{project.context}</p>
            <h3>{project.title}</h3>
            <p>{project.summary}</p>
            <details>
              <summary>View Abstract &amp; Methods</summary>
              <div className="drawer">
                <h4>Abstract</h4><p>{project.abstract}</p>
                <h4>Methods</h4><p>{project.methods}</p>
                {project.link && <a href={project.link.url}>{project.link.label}</a>}
              </div>
            </details>
          </article>
        ))}
      </div>
    </>
  );
}
