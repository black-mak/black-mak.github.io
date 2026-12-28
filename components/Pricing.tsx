"use client";

import { useI18n } from "@/lib/i18n";
import { STAGGER } from "@/lib/motion";
import { INVESTMENT_PLAN_TIERS, fmtPrice } from "@/lib/services";
import { Go } from "./motion/Icon";
import Reveal from "./motion/Reveal";
import SectionHead from "./SectionHead";

// Rendered from lib/services.ts. Featured = Full Visual Identity (S.02).
export default function Pricing() {
  const { t } = useI18n();
  return (
    <section id="pricing" className="section border-t border-line">
      <div className="container">
        <SectionHead index={t("pricing.index")} title={t("pricing.title")} note={t("pricing.note")}>
          <p className="label mt-5 text-ink">{t("pricing.offer")}</p>
        </SectionHead>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3 lg:items-start lg:gap-0">
          {INVESTMENT_PLAN_TIERS.map((p, i) => (
            <Reveal
              as="article"
              key={p.id}
              delay={i * STAGGER.item}
              className={`flex flex-col border p-[clamp(1.5rem,2.4vw,2.5rem)] ${
                p.featured ? "border-ink bg-surface lg:-my-6 lg:py-[calc(clamp(1.5rem,2.4vw,2.5rem)+1.5rem)]" : "border-line"
              }`}
            >
              {p.featured ? <p className="label mb-5 text-ink">{t("pricing.featured")}</p> : null}
              <h3 className="t-3 max-w-[16ch]">{t(p.planNameKey)}</h3>
              <p className="mt-4 max-w-[38ch] text-muted">{t(p.planDescKey)}</p>
              <p className="mt-8 flex items-baseline gap-3">
                <span className="text-muted">{t("pricing.starting")}</span>
                <strong className="latin display t-2 force-ltr tabular-nums">{fmtPrice(p.from ?? 0)}</strong>
              </p>
              <p className="mt-1 text-[0.95rem] text-muted">{t(p.planExtraKey)}</p>
              <a href="#start-a-project" className={`btn mt-8 ${p.featured ? "btn-light" : "btn-ghost"}`}>
                {t(p.planCtaKey)}
                <Go />
              </a>
              <ul className="mt-8 border-t border-line">
                {p.planItemsKeys.map((k) => (
                  <li key={k} className="border-b border-line py-2.5 text-[0.95rem] text-muted">
                    {t(k)}
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-[clamp(3rem,6vw,5rem)] grid grid-cols-1 gap-x-10 gap-y-6 border-t border-line pt-8 lg:grid-cols-12">
          <dl className="grid gap-5 lg:col-span-7">
            <div>
              <dt className="font-bold">{t("services.s6name")}</dt>
              <dd className="text-muted">{t("pricing.rebrand")}</dd>
            </div>
            <div>
              <dt className="font-bold">{t("services.s5name")}</dt>
              <dd className="text-muted">{t("pricing.digital")}</dd>
            </div>
          </dl>
          <div className="text-[0.95rem] text-muted lg:col-span-5">
            <p>{t("pricing.customNote")}</p>
            <p className="mt-3">{t("pricing.notEvery")}</p>
          </div>
        </Reveal>

        <div className="mt-[clamp(3rem,6vw,5rem)] flex flex-col items-start justify-between gap-8 border-t border-line pt-10 lg:flex-row lg:items-center">
          <p className="display t-2 max-w-[24ch]">{t("pricing.ctaQ")}</p>
          <a href="#start-a-project" data-magnetic className="btn btn-light shrink-0">
            {t("pricing.cta3")}
            <Go />
          </a>
        </div>
      </div>
    </section>
  );
}
