"use client";

import { useI18n } from "@/lib/i18n";
import { SERVICE_TIERS, fmtPrice } from "@/lib/services";
import { Go } from "./motion/Icon";
import Reveal from "./motion/Reveal";
import SectionHead from "./SectionHead";

// Rendered from lib/services.ts, the single source of truth shared with the
// Investment section, so ids and prices can never disagree.
export default function Services() {
  const { t } = useI18n();
  return (
    <section id="services" className="section border-t border-line">
      <div className="container">
        <SectionHead index={t("services.index")} title={t("services.title")} note={t("services.note")} />

        <ul className="border-t border-line">
          {SERVICE_TIERS.map((s) => (
            <Reveal as="li" key={s.id} className="border-b border-line">
              <a
                href="#start-a-project"
                className="row-hover group grid grid-cols-1 gap-x-10 gap-y-4 py-[clamp(1.4rem,2.4vw,2.1rem)] lg:grid-cols-12"
              >
                <h3 className="font-sans text-[clamp(1.2rem,1.7vw,1.6rem)] font-bold leading-snug tracking-[-0.015em] lg:col-span-5">{t(s.nameKey)}</h3>
                <div className="lg:col-span-5">
                  <p className="max-w-[58ch] text-[0.95rem] leading-relaxed text-muted">{t(s.descKey)}</p>
                  <p className="mt-2 max-w-[58ch] text-[0.875rem] leading-relaxed text-ink/90">{t(s.incKey)}</p>
                </div>
                <p className="flex items-start justify-between gap-4 text-[0.95rem] font-bold lg:col-span-2 lg:justify-end">
                  <span className="tabular-nums">
                    {s.from !== null ? `${t("pricing.starting")} ${fmtPrice(s.from)}` : t("pricing.custom")}
                  </span>
                  <Go className="mt-1 text-lg" />
                </p>
              </a>
            </Reveal>
          ))}
        </ul>
        <p className="mt-6 max-w-[72ch] text-[0.9rem] text-muted">{t("services.built")}</p>
      </div>
    </section>
  );
}
