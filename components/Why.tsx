"use client";

import { useI18n } from "@/lib/i18n";
import { STAGGER } from "@/lib/motion";
import Reveal from "./motion/Reveal";
import SectionHead from "./SectionHead";

export default function Why() {
  const { t } = useI18n();
  return (
    <section id="why" className="section border-t border-line">
      <div className="container">
        <SectionHead index={t("why.index")} title={t("why.title")} note={t("why.note")} />
        <div className="grid grid-cols-1 gap-x-8 sm:grid-cols-2 lg:grid-cols-4">
          {[1, 2, 3, 4].map((n, i) => (
            <Reveal key={n} delay={i * STAGGER.item} className="flex flex-col border-t border-line-strong py-7">
              <h3 className="t-3">{t(`why.p${n}title`)}</h3>
              <p className="mb-8 mt-4 max-w-[34ch] text-muted">{t(`why.p${n}text`)}</p>
              <p className="label mt-auto text-ink">{t(`why.p${n}proof`)}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
