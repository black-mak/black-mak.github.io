"use client";

import { useState } from "react";
import { useI18n } from "@/lib/i18n";
import { useDialog } from "@/lib/useDialog";
import { Down, Go } from "./motion/Icon";

// Order is deliberate: PDF (visual), ATS (recruiter-friendly), JPG (quick look).
const FILES = [
  { id: "pdf", href: "/cv/muhamed-alaa-cv.pdf", download: "Muhamed-Alaa-CV.pdf" },
  { id: "ats", href: "/cv/muhamed-alaa-cv-ats.pdf", download: "Muhamed-Alaa-CV-ATS.pdf" },
  { id: "jpg", href: "/cv/muhamed-alaa-cv.jpg", download: "Muhamed-Alaa-CV.jpg" },
];

export default function CvViewer({ open, onClose }: { open: boolean; onClose: () => void }) {
  const { t, lang } = useI18n();
  const [at, setAt] = useState(0);
  const panel = useDialog<HTMLDivElement>(open, onClose);
  if (!open) return null;
  const file = FILES[at];

  return (
    <div className="fixed inset-0 z-[200] grid place-items-center p-3 sm:p-6">
      <div className="absolute inset-0 bg-bg/90" onClick={onClose} />
      <div
        ref={panel}
        role="dialog"
        aria-modal="true"
        aria-label={t("cv.title")}
        data-lenis-prevent
        className="relative flex h-[92svh] w-full max-w-5xl flex-col border border-line-strong bg-bg"
      >
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line p-4 sm:px-6">
          <h3 className="t-3">{t("cv.title")}</h3>
          <div className="flex flex-wrap gap-2">
            {FILES.map((f, i) => (
              <button key={f.id} type="button" aria-pressed={i === at} onClick={() => setAt(i)} className="chip">
                {t(`cv.${f.id}`)}
              </button>
            ))}
            <button type="button" onClick={onClose} aria-label={t("cv.close")} className="icon-btn">
              <svg viewBox="0 0 16 16" className="ico" aria-hidden="true">
                <path d="m3 3 10 10M13 3 3 13" />
              </svg>
            </button>
          </div>
        </div>
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-line px-4 py-3 sm:px-6">
          <p className="max-w-[52ch] text-[0.95rem] text-muted">{t(`cv.${file.id}Desc`)}</p>
          <div className="flex flex-wrap gap-2">
            <a href={file.href} target="_blank" rel="noopener noreferrer" className="btn btn-ghost min-h-[2.75rem] px-4 py-2">
              {t("cv.openTab")}
              <Go />
            </a>
            <a href={file.href} download={file.download} className="btn btn-light min-h-[2.75rem] px-4 py-2">
              {t("cv.download")}
              <Down />
            </a>
          </div>
        </div>
        <div className="min-h-0 flex-1 overflow-auto bg-surface-2">
          {file.id === "jpg" ? (
            // The original file on purpose: this is a preview of the download.
            // eslint-disable-next-line @next/next/no-img-element
            <img src={file.href} alt={t("cv.title")} className="mx-auto w-full max-w-3xl" />
          ) : (
            <object data={`${file.href}#toolbar=1&view=FitH`} type="application/pdf" className="h-full w-full" aria-label={t("cv.title")}>
              <p className="p-8 text-center text-muted">
                {lang === "ar" ? "المعاينة غير مدعومة على هذا المتصفح." : "Inline preview isn't supported on this browser."}{" "}
                <a className="link text-ink" href={file.href} target="_blank" rel="noopener noreferrer">
                  {t("cv.openTab")}
                </a>
              </p>
            </object>
          )}
        </div>
        <a
          href="https://black-mak.github.io/muhamed-cv/"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-between gap-4 border-t border-line px-4 py-4 transition-colors hover:bg-surface sm:px-6"
        >
          <span className="text-muted">{t("cv.liveBanner")}</span>
          <span className="flex shrink-0 items-center gap-2 font-bold">
            {t("cv.liveCta")}
            <Go />
          </span>
        </a>
      </div>
    </div>
  );
}
