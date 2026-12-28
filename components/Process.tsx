"use client";

import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from "framer-motion";
import { useI18n } from "@/lib/i18n";
import SectionHead from "./SectionHead";

// Five real steps in a real order, so this is the one list that earns its
// numbers. The line fills from the reading edge as the section passes; the
// text itself is readable at all times.
const STEPS = [1, 2, 3, 4, 5];

function Step({ n, progress }: { n: number; progress: MotionValue<number> | null }) {
  const { t } = useI18n();
  return (
    <li className="relative border-t border-line py-7 lg:pe-6">
      {progress ? <Fill n={n} progress={progress} /> : null}
      <span className="latin display t-2 block text-faint">{n}</span>
      <h3 className="t-3 mt-[clamp(1.5rem,5vw,5rem)]">{t(`process.${n}title`)}</h3>
      <p className="mt-3 max-w-[36ch] text-muted">{t(`process.${n}text`)}</p>
    </li>
  );
}

function Fill({ n, progress }: { n: number; progress: MotionValue<number> }) {
  const scaleX = useTransform(progress, [(n - 1) / STEPS.length, n / STEPS.length], [0, 1]);
  return (
    <motion.span
      aria-hidden="true"
      style={{ scaleX }}
      className="absolute inset-x-0 -top-px h-px origin-left bg-ink rtl:origin-right"
    />
  );
}

export default function Process() {
  const { t } = useI18n();
  const reduce = useReducedMotion();
  const list = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: list, offset: ["start 0.85", "end 0.6"] });
  return (
    <section id="process" className="section border-t border-line">
      <div className="container">
        <SectionHead index={t("process.index")} title={t("process.title")} note={t("process.note")} />
        <ol ref={list} className="relative grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5">
          {STEPS.map((n) => (
            <Step key={n} n={n} progress={reduce ? null : scrollYProgress} />
          ))}
        </ol>
      </div>
    </section>
  );
}
