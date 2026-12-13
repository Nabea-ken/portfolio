import { projects, type Project } from "../data/content";

function ProjectBlock({ project, compact = false }: { project: Project; compact?: boolean }) {
  return (
    <article className={`project${compact ? " project--compact" : ""}`}>
      {project.image ? (
        <div className="project__media">
          <img
            className="project__image"
            src={project.image}
            alt={project.imageAlt ?? `${project.name} screenshot`}
            loading="lazy"
            width={1200}
            height={675}
          />
        </div>
      ) : null}

      <div className="project__header">
        <h3 className="project__name">{project.name}</h3>
        {project.status === "wip" ? (
          <p className="project__status">In progress</p>
        ) : null}
        {project.status === "live" ? (
          <p className="project__status">Live</p>
        ) : null}
      </div>

      <p className="project__tagline">{project.tagline}</p>
      <p className="project__meta">
        {project.urlLabel ? `${project.urlLabel} · ` : ""}
        {project.meta}
      </p>

      {(project.url || project.repoUrl) && (
        <p className="project__actions">
          {project.url ? (
            <a
              className="project__action"
              href={project.url}
              target="_blank"
              rel="noreferrer"
            >
              Visit site ↗
            </a>
          ) : null}
          {project.repoUrl ? (
            <a
              className="project__action"
              href={project.repoUrl}
              target="_blank"
              rel="noreferrer"
            >
              View code
            </a>
          ) : null}
        </p>
      )}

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
