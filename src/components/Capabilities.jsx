import { site } from "../config/site.js";
import Reveal from "./Reveal.jsx";

/** Technologies (skills) and services, as two oversized, quiet lists on blue. */
export default function Capabilities() {
  return (
    <section className="section section--blue has-grid" aria-label="Technologies and services">
      <div className="container">
        <Reveal className="cap-row">
          <div className="cap-row__head">
            <p className="eyebrow">[03] Stack</p>
            <h2 className="cap-title" id="technologies-title">
              Technologies
            </h2>
            <p className="cap-note">Tools and skills I work with.</p>
          </div>
          <ul className="stack" aria-labelledby="technologies-title">
            {site.technologies.map((tech) => (
              <li key={tech}>{tech}</li>
            ))}
          </ul>
        </Reveal>

        <Reveal className="cap-row" delay={80}>
          <div className="cap-row__head">
            <h2 className="cap-title" id="services-title">
              Services
            </h2>
            <p className="cap-note">What I can help with.</p>
          </div>
          <ol className="services" aria-labelledby="services-title">
            {site.services.map((service, i) => (
              <li key={service}>
                <span className="mono" aria-hidden="true">
                  {String(i + 1).padStart(2, "0")}
                </span>
                {service}
              </li>
            ))}
          </ol>
        </Reveal>
      </div>
    </section>
  );
}
