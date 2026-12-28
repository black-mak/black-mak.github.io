import type { ReactNode } from "react";
import type { Project } from "@/lib/projects";
import Parallax from "./motion/Parallax";

/**
 * A project cover. Photographs are cropped to the layout and drift with the
 * scroll. Designed plates carry titles near their edges, so they stay whole.
 */
export default function Cover({
  frame,
  className,
  amount,
  children,
}: {
  frame: Project["frame"];
  className: string;
  amount: number;
  children: ReactNode;
}) {
  if (frame) {
    return (
      <div className="overflow-hidden" style={{ aspectRatio: frame }}>
        {children}
      </div>
    );
  }
  return (
    <Parallax className={className} amount={amount}>
      {children}
    </Parallax>
  );
}
