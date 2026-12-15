const base = {
  width: 16,
  height: 16,
  viewBox: "0 0 16 16",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.5,
  strokeLinecap: "round",
  strokeLinejoin: "round",
  "aria-hidden": true,
  focusable: false,
};

export const ArrowUpRight = (props) => (
  <svg {...base} {...props}>
    <path d="M4.5 11.5l7-7M5.5 4.5h6v6" />
  </svg>
);

export const ArrowDown = (props) => (
  <svg {...base} {...props}>
    <path d="M8 3v10M3.5 8.5L8 13l4.5-4.5" />
  </svg>
);

export const Pin = (props) => (
  <svg {...base} {...props}>
    <path d="M8 14.2s4.5-3.9 4.5-7.4a4.5 4.5 0 10-9 0c0 3.5 4.5 7.4 4.5 7.4z" />
    <circle cx="8" cy="6.8" r="1.6" />
  </svg>
);
