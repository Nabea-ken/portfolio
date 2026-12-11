import { site } from "../data/content";

export function Contact() {
  return (
    <section className="section contact" id="contact">
      <div className="container reveal">
        <p className="section__eyebrow">Get in touch</p>
        <h2 className="section__title">Contact</h2>
        <p className="contact__lead">
          Open to software development roles and freelance web projects. Based in Nairobi (UTC+3).
        </p>
        <a className="btn btn--contact" href={`mailto:${site.email}`}>
          Email Ken
        </a>
        <ul className="contact__list">
          <li>
            <span className="contact__label">Email</span>
            <a href={`mailto:${site.email}`}>{site.email}</a>
          </li>
          <li>
            <span className="contact__label">Phone</span>
            <a href={site.phoneHref}>{site.phone}</a>
          </li>
          <li>
            <span className="contact__label">LinkedIn</span>
            <a href={site.linkedin} target="_blank" rel="noreferrer">
              {site.linkedinLabel}
            </a>
          </li>
          <li>
            <span className="contact__label">GitHub</span>
            <a href={site.github} target="_blank" rel="noreferrer">
              {site.githubLabel}
            </a>
          </li>
          <li>
            <span className="contact__label">CV</span>
            <a href={site.cvPath} download>
              {site.cvLabel}
            </a>
          </li>
        </ul>
      </div>
    </section>
  );
}
