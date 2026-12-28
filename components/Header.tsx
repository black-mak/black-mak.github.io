"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { useI18n } from "@/lib/i18n";
import { sound } from "@/lib/sound";
import { useDialog } from "@/lib/useDialog";
import BrandMark from "./BrandMark";
import ThemeToggle from "./ThemeToggle";
import TransitionLink from "./motion/TransitionLink";
import { Go } from "./motion/Icon";

const CV_URL = "https://black-mak.github.io/muhamed-cv/";

// Absolute hashes: the same menu has to work from a case study page.
const LINKS = [
  { id: "work", key: "nav.work" },
  { id: "services", key: "nav.services" },
  { id: "estimator", key: "nav.estimator" },
  { id: "pricing", key: "nav.pricing" },
  { id: "about", key: "nav.about" },
] as const;
const WATCHED = [...LINKS.map((l) => l.id), "start-a-project"];

export default function Header() {
  const { t, lang, setLang } = useI18n();
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("");
  const [muted, setMuted] = useState(false);
  const menu = useDialog<HTMLDivElement>(open, () => setOpen(false));

  // The sheet only exists below the xl breakpoint: never leave it open, and the
  // page locked, behind a layout that cannot show it.
  useEffect(() => {
    const wide = window.matchMedia("(min-width: 1280px)");
    const close = () => setOpen(false);
    const heard = () => setMuted(sound.isMuted());
    wide.addEventListener("change", close);
    window.addEventListener("bm-sound", heard);
    return () => {
      wide.removeEventListener("change", close);
      window.removeEventListener("bm-sound", heard);
    };
  }, []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
    setActive("");
    const sections = WATCHED.map((id) => document.getElementById(id)).filter((el) => el !== null);
    if (!sections.length) return;
    const obs = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id);
        }),
      { rootMargin: "-45% 0px -50% 0px" }
    );
    sections.forEach((s) => obs.observe(s));
    return () => obs.disconnect();
  }, [pathname]);

  const cortex = pathname === "/mak-cortex";
  const nav = (big: boolean) => (
    <>
      {LINKS.map((l) => (
        <TransitionLink
          key={l.id}
          href={`/#${l.id}`}
          onClick={() => {
            sound.click("soft");
            setOpen(false);
          }}
          aria-current={active === l.id ? "location" : undefined}
          className={
            big
              ? "display t-2 py-1"
              : `text-[0.92rem] font-bold transition-colors hover:text-ink ${active === l.id ? "text-ink" : "text-muted"}`
          }
        >
          {t(l.key)}
        </TransitionLink>
      ))}
      <TransitionLink
        href="/mak-cortex"
        onClick={() => {
          sound.click("soft");
          setOpen(false);
        }}
        aria-current={cortex ? "page" : undefined}
        className={
          big
            ? "latin display t-2 py-1"
            : `latin whitespace-nowrap text-[0.92rem] font-bold transition-colors hover:text-ink ${cortex ? "text-ink" : "text-muted"}`
        }
      >
        MAK CORTEX
      </TransitionLink>
      <a
        href={CV_URL}
        target="_blank"
        rel="noopener noreferrer"
        onClick={() => sound.click("crisp")}
        className={big ? "display t-2 py-1" : "text-[0.92rem] font-bold text-muted transition-colors hover:text-ink"}
      >
        {t("nav.cv")}
      </a>
    </>
  );

  return (
    <header
      dir="ltr"
      className={`${cortex ? "obsidian " : ""}fixed inset-x-0 top-0 z-[80] border-b transition-colors duration-base ${
        scrolled || open ? "border-line bg-bg" : "border-transparent"
      }`}
    >
      <div className="container flex h-[76px] items-center justify-between gap-4">
        <TransitionLink href="/#top" onClick={() => sound.click("soft")} aria-label="BLACK-MAK home">
          <BrandMark />
        </TransitionLink>

        <nav className="hidden items-center gap-7 xl:flex" aria-label="Main navigation">
          {nav(false)}
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => window.dispatchEvent(new CustomEvent("open-command-palette"))}
            aria-label={t("nav.palette")}
            title={t("nav.palette")}
            className="icon-btn hidden lg:grid"
          >
            <span className="mono text-xs" dir="ltr">
              ⌘K
            </span>
          </button>
          <button
            type="button"
            onClick={() => {
              if (!sound.toggleMute()) sound.click("crisp");
            }}
            aria-pressed={!muted}
            aria-label={t("nav.sound")}
            title={t("nav.sound")}
            className="icon-btn hidden sm:grid"
          >
            <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
              <path d="M11 5 6 9H2v6h4l5 4V5z" />
              {muted ? <path d="m23 9-6 6M17 9l6 6" /> : <path d="M19 5a10 10 0 0 1 0 14M15.5 8.5a5 5 0 0 1 0 7" />}
            </svg>
          </button>
          <ThemeToggle />
          <button
            type="button"
            onClick={() => {
              sound.click("crisp");
              setLang(lang === "ar" ? "en" : "ar");
            }}
            aria-label={lang === "ar" ? "Switch to English" : "التبديل إلى العربية"}
            className="icon-btn w-auto px-3.5 text-sm font-bold"
          >
            {t("lang.toggle")}
          </button>
          <TransitionLink
            href="/#start-a-project"
            data-magnetic
            onClick={() => sound.click("crisp")}
            className="btn btn-light hidden min-h-[2.75rem] whitespace-nowrap px-5 py-2 md:inline-flex"
          >
            {t("nav.cta")}
            <Go />
          </TransitionLink>
          <button
            type="button"
            onClick={() => {
              sound.click("pop");
              setOpen((o) => !o);
            }}
            aria-label={t(open ? "nav.close" : "nav.menu")}
            aria-expanded={open}
            aria-controls="site-menu"
            className="icon-btn text-ink xl:hidden"
          >
            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
              <path
                d="M3 8.5h18"
                className={`origin-center transition-transform duration-quick ${open ? "translate-y-[3.5px] rotate-45" : ""}`}
              />
              <path
                d="M3 15.5h18"
                className={`origin-center transition-transform duration-quick ${open ? "-translate-y-[3.5px] -rotate-45" : ""}`}
              />
            </svg>
          </button>
        </div>
      </div>

      {/* The menu opens along the mark's 45 degree edge. */}
      <div
        id="site-menu"
        ref={menu}
        inert={!open}
        data-lenis-prevent
        className={`menu-sheet absolute inset-x-0 top-[76px] h-[calc(100svh-76px)] overflow-y-auto bg-bg xl:hidden ${open ? "is-open" : ""}`}
      >
        <nav
          dir={lang === "ar" ? "rtl" : "ltr"}
          className="container flex min-h-full flex-col justify-between gap-10 py-10"
          aria-label="Mobile navigation"
        >
          <div className="flex flex-col items-start">{nav(true)}</div>
          <TransitionLink href="/#start-a-project" onClick={() => setOpen(false)} className="btn btn-light w-full md:hidden">
            {t("nav.cta")}
            <Go />
          </TransitionLink>
        </nav>
      </div>
    </header>
  );
}
