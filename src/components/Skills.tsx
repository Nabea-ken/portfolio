import { skills } from "../data/content";

export function Skills() {
  return (
    <section className="section" id="skills">
      <div className="container reveal">
        <p className="section__eyebrow">Toolkit</p>
        <h2 className="section__title">Skills</h2>
        <div className="skills">
          {skills.map((skill) => (
            <div className="skill" key={skill.label}>
              <div className="skill__label">{skill.label}</div>
              <p className="skill__value">{skill.value}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
