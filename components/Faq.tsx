"use client";

import { useI18n } from "@/lib/i18n";
import Accordion from "./Accordion";
import Headline from "./motion/Headline";

export default function Faq() {
  const { t } = useI18n();
  return (
    <section id="faq" className="section border-t border-line">
      <div className="container grid grid-cols-1 gap-x-10 gap-y-10 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <p className="label mb-5 text-faint">{t("faq.index")}</p>
          <Headline className="t-2" html={t("faq.title")} />
        </div>
        <div className="lg:col-span-8">
          <Accordion items={[1, 2, 3, 4, 5, 6].map((n) => ({ q: t(`faq.${n}q`), a: t(`faq.${n}a`) }))} />
        </div>
      </div>
    </section>
  );
}
