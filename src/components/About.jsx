import { site } from "../config/site.js";
import Reveal from "./Reveal.jsx";
import { highlight } from "./Splat.jsx";

export default function About() {
  const { headline, highlight: word, paragraphs } = site.about;

  return (
    <section id="about" className="section section--paper section--ruled" aria-labelledby="about-title">
      <div className="container">
        <Reveal>
          <p className="eyebrow">[02] About</p>
          <h2 id="about-title" className="display-md">
            {highlight(headline, word, 9)}
          </h2>
        </Reveal>

        <div className="about">
          <Reveal className="about__facts" delay={80}>
            <dl className="facts">
              <div>
                <dt>Based in</dt>
                <dd>{site.location}</dd>
              </div>
              <div>
                <dt>Focus</dt>
                <dd>Websites and web applications</dd>
              </div>
              <div>
                <dt>Status</dt>
                <dd>{site.availability}</dd>
              </div>
            </dl>
          </Reveal>

          <Reveal className="about__body" delay={160}>
            {paragraphs.map((text) => (
              <p key={text}>{text}</p>
            ))}
          </Reveal>
        </div>
      </div>
    </section>
  );
}
