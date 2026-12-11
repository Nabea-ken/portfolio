import { projects, type Project } from "../data/content";

function ProjectBlock({ project, compact = false }: { project: Project; compact?: boolean }) {
  return (
    <article className={`project${compact ? " project--compact" : ""}`}>
      <h3 className="project__name">
        {project.url ? (
          <a
            className="project__link"
            href={project.url}
            target="_blank"
            rel="noreferrer"
          >
            {project.name}
          </a>
        ) : (
          project.name
        )}
      </h3>
      <p className="project__tagline">{project.tagline}</p>
      <p className="project__meta">
        {project.urlLabel ? `${project.urlLabel} · ` : ""}
        {project.meta}
      </p>
      <ul className="project__stack" aria-label="Tech stack">
        {project.stack.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
      <ul className="project__bullets">
        {project.bullets.map((bullet) => (
          <li key={bullet}>{bullet}</li>
        ))}
      </ul>
    </article>
  );
}

export function Projects() {
  const featured = projects.filter((p) => p.featured);
  const secondary = projects.filter((p) => !p.featured);

  return (
    <section className="section" id="projects">
      <div className="container">
        <div className="reveal">
          <p className="section__eyebrow">Selected work</p>
          <h2 className="section__title">Projects</h2>
        </div>

        <div className="projects__featured">
          {featured.map((project) => (
            <div className="reveal" key={project.name}>
              <ProjectBlock project={project} />
            </div>
          ))}
        </div>

        <div className="projects__secondary reveal">
          <h3 className="projects__secondary-title">Also building</h3>
          <div className="projects__secondary-list">
            {secondary.map((project) => (
              <ProjectBlock key={project.name} project={project} compact />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
