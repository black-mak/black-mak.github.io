"use client";

import { useI18n } from "@/lib/i18n";
import { STAGGER } from "@/lib/motion";
import Reveal from "./motion/Reveal";
import SectionHead from "./SectionHead";

// NOTE: quotes/roles are placeholder copy pending real client approvals;
// names/companies come from the practice's actual history (data to confirm).
export default function Proof() {
  const { t } = useI18n();
  return (
    <section id="proof" className="section border-t border-line bg-surface">
      <div className="container">
        <SectionHead index={t("proof.index")} title={t("proof.title")} note={t("proof.note")} />

        <div className="grid grid-cols-1 gap-x-10 gap-y-10 lg:grid-cols-3">
          {[1, 2, 3].map((n, i) => (
            <Reveal as="figure" key={n} delay={i * STAGGER.item} className="flex flex-col border-t border-line-strong pt-6">
              <blockquote className="flex-1 text-[clamp(0.95rem,1.15vw,1.08rem)] font-normal leading-[1.65] text-ink/90">
                {t(`proof.${n}quote`)}
              </blockquote>
              <figcaption className="label mt-5">{t(`proof.${n}role`)}</figcaption>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-[clamp(3.5rem,7vw,6rem)] grid grid-cols-1 gap-8 border-t border-line pt-8 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <h3 className="font-bold">{t("proof.clientsTitle")}</h3>
            <p className="mt-2 max-w-[42ch] text-[0.95rem] text-muted">{t("proof.clientsNote")}</p>
          </div>
          <ul className="grid grid-cols-2 gap-x-8 sm:grid-cols-3 lg:col-span-8">
            {[1, 2, 3, 4, 5, 6].map((n) => (
              <li key={n} className="border-b border-line py-3">
                {t(`proof.c${n}`)}
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
