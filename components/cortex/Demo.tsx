"use client";

import { useEffect, useRef, useState } from "react";
import { flushSync } from "react-dom";
import { useI18n } from "@/lib/i18n";
import { COPY, OUTPUTS } from "@/lib/cortex";
import { SCROLL } from "@/lib/motion";
import { attachGsap, prefersReduced, scrollToTarget } from "@/lib/scroll";
import { sound } from "@/lib/sound";
import SectionHead from "../SectionHead";
import Marked from "./Marked";
import Stage, { POSES } from "./Stage";

// A layer opens behind the same 45 degree edge that closes the one before it.
const flip = (points: number[][], rtl: boolean) =>
  `polygon(${points.map(([x, y]) => `${rtl ? 100 - x : x}% ${y}%`).join(",")})`;
const SHUT = [[-60, 0], [0, 0], [-60, 100], [-60, 100]];
const OPEN = [[-60, 0], [160, 0], [100, 100], [-60, 100]];
const FULL = [[0, 0], [160, 0], [160, 100], [-60, 100]];
const GONE = [[160, 0], [160, 0], [160, 100], [100, 100]];

/**
 * The one pinned chapter on the site. The board is held by CSS position:
 * sticky, so the page never stops scrolling and nothing is hijacked. On wide
 * screens ScrollTrigger scrubs the drawings; without it, or with reduced
 * motion, they simply switch. On small screens each step carries its own.
 */
export default function Demo() {
  const { lang } = useI18n();
  const c = COPY[lang];
  const [at, setAt] = useState(0);
  const [scrubbed, setScrubbed] = useState(false);
  const steps = useRef<HTMLOListElement>(null);
  const board = useRef<HTMLDivElement>(null);

  // Which step is at the middle of the screen. Works without GSAP.
  useEffect(() => {
    const items = Array.from(steps.current?.children ?? []);
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) setAt(items.indexOf(e.target));
        }),
      { rootMargin: "-50% 0px -50% 0px" }
    );
    items.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (prefersReduced() || !window.matchMedia("(min-width: 1024px)").matches) return;
    let gone = false;
    let undo = () => {};
    const start = async () => {
      const [{ gsap }, { ScrollTrigger }] = await Promise.all([import("gsap"), import("gsap/ScrollTrigger")]);
      const list = steps.current;
      if (gone || !list || !board.current) return;
      gsap.registerPlugin(ScrollTrigger);
      const detach = attachGsap(gsap, ScrollTrigger);
      const rtl = lang === "ar";
      const media = gsap.matchMedia();
      media.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
        // Clear the fallback pose first, so GSAP is the only one writing it.
        flushSync(() => setScrubbed(true));
        const q = gsap.utils.selector(board.current);
        const layers = q<SVGElement>("[data-layer]");
        const mark = q("[data-mark]");
        gsap.set(mark, POSES[0]);
        gsap.set(layers.slice(1), { clipPath: flip(SHUT, rtl) });
        const tl = gsap.timeline({
          defaults: { duration: SCROLL.handover, ease: "none" },
          scrollTrigger: {
            trigger: list.firstElementChild,
            endTrigger: list.lastElementChild,
            start: "center center",
            end: "center center",
            scrub: true,
          },
        });
        const lead = (1 - SCROLL.handover) / 2;
        layers.slice(1).forEach((layer, i) => {
          const t = i + lead;
          tl.fromTo(layers[i], { clipPath: flip(FULL, rtl) }, { clipPath: flip(GONE, rtl), immediateRender: false }, t)
            .fromTo(layer, { clipPath: flip(SHUT, rtl) }, { clipPath: flip(OPEN, rtl), immediateRender: false }, t)
            .to(mark, { ...POSES[i + 1], ease: "power2.inOut" }, t);
        });
        tl.set({}, {}, layers.length - 1);
        return () => {
          gsap.set([...layers, ...mark], { clearProps: "all" });
          setScrubbed(false);
        };
      });
      document.fonts?.ready.then(() => !gone && ScrollTrigger.refresh());
      undo = () => {
        media.revert();
        detach();
      };
    };
    start().catch(() => {
      // Offline or blocked: the steps still switch the drawings on their own.
    });
    return () => {
      gone = true;
      undo();
    };
  }, [lang]);

  return (
    <section id="demo" className="section border-t border-line">
      <div className="container">
        <SectionHead index={c.howLabel} title={c.howTitle} note={c.howNote} size="t-2" />
        <div className="grid grid-cols-1 gap-x-12 lg:grid-cols-12">
          <ol ref={steps} className="lg:col-span-5">
            {OUTPUTS.map((o, i) => (
              <li key={o.id} id={`output-${o.id}`} className="pb-16 last:pb-0 lg:flex lg:min-h-[78vh] lg:flex-col lg:justify-center lg:pb-0">
                <div className="mb-7 lg:hidden">
                  <Stage at={i} single />
                </div>
                <h3 className="display t-row">{o.name[lang]}</h3>
                <p className="lede mt-5">{o.desc ? o.desc[lang] : <Marked text={lang === "ar" ? "[وصف الموك أب]" : "[mockups description]"} />}</p>
              </li>
            ))}
          </ol>
          <div className="hidden lg:col-span-7 lg:block">
            <div className="sticky top-[76px] flex h-[calc(100vh-76px)] items-center">
            <div ref={board} className="w-full max-w-[calc((100vh-11.5rem)*1.333)]">
              <Stage at={at} scrubbed={scrubbed} />
              <div className="grid grid-cols-5 border-x border-b border-line">
                {OUTPUTS.map((o, i) => (
                  <button
                    key={o.id}
                    type="button"
                    aria-current={i === at ? "step" : undefined}
                    onClick={() => {
                      sound.click("soft");
                      const el = document.getElementById(`output-${o.id}`);
                      if (!el) return;
                      const box = el.getBoundingClientRect();
                      scrollToTarget(window.scrollY + box.top + (box.height - window.innerHeight) / 2);
                    }}
                    className={`min-h-[3.25rem] border-line px-2 text-[0.85rem] font-bold leading-tight transition-colors [&:not(:first-child)]:border-s ${
                      i === at ? "bg-ink text-bg" : "text-muted hover:text-ink"
                    }`}
                  >
                    {o.name[lang]}
                  </button>
                ))}
              </div>
            </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
