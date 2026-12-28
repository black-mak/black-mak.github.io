// ============================================================================
// The reveal engine. Nothing on either site is hidden by the server, by a
// stylesheet, or while scripts load. This engine arms an element only when
//   1. scripts are running and motion is welcome, and
//   2. the element is still below the fold.
// So a failed script, a deep link, a restored scroll position or a page jump
// always lands on finished content.
//
//   [data-reveal]        content rises into place
//   [data-reveal="cut"]  media opens along the monogram's 45 degree cut
//   [data-headline]      headline lines rise through masks
//
// Headlines are measured, not guessed: words are wrapped whole (never split
// into letters, so Arabic joins stay intact), grouped by the line the browser
// put them on, and the original markup returns once the lines have landed.
// ============================================================================
import { DUR, STAGGER } from "./motion";

const ORIGINAL = new WeakMap<HTMLElement, string>();
const SELECTOR = "[data-reveal],[data-headline]";

/** Entering this far up the screen means the visitor jumped. Skip the show. */
const JUMP = 0.55;

function wrapWords(root: Node, words: HTMLSpanElement[]) {
  Array.from(root.childNodes).forEach((node) => {
    if (node.nodeType === Node.TEXT_NODE) {
      const text = node.textContent ?? "";
      if (!text.trim()) return;
      const frag = document.createDocumentFragment();
      text.split(/(\s+)/).forEach((part) => {
        if (!part) return;
        if (/^\s+$/.test(part)) {
          frag.append(" ");
          return;
        }
        const word = document.createElement("span");
        word.textContent = part;
        words.push(word);
        frag.append(word);
      });
      node.parentNode?.replaceChild(frag, node);
    } else if (node.nodeType === Node.ELEMENT_NODE) {
      wrapWords(node, words);
    }
  });
}

export function splitLines(el: HTMLElement) {
  // Trust the saved markup only while our own lines are in place. If they are
  // gone, the page has written new text (a language switch) and that wins.
  const html = (el.querySelector(":scope > .ln") && ORIGINAL.get(el)) || el.innerHTML;
  ORIGINAL.set(el, html);
  el.innerHTML = html;
  const words: HTMLSpanElement[] = [];
  wrapWords(el, words);
  if (!words.length) return 0;

  const lines: { word: HTMLSpanElement; host: Element | null }[][] = [];
  let centre = -Infinity;
  words.forEach((word) => {
    const box = word.getBoundingClientRect();
    const host = word.parentElement === el ? null : word.parentElement;
    const middle = box.top + box.height / 2;
    if (!lines.length || Math.abs(middle - centre) > box.height * 0.5) {
      lines.push([]);
      centre = middle;
    }
    lines[lines.length - 1].push({ word, host });
  });

  const out = document.createDocumentFragment();
  lines.forEach((line, i) => {
    const mask = document.createElement("span");
    mask.className = "ln";
    const inner = document.createElement("span");
    inner.className = "ln-i";
    inner.style.setProperty("--i", String(i));
    let openHost: Element | null = null;
    let slot: Node = inner;
    line.forEach(({ word, host }, n) => {
      if (host !== openHost) {
        openHost = host;
        if (n) inner.append(" ");
        slot = host ? inner.appendChild(host.cloneNode(false)) : inner;
      } else if (n) {
        slot.appendChild(document.createTextNode(" "));
      }
      slot.appendChild(document.createTextNode(word.textContent ?? ""));
    });
    mask.append(inner);
    out.append(mask);
  });
  el.replaceChildren(out);
  return lines.length;
}

function restore(el: HTMLElement) {
  const html = ORIGINAL.get(el);
  if (html !== undefined && el.querySelector(":scope > .ln")) el.innerHTML = html;
  ORIGINAL.delete(el);
}

const delayOf = (el: HTMLElement) => Number(el.dataset.delay ?? 0) || 0;

export function startReveals() {
  if (typeof IntersectionObserver === "undefined") return () => {};
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return () => {};

  const timers = new Set<number>();
  const armed = new Set<HTMLElement>();

  const finish = (el: HTMLElement) => {
    if (el.hasAttribute("data-headline")) restore(el);
    el.dataset.rv = "done";
  };

  const show = (el: HTMLElement, jumped: boolean) => {
    io.unobserve(el);
    armed.delete(el);
    if (jumped) {
      finish(el);
      return;
    }
    const lines = el.querySelectorAll(":scope > .ln").length;
    el.dataset.rv = "in";
    const total = delayOf(el) + DUR.cinema + lines * STAGGER.line + 0.1;
    const id = window.setTimeout(() => {
      timers.delete(id);
      finish(el);
    }, total * 1000);
    timers.add(id);
  };

  // The huge top margin counts everything already scrolled past as visible,
  // so nothing can stay armed above the reader.
  const io = new IntersectionObserver(
    (entries) =>
      entries.forEach((e) => {
        if (e.isIntersecting) {
          show(e.target as HTMLElement, e.boundingClientRect.top < window.innerHeight * JUMP);
        }
      }),
    { rootMargin: "1000000px 0px -6% 0px" }
  );

  const arm = (el: HTMLElement) => {
    if (el.getBoundingClientRect().top < window.innerHeight * 0.94) {
      el.dataset.rv = "done";
      return;
    }
    if (el.hasAttribute("data-headline")) splitLines(el);
    el.dataset.rv = "armed";
    armed.add(el);
    io.observe(el);
  };

  const scan = () => {
    document.querySelectorAll<HTMLElement>(SELECTOR).forEach((el) => {
      // A language switch replaces a headline's text under an armed state.
      const stale = armed.has(el) && el.hasAttribute("data-headline") && !el.querySelector(":scope > .ln");
      if (stale) {
        splitLines(el);
      } else if (!el.dataset.rv) {
        arm(el);
      }
    });
    armed.forEach((el) => {
      if (!el.isConnected) {
        io.unobserve(el);
        armed.delete(el);
      }
    });
  };

  const remeasure = () => {
    armed.forEach((el) => {
      if (el.hasAttribute("data-headline")) splitLines(el);
    });
  };

  let scanFrame = 0;
  let sizeFrame = 0;
  const queueScan = () => {
    cancelAnimationFrame(scanFrame);
    scanFrame = requestAnimationFrame(scan);
  };

  let width = window.innerWidth;
  const onResize = () => {
    if (window.innerWidth === width) return;
    width = window.innerWidth;
    cancelAnimationFrame(sizeFrame);
    sizeFrame = requestAnimationFrame(remeasure);
  };

  // Keyboard focus never lands on something the reader cannot see.
  const onFocus = (e: FocusEvent) => {
    const host = (e.target as HTMLElement).closest<HTMLElement>('[data-rv="armed"]');
    if (host) show(host, true);
  };
  const showAll = () => armed.forEach((el) => show(el, true));

  scan();
  const mo = new MutationObserver(queueScan);
  mo.observe(document.body, { childList: true, subtree: true });
  window.addEventListener("resize", onResize, { passive: true });
  window.addEventListener("beforeprint", showAll);
  document.addEventListener("focusin", onFocus);
  document.fonts?.ready.then(remeasure);

  return () => {
    mo.disconnect();
    io.disconnect();
    cancelAnimationFrame(scanFrame);
    cancelAnimationFrame(sizeFrame);
    timers.forEach((id) => window.clearTimeout(id));
    window.removeEventListener("resize", onResize);
    window.removeEventListener("beforeprint", showAll);
    document.removeEventListener("focusin", onFocus);
    document.querySelectorAll<HTMLElement>("[data-rv]").forEach(finish);
  };
}
