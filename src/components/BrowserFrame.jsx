import LivePreview from "./LivePreview.jsx";
import PreviewPanel from "./PreviewPanel.jsx";

/**
 * A browser-style window presenting a project.
 * Priority: screenshot (if set in the config) → live embedded site → typographic panel.
 */
export default function BrowserFrame({ project, index }) {
  const { name, url, screenshot, livePreview } = project;
  const host = new URL(url).host;

  let body;
  if (screenshot) {
    body = (
      <img
        className="browser__img"
        src={screenshot}
        alt={`Screenshot of ${name}`}
        loading="lazy"
        decoding="async"
      />
    );
  } else if (livePreview !== false) {
    body = <LivePreview project={project} index={index} />;
  } else {
    body = <PreviewPanel project={project} index={index} />;
  }

  return (
    <div className="browser">
      <div className="browser__bar" aria-hidden="true">
        <span className="browser__dots">
          <i />
          <i />
          <i />
        </span>
        <span className="browser__url">{host}</span>
        <span className="browser__live">
          <i />
          Live
        </span>
      </div>

      <div className="browser__body">
        {body}
        <span className="browser__visit" aria-hidden="true">
          Open live site ↗
        </span>
      </div>
    </div>
  );
}
