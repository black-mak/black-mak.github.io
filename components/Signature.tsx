import { SOULLIFE_LETTERS, SOULLIFE_SWASH_D, SOULLIFE_VIEWBOX } from "@/lib/signatureData";
import Reveal from "./motion/Reveal";

/** Muhamed's own signature, signed under his own words. */
export default function Signature({ className = "" }: { className?: string }) {
  return (
    <Reveal kind="cut" className={className}>
      <svg viewBox={SOULLIFE_VIEWBOX} className="w-full" role="img" aria-label="Muhamed Alaa, signature">
        <g fill="currentColor">
          {SOULLIFE_LETTERS.map((l) => (
            <path key={l.index} d={l.d} />
          ))}
        </g>
        <path d={SOULLIFE_SWASH_D} fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
      </svg>
    </Reveal>
  );
}
