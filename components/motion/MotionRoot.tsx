"use client";

import dynamic from "next/dynamic";
import { usePathname } from "next/navigation";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { startPointer } from "@/lib/pointer";
import { startReveals } from "@/lib/reveal";
import { finePointer, prefersReduced, scrollToTarget, startSmoothScroll } from "@/lib/scroll";
import { startScrub } from "@/lib/scrub";
import { routeRendered } from "@/lib/transition";

const Cursor = dynamic(() => import("./Cursor"), { ssr: false });

/** GitHub Pages serves /cv/ while the framework writes /cv. Same page. */
const trim = (path: string) => path.replace(/\/$/, "");

/**
 * Mounted once in the layout. Owns every page-wide motion concern:
 * smooth scrolling, anchor jumps, reveals, pointer feedback, the progress
 * line and the hand-off between routes.
 */
export default function MotionRoot() {
  const pathname = usePathname();
  const bar = useRef<HTMLDivElement>(null);
  const [cursor, setCursor] = useState(false);

  useEffect(() => startSmoothScroll(), []);
  useEffect(() => startPointer(), []);
  useEffect(() => startReveals(), [pathname]);
  useLayoutEffect(() => routeRendered(), [pathname]);

  useEffect(() => {
    if (!finePointer() || prefersReduced()) return;
    const id = window.setTimeout(() => setCursor(true), 1500);
    return () => window.clearTimeout(id);
  }, []);

  useEffect(() => startScrub(bar.current), [pathname]);

  // Same-page anchors glide, keep the URL honest and carry keyboard focus.
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const link = e.target instanceof Element ? e.target.closest<HTMLAnchorElement>("a[href]") : null;
      if (!link || link.target === "_blank" || link.hasAttribute("download")) return;
      const url = new URL(link.href, window.location.href);
      if (url.origin !== window.location.origin || trim(url.pathname) !== trim(window.location.pathname) || !url.hash) return;
      const target = document.getElementById(decodeURIComponent(url.hash.slice(1)));
      if (!target) return;
      e.preventDefault();
      if (window.location.hash !== url.hash) window.history.pushState(window.history.state, "", url.hash);
      scrollToTarget(target.id === "top" ? 0 : target);
      if (!target.matches("a,button,input,select,textarea,[tabindex]")) target.tabIndex = -1;
      target.focus({ preventScroll: true });
    };
    // Capture, so this answers before a framework link treats it as a route.
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, []);

  return (
    <>
      <div ref={bar} className="scroll-progress" aria-hidden="true" />
      {cursor ? <Cursor /> : null}
    </>
  );
}
