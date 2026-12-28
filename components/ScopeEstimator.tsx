"use client";

import { useState } from "react";
import { STAGGER } from "@/lib/motion";
import { useI18n } from "@/lib/i18n";
import { SERVICE_TIERS } from "@/lib/services";
import { sound } from "@/lib/sound";
import { Go } from "./motion/Icon";
import Reveal from "./motion/Reveal";
import SectionHead from "./SectionHead";

type Option = {
  id: string;
  name: { en: string; ar: string };
  desc: { en: string; ar: string };
  price: number;
};

const getTierPrice = (id: string, fallback: number): number => {
  const tier = SERVICE_TIERS.find((s) => s.id === id);
  return tier?.from ?? fallback;
};

const DELIVERABLES: Option[] = [
  {
    id: "mark",
    name: { en: "Primary Logo & Mark Design", ar: "تصميم الشعار والرمز الأساسي" },
    desc: {
      en: "Distinctive mark, monogram, or custom wordmark built with strategic depth (Focused Logo Project).",
      ar: "تصميم الشعار والرمز الأساسي الفريد (باقة الشعار المركّز مع ملفات المصدر المتجهية وتنويعات الاستخدام).",
    },
    price: getTierPrice("S.01", 290),
  },
  {
    id: "calligraphy",
    name: { en: "Bilingual Calligraphy & Custom Lettering", ar: "مارك تايبوغرافي / كاليجرافي مخصص" },
    desc: {
      en: "Hand-drawn Arabic script paired seamlessly with Latin typographic hierarchy (Custom Typographic Mark).",
      ar: "تكوينات خط عربي حر وحروف مرسومة يدوياً متجانسة كلغة بصرية واحدة مع اللاتيني (باقة المارك التايبوغرافي).",
    },
    price: getTierPrice("S.03", 490),
  },
  {
    id: "system",
    name: { en: "Complete Visual Identity System", ar: "نظام هوية بصرية متكامل (شامل)" },
    desc: {
      en: "Comprehensive system: primary & alternate marks, color strategy, typography hierarchy, guidelines, and applications.",
      ar: "باقة الهوية الشاملة الأكثر اكتمالاً: الشعار الأساسي والبديل، استراتيجية الألوان، التايبوغرافي، ودليل معايير الهوية.",
    },
    price: getTierPrice("S.02", 890),
  },
  {
    id: "stationery",
    name: { en: "Brand Collateral & Stationery", ar: "أصول ومطبوعات الهوية الأساسية" },
    desc: {
      en: "Business cards, corporate stationery, official invoices, stamps, and presentation kit.",
      ar: "كروت الأعمال، المطبوعات الرسمية، الأختام، وقوالب العروض التقديمية الاحترافية (تطبيقات الهوية).",
    },
    price: 350,
  },
  {
    id: "digital",
    name: { en: "Digital Brand Experiences", ar: "تجارب وتطبيقات العلامة الرقمية" },
    desc: {
      en: "Interactive digital brand presence, custom UI/UX design, digital social templates, and web art direction.",
      ar: "تصميم وتطبيق العلامة على المنصات الرقمية، قوالب السوشيال ميديا، وتوجيه فني وتفاعلي للويب (خدمة التجارب الرقمية).",
    },
    price: getTierPrice("S.05", 690),
  },
  {
    id: "rebrand",
    name: { en: "Rebrand & Strategic Identity Evolution", ar: "تطوير وإعادة تصميم الهوية القائمة" },
    desc: {
      en: "In-depth brand audit, repositioning strategy, modernization of legacy assets, and complete evolution.",
      ar: "تدقيق شامل للهوية الحالية، إعادة التموضع الاستراتيجي، وتحديث متكامل يواكب نمو علامتك مستقبلاً (خدمة إعادة التصميم الشامل).",
    },
    price: getTierPrice("S.06", 1290),
  },
];

type Timeline = "standard" | "priority";
const TIMELINES: { id: Timeline; en: string; ar: string }[] = [
  { id: "standard", en: "Standard (2-3 wks)", ar: "اعتيادي (٢-٣ أسابيع)" },
  { id: "priority", en: "Priority Sprint (+25%)", ar: "أولوية سريعة (+٢٥٪)" },
];

