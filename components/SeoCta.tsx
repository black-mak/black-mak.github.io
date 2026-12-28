"use client";

import { useI18n } from "@/lib/i18n";
import Headline from "./motion/Headline";
import { Go } from "./motion/Icon";
import TransitionLink from "./motion/TransitionLink";

// The closing bridge on SEO landing pages: from the argument to the proof.
export default function SeoCta() {
  const { t } = useI18n();
  return (
    <section className="section border-t border-line bg-surface">
      <div className="container grid grid-cols-1 gap-x-10 gap-y-10 lg:grid-cols-12 lg:items-end">
        <div className="lg:col-span-7">
          <p className="label mb-5 text-faint">{t("seo.eyebrow")}</p>
          <Headline className="t-1" html={t("seo.title")} />
        </div>
        <div className="lg:col-span-5">
          <p className="lede">{t("seo.text")}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <TransitionLink href="/#start-a-project" data-magnetic className="btn btn-light">
              {t("seo.cta")}
              <Go />
            </TransitionLink>
            <TransitionLink href="/#work" className="btn btn-ghost">
              {t("seo.work")}
            </TransitionLink>
          </div>
        </div>
      </div>
    </section>
  );
}
