// ============================================================================
// Scroll-linked values, written once per frame from one passive listener.
//   .scroll-progress   --progress 0 to 1, page position
//   [data-parallax]    --p -1 to 1, position of the box in the viewport
//   [data-rise]        --p 1 to 0 while the box enters from below
// CSS turns the numbers into transforms (motion.css). Nothing here animates by
// itself, and with reduced motion only the progress line is kept up to date.
// ============================================================================
import { prefersReduced } from "./scroll";

export function startScrub(bar: HTMLElement | null) {
  const root = document.documentElement;
  const calm = prefersReduced();
  const live = new Set<HTMLElement>();
  let raf = 0;

  const paint = () => {
    raf = 0;
    const view = window.innerHeight;
    const max = root.scrollHeight - root.clientHeight;
    // Read everything first, then write, so a frame never lays out twice.
    const reads = Array.from(live, (el) => ({ el, box: el.getBoundingClientRect() }));
    bar?.style.setProperty("--progress", String(max > 0 ? Math.min(1, root.scrollTop / max) : 0));
    reads.forEach(({ el, box }) => {
      const p =
        "rise" in el.dataset
          ? Math.min(1, Math.max(0, (box.bottom - view) / box.height))
          : 1 - (2 * box.bottom) / (view + box.height);
      el.style.setProperty("--p", p.toFixed(4));
    });
  };
  const queue = () => {
    if (!raf) raf = requestAnimationFrame(paint);
  };

  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => (e.isIntersecting ? live.add(e.target as HTMLElement) : live.delete(e.target as HTMLElement)));
      queue();
    },
    { rootMargin: "10% 0px" }
  );
  const scan = () => document.querySelectorAll<HTMLElement>("[data-parallax],[data-rise]").forEach((el) => io.observe(el));
  // Filters and lazy sections mount new media after the first pass.
  const mo = new MutationObserver((list) => {
    if (list.some((m) => m.addedNodes.length)) scan();
  });
  if (!calm) {
    scan();
    mo.observe(document.body, { childList: true, subtree: true });
  }

  queue();
  window.addEventListener("scroll", queue, { passive: true });
  window.addEventListener("resize", queue, { passive: true });
  return () => {
    cancelAnimationFrame(raf);
    io.disconnect();
    mo.disconnect();
    window.removeEventListener("scroll", queue);
    window.removeEventListener("resize", queue);
  };
}
