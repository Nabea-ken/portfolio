import { experience } from "../data/content";

export function Experience() {
  return (
    <section className="section" id="experience">
      <div className="container">
        <div className="reveal">
          <p className="section__eyebrow">Career</p>
          <h2 className="section__title">Experience</h2>
        </div>
        <div className="jobs">
          {experience.map((job) => (
            <article className="job reveal" key={job.title + job.meta}>
              <h3 className="job__title">{job.title}</h3>
              <p className="job__org">{job.org}</p>
              <p className="job__meta">{job.meta}</p>
              <ul className="job__bullets">
                {job.bullets.map((bullet) => (
                  <li key={bullet}>{bullet}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
