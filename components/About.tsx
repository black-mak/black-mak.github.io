"use client";

import dynamic from "next/dynamic";
import Image from "next/image";
import { useState } from "react";
import { useI18n } from "@/lib/i18n";
import { sound } from "@/lib/sound";
import { Go } from "./motion/Icon";
import Parallax from "./motion/Parallax";
import Reveal from "./motion/Reveal";
import SectionHead from "./SectionHead";
import Signature from "./Signature";

const CvViewer = dynamic(() => import("./CvViewer"), { ssr: false });

export default function About() {
  const { t } = useI18n();
  const [cv, setCv] = useState(false);
  const stats = [
    { n: "12+", label: t("about.stat1") },
    { n: "50+", label: t("about.stat2") },
    { n: "AR·EN", label: t("about.stat3") },
  ];

  return (
    <section id="about" className="section border-t border-line">
      <div className="container">
        <SectionHead index={t("about.index")} title={t("about.title")} note={t("about.note")} />

        <div className="grid grid-cols-1 gap-x-12 gap-y-14 lg:grid-cols-12">
          <Reveal kind="cut" className="lg:col-span-5">
            <Parallax className="aspect-[4/5]" amount={4}>
              <Image
                src="/profile.webp"
                alt="Portrait of Muhamed Alaa Elbank"
                width={640}
                height={800}
                sizes="(max-width: 1024px) 92vw, 40vw"
                className="h-full w-full object-cover grayscale"
              />
            </Parallax>
          </Reveal>

          <div className="lg:col-span-6 lg:col-start-7">
            <Reveal
              as="p"
              className="text-[clamp(1.35rem,2.1vw,2rem)] font-bold leading-snug"
            >
              <span dangerouslySetInnerHTML={{ __html: t("about.lede") }} />
            </Reveal>
            <Reveal className="mt-8 max-w-[62ch] space-y-5 text-muted">
              <p>{t("about.p1")}</p>
              <p>{t("about.p2")}</p>
            </Reveal>
            <Signature className="mt-8 w-56" />

            <Reveal as="dl" className="mt-12 grid grid-cols-1 border-t border-line sm:grid-cols-3 sm:gap-x-8">
              {stats.map((s) => (
                <div key={s.n} className="flex flex-row-reverse items-baseline justify-between gap-4 border-b border-line py-5 sm:flex-col-reverse sm:justify-end sm:border-b-0">
                  <dt className="label max-w-[20ch]">{s.label}</dt>
                  <dd className="latin display t-2 whitespace-nowrap">{s.n}</dd>
                </div>
              ))}
            </Reveal>

            <div className="mt-10 flex flex-wrap gap-3">
              <button
                type="button"
                data-magnetic
                onClick={() => {
                  sound.click("pop");
                  setCv(true);
                }}
                className="btn btn-light"
              >
                {t("about.cv")}
                <Go />
              </button>
              <a
                href="https://www.behance.net/Muhmed-alaa-el-bank"
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-ghost"
              >
                Behance
                <Go />
              </a>
            </div>
          </div>
        </div>
      </div>
      {cv ? <CvViewer open onClose={() => setCv(false)} /> : null}
    </section>
  );
}
