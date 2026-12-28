"use client";

import { useState } from "react";
import { useI18n } from "@/lib/i18n";
import { sound } from "@/lib/sound";
import { MARK_D } from "./BrandMark";

// ============================================================================
// MarkDraw: the monogram cut from its own construction. The guides and the
// outline are always there; the solid opens along the 45 degree bisector that
// shaped the mark. It plays once on load and again on request. The stage tilts
// a few degrees under the pointer: the site's one depth accent, plain CSS.
// ============================================================================

const MATERIALS = [
  { id: "ink", en: "Ink", ar: "حبر" },
  { id: "silver", en: "Silver", ar: "فضة" },
  { id: "paper", en: "Letterpress", ar: "طباعة غائرة" },
  { id: "steel", en: "Steel", ar: "فولاذ" },
] as const;
type Material = (typeof MATERIALS)[number]["id"];

const FILL: Record<Material, string> = {
  ink: "rgb(245 245 241)",
  silver: "url(#mark-silver)",
  paper: "rgb(24 24 27)",
  steel: "url(#mark-steel)",
};

export default function MarkDraw() {
  const { lang } = useI18n();
  const [material, setMaterial] = useState<Material>("ink");
  const [run, setRun] = useState(0);
  const paper = material === "paper";
  const again = () => setRun((n) => n + 1);

  return (
    <figure className="obsidian">
      <div data-tilt>
      <div
        className={`relative aspect-[5/4] overflow-hidden border border-line transition-colors duration-base ${
          paper ? "bg-[#e6e3db]" : "bg-surface"
        }`}
      >
        <svg
          viewBox="-60 -22 275 212"
          className="h-full w-full"
          role="img"
          aria-label="BLACK-MAK monogram"
          style={{ color: paper ? "rgb(24 24 27)" : "rgb(245 245 241)" }}
        >
          <defs>
            <linearGradient id="mark-silver" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="#fff" />
              <stop offset=".28" stopColor="#d4d4d8" />
              <stop offset=".5" stopColor="#71717a" />
              <stop offset=".72" stopColor="#e4e4e7" />
              <stop offset="1" stopColor="#fff" />
            </linearGradient>
            <linearGradient id="mark-steel" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="#e4e4e7" />
              <stop offset=".5" stopColor="#a1a1aa" />
              <stop offset="1" stopColor="#52525b" />
            </linearGradient>
            <filter id="mark-deboss" x="-10%" y="-10%" width="120%" height="120%">
              <feDropShadow dx="0" dy="1.4" stdDeviation=".6" floodColor="#fff" floodOpacity=".9" />
            </filter>
          </defs>
          {/* construction: axes, both 45 degree bisectors, proportion circles */}
          <g fill="none" stroke="currentColor" strokeWidth=".45" opacity=".34">
            <path d="M77-22v212M-60 82h275" strokeDasharray="3 3" />
            <path d="M-60-60.500 190 189.500M215-62.500-37 189.500" />
            <path d="M-60 149.500h275M-60 0h275" />
            <circle cx="77" cy="82" r="65" />
            <circle cx="77" cy="82" r="104" />
          </g>
          <path d={MARK_D} fill="none" stroke="currentColor" strokeWidth=".6" opacity=".6" />
          <path
            key={`${material}-${run}`}
            className="mark-solid"
            d={MARK_D}
            fill={FILL[material]}
            fillRule="evenodd"
            clipRule="evenodd"
            filter={paper ? "url(#mark-deboss)" : undefined}
          />
        </svg>
      </div>
      </div>
      <figcaption className="flex items-stretch border-x border-b border-line">
        {MATERIALS.map((m) => (
          <button
            key={m.id}
            type="button"
            aria-pressed={material === m.id}
            onClick={() => {
              sound.click("crisp");
              setMaterial(m.id);
              again();
            }}
            className={`min-h-[2.75rem] flex-1 px-1 text-[0.82rem] font-bold transition-colors ${
              material === m.id ? "bg-ink text-bg" : "text-muted hover:text-ink"
            }`}
          >
            {m[lang]}
          </button>
        ))}
        <button
          type="button"
          onClick={() => {
            sound.click("soft");
            again();
          }}
          aria-label={lang === "ar" ? "إعادة الرسم" : "Replay"}
          title={lang === "ar" ? "إعادة الرسم" : "Replay"}
          className="grid w-11 place-items-center border-s border-line text-muted transition-colors hover:text-ink"
        >
          <svg viewBox="0 0 16 16" className="ico" aria-hidden="true">
            <path d="M13 8a5 5 0 1 1-1.600-3.700M13 2v3h-3" />
          </svg>
        </button>
      </figcaption>
    </figure>
  );
}
