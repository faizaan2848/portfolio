import { site } from "../config/site.js";
import Button from "./Button.jsx";
import { Pin } from "./Icons.jsx";
import Splat, { Paint } from "./Splat.jsx";

export default function Hero() {
  return (
    <section id="home" className="hero has-grid" aria-labelledby="hero-title">
      {/* Decorative paint: a small flick near the top, a large splat landing on the seam below. */}
      <Splat seed={11} drops={9} className="hero__splat hero__splat--sm splash" style={{ "--d": "700ms" }} />
      <Splat seed={7} drops={10} className="hero__splat hero__splat--lg splash" style={{ "--d": "450ms" }} />

      <div className="container hero__inner">
        <p className="mono hero__kicker rise" style={{ "--d": "0ms" }}>
          <Pin />
          {site.location}
          <span className="hero__sep" aria-hidden="true" />
          Portfolio {new Date().getFullYear()}
        </p>

        <h1 id="hero-title" className="display rise" style={{ "--d": "80ms" }}>
          Building <Paint seed={5}>thoughtful</Paint> digital experiences for the modern web.
        </h1>

        <div className="hero__foot">
          <p className="lede rise" style={{ "--d": "220ms" }}>
            I'm Faizaan, an independent web developer focused on creating modern websites, useful
            web applications and clean digital experiences for businesses.
          </p>

          <div className="btn-row rise" style={{ "--d": "320ms" }}>
            <Button href="#work" icon="arrow-down">
              Explore my work
            </Button>
            <Button href="#contact" variant="outline-light">
              Get in touch
            </Button>
          </div>
        </div>

        <dl className="hud rise" style={{ "--d": "420ms" }}>
          <div>
            <dt>Location</dt>
            <dd>{site.location}</dd>
            <dd className="hud__sub">{site.coordinates}</dd>
          </div>
          <div>
            <dt>Role</dt>
            <dd>{site.role}</dd>
          </div>
          <div>
            <dt>Status</dt>
            <dd>{site.availability}</dd>
          </div>
        </dl>
      </div>
    </section>
  );
}
