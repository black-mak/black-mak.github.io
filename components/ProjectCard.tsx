"use client";

import Image from "next/image";
import { useI18n } from "@/lib/i18n";
import type { Project } from "@/lib/projects";
import { sound } from "@/lib/sound";
import Parallax from "./motion/Parallax";
import Reveal from "./motion/Reveal";
import TransitionLink from "./motion/TransitionLink";
import { Go } from "./motion/Icon";

/**
 * The work, uncovered: nothing sits on top of the image any more. The cover
 * travels into the case study when the project opens.
 */
export default function ProjectCard({
  project: p,
  aspect = "aspect-[16/10]",
  sizes,
  className = "",
}: {
  project: Project;
  aspect?: string;
  sizes: string;
  className?: string;
}) {
  const { t } = useI18n();
  const href = `/work/${p.slug}`;
  const title = t(`${p.key}title`);

  return (
    <article data-vt-scope className={`group ${className}`}>
      <Reveal kind="cut">
        <TransitionLink
          href={href}
          shared="case-cover"
          tabIndex={-1}
          aria-hidden="true"
          data-cursor="open"
          onClick={() => sound.click("pop")}
          className="block"
        >
          <div data-tilt data-vt className="bg-surface">
            <Parallax className={aspect} amount={4}>
              <Image
                src={p.img}
                alt=""
                width={1400}
                height={875}
                sizes={sizes}
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover"
              />
            </Parallax>
          </div>
        </TransitionLink>
      </Reveal>

      <div className="mt-5 grid grid-cols-1 gap-x-8 gap-y-4 border-t border-line pt-5 sm:grid-cols-[1fr_auto]">
        <div>
          <h3 className="t-3">
            <TransitionLink href={href} shared="case-cover" onClick={() => sound.click("pop")}>
              {title}
            </TransitionLink>
          </h3>
          <p className="mt-2 max-w-[52ch] text-muted">{t(`${p.key}out`)}</p>
        </div>
        <p className="label text-faint sm:max-w-[18ch] sm:text-end">{t(`${p.key}tags`)}</p>
      </div>
      <div className="mt-4 flex flex-wrap gap-x-7">
        <TransitionLink href={href} shared="case-cover" onClick={() => sound.click("pop")} className="link">
          {t("work.viewCaseStudy")}
          <Go />
        </TransitionLink>
        <a
          href={p.behance}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => sound.click("crisp")}
          className="inline-flex items-center gap-2 py-2 text-[0.95rem] font-bold text-muted transition-colors hover:text-ink"
        >
          {t("work.viewBehance")}
          <Go />
        </a>
      </div>
    </article>
  );
}
