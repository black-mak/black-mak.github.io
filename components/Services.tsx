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
                className="row-hover group grid grid-cols-1 gap-x-10 gap-y-4 py-[clamp(1.75rem,3vw,2.75rem)] lg:grid-cols-12"
              >
                <h3 className="t-row display lg:col-span-5">{t(s.nameKey)}</h3>
                <div className="lg:col-span-5">
                  <p className="max-w-[58ch] text-muted">{t(s.descKey)}</p>
                  <p className="mt-3 max-w-[58ch] text-[0.95rem]">{t(s.incKey)}</p>
                </div>
                <p className="flex items-start justify-between gap-4 font-bold lg:col-span-2 lg:justify-end">
                  <span className="tabular-nums">
                    {s.from !== null ? `${t("pricing.starting")} ${fmtPrice(s.from)}` : t("pricing.custom")}
                  </span>
                  <Go className="mt-1 text-lg" />
                </p>
              </a>
            </Reveal>
          ))}
        </ul>
        <p className="mt-8 max-w-[72ch] text-[0.95rem] text-muted">{t("services.built")}</p>
      </div>
    </section>
  );
}
