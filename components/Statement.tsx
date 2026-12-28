"use client";

import { useI18n } from "@/lib/i18n";
import Headline from "./motion/Headline";
import { Go } from "./motion/Icon";

export default function Statement() {
  const { t } = useI18n();
  return (
    <section className="section border-t border-line">
      <div className="container flex flex-col items-start gap-10 lg:flex-row lg:items-end lg:justify-between">
        <Headline className="t-1 max-w-[17ch]" html={t("work.cta.line")} />
        <a href="#start-a-project" data-magnetic className="btn btn-light shrink-0">
          {t("work.cta.btn")}
          <Go />
        </a>
      </div>
    </section>
  );
}
