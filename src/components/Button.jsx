import { ArrowUpRight, ArrowDown } from "./Icons.jsx";

/**
 * Link styled as a button.
 *  - variant: "yellow" | "ink" | "outline-light" | "outline-ink"
 *  - external: opens in a new tab with safe rel attributes
 *  - icon: "arrow-up-right" | "arrow-down" | undefined
 */
export default function Button({
  href,
  variant = "yellow",
  external = false,
  icon,
  children,
  ...rest
}) {
  const Icon = icon === "arrow-up-right" ? ArrowUpRight : icon === "arrow-down" ? ArrowDown : null;

  return (
    <a
      href={href}
      className={`btn btn--${variant}`}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      {...rest}
    >
      <span>{children}</span>
      {Icon && <Icon className="btn__icon" />}
      {external && <span className="sr-only"> (opens in a new tab)</span>}
    </a>
  );
}
