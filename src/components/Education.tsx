import { education } from "../data/content";

export function Education() {
  return (
    <section className="section" id="education">
      <div className="container reveal">
        <p className="section__eyebrow">Study</p>
        <h2 className="section__title">Education</h2>
        <div className="edu">
          <h3 className="edu__degree">{education.degree}</h3>
          <p className="edu__school">{education.school}</p>
          <p className="edu__years">{education.years}</p>
          <p className="edu__detail">{education.detail}</p>
        </div>
      </div>
    </section>
  );
}
