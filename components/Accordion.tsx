import type { ReactNode } from "react";

/** Native disclosure: works without scripts, searchable, keyboard-ready. */
export default function Accordion({ items }: { items: { q: string; a: ReactNode }[] }) {
  return (
    <div className="border-t border-line">
      {items.map((f) => (
        <details key={f.q} className="border-b border-line">
          <summary className="flex min-h-[4.5rem] cursor-pointer items-center justify-between gap-8 py-5 text-[clamp(1.1rem,1.6vw,1.4rem)] font-bold">
            {f.q}
            <svg viewBox="0 0 16 16" className="ico plus text-lg" aria-hidden="true">
              <path d="M8 2.5v11M2.500 8h11" />
            </svg>
          </summary>
          <div className="max-w-[66ch] pb-7 text-muted">{f.a}</div>
        </details>
      ))}
    </div>
  );
}
