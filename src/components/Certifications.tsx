import { certifications } from "../data/content";

export function Certifications() {
  return (
    <section className="section" id="certs">
      <div className="container reveal">
        <p className="section__eyebrow">Credentials</p>
        <h2 className="section__title">Certifications</h2>
        <div className="certs">
          {certifications.map((cert) => (
            <article className="cert" key={cert.title}>
              <h3 className="cert__title">
                {cert.href ? (
                  <a href={cert.href} target="_blank" rel="noreferrer">
                    {cert.title}
                  </a>
                ) : (
                  cert.title
                )}
              </h3>
              <p className="cert__meta">
                {cert.org} · {cert.year}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
