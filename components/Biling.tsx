"use client";

import { useI18n } from "@/lib/i18n";
import { STAGGER } from "@/lib/motion";
import Reveal from "./motion/Reveal";
import SectionHead from "./SectionHead";

const PILLARS = [
  {
    en: {
      title: "Optical Weight Balance",
      text: "Arabic and Latin wordmarks calibrated to share identical optical density, stroke contrast, and visual gravity.",
    },
    ar: {
      title: "التوازن البصري والكتلي",
      text: "موازنة دقيقة لكتلة الحرف العربي مع اللاتيني ليتشاركا نفس الكثافة البصرية وسماكة الخطوط دون أن يطغى أحدهما على الآخر.",
    },
  },
  {
    en: {
      title: "Shared Typographic Geometry",
      text: "Synchronized baselines, matching x-height ratios, and aligned angles creating a unified identity system.",
    },
    ar: {
      title: "التناغم الهندسي والتشريحي",
      text: "محاذاة هندسية لخط الارتكاز وزوايا الانحناء ونسب الارتفاع لبناء نظام بصري متجانس في كافة التطبيقات.",
    },
  },
  {
    en: {
      title: "Calligraphic Heritage & Modern Form",
      text: "Rooted in genuine Arabic script mastery, paired seamlessly with clean, architectural modern typography.",
    },
    ar: {
      title: "أصالة الكاليجرافي مع حداثة البنية",
      text: "انطلاق من قواعد الخط العربي الأصيلة مع صقلها في قوالب حديثة تمنح علامتك هيبة معاصرة وفريدة.",
    },
  },
];

/**
 * One baseline, two scripts. The specimen states the section's whole claim in
 * the studio's own two typefaces before any copy explains it.
 */
export default function Biling() {
  const { t, lang } = useI18n();
  return (
    <section className="section overflow-hidden border-t border-line bg-surface">
      <div className="container">
        <SectionHead index={t("biling.index")} title={t("biling.title")} note={t("biling.text")} />

        <Reveal kind="cut">
          <div className="specimen border-y border-line" dir="ltr" aria-hidden="true">
            <span lang="en" className="specimen-la">
              Latin
            </span>
            <span className="specimen-rule" />
            <span lang="ar" dir="rtl" className="specimen-ar">
              عربي
            </span>
          </div>
        </Reveal>

        <div className="mt-[clamp(2.5rem,5vw,4.5rem)] grid grid-cols-1 gap-x-10 gap-y-10 md:grid-cols-3">
          {PILLARS.map((p, i) => (
            <Reveal key={p.en.title} delay={i * STAGGER.item}>
              <h3 className="t-3">{p[lang].title}</h3>
              <p className="mt-4 max-w-[42ch] text-muted">{p[lang].text}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
