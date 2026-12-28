"use client";

import { Fragment } from "react";
import { resolve } from "@/lib/cortex";
import { useI18n } from "@/lib/i18n";

/** Prints copy and marks any [placeholder] that still needs a real value. */
export default function Marked({ text }: { text: string }) {
  const { lang } = useI18n();
  return resolve(text, lang)
    .split(/(\[[^\]]+\])/)
    .map((part, i) =>
      part.startsWith("[") ? (
        <mark key={i} className="ph" dir="auto">
          {part}
        </mark>
      ) : (
        <Fragment key={i}>{part}</Fragment>
      )
    );
}
