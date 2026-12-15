import { site } from "../config/site.js";
import SectionHeading from "./SectionHeading.jsx";
import ProjectCard from "./ProjectCard.jsx";
import Reveal from "./Reveal.jsx";

export default function Work() {
  return (
    <section id="work" className="section section--paper" aria-labelledby="work-title">
      <div className="container">
        <Reveal>
          <SectionHeading id="work-title" eyebrow="[01] Selected work" title="Selected work">
            Two personal projects, live on the web.
          </SectionHeading>
        </Reveal>

        {site.projects.map((project, i) => (
          <ProjectCard key={project.id} project={project} index={i} />
        ))}
      </div>
    </section>
  );
}
