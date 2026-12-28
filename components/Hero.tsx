"use client";

import type { CSSProperties } from "react";
import { useI18n } from "@/lib/i18n";
import { sound } from "@/lib/sound";
import MarkDraw from "./MarkDraw";
import { Down, Go } from "./motion/Icon";

const at = (i: number) => ({ "--i": i }) as CSSProperties;

/**
 * The headline is in the first paint, at full opacity, in both languages.
 * Motion only settles it into place; nothing waits for a script.
 */
export default function Hero() {
  const { t } = useI18n();
  const facts = [
    { a: "Muhamed Alaa Elbank", b: t("hero.role"), latin: true },
    { a: t("hero.location"), b: t("hero.world") },
    { a: "2014—2026", b: t("hero.experience"), latin: true },
  ];

  return (
    <section id="top" className="relative overflow-hidden pb-[clamp(2rem,4vw,3.5rem)] pt-[clamp(7.5rem,15vh,10.5rem)]">
      <div className="rules pointer-events-none absolute inset-0" aria-hidden="true" />
      <div className="container relative">
        <p className="label">{t("hero.kicker")}</p>
        <h1 className="display hero-title settle mt-6" dangerouslySetInnerHTML={{ __html: t("hero.title") }} />

        <div className="mt-[clamp(2.25rem,5vw,4.5rem)] grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="settle lg:col-span-6 xl:col-span-5" style={at(1)}>
            <p className="lede">{t("hero.lede")}</p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a href="#start-a-project" data-magnetic onClick={() => sound.click("crisp")} className="btn btn-light">
                {t("hero.cta")}
                <Go />
              </a>
              <a href="#work" data-magnetic onClick={() => sound.click("soft")} className="btn btn-ghost">
                {t("hero.work")}
                <Down />
              </a>
            </div>
          </div>
          <div className="settle lg:col-span-6 lg:col-start-7 lg:row-span-2 xl:col-span-5 xl:col-start-8" style={at(2)}>
            <MarkDraw />
          </div>
          <dl className="grid grid-cols-1 gap-x-8 self-end sm:grid-cols-3 lg:col-span-6">
            {facts.map((f) => (
              <div key={f.b} className="border-t border-line py-4">
                <dt className={`font-bold ${f.latin ? "latin force-ltr rtl:text-right" : ""}`}>{f.a}</dt>
                <dd className="text-[0.95rem] text-muted">{f.b}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
