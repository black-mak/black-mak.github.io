// ============================================================================
// The one scroll controller. At most one Lenis instance exists, and exactly
// one loop drives it at a time:
//   - Framer Motion's frame loop by default
//   - GSAP's ticker while a ScrollTrigger page is mounted (attachGsap)
// Touch devices and reduced-motion visitors keep native scrolling.
// ============================================================================
import type Lenis from "lenis";
import { cancelFrame, frame } from "framer-motion";
import { DUR, SCROLL, easeOutExpo } from "./motion";

let lenis: Lenis | null = null;
let locks = 0;
let release: (() => void) | null = null;
const listeners = new Set<() => void>();

const byFramer = ({ timestamp }: { timestamp: number }) => lenis?.raf(timestamp);

export const prefersReduced = () =>
  typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** A mouse or trackpad, not a finger. */
export const finePointer = () =>
  typeof window !== "undefined" && window.matchMedia("(hover: hover) and (pointer: fine)").matches;

export function startSmoothScroll() {
  if (prefersReduced() || !finePointer()) return () => {};
  let cancelled = false;
  import("lenis").then(({ default: LenisCtor }) => {
    if (cancelled || lenis) return;
    lenis = new LenisCtor({
      lerp: SCROLL.lerp,
      smoothWheel: true,
      autoRaf: false,
      prevent: (node) => node.closest("[data-lenis-prevent]") !== null,
    });
    if (locks > 0) lenis.stop();
    frame.update(byFramer, true);
    listeners.forEach((fn) => fn());
  });
  return () => {
    cancelled = true;
    cancelFrame(byFramer);
    lenis?.destroy();
    lenis = null;
  };
}

type GsapLike = {
  ticker: { add: (fn: (t: number) => void) => unknown; remove: (fn: (t: number) => void) => void; lagSmoothing: (n: number) => void };
};
type TriggerLike = { update: () => void };

/** Hands the loop to GSAP so Lenis and ScrollTrigger read the same frame. */
export function attachGsap(gsap: GsapLike, ScrollTrigger: TriggerLike) {
  const tick = (t: number) => lenis?.raf(t * 1000);
  const onScroll = () => ScrollTrigger.update();
  const bind = () => {
    if (!lenis) return;
    cancelFrame(byFramer);
    lenis.on("scroll", onScroll);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);
  };
  bind();
  if (!lenis) listeners.add(bind);
  return () => {
    listeners.delete(bind);
    gsap.ticker.remove(tick);
    lenis?.off("scroll", onScroll);
    if (lenis) frame.update(byFramer, true);
  };
}

export function scrollToTarget(target: HTMLElement | number) {
  const immediate = prefersReduced();
  if (lenis && !immediate) {
    lenis.scrollTo(target, {
      offset: typeof target === "number" ? 0 : -SCROLL.headerOffset,
      duration: DUR.cinema,
      easing: easeOutExpo,
      force: true,
    });
    return;
  }
  const top =
    typeof target === "number"
      ? target
      : target.getBoundingClientRect().top + window.scrollY - SCROLL.headerOffset;
  window.scrollTo({ top, behavior: immediate ? "auto" : "smooth" });
}

/** Freezes the page behind a dialog. Calls nest. Returns the release. */
export function lockScroll() {
  locks += 1;
  if (locks === 1) {
    lenis?.stop();
    const root = document.documentElement;
    const gap = window.innerWidth - root.clientWidth;
    const { overflow, paddingInlineEnd } = document.body.style;
    document.body.style.overflow = "hidden";
    if (gap > 0) document.body.style.paddingInlineEnd = `${gap}px`;
    release = () => {
      document.body.style.overflow = overflow;
      document.body.style.paddingInlineEnd = paddingInlineEnd;
      lenis?.start();
    };
  }
  let done = false;
  return () => {
    if (done) return;
    done = true;
    locks -= 1;
    if (locks === 0) {
      release?.();
      release = null;
    }
  };
}
