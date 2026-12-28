"use client";

import { motion, useMotionValue, useSpring } from "framer-motion";
import { useEffect, useState } from "react";
import { DUR, EASE, SPRING } from "@/lib/motion";

/**
 * A ring that trails the real pointer over interactive cards only. The system
 * cursor stays: this is feedback, not a replacement. Mounted by MotionRoot
 * for mouse and trackpad visitors who have not asked for reduced motion.
 */
export default function Cursor() {
  const [kind, setKind] = useState<string | null>(null);
  const x = useSpring(useMotionValue(-100), SPRING.cursor);
  const y = useSpring(useMotionValue(-100), SPRING.cursor);

  useEffect(() => {
    let shown = false;
    const move = (e: PointerEvent) => {
      const host = e.target instanceof Element ? e.target.closest<HTMLElement>("[data-cursor]") : null;
      if (host && !shown) {
        x.jump(e.clientX);
        y.jump(e.clientY);
      }
      shown = Boolean(host);
      x.set(e.clientX);
      y.set(e.clientY);
      setKind(host?.dataset.cursor ?? null);
    };
    const leave = () => {
      shown = false;
      setKind(null);
    };
    document.addEventListener("pointermove", move, { passive: true });
    document.documentElement.addEventListener("pointerleave", leave);
    return () => {
      document.removeEventListener("pointermove", move);
      document.documentElement.removeEventListener("pointerleave", leave);
    };
  }, [x, y]);

  return (
    <motion.div className="cursor-ring" style={{ x, y }} aria-hidden="true">
      <motion.span
        initial={false}
        animate={{ scale: kind ? 1 : 0, opacity: kind ? 1 : 0 }}
        transition={{ duration: DUR.quick, ease: EASE.out }}
      >
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
          {kind === "zoom" ? <path d="M12 6v12M6 12h12" /> : <path d="M7 17 17 7M9 7h8v8" />}
        </svg>
      </motion.span>
    </motion.div>
  );
}
