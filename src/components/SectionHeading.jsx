/** Mono eyebrow + oversized heading, used at the top of a section. */
export default function SectionHeading({ id, eyebrow, title, children }) {
  return (
    <header className="section-heading">
      {eyebrow && <p className="eyebrow">{eyebrow}</p>}
      <h2 id={id} className="display-md">
        {title}
      </h2>
      {children && <p className="section-heading__sub">{children}</p>}
    </header>
  );
}
