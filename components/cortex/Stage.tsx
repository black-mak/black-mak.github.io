import type { CSSProperties, ReactNode } from "react";
import { MARK_D } from "../BrandMark";

// ============================================================================
// The artboard. One BLACK-MAK mark moves through five drawings, one per
// output. Every drawing is a separate layer on the same 800 x 600 board, so a
// layer can open and close along the mark's 45 degree edge with one property.
// These are illustrations of each kind of output, not product screenshots.
// ============================================================================

export type Pose = { xPercent: number; yPercent: number; rotation: number; skewX: number; scale: number };

/** Where the mark sits on each drawing. Percentages of the board. */
export const POSES: Pose[] = [
  { xPercent: 0, yPercent: 0, rotation: 0, skewX: 0, scale: 1 },
  { xPercent: -21.875, yPercent: -6, rotation: 0, skewX: 0, scale: 0.56 },
  { xPercent: -18.75, yPercent: -3, rotation: 0, skewX: 0, scale: 0.66 },
  { xPercent: 7.3, yPercent: 0.5, rotation: -18, skewX: 18, scale: 0.42 },
  { xPercent: -18.75, yPercent: 0, rotation: 0, skewX: 0, scale: 0.72 },
];

const css = (p: Pose): CSSProperties => ({
  transform: `translate(${p.xPercent}%, ${p.yPercent}%) rotate(${p.rotation}deg) skewX(${p.skewX}deg) scale(${p.scale})`,
});

const Mark = ({ at, s, fill = "currentColor" }: { at: [number, number]; s: number; fill?: string }) => (
  <path
    d={MARK_D}
    transform={`translate(${at[0] - 77 * s} ${at[1] - 74.5 * s}) scale(${s})`}
    fill={fill}
    fillRule="evenodd"
    clipRule="evenodd"
  />
);
const T = ({ x, y, children, size = 20, end = false }: { x: number; y: number; children: ReactNode; size?: number; end?: boolean }) => (
  <text x={x} y={y} fontSize={size} textAnchor={end ? "end" : undefined} fill="currentColor" stroke="none">
    {children}
  </text>
);

// The mark is 155 x 150 units. At scale 2 it spans x 245 to 555, y 150 to 450.
const X = [246, 262, 330, 362, 378, 422, 488, 555];
const CORNERS: [number, number][] = [
  [246, 150],
  [554, 150],
  [377, 281],
  [421, 281],
  [246, 449],
  [554, 443],
  [362, 449],
  [434, 449],
];
const SHADES = ["#f5f5f1", "#a0a09b", "#55554f", "#17181b"];

const DRAWINGS: ReactNode[] = [
  // Logo grids: axes, both bisectors, tangents, circles, anchor points
  <g key="grids" fill="none" stroke="currentColor">
    <g opacity=".3">
      {X.map((x) => (
        <path key={x} d={`M${x} 40V560`} />
      ))}
      <path d="M90 150H710M90 281H710M90 443H710" />
    </g>
    <g opacity=".62">
      <path d="M136 40 656 560M664 40 144 560" />
      <circle cx="400" cy="300" r="150" />
      <circle cx="400" cy="300" r="216" strokeDasharray="6 6" />
    </g>
    {CORNERS.map(([x, y]) => (
      <rect key={`${x}-${y}`} x={x - 5} y={y - 5} width="10" height="10" fill="#070708" strokeWidth="1.500" />
    ))}
  </g>,
  // Presentations: dark and paper boards, then the same mark getting smaller
  <g key="presentation" stroke="none">
    <rect x="50" y="94" width="350" height="340" fill="#17181b" />
    <rect x="400" y="94" width="350" height="340" fill="#f5f5f1" />
    <Mark at={[575, 264]} s={1.12} fill="#0b0b0c" />
    {[0.52, 0.34, 0.2, 0.11].map((s, i) => (
      <Mark key={s} at={[[100, 200, 275, 330][i], 513]} s={s} />
    ))}
    <path d="M400 478v70M750 478v70M400 513h350" stroke="currentColor" opacity=".4" />
  </g>,
  // Brand guidelines: clear space, colour, type
  <g key="guidelines" fill="none" stroke="currentColor">
    <rect x="90" y="122" width="320" height="320" opacity=".9" />
    <rect x="148" y="180" width="204" height="204" strokeDasharray="6 6" opacity=".7" />
    <path d="M90 122l58 58M410 122l-58 58M90 442l58-58M410 442l-58-58" opacity=".4" />
    {SHADES.map((c, i) => (
      <rect key={c} x={460 + i * 66} y="122" width="66" height="112" fill={c} stroke="#55554f" />
    ))}
    <T x={458} y={344} size={92}>
      Aa
    </T>
    <T x={724} y={344} size={92} end>
      أب
    </T>
    <path d="M460 388h264M460 414h210M460 440h236" opacity=".45" strokeWidth="3" />
  </g>,
  // Mockups: the mark on a card, the card on a card
  <g key="mockups" stroke="none">
    <g transform="translate(400 300) rotate(-18) skewX(18)">
      <rect x="-236" y="-176" width="380" height="226" fill="#f5f5f1" />
      <Mark at={[-176, -124]} s={0.42} fill="#0b0b0c" />
      <path d="M-206 -4h120M-206 14h84" stroke="#0b0b0c" strokeWidth="4" />
      <rect x="-134" y="-80" width="380" height="226" fill="#070708" opacity=".5" />
      <rect x="-142" y="-92" width="380" height="226" fill="#232428" />
    </g>
  </g>,
  // Print-safe exports: trim, bleed, crop marks, and the files that leave
  <g key="export" fill="none" stroke="currentColor">
    <rect x="100" y="150" width="300" height="300" strokeWidth="1.500" />
    <rect x="86" y="136" width="328" height="328" strokeDasharray="6 6" opacity=".55" />
    <path d="M100 116V84M400 116V84M100 484v32M400 484v32M66 150H34M66 450H34M434 150h32M434 450h32" />
    <circle cx="250" cy="100" r="11" />
    <path d="M250 82v36M232 100h36" />
    {["AI", "EPS", "SVG", "PDF", "PNG24", "WebP"].map((f, i) => (
      <g key={f} transform={`translate(${520 + (i % 2) * 118} ${150 + Math.floor(i / 2) * 104})`}>
        <path d="M0 0h76l24 24v68H0z" opacity=".9" />
        <T x={12} y={78} size={f.length > 4 ? 24 : 26}>
          {f}
        </T>
      </g>
    ))}
  </g>,
];

/**
 * `at` is the drawing on show. When `scrubbed`, GSAP owns every transform and
 * clip-path and this component only renders the layers.
 */
export default function Stage({ at, scrubbed = false, single = false }: { at: number; scrubbed?: boolean; single?: boolean }) {
  return (
    <div dir="ltr" className="cx-stage relative aspect-[4/3] w-full overflow-hidden border border-line bg-surface text-ink" aria-hidden="true">
      {DRAWINGS.map((d, i) =>
        single && i !== at ? null : (
          <svg key={i} viewBox="0 0 800 600" data-layer={i} data-on={scrubbed || i === at ? "" : undefined} className="cx-layer latin absolute inset-0 h-full w-full">
            {d}
          </svg>
        )
      )}
      <svg viewBox="0 0 800 600" data-mark="" className="cx-mark absolute origin-center inset-0 h-full w-full" style={scrubbed ? undefined : css(POSES[at])}>
        <Mark at={[400, 300]} s={2} fill="#f5f5f1" />
      </svg>
    </div>
  );
}