/** The full identity already contains the logo, so the two swap. */
const toggle = (list: string[], id: string) => {
  if (list.includes(id)) return list.filter((x) => x !== id);
  const rival = id === "system" ? "mark" : id === "mark" ? "system" : null;
  return [...list.filter((x) => x !== rival), id];
};

export default function ScopeEstimator() {
  const { lang } = useI18n();
  const ar = lang === "ar";
  // Starts strictly at zero, as the owner asked.
  const [selected, setSelected] = useState<string[]>([]);
  const [timeline, setTimeline] = useState<Timeline>("standard");

  const base = DELIVERABLES.filter((o) => selected.includes(o.id)).reduce((sum, o) => sum + o.price, 0);
  const total = Math.round(base * (timeline === "priority" ? 1.25 : 1));

  // A real link, so it opens like one: no pop-up, no blocked window.
  const names = selected.map((id) => DELIVERABLES.find((o) => o.id === id)?.name[lang]).join(", ");
  const message = !selected.length
    ? ar
      ? "مرحباً محمد، أود استشارة عامة بخصوص مشروع هوية جديد مع استوديو BLACK-MAK."
      : "Hi Muhamed, I would like to consult with you regarding a new branding project for my business."
    : ar
      ? `مرحباً محمد، لقد قمت بتحديد نطاق مشروعي عبر حاسبة الاستوديو.\n\nالخدمات المختارة: ${names}\nالجدول الزمني: ${timeline === "priority" ? "أولوية سريعة (٧-١٠ أيام)" : "اعتيادي (٢-٣ أسابيع)"}\nالميزانية المقدرة: ~$${total} USD\n\nأود مناقشة تفاصيل العمل والبدء.`
      : `Hi Muhamed, I configured my project scope via the BLACK-MAK estimator.\n\nScope: ${names}\nTimeline: ${timeline === "priority" ? "Priority Sprint (7-10 days)" : "Standard (2-3 weeks)"}\nEstimated Investment: ~$${total} USD\n\nI'd like to discuss the brief with you.`;
  const href = `https://wa.me/201002462821?text=${encodeURIComponent(message)}`;

  return (
    <section id="estimator" className="section border-t border-line bg-surface">
      <div className="container">
        <SectionHead
          index={ar ? "٠٧ / حاسبة نطاق العمل والاستثمار" : "07 / SCOPE & INVESTMENT ESTIMATOR"}
          title={
            ar
              ? "حدد نطاق مشروعك.<br/><em>بشفافية تامة ودون مفاجآت.</em>"
              : "Configure your scope.<br/><em>Zero guesswork.</em>"
          }
          note={
            ar
              ? "اختر المتطلبات التي تحتاجها علامتك التجارية لتوليد تقدير استثماري فوري وتجهيز موجز العمل مباشرة."
              : "Select the deliverables your brand needs to generate an instant estimate and kick off your brief."
          }
        />

        <div className="grid grid-cols-1 gap-x-12 gap-y-10 lg:grid-cols-12">
          <fieldset className="min-w-0 lg:col-span-7">
            <legend className="mb-4 font-bold">
              {ar ? "١. حدد عناصر الهوية المطلوبة:" : "1. Select scope deliverables:"}
            </legend>
            <div className="border-t border-line-strong">
              {DELIVERABLES.map((o, i) => {
                const on = selected.includes(o.id);
                const included = o.id === "mark" && selected.includes("system");
                return (
                  <Reveal key={o.id} delay={i * STAGGER.item}>
                    <label
                      className={`grid cursor-pointer grid-cols-[1.5rem_1fr_auto] gap-x-4 border-b border-line px-4 py-5 transition-colors has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-ink ${
                        on ? "bg-bg" : "hover:bg-surface-2"
                      }`}
                    >
                      <input
                        type="checkbox"
                        checked={on}
                        onChange={() => {
                          sound.click(on ? "soft" : "crisp");
                          setSelected((list) => toggle(list, o.id));
                        }}
                        className="sr-only"
                      />
                      <span
                        aria-hidden="true"
                        className={`mt-0.5 grid h-6 w-6 place-items-center border transition-colors ${
                          on ? "border-ink bg-ink text-bg" : "border-line-strong"
                        }`}
                      >
                        <svg
                          viewBox="0 0 16 16"
                          className={`h-4 w-4 fill-none stroke-current stroke-2 transition-transform duration-quick ease-spring ${on ? "" : "scale-0"}`}
                        >
                          <path d="m3 8.500 3.500 3.500L13 4.500" />
                        </svg>
                      </span>
                      <span>
                        <span className="block font-bold">{o.name[lang]}</span>
                        <span className="mt-1 block max-w-[56ch] text-[0.95rem] text-muted">{o.desc[lang]}</span>
                        {included ? (
                          <span className="mt-2 block text-[0.95rem] font-bold">
                            {ar ? "مشمول بالهوية الكاملة" : "Included in identity"}
                          </span>
                        ) : null}
                      </span>
                      <span className="force-ltr font-bold tabular-nums">+${o.price}</span>
                    </label>
                  </Reveal>
                );
              })}
            </div>
          </fieldset>

          <div className="lg:col-span-5">
            <div className="border border-line-strong bg-bg p-[clamp(1.5rem,2.6vw,2.5rem)] lg:sticky lg:top-[6.5rem]">
              <h3 className="t-3">{ar ? "ملخص الاستثمار والموجز" : "Project investment"}</h3>
              <p className="mt-2 flex justify-between gap-4 text-muted">
                <span>{ar ? "العناصر المختارة:" : "Selected deliverables:"}</span>
                <span className="tabular-nums text-ink">
                  {selected.length} / {DELIVERABLES.length}
                </span>
              </p>

              <fieldset className="mt-7">
                <legend className="mb-3 font-bold">{ar ? "٢. الجدول الزمني للتسليم:" : "2. Timeline sprint:"}</legend>
                <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                  {TIMELINES.map((o) => (
                    <label
                      key={o.id}
                      className={`grid min-h-[3rem] cursor-pointer place-items-center border px-3 py-2 text-center text-[0.95rem] font-bold transition-colors has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-ink ${
                        timeline === o.id ? "border-ink bg-ink text-bg" : "border-line-strong text-muted hover:text-ink"
                      }`}
                    >
                      <input
                        type="radio"
                        name="timeline"
                        checked={timeline === o.id}
                        onChange={() => {
                          sound.click("soft");
                          setTimeline(o.id);
                        }}
                        className="sr-only"
                      />
                      {o[lang]}
                    </label>
                  ))}
                </div>
              </fieldset>

              <div className="mt-8 border-t border-line pt-6">
                <p className="text-muted">{ar ? "الاستثمار المقدر:" : "Estimated total:"}</p>
                <output className="mt-1 flex items-baseline gap-2" dir="ltr" aria-live="polite">
                  <span className="latin display t-1 tabular-nums">${total}</span>
                  <span className="latin text-muted">USD</span>
                </output>
                <p className="mt-4 text-[0.95rem] text-muted">
                  {ar
                    ? "الدفع مقسم: ٥٠٪ عند بدء المشروع و٥٠٪ بعد اعتماد النتيجة النهائية. ضمان تسليم كافة الملفات المتجهية."
                    : "50% commitment to initiate, 50% upon final mark approval. Full vector copyright transferred."}
                </p>
              </div>

              <a
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => sound.click("pop")}
                className="btn btn-light mt-7 w-full"
              >
                {!selected.length
                  ? ar
                    ? "استشارة عامة عبر واتساب"
                    : "Discuss Project via WhatsApp"
                  : ar
                    ? `إرسال الموجز ($${total}) عبر واتساب`
                    : `Launch Brief ($${total}) via WhatsApp`}
                <Go />
              </a>
              <p className="mt-4 text-center text-[0.95rem] text-muted">
                {ar ? "استجابة مباشرة خلال ساعات العمل" : "Direct response within studio hours"}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
