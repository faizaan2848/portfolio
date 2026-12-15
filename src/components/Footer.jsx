import { site, emailHref } from "../config/site.js";

/** A link that only becomes clickable once its URL has been set in the config. */
function FooterLink({ href, external, children }) {
  if (!href) {
    return (
      <span className="footer__unset" title="Link coming soon">
        {children}
      </span>
    );
  }
  return (
    <a href={href} {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
      {children}
    </a>
  );
}

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <p className="footer__wordmark">{site.name.toUpperCase()}</p>

        <div className="footer__inner">
          <div>
            <p className="footer__meta">{site.role}</p>
            <p className="footer__meta">{site.location}</p>
          </div>

          <nav aria-label="Social and contact">
            <ul className="footer__links">
              <li>
                <FooterLink href={site.social.github} external>
                  GitHub
                </FooterLink>
              </li>
              <li>
                <FooterLink href={site.social.linkedin} external>
                  LinkedIn
                </FooterLink>
              </li>
               <li>
                <FooterLink href={site.social.discord} external>
                  Discord
                </FooterLink>
              </li>
              <li>
                <FooterLink href={emailHref()}>Email</FooterLink>
              </li>
            </ul>
          </nav>
        </div>

        <div className="footer__legal">
          <p>
            © {new Date().getFullYear()} {site.name}
          </p>
          <a href="#home">Back to top ↑</a>
        </div>
      </div>
    </footer>
  );
}
