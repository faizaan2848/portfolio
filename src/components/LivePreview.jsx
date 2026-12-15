import { useEffect, useState } from "react";
import { useInView } from "../hooks/useInView.js";
import PreviewPanel from "./PreviewPanel.jsx";

// The site is rendered at a desktop width, then scaled down to fit the frame.
const VIEW_W = 1280;
const VIEW_H = 800;

/**
 * Shows the real, running project inside the browser frame.
 * The iframe only loads once the frame nears the viewport, so the page itself
 * stays fast. Until the site responds (free hosts can be slow to wake), a
 * typographic panel is shown underneath.
 */
export default function LivePreview({ project, index }) {
  const [ref, inView] = useInView({ threshold: 0, rootMargin: "300px 0px" });
  const [scale, setScale] = useState(0.5);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node || typeof ResizeObserver === "undefined") return;
    const update = () => setScale(node.clientWidth / VIEW_W);
    update();
    const observer = new ResizeObserver(update);
    observer.observe(node);
    return () => observer.disconnect();
  }, [ref]);

  return (
    <div ref={ref} className="live">
      <PreviewPanel project={project} index={index} loading={!loaded} />
      {inView && (
        <iframe
          className={`live__frame${loaded ? " is-loaded" : ""}`}
          src={project.url}
          title={`Live preview of ${project.name}`}
          width={VIEW_W}
          height={VIEW_H}
          style={{ transform: `scale(${scale})` }}
          loading="lazy"
          tabIndex={-1}
          sandbox="allow-scripts allow-same-origin"
          referrerPolicy="no-referrer"
          onLoad={() => setLoaded(true)}
        />
      )}
    </div>
  );
}
