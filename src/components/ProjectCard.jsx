import BrowserFrame from "./BrowserFrame.jsx";
import Button from "./Button.jsx";
import Reveal from "./Reveal.jsx";

export default function ProjectCard({ project, index }) {
  const { id, name, url, category, description } = project;

  return (
    <Reveal as="article" className="project" aria-labelledby={`${id}-title`}>
      <div className="project__head">
        <span>[{String(index + 1).padStart(2, "0")}]</span>
        <span className="tag">Personal project</span>
        <span className="project__category">{category}</span>
      </div>

      <h3 id={`${id}-title`} className="project__title">
        {name}
      </h3>

      {/* The frame is a click target for mouse users; the button below is the
          accessible link, so this duplicate is hidden from assistive tech. */}
      <a
        href={url}
        className="project__frame-link"
        target="_blank"
        rel="noopener noreferrer"
        tabIndex={-1}
        aria-hidden="true"
      >
        <BrowserFrame project={project} index={index} />
      </a>

      <div className="project__foot">
        <p className="project__desc">{description}</p>
        <Button href={url} external icon="arrow-up-right" variant="ink">
          View Live Project
        </Button>
      </div>
    </Reveal>
  );
}
