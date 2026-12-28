"use client";

import { useI18n } from "@/lib/i18n";

export default function SignalStrip() {
  const { t } = useI18n();
  return (
    <section aria-label="BLACK-MAK facts" className="border-y border-line bg-surface">
      <ul className="container grid grid-cols-1 gap-x-8 sm:grid-cols-2 lg:grid-cols-4">
        {["signal.1", "signal.2", "signal.3", "signal.4"].map((k) => (
          <li key={k} className="label border-line py-3 max-sm:border-b max-sm:last:border-b-0 sm:py-5">
            {t(k)}
          </li>
        ))}
      </ul>
    </section>
  );
}
