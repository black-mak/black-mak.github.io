"use client";

import { useI18n } from "@/lib/i18n";
import TransitionLink from "./motion/TransitionLink";
import { Go } from "./motion/Icon";

const WORD = "BLACK-MAK";
const WHATSAPP =
  "https://wa.me/201002462821?text=Hi%20Muhamed%2C%20I%20found%20BLACK-MAK%20and%20I%27d%20like%20to%20discuss%20a%20branding%20project.";

const PAGES = [
  { href: "/#work", key: "nav.work" },
  { href: "/#services", key: "nav.services" },
  { href: "/#about", key: "nav.about" },
  { href: "/#pricing", key: "nav.pricing" },
];
const OUT = [
  { href: WHATSAPP, label: "WhatsApp" },
  {
    href: "mailto:makeenmuhamed31@gmail.com?subject=New%20Brand%20Project%20%E2%80%94%20BLACK-MAK",
    label: "Email",
  },
  { href: "https://www.behance.net/Muhmed-alaa-el-bank", label: "Behance" },
];

export default function Footer() {
  const { t } = useI18n();
  const line = "py-1.5 text-muted transition-colors hover:text-ink";

  return (
    <footer className="overflow-hidden border-t border-line pt-[clamp(3.5rem,7vw,6rem)]">
      <div className="container grid grid-cols-1 gap-12 lg:grid-cols-12">
        <div className="lg:col-span-6">
          <p className="t-3 max-w-[24ch]">{t("footer.sig")}</p>
          <p className="mt-5 max-w-[42ch] text-muted">{t("footer.tagline")}</p>
          <TransitionLink href="/#start-a-project" data-magnetic className="btn btn-light mt-8">
            {t("nav.cta")}
            <Go />
          </TransitionLink>
        </div>
        <nav className="grid grid-cols-2 gap-8 lg:col-span-5 lg:col-start-8" aria-label="Footer">
          <div className="flex flex-col items-start">
            {PAGES.map((p) => (
              <TransitionLink key={p.href} href={p.href} className={line}>
                {t(p.key)}
              </TransitionLink>
            ))}
            <TransitionLink href="/mak-cortex" className={`${line} latin`}>
              MAK CORTEX
            </TransitionLink>
          </div>
          <div className="flex flex-col items-start">
            <a href="https://black-mak.github.io/muhamed-cv/" target="_blank" rel="noopener noreferrer" className={line}>
              {t("nav.cv")}
            </a>
            {OUT.map((o) => (
              <a
                key={o.label}
                href={o.href}
                className={line}
                {...(o.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
              >
                {o.label}
              </a>
            ))}
          </div>
        </nav>
      </div>

      {/* Brand wordmark: always Latin, always left to right. */}
      <div data-rise="" className="relative mt-[clamp(3rem,7vw,6rem)] select-none overflow-hidden" aria-hidden="true">
        <div
          dir="ltr"
          translate="no"
          className="giant-word flex justify-center whitespace-nowrap pb-[0.04em] text-[15.2vw]"
        >
          {WORD.split("").map((ch, i) => (
            <span key={i} className="giant-letter">
              {ch}
            </span>
          ))}
        </div>
      </div>

      <div className="border-t border-line">
        <div className="container label flex flex-col justify-between gap-2 py-5 pb-24 text-faint sm:flex-row sm:pb-5">
          <span>{t("footer.rights")}</span>
          <span>{t("footer.end")}</span>
        </div>
      </div>
    </footer>
  );
}
