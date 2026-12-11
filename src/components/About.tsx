import { about } from "../data/content";

export function About() {
  return (
    <section className="section" id="about">
      <div className="container reveal">
        <p className="section__eyebrow">Profile</p>
        <h2 className="section__title">{about.title}</h2>
        <div className="about__grid">
          {about.body.map((paragraph) => (
            <p key={paragraph.slice(0, 32)}>{paragraph}</p>
          ))}
        </div>
      </div>
    </section>
  );
}
