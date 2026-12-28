"use client";

import dynamic from "next/dynamic";
import Image from "next/image";
import { useCallback, useState } from "react";
import { CASES, getCase } from "@/lib/cases";
import { useI18n } from "@/lib/i18n";
import { STAGGER } from "@/lib/motion";
import { PROJECTS } from "@/lib/projects";
import Cover from "./Cover";
import Headline from "./motion/Headline";
import { Go } from "./motion/Icon";
import Reveal from "./motion/Reveal";
import TransitionLink from "./motion/TransitionLink";

const Lightbox = dynamic(() => import("./Lightbox"), { ssr: false });

// Plates are paced in fives: one full width, then two pairs. A lone plate at
// the end always takes the full width rather than leaving a hole.
const isWide = (i: number, total: number) => i % 5 === 0 || (i === total - 1 && i % 5 % 2 === 1);

export default function CaseView({ slug }: { slug: string }) {
  const { lang, t } = useI18n();
  const [plate, setPlate] = useState<number | null>(null);
  const [zoomed, setZoomed] = useState(false);
  // Plates live on Behance. If one is taken down there, the page closes the gap
  // instead of showing a broken image; the address stays in lib/cases.
  const [gone, setGone] = useState<readonly string[]>([]);
  const onIndex = useCallback((i: number | null) => setPlate(i), []);
  const c = getCase(slug);
  if (!c) return null;

  const d = c[lang];
  const plates = c.gallery.filter((src) => !gone.includes(src));
  const at = CASES.findIndex((x) => x.slug === slug);
  const near = [
    { c: CASES[(at - 1 + CASES.length) % CASES.length], label: t("case.prev") },
    { c: CASES[(at + 1) % CASES.length], label: t("case.next") },
  ];

  return (
    <article>
      <header className="container pt-[clamp(7.5rem,15vh,10.5rem)]">
        <TransitionLink href="/#work" className="link text-muted">
          {t("case.back")}
        </TransitionLink>
        <h1 className="display t-hero settle mt-6 [overflow-wrap:anywhere]">{d.title}</h1>
        <dl className="mt-[clamp(2rem,4vw,3.5rem)] grid grid-cols-1 gap-x-10 border-t border-line sm:grid-cols-3">
          {[
            [t("case.roleLabel"), d.role],
            [t("case.yearLabel"), d.year],
            ["BLACK-MAK", t("hero.role")],
          ].map(([k, v]) => (
            <div key={k} className="border-line py-4 max-sm:border-b">
              <dt className="label text-faint">{k}</dt>
              <dd className="mt-1 font-bold">{v}</dd>
            </div>
          ))}
        </dl>
      </header>

      <div className="container mt-[clamp(1rem,2vw,2rem)]">
        <div style={{ viewTransitionName: "case-cover" }}>
          <Cover
            frame={PROJECTS.find((p) => p.slug === slug)?.frame}
            className="aspect-[4/3] bg-surface sm:aspect-[16/9]"
            amount={5}
          >
            <Image
              src={c.cover}
              alt={d.title}
              width={1600}
              height={900}
              priority
              referrerPolicy="no-referrer"
              sizes="(max-width: 1440px) 94vw, 1440px"
              className="h-full w-full object-cover"
            />
          </Cover>
        </div>
      </div>

      <section className="section">
        <div className="container grid grid-cols-1 gap-x-10 gap-y-10 lg:grid-cols-12">
          <Reveal as="p" className="t-3 lg:col-span-7">
            {d.summary}
          </Reveal>
          <Reveal className="max-w-[60ch] space-y-5 text-muted lg:col-span-5">
            {d.body.map((p) => (
              <p key={p}>{p}</p>
            ))}
            {c.behance ? (
              <a href={c.behance} target="_blank" rel="noopener noreferrer" className="link text-ink">
                {t("case.behance")}
                <Go />
              </a>
            ) : null}
          </Reveal>
        </div>
      </section>

      <section className="container pb-[var(--section)]" aria-label={t("work.index")}>
        <div className="grid grid-cols-1 items-center gap-[clamp(0.75rem,1.6vw,1.75rem)] sm:grid-cols-2">
          {plates.map((src, i) => {
            const wide = isWide(i, plates.length);
            return (
              <Reveal key={src} kind="cut" delay={wide ? 0 : ((i % 5) % 2 === 1 ? 0 : 1) * STAGGER.line} className={wide ? "sm:col-span-2" : ""}>
                <button
                  type="button"
                  data-cursor="zoom"
                  onClick={() => {
                    setZoomed(true);
                    setPlate(i);
                  }}
                  className="block w-full cursor-zoom-in bg-surface"
                  aria-label={`${d.title}, ${lang === "ar" ? "لوحة" : "plate"} ${i + 1}`}
                >
                  <Image
                    src={src}
                    alt=""
                    width={1400}
                    height={875}
                    referrerPolicy="no-referrer"
                    onError={() => setGone((g) => (g.includes(src) ? g : [...g, src]))}
                    sizes={wide ? "(max-width: 1440px) 94vw, 1440px" : "(max-width: 640px) 94vw, 47vw"}
                    className="w-full"
                  />
                </button>
              </Reveal>
            );
          })}
        </div>
      </section>

      <section className="section border-t border-line bg-surface">
        <div className="container flex flex-col items-start justify-between gap-10 lg:flex-row lg:items-end">
          <div>
            <p className="label mb-5 text-faint">{t("case.startTitle")}</p>
            <Headline className="t-1" html={t("case.startHeading")} />
          </div>
          <TransitionLink href="/#start-a-project" data-magnetic className="btn btn-light shrink-0">
            {t("case.startCta")}
            <Go />
          </TransitionLink>
        </div>
      </section>

      <nav className="grid grid-cols-1 border-t border-line sm:grid-cols-2" aria-label={t("case.more")}>
        {near.map((n, i) => (
          <TransitionLink
            key={n.label}
            href={`/work/${n.c.slug}`}
            className={`group block px-[clamp(1.125rem,4vw,4.5rem)] py-[clamp(2.5rem,6vw,6rem)] transition-colors hover:bg-surface ${
              i ? "border-line max-sm:border-t sm:border-s sm:text-end" : ""
            }`}
          >
            <span className="text-muted">{n.label}</span>
            <span className="display t-2 mt-2 block">{n.c[lang].title}</span>
          </TransitionLink>
        ))}
      </nav>

      {zoomed ? <Lightbox images={plates} index={plate} title={d.title} onIndex={onIndex} /> : null}
    </article>
  );
}
