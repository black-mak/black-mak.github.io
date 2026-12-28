"use client";

import { useCallback, useEffect, useRef, type KeyboardEvent, type PointerEvent } from "react";
import { cancelFrame, frame } from "framer-motion";
import { useI18n } from "@/lib/i18n";
import { sound } from "@/lib/sound";
import { MARK_ASPECT, MARK_VIEWBOX, MarkPaths } from "./BrandMark";
import Reveal from "./motion/Reveal";

// ============================================================================
// ScaleTest: "legible from a favicon to a facade", in the visitor's hand. The
// mark is laid out once at full size and only ever scaled, so dragging costs
// no layout. The loop runs while something is moving and then stops.
// ============================================================================
const STOPS = [
  { size: 16, label: "16px — Favicon & Tab", en: "Browser Tab & Small Mobile Header", ar: "أيقونة تبويب المتصفح وهيدر الموبايل" },
  { size: 24, label: "24px — App Icon", en: "Touch Interface & App Dock Icon", ar: "أيقونة تطبيقات الهواتف والواجهات" },
  { size: 48, label: "48px — UI Mark", en: "Digital Brand Header & Avatar", ar: "ترويسة المواقع وحسابات التواصل" },
  { size: 120, label: "120px — Stationery & Box", en: "Embossed Paper, Packaging & Labels", ar: "حفر بارز على المطبوعات والعلب والورق" },
  { size: 320, label: "320px — Facade Signage", en: "Storefront Architectural Metal Sign", ar: "لافتات المحلات والواجهات المعمارية الضخمة" },
];
const MIN = 16;
const MAX = 320;
const START = 0.35;
const clamp = (n: number) => Math.min(1, Math.max(0, n));
const toPx = (f: number) => Math.round(MIN + f * (MAX - MIN));
const nearest = (px: number) =>
  STOPS.reduce((best, s, i) => (Math.abs(s.size - px) < Math.abs(STOPS[best].size - px) ? i : best), 0);

export default function ScaleTest() {
  const { t, lang } = useI18n();
  const stage = useRef<HTMLDivElement>(null);
  const mark = useRef<HTMLDivElement>(null);
  const slider = useRef<HTMLInputElement>(null);
  const label = useRef<HTMLSpanElement>(null);
  const context = useRef<HTMLSpanElement>(null);
  const goal = useRef(START);
  const now = useRef(START);
  const dragging = useRef(false);
  const stop = useRef(-1);

  const paint = useCallback(() => {
    const px = toPx(now.current);
    if (mark.current) mark.current.style.transform = `scale(${(px / MAX).toFixed(4)})`;
    if (slider.current) slider.current.value = String(Math.round(now.current * 1000));
    const i = nearest(px);
    if (i !== stop.current) {
      if (stop.current >= 0) sound.click("soft");
      stop.current = i;
    }
    if (label.current) label.current.textContent = STOPS[i].label;
    if (context.current) context.current.textContent = STOPS[i][lang];
    stage.current?.setAttribute("aria-valuenow", String(px));
    stage.current?.setAttribute("aria-valuetext", STOPS[i].label);
  }, [lang]);

  const tick = useCallback(
    ({ delta }: { delta: number }) => {
      const gap = goal.current - now.current;
      if (Math.abs(gap) < 0.0005) {
        now.current = goal.current;
        cancelFrame(tick);
      } else {
        now.current += gap * (1 - Math.pow(0.0008, delta / 1000));
      }
      paint();
    },
    [paint]
  );
  const aim = useCallback(
    (f: number) => {
      goal.current = clamp(f);
      frame.update(tick, true);
    },
    [tick]
  );

  useEffect(() => {
    paint();
    return () => cancelFrame(tick);
  }, [paint, tick]);

  const follow = (e: PointerEvent<HTMLDivElement>) => {
    if (!dragging.current) return;
    const box = e.currentTarget.getBoundingClientRect();
    aim((e.clientX - box.left) / box.width);
  };
  const end = () => {
    dragging.current = false;
  };
  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    const step = e.shiftKey ? 0.02 : 0.08;
    const to: Record<string, number> = {
      ArrowRight: goal.current + step,
      ArrowUp: goal.current + step,
      ArrowLeft: goal.current - step,
      ArrowDown: goal.current - step,
      Home: 0,
      End: 1,
    };
    if (!(e.key in to)) return;
    e.preventDefault();
    aim(to[e.key]);
  };

  return (
    <Reveal className="my-[clamp(4rem,8vw,8rem)] border-y border-line">
      <div className="flex flex-col justify-between gap-2 py-5 sm:flex-row sm:items-baseline">
        <p className="label text-faint">{t("scale.index")}</p>
        <p className="flex flex-col gap-x-4 sm:flex-row sm:items-baseline">
          <span ref={context} className="font-bold">
            {STOPS[3][lang]}
          </span>
          <span ref={label} className="label force-ltr rtl:text-right">
            {STOPS[3].label}
          </span>
        </p>
      </div>

      <div
        ref={stage}
        dir="ltr"
        tabIndex={0}
        role="slider"
        aria-label={t("scale.slider")}
        aria-valuemin={MIN}
        aria-valuemax={MAX}
        aria-valuenow={toPx(START)}
        onKeyDown={onKeyDown}
        onPointerDown={(e) => {
          dragging.current = true;
          e.currentTarget.setPointerCapture(e.pointerId);
          follow(e);
        }}
        onPointerMove={follow}
        onPointerUp={end}
        onPointerCancel={end}
        className="scale-stage relative grid h-[min(24rem,96vw)] cursor-ew-resize touch-pan-y select-none place-items-center overflow-hidden bg-surface"
      >
        <div
          ref={mark}
          className="pointer-events-none"
          style={{ width: MAX, height: MAX * MARK_ASPECT, maxWidth: "none", transform: `scale(${toPx(START) / MAX})` }}
        >
          <svg viewBox={MARK_VIEWBOX} className="h-full w-full text-ink" role="img" aria-label={t("scale.markAlt")}>
            <MarkPaths />
          </svg>
        </div>
        <span dir="auto" className="label pointer-events-none absolute bottom-4 px-4 text-center text-faint">
          {t("scale.dragHint")}
        </span>
      </div>

      <div className="grid grid-cols-1 gap-6 py-6 md:grid-cols-2 md:items-center">
        <p className="max-w-[56ch] text-muted">{t("scale.note")}</p>
        <div className="flex items-center gap-4" dir="ltr">
          <span className="label">16px</span>
          <input
            ref={slider}
            type="range"
            min={0}
            max={1000}
            defaultValue={START * 1000}
            onChange={(e) => aim(Number(e.target.value) / 1000)}
            aria-label={t("scale.slider")}
            className="range"
          />
          <span className="label">320px</span>
        </div>
      </div>
    </Reveal>
  );
}
