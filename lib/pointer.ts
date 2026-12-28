// ============================================================================
// Tactile hover. Two attributes, one passive listener, no per-card state:
//   [data-magnetic]  leans toward the pointer (primary buttons)
//   [data-tilt]      turns a few degrees under it (cards)
// Only custom properties change; the springs live in motion.css. Never runs
// on touch or with reduced motion.
// ============================================================================
import { REACH } from "./motion";
import { finePointer, prefersReduced } from "./scroll";

type Host = { el: HTMLElement; box: DOMRect } | null;

export function startPointer() {
  if (prefersReduced() || !finePointer()) return () => {};
  let magnet: Host = null;
  let tilt: Host = null;
  let raf = 0;
  let x = 0;
  let y = 0;

  const swap = (host: Host, el: HTMLElement | null, props: string[]): Host => {
    if (host?.el === el) return host;
    if (host) {
      host.el.removeAttribute("data-live");
      props.forEach((p) => host.el.style.removeProperty(p));
    }
    if (!el) return null;
    el.setAttribute("data-live", "");
    return { el, box: el.getBoundingClientRect() };
  };

  const paint = () => {
    raf = 0;
    if (magnet) {
      const { el, box } = magnet;
      el.style.setProperty("--mx", `${((x - box.left - box.width / 2) * REACH.magnet).toFixed(1)}px`);
      el.style.setProperty("--my", `${((y - box.top - box.height / 2) * REACH.magnet).toFixed(1)}px`);
    }
    if (tilt) {
      const { el, box } = tilt;
      const px = (x - box.left) / box.width - 0.5;
      const py = (y - box.top) / box.height - 0.5;
      el.style.setProperty("--rx", `${(-py * REACH.tilt).toFixed(2)}deg`);
      el.style.setProperty("--ry", `${(px * REACH.tilt).toFixed(2)}deg`);
    }
  };

  const move = (e: PointerEvent) => {
    const at = e.target instanceof Element ? e.target : null;
    x = e.clientX;
    y = e.clientY;
    magnet = swap(magnet, at?.closest<HTMLElement>("[data-magnetic]") ?? null, ["--mx", "--my"]);
    tilt = swap(tilt, at?.closest<HTMLElement>("[data-tilt]") ?? null, ["--rx", "--ry"]);
    if ((magnet || tilt) && !raf) raf = requestAnimationFrame(paint);
  };
  // Boxes are cached on entry; a scroll makes them stale, so let go.
  const drop = () => {
    magnet = swap(magnet, null, ["--mx", "--my"]);
    tilt = swap(tilt, null, ["--rx", "--ry"]);
  };

  document.addEventListener("pointermove", move, { passive: true });
  document.documentElement.addEventListener("pointerleave", drop);
  window.addEventListener("scroll", drop, { passive: true });
  return () => {
    cancelAnimationFrame(raf);
    drop();
    document.removeEventListener("pointermove", move);
    document.documentElement.removeEventListener("pointerleave", drop);
    window.removeEventListener("scroll", drop);
  };
}
