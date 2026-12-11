import { certificationGroups } from "../data/content";

export function Certifications() {
  return (
    <section className="section" id="certs">
      <div className="container reveal">
        <p className="section__eyebrow">Credentials</p>
        <h2 className="section__title">Certifications</h2>
        <div className="certs">
          {certificationGroups.map((group) => (
            <article className="cert-group" key={group.org + group.year}>
              <h3 className="cert-group__heading">
                {group.org}
                <span className="cert-group__year"> · {group.year}</span>
              </h3>
              <ul className="cert-group__list">
                {group.items.map((item) => (
                  <li key={item.title}>
                    {item.href ? (
                      <a href={item.href} target="_blank" rel="noreferrer">
                        {item.title}
                      </a>
                    ) : (
                      item.title
                    )}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
