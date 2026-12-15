/** Typographic stand-in shown behind (or instead of) a live preview. */
export default function PreviewPanel({ project, index, loading = false }) {
  const { name, category, url } = project;
  const host = new URL(url).host;
  const tone = index % 2 === 0 ? "blue" : "navy";

  return (
    <div className={`preview preview--${tone}`} aria-hidden="true">
      <div className="preview__top">
        <span>[{String(index + 1).padStart(2, "0")}]</span>
        <span>Personal project</span>
      </div>
      <p className="preview__name">{name}</p>
      <div className="preview__bottom">
        <span>{category}</span>
        <span className="preview__host">
          {loading && <i className="preview__pulse" />}
          {loading ? "Loading live preview" : host}
        </span>
      </div>
    </div>
  );
}
