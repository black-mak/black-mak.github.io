import type { Metadata } from "next";
import CortexPage from "@/components/cortex/CortexPage";
import { LAUNCH_READY } from "@/lib/cortex";

const TITLE = "MAK CORTEX — Branding & Identity Extension for Adobe Illustrator | BLACK-MAK";
const DESCRIPTION =
  "MAK CORTEX is an Adobe Illustrator extension for branding and identity: logo grids, presentations, brand guidelines, mockups and print-safe exports. One-time v1 license.";
const URL = "https://black-mak.vercel.app/mak-cortex";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: URL },
  // Out of search engines until every placeholder in lib/cortex.ts is filled.
  robots: LAUNCH_READY ? { index: true, follow: true } : { index: false, follow: true },
  openGraph: { title: TITLE, description: DESCRIPTION, url: URL, type: "website" },
};

export default function Page() {
  return <CortexPage />;
}
