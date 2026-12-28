"use client";

import { useI18n } from "@/lib/i18n";
import Reveal from "./motion/Reveal";
import SectionHead from "./SectionHead";

const CLIENTS = ["founders", "startups", "retail", "agencies", "restaurants", "creative"];

export default function Who() {
  const { t } = useI18n();
  return (
    <section id="who" className="section border-t border-line">
      <div className="container">
        <SectionHead index={t("who.index")} title={t("who.title")} note={t("who.note")} size="t-2" />

        <Reveal as="ul" className="flex flex-wrap gap-x-[0.5em] gap-y-1 border-t border-line pt-8 display t-2">
          {CLIENTS.map((c, i) => (
            <li key={c}>
              {t(`who.${c}`)}
              {i < CLIENTS.length - 1 ? <span className="text-faint"> /</span> : null}
            </li>
          ))}
        </Reveal>

        <div className="mt-[clamp(3rem,6vw,5rem)] grid grid-cols-1 gap-x-10 gap-y-12 lg:grid-cols-12">
          <Reveal className="lg:col-span-5">
            <h3 className="t-3">{t("who.fitTitle")}</h3>
            <p className="mt-4 max-w-[52ch] text-muted">{t("who.fit")}</p>
            <p className="mt-8 max-w-[48ch] text-[1.1rem] font-bold leading-relaxed">{t("who.closing")}</p>
          </Reveal>
          <Reveal className="lg:col-span-6 lg:col-start-7">
            <h3 className="font-bold">{t("who.refreshTitle")}</h3>
            <ul className="mt-4 border-t border-line">
              {[1, 2, 3, 4, 5].map((n) => (
                <li key={n} className="border-b border-line py-3.5 text-muted">
                  {t(`who.r${n}`)}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
