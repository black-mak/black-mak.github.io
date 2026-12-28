"use client";

import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";
import { useEffect } from "react";
import { DUR, EASE } from "@/lib/motion";
import { useI18n } from "@/lib/i18n";
import { useDialog } from "@/lib/useDialog";

/** Full plates, one at a time. Arrow keys follow the reading direction. */
export default function Lightbox({
  images,
  index,
  title,
  onIndex,
}: {
  images: string[];
  index: number | null;
  title: string;
  onIndex: (i: number | null) => void;
}) {
  const { t, lang } = useI18n();
  const open = index !== null;
  const panel = useDialog<HTMLDivElement>(open, () => onIndex(null));

  useEffect(() => {
    if (index === null) return;
    const onKey = (e: KeyboardEvent) => {
      const step = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
      if (step) onIndex((index + (lang === "ar" ? -step : step) + images.length) % images.length);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [index, images.length, lang, onIndex]);

  const go = (step: number) => index !== null && onIndex((index + step + images.length) % images.length);

  return (
    <AnimatePresence>
      {index !== null ? (
        <motion.div
          ref={panel}
          role="dialog"
          aria-modal="true"
          aria-label={title}
          data-lenis-prevent
          className="obsidian fixed inset-0 z-[210] grid grid-rows-[1fr_auto]"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: DUR.quick, ease: EASE.out }}
        >
          <div className="relative m-3 sm:m-8" onClick={() => onIndex(null)}>
            <Image
              key={images[index]}
              src={images[index]}
              alt={`${title}, ${index + 1}`}
              fill
              sizes="100vw"
              referrerPolicy="no-referrer"
              className="object-contain"
            />
          </div>
          <div className="flex items-center justify-between gap-4 border-t border-line px-4 py-3 sm:px-8">
            <p className="tabular-nums text-muted" dir="ltr">
              {index + 1} / {images.length}
            </p>
            <div className="flex gap-2">
              <button type="button" onClick={() => go(-1)} className="chip">
                {t("case.prev")}
              </button>
              <button type="button" onClick={() => go(1)} className="chip">
                {t("case.next")}
              </button>
              <button type="button" onClick={() => onIndex(null)} className="chip text-ink">
                {t("cv.close")}
              </button>
            </div>
          </div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
