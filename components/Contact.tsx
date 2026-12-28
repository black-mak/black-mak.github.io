"use client";

import { useState, useTransition } from "react";
import { useI18n } from "@/lib/i18n";
import Headline from "./motion/Headline";
import { Down, Go } from "./motion/Icon";
import Reveal from "./motion/Reveal";

const WHATSAPP = "https://wa.me/201002462821?text=";
const CHANNELS = [
  {
    key: "contact.wa",
    value: "Discuss Your Project on WhatsApp",
    href: `${WHATSAPP}Hi%20Muhamed%2C%20I%20found%20BLACK-MAK%20and%20I%27d%20like%20to%20discuss%20a%20branding%20project.`,
  },
  {
    key: "contact.email",
    value: "makeenmuhamed31@gmail.com",
    href: "mailto:makeenmuhamed31@gmail.com?subject=New%20Brand%20Project%20%E2%80%94%20BLACK-MAK",
  },
  { key: "contact.behance", value: "@Muhmed-alaa-el-bank", href: "https://www.behance.net/Muhmed-alaa-el-bank" },
];
const TYPES = ["Logo", "Visual Identity", "Arabic / Latin Calligraphy", "Rebrand", "Digital Brand Experience", "Other"];
const BUDGETS = [
  { value: "Not sure yet", key: "form.budgetOpt5" },
  { value: "$300–$600", key: "form.budgetOpt2" },
  { value: "$600–$1,500", key: "form.budgetOpt3" },
  { value: "$1,500+", key: "form.budgetOpt4" },
];

type State = { kind: "idle" } | { kind: "sending" } | { kind: "done"; waUrl: string } | { kind: "error"; msg: string };

