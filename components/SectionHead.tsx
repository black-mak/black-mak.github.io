import type { ReactNode } from "react";
import Headline from "./motion/Headline";
import Reveal from "./motion/Reveal";

/** One opening for every section: label, headline, and the note beside it. */
export default function SectionHead({
  index,
  title,
  note,
  size = "t-1",
  children,
}: {
  index: string;
  title: string;
  note?: string;
  size?: "t-1" | "t-2";
  children?: ReactNode;
}) {
  return (
    <header className="mb-[clamp(2.75rem,6vw,6rem)] grid grid-cols-1 gap-x-10 gap-y-8 lg:grid-cols-12 lg:items-end">
      <div className={note || children ? "lg:col-span-8" : "lg:col-span-12"}>
        <p className="label mb-5 text-faint">{index}</p>
        <Headline className={size} html={title} />
      </div>
      {note || children ? (
        <Reveal className="lg:col-span-4">
          {note ? <p className="lede">{note}</p> : null}
          {children}
        </Reveal>
      ) : null}
    </header>
  );
}
