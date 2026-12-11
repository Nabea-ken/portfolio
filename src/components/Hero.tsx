import { hero, site } from "../data/content";

export function Hero() {
  return (
    <section className="hero" id="top" aria-label="Introduction">
      <div className="container hero__inner">
        <h1 className="hero__brand">{site.name}</h1>
        <p className="hero__meta">
          <span>{site.title}</span>
          <span>{site.location}</span>
        </p>
        <p className="hero__headline">{hero.headline}</p>
        <p className="hero__pitch">{hero.pitch}</p>
        <div className="hero__ctas">
          {hero.ctas.map((cta) => (
            <a
              key={cta.label}
              className={`btn btn--${cta.kind}`}
              href={cta.href}
              {...(cta.download ? { download: true } : {})}
            >
              {cta.label}
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
