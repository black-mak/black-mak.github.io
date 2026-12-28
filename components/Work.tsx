"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { DUR, EASE } from "@/lib/motion";
import { useI18n } from "@/lib/i18n";
import { PROJECTS, type Category } from "@/lib/projects";
import { sound } from "@/lib/sound";
import ProjectCard from "./ProjectCard";
import ScaleTest from "./ScaleTest";
import SectionHead from "./SectionHead";
import { Go } from "./motion/Icon";

type Filter = "all" | Category;
const FILTERS: { id: Filter; en: string; ar: string }[] = [
  { id: "all", en: "All Work", ar: "كل الأعمال" },
  { id: "identity", en: "Brand Identity", ar: "الهوية البصرية" },
  { id: "calligraphy", en: "Arabic Calligraphy", ar: "الخط العربي" },
  { id: "logos", en: "Logotypes & Marks", ar: "الشعارات والرموز" },
  { id: "outdoor", en: "Large Format & OOH", ar: "اللوحات والواجهات" },
];
const inFilter = (f: Filter) => PROJECTS.filter((p) => f === "all" || p.category === f);

// The unfiltered view is paced like a printed book: uneven pairs around the
// scale test, then one wide plate to close.
const WIDE = "100vw";
const DROP = "lg:mt-[clamp(4rem,10vw,10rem)]";
const LAYOUT = [
  { span: "lg:col-span-7", aspect: "aspect-[4/3]", sizes: "(max-width: 1024px) 100vw, 58vw" },
  { span: `lg:col-span-5 ${DROP}`, aspect: "aspect-[4/3]", sizes: "(max-width: 1024px) 100vw, 42vw" },
  { span: "lg:col-span-5 lg:col-start-3", aspect: "aspect-[4/3] lg:aspect-[4/5]", sizes: "(max-width: 1024px) 100vw, 42vw" },
  { span: "lg:col-span-7", aspect: "aspect-[4/3]", sizes: "(max-width: 1024px) 100vw, 58vw" },
  { span: `lg:col-span-5 ${DROP}`, aspect: "aspect-[4/3] lg:aspect-[4/5]", sizes: "(max-width: 1024px) 100vw, 42vw" },
  { span: "lg:col-span-6", aspect: "aspect-[4/3]", sizes: "(max-width: 1024px) 100vw, 50vw" },
  { span: `lg:col-span-6 ${DROP}`, aspect: "aspect-[4/3]", sizes: "(max-width: 1024px) 100vw, 50vw" },
  { span: "lg:col-span-12", aspect: "aspect-[4/3] sm:aspect-[21/9]", sizes: WIDE },
];
const GRID = "grid gap-x-[clamp(1.5rem,3vw,3rem)] gap-y-[clamp(3.5rem,7vw,7rem)] lg:grid-cols-12";

export default function Work() {
  const { t, lang } = useI18n();
  const [filter, setFilter] = useState<Filter>("all");
  const plates = (from: number, to: number) =>
    PROJECTS.slice(from, to).map((p, i) => {
      const l = LAYOUT[from + i];
      return <ProjectCard key={p.slug} project={p} className={l.span} aspect={l.aspect} sizes={l.sizes} />;
    });

  return (
    <section id="work" className="section">
      <div className="container">
        <SectionHead index={t("work.index")} title={t("work.title")} note={t("work.note")} />

        <div className="no-scrollbar -mx-5 mb-[clamp(2rem,4vw,3.5rem)] flex gap-2 overflow-x-auto px-5" role="group" aria-label={t("work.index")}>
          {FILTERS.map((f) => (
            <button
              key={f.id}
              type="button"
              aria-pressed={filter === f.id}
              onClick={() => {
                sound.click("soft");
                setFilter(f.id);
              }}
              className="chip shrink-0"
            >
              {f[lang]}
              <span className="tabular-nums opacity-60">{inFilter(f.id).length}</span>
            </button>
          ))}
        </div>

        {filter === "all" ? (
          <>
            <div className={GRID}>{plates(0, 3)}</div>
            <ScaleTest />
            <div className={GRID}>{plates(3, 8)}</div>
          </>
        ) : (
          <div className={GRID}>
            <AnimatePresence mode="popLayout" initial={false}>
              {inFilter(filter).map((p) => (
                <motion.div
                  key={p.slug}
                  layout="position"
                  className="lg:col-span-6"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: DUR.quick, ease: EASE.out }}
                >
                  <ProjectCard project={p} sizes="(max-width: 1024px) 100vw, 50vw" />
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        )}

        <div className="mt-[clamp(3.5rem,7vw,6rem)] flex flex-col items-start justify-between gap-6 border-t border-line pt-8 md:flex-row md:items-center">
          <p className="max-w-[52ch] text-muted">{t("work.footer")}</p>
          <a
            href="https://www.behance.net/Muhmed-alaa-el-bank"
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => sound.click("crisp")}
            className="link shrink-0"
          >
            {t("work.archive")}
            <Go />
          </a>
        </div>
      </div>
    </section>
  );
}
