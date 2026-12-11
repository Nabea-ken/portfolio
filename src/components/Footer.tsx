import { site } from "../data/content";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container footer__inner">
        <p>
          © {year} {site.fullName}
        </p>
        <p>
          <a href={site.github} target="_blank" rel="noreferrer">
            GitHub
          </a>
          {" · "}
          <a href={site.linkedin} target="_blank" rel="noreferrer">
            LinkedIn
          </a>
        </p>
      </div>
    </footer>
  );
}