export default function Contact() {
  const { t, lang } = useI18n();
  const [state, setState] = useState<State>({ kind: "idle" });
  const [pending, start] = useTransition();

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const fd = new FormData(form);
    start(async () => {
      try {
        // The validator is only needed by people who send a brief.
        const { submitInquiry } = await import("@/lib/actions");
        const res = await submitInquiry(fd);
        if (res.ok) {
          setState({ kind: "done", waUrl: res.waUrl });
          form.reset();
        } else {
          setState({ kind: "error", msg: res.error });
        }
      } catch {
        setState({
          kind: "error",
          msg:
            lang === "ar"
              ? "تعذّر الإرسال — جرّب مرة أخرى أو راسلني مباشرة على واتساب."
              : "Couldn't send — please try again or reach me directly on WhatsApp.",
        });
      }
    });
  };

  const label = "flex flex-col gap-2 text-[0.95rem] font-bold";

  return (
    <section id="start-a-project" className="section border-t border-line bg-surface">
      <div className="container">
        <p className="label mb-5 text-faint">{t("contact.index")}</p>
        <Headline className="t-1 max-w-[16ch]" html={t("contact.title")} />
        <Headline as="p" className="t-2 mt-4 max-w-[26ch] text-faint" html={t("contact.titleEm")} />

        <div className="mt-[clamp(3rem,6vw,5.5rem)] grid grid-cols-1 gap-x-12 gap-y-14 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="lede">{t("contact.note")}</p>

            <ul className="mt-10 border-t border-line">
              {CHANNELS.map((c) => (
                <li key={c.key} className="border-b border-line">
                  <a
                    href={c.href}
                    {...(c.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                    className="group flex items-center justify-between gap-4 py-4"
                  >
                    <span className="min-w-0">
                      <span className="block text-[0.95rem] text-muted">{t(c.key)}</span>
                      <span className="force-ltr latin block break-words font-bold rtl:text-right">{c.value}</span>
                    </span>
                    <Go className="text-lg" />
                  </a>
                </li>
              ))}
            </ul>
            <a href="/portfolio.pdf" download className="btn btn-ghost mt-8">
              {t("contact.pdf")}
              <Down />
            </a>

            <div className="mt-12">
              <h3 className="t-3">{t("contact.callTitle")}</h3>
              <p className="mt-3 max-w-[52ch] text-muted">{t("contact.callText")}</p>
              <a
                href={`${WHATSAPP}Hi%20Muhamed%2C%20could%20we%20schedule%20a%2015-minute%20fit%20call%3F%20I%27d%20like%20to%20discuss%20my%20brand.`}
                target="_blank"
                rel="noopener noreferrer"
                className="link mt-4"
              >
                {t("contact.callCta")}
                <Go />
              </a>
            </div>
            <div className="mt-10 border-t border-line pt-6">
              <h3 className="font-bold">{t("contact.qualTitle")}</h3>
              <p className="mt-2 max-w-[52ch] text-muted">{t("contact.qual")}</p>
            </div>
          </div>

          <Reveal className="lg:col-span-7">
            <form onSubmit={onSubmit} className="border border-line bg-bg p-[clamp(1.25rem,3vw,3rem)]">
              {state.kind === "done" ? (
                <div className="flex flex-col items-start gap-6 py-6" role="status">
                  <svg viewBox="0 0 16 16" className="ico text-5xl" aria-hidden="true">
                    <path d="m2.500 8.500 3.500 3.500 7.500-8" />
                  </svg>
                  <p className="t-3">{t("form.sentTitle")}</p>
                  <p className="max-w-[52ch] text-muted">{t("form.sentBody")}</p>
                  <div className="flex flex-wrap gap-3">
                    <a href={state.waUrl} rel="noopener" className="btn btn-light">
                      {t("form.sentCta")}
                      <Go />
                    </a>
                    <button type="button" onClick={() => setState({ kind: "idle" })} className="btn btn-ghost">
                      {t("form.again")}
                    </button>
                  </div>
                </div>
              ) : (
                <>
                  <h3 className="t-3">{t("form.help")}</h3>
                  <div className="mt-8 grid grid-cols-1 gap-x-5 gap-y-6 sm:grid-cols-2">
                    <label className={label}>
                      {t("form.name")}
                      <input name="name" required disabled={pending} autoComplete="name" placeholder={t("form.namePh")} className="field font-normal" />
                    </label>
                    <label className={label}>
                      {t("form.email")}
                      <input name="email" type="email" required disabled={pending} autoComplete="email" placeholder={t("form.emailPh")} className="field font-normal" />
                    </label>
                    <label className={label}>
                      {t("form.contact")}
                      <input name="contact" required disabled={pending} placeholder={t("form.contactPh")} className="field font-normal" />
                    </label>
                    <label className={label}>
                      {t("form.company")}
                      <input name="company" autoComplete="organization" disabled={pending} placeholder={t("form.companyPh")} className="field font-normal" />
                    </label>
                    <label className={label}>
                      {t("form.type")}
                      <select name="type" required disabled={pending} className="field font-normal">
                        {TYPES.map((v, i) => (
                          <option key={v} value={v}>
                            {t(`form.opt${i + 1}`)}
                          </option>
                        ))}
                      </select>
                    </label>
                    <label className={label}>
                      {t("form.budget")}
                      <select name="budget" disabled={pending} className="field font-normal">
                        {BUDGETS.map((b) => (
                          <option key={b.value} value={b.value}>
                            {t(b.key)}
                          </option>
                        ))}
                      </select>
                    </label>
                    <label className={`${label} sm:col-span-2`}>
                      {t("form.msg")}
                      <textarea name="msg" required disabled={pending} placeholder={t("form.msgPh")} className="field min-h-[9rem] resize-y font-normal" />
                    </label>
                  </div>

                  <div className="mt-8 border-t border-line pt-6">
                    <h4 className="font-bold">{t("contact.fitTitle")}</h4>
                    <ul className="mt-3 grid grid-cols-1 gap-x-5 gap-y-1.5 text-[0.95rem] text-muted sm:grid-cols-2">
                      {[1, 2, 3, 4].map((n) => (
                        <li key={n}>{t(`contact.fit${n}`)}</li>
                      ))}
                    </ul>
                    <p className="mt-4 text-[0.95rem] text-muted">{t("contact.notFit")}</p>
                  </div>

                  <button type="submit" disabled={pending} data-magnetic className="btn btn-light mt-8 w-full">
                    {pending ? t("form.sending") : t("form.submit")}
                    <Go />
                  </button>
                  {state.kind === "error" ? (
                    <p role="alert" className="mt-4 font-bold">
                      {state.msg}
                    </p>
                  ) : null}
                </>
              )}
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
