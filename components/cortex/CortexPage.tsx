"use client";

import Image from "next/image";
import type { CSSProperties } from "react";
import { COPY, OUTPUTS, PRODUCT } from "@/lib/cortex";
import { useI18n } from "@/lib/i18n";
import { STAGGER } from "@/lib/motion";
import Accordion from "../Accordion";
import { MARK_D } from "../BrandMark";
import Headline from "../motion/Headline";
import { Down, Go } from "../motion/Icon";
import Reveal from "../motion/Reveal";
import SectionHead from "../SectionHead";
import Demo from "./Demo";
import Marked from "./Marked";
import Stage from "./Stage";

const ASK = `https://wa.me/201002462821?text=${encodeURIComponent("Hi Muhamed, I'd like to know more about MAK CORTEX.")}`;
const at = (i: number) => ({ "--i": i }) as CSSProperties;

export default function CortexPage() {
  const { lang } = useI18n();
  const c = COPY[lang];
  const shot = PRODUCT.screenshot;

  return (
    <main className="obsidian overflow-x-clip">
      {/* The name at full width, with the promise set into the space MAK leaves */}
      <section id="top" className="relative overflow-hidden pb-[clamp(2.5rem,5vw,4.5rem)] pt-[clamp(6.5rem,13vh,9rem)]">
        <svg viewBox="0 0 155 150" className="cx-ghost pointer-events-none absolute" fill="none" stroke="currentColor" aria-hidden="true">
          <path d={MARK_D} strokeWidth=".3" />
        </svg>
        <div className="container relative">
          <p className="label">{c.status}</p>
          <div className="relative mt-5">
            <h1 className="latin display cx-name" dir="ltr">
              <span className="settle block rtl:text-right">MAK</span>{" "}
              <span className="settle block rtl:text-right" style={at(1)}>
                CORTEX
              </span>
            </h1>
            <p className="lede settle mt-8 lg:absolute lg:end-0 lg:top-[1.2vw] lg:mt-0 lg:w-[37%]" style={at(2)}>
              {c.lede}
            </p>
          </div>
          <div className="settle mt-8 flex flex-col gap-3 sm:flex-row" style={at(2)}>
            <a href="#license" data-magnetic className="btn btn-light">
              {c.buy}
              <Down />
            </a>
            <a href="#demo" data-magnetic className="btn btn-ghost">
              {c.how}
              <Down />
            </a>
          </div>
        </div>
      </section>

      <section id="outputs" className="section border-t border-line">
        <div className="container">
          <SectionHead index={c.whatLabel} title={c.whatTitle} />
          <ul className="border-t border-line">
            {OUTPUTS.map((o, i) => (
              <Reveal as="li" key={o.id} delay={i * STAGGER.item} className="border-b border-line">
                <a href={`#output-${o.id}`} className="group row-hover flex items-center justify-between gap-6 py-[clamp(1.1rem,2.4vw,2.1rem)]">
                  <span className="display t-2">{o.name[lang]}</span>
                  <span className="flex items-center gap-8">
                    <span className="hidden w-[clamp(7rem,11vw,11rem)] md:block">
                      <Stage at={i} single />
                    </span>
                    <Down className="text-2xl" />
                  </span>
                </a>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <Demo />

      <section className="container pb-[var(--section)]" aria-label={c.howLabel}>
        {shot ? (
          <Reveal kind="cut">
            <Image src={shot.src} width={shot.width} height={shot.height} alt={shot.alt[lang]} sizes="94vw" className="w-full" />
          </Reveal>
        ) : (
          <p className="grid aspect-[16/9] place-items-center border border-dashed border-line-strong bg-surface">
            <Marked text={c.shot} />
          </p>
        )}
      </section>

      <section id="why" className="section border-t border-line bg-surface">
        <div className="container">
          <p className="label mb-6 text-faint">{c.whyLabel}</p>
          <Headline className="cx-why normal-case" html={c.why} />
          <div className="mt-[clamp(3rem,6vw,6rem)] grid grid-cols-1 gap-x-10 gap-y-12 lg:grid-cols-12">
            <Reveal as="figure" className="lg:col-span-6">
              <blockquote className="lede max-w-[56ch]">{c.statement}</blockquote>
              <figcaption className="mt-5 font-bold">{c.by}</figcaption>
            </Reveal>
            <dl className="border-t border-line lg:col-span-5 lg:col-start-8">
              {c.facts.map(([k, v], i) => (
                <Reveal key={k} delay={i * STAGGER.item} className="border-b border-line py-5">
                  <dt className="t-3">{k}</dt>
                  <dd className="mt-1 text-muted">{v}</dd>
                </Reveal>
              ))}
            </dl>
          </div>
        </div>
      </section>

      <section id="license" className="section border-t border-line">
        <div className="container grid grid-cols-1 gap-x-10 gap-y-12 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <p className="label mb-5 text-faint">{c.licenseLabel}</p>
            <Headline className="t-1" html={c.licenseTitle} />
            <p className="lede mt-8">{c.licenseNote}</p>
          </div>
          <Reveal className="lg:col-span-6">
            <div className="border border-line-strong bg-surface p-[clamp(1.5rem,3vw,3rem)]">
              <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-4">
                <div>
                  <h3 className="latin display t-3 force-ltr whitespace-nowrap normal-case">MAK CORTEX v1</h3>
                  <p className="mt-2 text-muted">{c.one}</p>
                </div>
                <p className="latin display t-1 force-ltr">
                  <Marked text="[price]" />
                </p>
              </div>
              <h4 className="mt-9 font-bold">{c.includes}</h4>
              <ul className="mt-3 grid grid-cols-1 gap-x-6 gap-y-2 sm:grid-cols-2">
                {OUTPUTS.map((o) => (
                  <li key={o.id} className="flex items-center gap-3">
                    <svg viewBox="0 0 16 16" className="ico" aria-hidden="true">
                      <path d="m2.500 8.500 3.500 3.500 7.500-8" />
                    </svg>
                    {o.name[lang]}
                  </li>
                ))}
              </ul>
              <dl className="mt-8 border-t border-line">
                {c.specs.map(([k, v]) => (
                  <div key={k} className="flex flex-wrap justify-between gap-x-6 border-b border-line py-3.5">
                    <dt className="text-muted">{k}</dt>
                    <dd className="font-bold">
                      <Marked text={v} />
                    </dd>
                  </div>
                ))}
              </dl>
              {PRODUCT.checkoutUrl ? (
                <a href={PRODUCT.checkoutUrl} target="_blank" rel="noopener noreferrer" data-magnetic className="btn btn-light mt-8 w-full">
                  {c.checkout(PRODUCT.provider)}
                  <Go />
                </a>
              ) : (
                <p className="mt-8 flex min-h-[3.25rem] flex-wrap items-center justify-center gap-x-3 gap-y-1 border border-dashed border-line-strong px-5 py-3 text-center">
                  {c.pending} <Marked text="[checkout URL]" />
                </p>
              )}
              <a href={ASK} target="_blank" rel="noopener noreferrer" className={`btn mt-3 w-full ${PRODUCT.checkoutUrl ? "btn-ghost" : "btn-light"}`}>
                {c.ask}
                <Go />
              </a>
            </div>
          </Reveal>
        </div>
      </section>

      <section id="faq" className="section border-t border-line">
        <div className="container grid grid-cols-1 gap-x-10 gap-y-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="label mb-5 text-faint">{c.faqLabel}</p>
            <Headline className="t-2" html={c.faqTitle} />
          </div>
          <div className="lg:col-span-8">
            <Accordion items={c.faq.map(([q, a]) => ({ q, a: <Marked text={a} /> }))} />
          </div>
        </div>
      </section>
    </main>
  );
}
