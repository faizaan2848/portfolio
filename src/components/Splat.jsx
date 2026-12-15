import { useMemo } from "react";

/* Seeded random numbers so every splat has a stable, hand-flicked shape. */
function rng(seed) {
  let a = (seed * 9973 + 17) >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const VARIANTS = {
  // A full paint splat with long tendrils and flung droplets.
  splat: {
    view: "-100 -100 200 200", base: 46, sy: 1, rr: [0.7, 1.15], nb: 0.82,
    spike: [1.45, 2.0], spikes: [4, 6], dist: [1.25, 1.8],
  },
  // A flatter swipe, stretched behind a word like a highlighter made of paint.
  // It stays full (rr is tight, no dips next to spikes) so the word is always
  // sitting on yellow, and is squashed vertically (sy) to stay on its own line.
  swipe: {
    view: "-56 -50 112 100", base: 56, sy: 0.84, rr: [0.92, 1.06], nb: 1, sq: 3.4,
    spike: [1.0, 1.08], spikes: [3, 4], dist: [1.15, 1.45],
  },
};

function build(seed, drops, variant) {
  const cfg = VARIANTS[variant];
  const rand = rng(seed);
  const N = 16;
  const base = cfg.base;
  const f = (n) => n.toFixed(1);

  const radii = Array.from({ length: N }, () => base * (cfg.rr[0] + rand() * (cfg.rr[1] - cfg.rr[0])));
  const spikeCount = cfg.spikes[0] + Math.floor(rand() * (cfg.spikes[1] - cfg.spikes[0] + 1));
  for (let s = 0; s < spikeCount; s++) {
    const i = Math.floor(rand() * N);
    radii[i] = base * (cfg.spike[0] + rand() * (cfg.spike[1] - cfg.spike[0]));
    radii[(i + 1) % N] *= cfg.nb;
    radii[(i + N - 1) % N] *= cfg.nb;
  }

  const pts = radii.map((r, i) => {
    const a = (i / N) * Math.PI * 2 + (rand() - 0.5) * 0.12;
    const c = Math.cos(a);
    const s = Math.sin(a);
    if (cfg.sq) {
      // Superellipse: fills the corners of the word's box instead of leaving them bare.
      const e = 2 / cfg.sq;
      return [Math.sign(c) * Math.abs(c) ** e * r, Math.sign(s) * Math.abs(s) ** e * r * cfg.sy];
    }
    return [c * r, s * r * cfg.sy];
  });

  // Closed Catmull-Rom spline converted to cubic Béziers, for soft organic edges.
  let d = `M${f(pts[0][0])} ${f(pts[0][1])}`;
  for (let i = 0; i < N; i++) {
    const p0 = pts[(i + N - 1) % N];
    const p1 = pts[i];
    const p2 = pts[(i + 1) % N];
    const p3 = pts[(i + 2) % N];
    const c1 = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6];
    const c2 = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6];
    d += `C${f(c1[0])} ${f(c1[1])} ${f(c2[0])} ${f(c2[1])} ${f(p2[0])} ${f(p2[1])}`;
  }
  d += "Z";

  const dots = Array.from({ length: drops }, () => {
    const a = rand() * Math.PI * 2;
    const dist = base * (cfg.dist[0] + rand() * (cfg.dist[1] - cfg.dist[0]));
    const size = 2.5 + rand() * 7;
    const long = rand() > 0.55;
    return {
      cx: Math.cos(a) * dist,
      cy: Math.sin(a) * dist * cfg.sy,
      rx: long ? size * 1.9 : size,
      ry: size,
      rot: (a * 180) / Math.PI,
    };
  });

  return { d, dots, view: cfg.view };
}

/** Decorative paint splat. Colour comes from CSS (`color`), shape from `seed`. */
export default function Splat({ seed = 1, drops = 8, variant = "splat", className = "", style }) {
  const { d, dots, view } = useMemo(() => build(seed, drops, variant), [seed, drops, variant]);

  return (
    <svg
      className={className}
      style={style}
      viewBox={view}
      preserveAspectRatio={variant === "swipe" ? "none" : "xMidYMid meet"}
      overflow="visible"
      aria-hidden="true"
      focusable="false"
    >
      <path d={d} fill="currentColor" />
      {dots.map((dot, i) => (
        <ellipse
          key={i}
          cx={dot.cx.toFixed(1)}
          cy={dot.cy.toFixed(1)}
          rx={dot.rx.toFixed(1)}
          ry={dot.ry.toFixed(1)}
          transform={`rotate(${dot.rot.toFixed(0)} ${dot.cx.toFixed(1)} ${dot.cy.toFixed(1)})`}
          fill="currentColor"
        />
      ))}
    </svg>
  );
}

/** Wraps a word so it sits on a yellow paint swipe. */
export function Paint({ children, seed = 3, drops = 4 }) {
  return (
    <span className="paint">
      <Splat seed={seed} drops={drops} variant="swipe" className="paint__splat" />
      <span className="paint__text">{children}</span>
    </span>
  );
}

/** Renders `text`, putting `word` on a paint swipe (if it appears in the text). */
export function highlight(text, word, seed) {
  const i = word ? text.indexOf(word) : -1;
  if (i === -1) return text;
  return (
    <>
      {text.slice(0, i)}
      <Paint seed={seed}>{word}</Paint>
      {text.slice(i + word.length)}
    </>
  );
}
