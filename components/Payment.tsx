"use client";

import { useState } from "react";
import { useI18n } from "@/lib/i18n";
import TransitionLink from "./motion/TransitionLink";

const ROWS = [
  { label: "payment.vodafone", value: "+20 100 246 2821" },
  { label: "payment.instapay", value: "+20 111 698 7764" },
  { label: "payment.paypal", value: "makeenmuhamed31@gmail.com" },
];

export default function Payment() {
  const { t } = useI18n();
  const [copied, setCopied] = useState<string | null>(null);

  const copy = (v: string) => {
    navigator.clipboard
      ?.writeText(v)
      .then(() => {
        setCopied(v);
        setTimeout(() => setCopied(null), 1800);
      })
      .catch(() => {});
  };

  return (
    <section id="payment" className="section !pt-[clamp(3.5rem,7vw,6rem)]">
      <div className="container grid grid-cols-1 gap-x-12 gap-y-12 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <p className="label mb-5 text-faint">{t("payment.index")}</p>
          <h1 className="display t-1 settle" dangerouslySetInnerHTML={{ __html: t("payment.title") }} />
          <p className="lede mt-7">{t("payment.note")}</p>
        </div>
        <div className="lg:col-span-7">
          <div className="border border-line-strong bg-surface p-[clamp(1.25rem,3vw,2.5rem)]">
            <h2 className="font-bold">{t("payment.label")}</h2>
            <ul className="mt-5 border-t border-line">
              {ROWS.map((r) => (
                <li key={r.value} className="border-b border-line">
                  <button
                    type="button"
                    onClick={() => copy(r.value)}
                    className="flex w-full flex-wrap items-center justify-between gap-x-6 gap-y-1 py-5 text-start transition-colors hover:text-ink"
                  >
                    <span className="min-w-0">
                      <span className="block text-[0.95rem] text-muted">{t(r.label)}</span>
                      <strong className="latin force-ltr mt-1 block break-all text-[1.15rem]">{r.value}</strong>
                    </span>
                    <span aria-live="polite" className="font-bold">
                      {copied === r.value ? t("payment.copied") : t("payment.copy")}
                    </span>
                  </button>
                </li>
              ))}
            </ul>
            <p className="mt-6 text-[0.95rem] text-muted">{t("payment.footnote")}</p>
          </div>
          <div className="mt-10 flex flex-wrap items-center justify-between gap-6">
            <p className="t-3 max-w-[24ch]">{t("payment.backQ")}</p>
            <TransitionLink href="/#start-a-project" className="btn btn-ghost">
              {t("payment.backCta")}
            </TransitionLink>
          </div>
        </div>
      </div>
    </section>
  );
}
