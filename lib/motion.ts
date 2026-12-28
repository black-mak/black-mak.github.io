// ============================================================================
// BLACK-MAK motion tokens. One file, byte-identical in the portfolio and the
// CV. Every duration, curve, spring and stagger on both sites comes from here:
//   - CSS reads them as custom properties (see motionCss, injected in layout)
//   - Tailwind maps duration-* and ease-* onto the same properties
//   - Framer Motion and GSAP import the numbers directly
// Change a value here and both libraries and all stylesheets follow.
// ============================================================================

/** Seconds. */
export const DUR = {
  instant: 0.12, // press feedback, colour ticks
  quick: 0.26, // hover, toggles, small UI
  base: 0.6, // panels, content fades
  slow: 0.95, // content travel, headline lines
  cinema: 1.3, // media cuts, scroll glides
} as const;

/** Cubic beziers. `out` is the house curve: fast off the mark, long settle. */
export const EASE = {
  out: [0.16, 1, 0.3, 1],
  inOut: [0.76, 0, 0.24, 1],
  soft: [0.33, 0, 0.2, 1],
} as const;

/** Springs. Damped enough to land once, never to wobble. */
export const SPRING = {
  hover: { stiffness: 210, damping: 24, mass: 0.9 },
  magnet: { stiffness: 170, damping: 15, mass: 0.6 },
  cursor: { stiffness: 480, damping: 40, mass: 0.5 },
} as const;

/** Seconds between siblings. */
export const STAGGER = { item: 0.06, line: 0.09 } as const;

/** Pixels of travel for a reveal. */
export const TRAVEL = { s: 10, m: 30, l: 64 } as const;

/** Smooth scrolling. */
export const SCROLL = {
  lerp: 0.105,
  headerOffset: 88,
  handover: 0.5, // share of a pinned chapter spent changing to the next one
} as const;

/** Tilt and magnet reach. Degrees and a fraction of the pointer offset. */
export const REACH = { tilt: 5, magnet: 0.22 } as const;

export const bezier = (e: readonly number[]) => `cubic-bezier(${e.join(",")})`;

/** Lenis and scrollTo take a function rather than a bezier. */
export const easeOutExpo = (t: number) => (t >= 1 ? 1 : 1 - Math.pow(2, -10 * t));

type Spring = { stiffness: number; damping: number; mass: number };

/** Solves a spring into a CSS linear() curve, so CSS and Framer share it. */
export function springCurve({ stiffness, damping, mass }: Spring) {
  const w0 = Math.sqrt(stiffness / mass);
  const z = damping / (2 * Math.sqrt(stiffness * mass));
  const at = (t: number) => {
    if (z < 1) {
      const wd = w0 * Math.sqrt(1 - z * z);
      return 1 - Math.exp(-z * w0 * t) * (Math.cos(wd * t) + ((z * w0) / wd) * Math.sin(wd * t));
    }
    return 1 - Math.exp(-w0 * t) * (1 + w0 * t);
  };
  const duration = Math.min(1.2, 6.2 / (Math.min(z, 1) * w0));
  const steps = 24;
  const points = Array.from({ length: steps + 1 }, (_, i) =>
    i === steps ? "1" : String(Math.round(at((duration * i) / steps) * 1000) / 1000)
  );
  return { duration: Math.round(duration * 100) / 100, ease: `linear(${points.join(",")})` };
}

const hover = springCurve(SPRING.hover);
const magnet = springCurve(SPRING.magnet);

/** The custom properties every stylesheet reads. */
export const motionCss = `:root{${[
  ...Object.entries(DUR).map(([k, v]) => `--dur-${k}:${v}s`),
  `--ease-out:${bezier(EASE.out)}`,
  `--ease-in-out:${bezier(EASE.inOut)}`,
  `--ease-soft:${bezier(EASE.soft)}`,
  `--spring-hover:${hover.ease}`,
  `--dur-spring-hover:${hover.duration}s`,
  `--spring-magnet:${magnet.ease}`,
  `--dur-spring-magnet:${magnet.duration}s`,
  `--stagger-item:${STAGGER.item}s`,
  `--stagger-line:${STAGGER.line}s`,
  ...Object.entries(TRAVEL).map(([k, v]) => `--travel-${k}:${v}px`),
].join(";")}}`;
