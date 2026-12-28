import type { CSSProperties, ReactNode } from "react";

/** Media that drifts a little slower than the page (lib/scrub.ts). */
export default function Parallax({
  children,
  className = "",
  amount = 6,
}: {
  children: ReactNode;
  className?: string;
  /** Percent of the media's own height, each way. */
  amount?: number;
}) {
  return (
    <div data-parallax="" style={{ "--amt": amount } as CSSProperties} className={`relative overflow-hidden ${className}`}>
      <div className="h-full w-full">{children}</div>
    </div>
  );
}
