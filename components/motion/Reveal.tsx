import type { CSSProperties, ElementType, ReactNode } from "react";

/**
 * Marks content for the reveal engine (lib/reveal.ts). It renders finished,
 * visible markup on the server and has no client code of its own.
 *   kind="rise"  the content lifts into place (default)
 *   kind="cut"   the single child opens along a 45 degree edge
 */
export default function Reveal({
  as: Tag = "div",
  children,
  className,
  delay = 0,
  kind = "rise",
}: {
  as?: ElementType;
  children: ReactNode;
  className?: string;
  /** Seconds. Use STAGGER multiples. */
  delay?: number;
  kind?: "rise" | "cut";
}) {
  const style = delay ? ({ "--rv-delay": `${delay}s` } as CSSProperties) : undefined;
  return (
    <Tag className={className} data-reveal={kind} data-delay={delay || undefined} style={style}>
      {children}
    </Tag>
  );
}
