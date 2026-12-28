// ============================================================================
// MAK CORTEX: everything the /mak-cortex page says, in one file.
//
// TO LAUNCH, fill the values in PRODUCT. While any of them is null the page
// shows a marked placeholder such as [price] in its place, stays out of search
// engines and stays out of the sitemap.
//
// The feature descriptions, the developer statement and the working facts are
// the owner's own text from the CV site (components/IllustratorTool.tsx).
// ============================================================================
import type { Lang } from "./i18n";

type Text = Record<Lang, string>;

export const PRODUCT: {
  price: string | null;
  checkoutUrl: string | null;
  provider: "Gumroad" | "Lemon Squeezy";
  compatibility: Text | null;
  releaseDate: Text | null;
  refundPolicy: Text | null;
  installSteps: Text | null;
  licenseTerms: Text | null;
  mockups: Text | null;
  screenshot: { src: string; width: number; height: number; alt: Text } | null;
} = {
  price: null, // e.g. "$00"
  checkoutUrl: null, // the product page on Gumroad or Lemon Squeezy
  provider: "Gumroad",
  compatibility: null,
  releaseDate: null,
  refundPolicy: null,
  installSteps: null,
  licenseTerms: null,
  mockups: null, // what the mockups feature does, in your words
  screenshot: null, // e.g. { src: "/images/cortex/panel.webp", ... }
};

export const LAUNCH_READY = Object.values(PRODUCT).every((v) => v !== null);

export const OUTPUTS: { id: "grids" | "presentation" | "guidelines" | "mockups" | "export"; name: Text; desc: Text | null }[] = [
  {
    id: "grids",
    name: { en: "Logo Grids", ar: "شبكات الشعار" },
    desc: {
      en: "Generates mathematically flawless construction grids, 45° angle bisectors, apex tangent lines, and optical circle boundaries directly on dedicated layers.",
      ar: "توليد شبكات بناء هندسية دقيقة بدقة متناهية، تشمل منصفات الزوايا 45 درجة وخطوط المماس والدوائر البصرية على طبقات مخصصة ومنظمة.",
    },
  },
  {
    id: "presentation",
    name: { en: "Presentations", ar: "العروض التقديمية" },
    desc: {
      en: "Automates client-ready presentation artboards with contrast stress-testing, responsive scale validation, and editorial context framing.",
      ar: "أتمتة ألواح العرض التقديمي الفاخرة للعملاء بنقرة واحدة، مع اختبارات التباين والوضوح والرسوخ البصري في مختلف الأحجام والمساحات.",
    },
  },
  {
    id: "guidelines",
    name: { en: "Brand Guidelines", ar: "دليل الهوية" },
    desc: {
      en: "Compiles mathematical clear-space rules, minimum reproduction thresholds, Pantone/CMYK/RGB/HEX color codes, and locked typographic scales.",
      ar: "توليد فوري لدليل استخدام الشعار الشامل، متضمناً مسافات الأمان الرياضية والحد الأدنى للطباعة ورموز الألوان وقواعد الطباعة المتوازنة.",
    },
  },
  { id: "mockups", name: { en: "Mockups", ar: "الموك أب" }, desc: PRODUCT.mockups },
  {
    id: "export",
    name: { en: "Print-safe Exports", ar: "تصدير آمن للطباعة" },
    desc: {
      en: "One-click batch export packaging across vector (AI, EPS, SVG, PDF) and optimized raster (PNG24, WebP) formats structured in professional folder taxonomies.",
      ar: "تصدير دفعي منظم بضغطة زر واحدة لكافة ملفات الشعار بالصيغ الطباعية والرقمية (AI, EPS, SVG, PDF, PNG24, WebP) مقسمة في مجلدات تنفيذية احترافية.",
    },
  },
];

/** A copy string may hold [placeholder] tokens; the page marks them. */
export const COPY = {
  en: {
    status: "Adobe Illustrator extension, in active development",
    lede: "A branding and identity extension for Adobe Illustrator: logo grids, presentations, brand guidelines, mockups and print-safe exports.",
    buy: "Get the v1 license",
    how: "See how it works",
    whatLabel: "What it does",
    whatTitle: "One mark in.<br/><em>Five outputs.</em>",
    howLabel: "How it works",
    howTitle: "Follow one mark<br/><em>through the set.</em>",
    howNote: "Scroll, or pick an output. The drawings below were made for this page.",
    shot: "[product screenshot]",
    whyLabel: "Why a designer needs it",
    why: "It doesn't just save hours of work on every project; it gives the results a refined, signature look, while keeping the designer in complete control of their creativity.",
    statement:
      "I'm currently developing an extension that works as an automation tool for Adobe Illustrator, built for brand and visual identity designers. It saves a great deal of time with a single click, generating precise logo construction grids, logo presentations, professional brand guidelines, and organized logo export packages with exceptional accuracy.",
    by: "Muhamed Alaa, designer and developer",
    facts: [
      ["Single-click run", "Each output is generated in one run, from the mark on your artboard."],
      ["Non-destructive", "Your original artwork is left as you drew it."],
      ["Dedicated layers", "Construction grids are placed on their own layer."],
    ],
    licenseLabel: "License",
    licenseTitle: "Pay once.<br/><em>Keep v1.</em>",
    licenseNote: "MAK CORTEX v1 is a one-time license. No subscription.",
    one: "One-time license",
    includes: "Included in v1",
    specs: [
      ["Works in", "Adobe Illustrator [compatibility]"],
      ["Release", "[release date]"],
      ["Refunds", "[refund policy]"],
    ],
    checkout: (p: string) => `Buy on ${p}`,
    pending: "Checkout opens here:",
    ask: "Ask about MAK CORTEX on WhatsApp",
    faqLabel: "FAQ",
    faqTitle: "Before<br/><em>you buy.</em>",
    faq: [
      ["What is MAK CORTEX?", "An Adobe Illustrator extension for branding and identity work. It produces logo grids, presentations, brand guidelines, mockups and print-safe exports."],
      ["Is it a subscription?", "No. Version 1 is a one-time license: you pay once and keep v1."],
      ["Does it change my original artwork?", "No. It runs without altering your artwork, and construction grids are placed on their own layer."],
      ["Which file formats does it export?", "Vector: AI, EPS, SVG and PDF. Raster: PNG24 and WebP."],
      ["Which versions of Illustrator does it support?", "[compatibility]"],
      ["How do I install it?", "[installation steps]"],
      ["What does the license cover?", "[license terms]"],
      ["Can I buy it today?", "It is in active development. Release: [release date]."],
    ],
  },
  ar: {
    status: "إضافة لبرنامج Adobe Illustrator، قيد التطوير المتقدم",
    lede: "إضافة للبراندنج والهوية البصرية داخل Adobe Illustrator: شبكات الشعار، والعروض التقديمية، ودليل الهوية، والموك أب، والتصدير الآمن للطباعة.",
    buy: "احصل على رخصة الإصدار الأول",
    how: "شاهد كيف تعمل",
    whatLabel: "ماذا تفعل",
    whatTitle: "شعار واحد.<br/><em>خمسة مخرجات.</em>",
    howLabel: "كيف تعمل",
    howTitle: "تتبّع شعارًا واحدًا<br/><em>عبر المجموعة كاملة.</em>",
    howNote: "مرّر الصفحة أو اختر أحد المخرجات. الرسومات أدناه مرسومة خصيصًا لهذه الصفحة.",
    shot: "[product screenshot]",
    whyLabel: "لماذا يحتاجها المصمم",
    why: "ولا تكتفي الإكستنشن بتوفير ساعات من العمل في كل مشروع، بل تمنح النتائج طابعاً راقياً وبصمة خاصة، مع إبقاء المصمم متحكماً بالكامل في إبداعه.",
    statement:
      "إنني أعمل حالياً على تطوير إكستنشن (Extension) تعمل كأتوميشن لبرنامج Adobe Illustrator، مخصصة لمصممي الهويات البصرية (Visual Identity)، وتوفّر الكثير من الوقت بنقرة واحدة؛ إذ تولّد بدقة شبكات بناء الشعارات (Logo Grids)، وعروض الشعار التقديمية (Logo Presentation)، وبراند جايدلاين احترافياً (Brand Guidelines)، إضافةً إلى حزم تصدير منظّمة لملفات الشعارات بدقة شديدة.",
    by: "محمد علاء، المصمم والمطوّر",
    facts: [
      ["تشغيل بنقرة واحدة", "يُنشأ كل مخرج في تشغيل واحد انطلاقًا من الشعار على لوح العمل."],
      ["بلا أي إتلاف", "يبقى عملك الأصلي كما رسمته."],
      ["طبقات مخصصة", "توضع شبكات البناء على طبقة مستقلة بها."],
    ],
    licenseLabel: "الرخصة",
    licenseTitle: "ادفع مرة واحدة.<br/><em>واحتفظ بالإصدار الأول.</em>",
    licenseNote: "الإصدار الأول من MAK CORTEX برخصة تُدفع مرة واحدة، دون اشتراك.",
    one: "رخصة تُدفع مرة واحدة",
    includes: "يشمل الإصدار الأول",
    specs: [
      ["يعمل داخل", "Adobe Illustrator [compatibility]"],
      ["موعد الإصدار", "[release date]"],
      ["الاسترداد", "[refund policy]"],
    ],
    checkout: (p: string) => `الشراء عبر ${p}`,
    pending: "رابط الدفع هنا:",
    ask: "اسأل عن MAK CORTEX عبر واتساب",
    faqLabel: "الأسئلة الشائعة",
    faqTitle: "قبل<br/><em>أن تشتري.</em>",
    faq: [
      ["ما هي MAK CORTEX؟", "إضافة لبرنامج Adobe Illustrator لأعمال البراندنج والهوية البصرية. تُنتج شبكات الشعار والعروض التقديمية ودليل الهوية والموك أب وملفات تصدير آمنة للطباعة."],
      ["هل هي اشتراك؟", "لا. الإصدار الأول برخصة تُدفع مرة واحدة وتبقى لك."],
      ["هل تغيّر عملي الأصلي؟", "لا. تعمل دون تعديل عملك الأصلي، وتوضع شبكات البناء على طبقة مستقلة."],
      ["ما صيغ الملفات التي تصدّرها؟", "متجهات: AI وEPS وSVG وPDF. نقطية: PNG24 وWebP."],
      ["ما إصدارات Illustrator المدعومة؟", "[compatibility]"],
      ["كيف أثبّتها؟", "[installation steps]"],
      ["ماذا تشمل الرخصة؟", "[license terms]"],
      ["هل يمكنني شراؤها اليوم؟", "هي قيد التطوير المتقدم. موعد الإصدار: [release date]."],
    ],
  },
} as const;

/** Swaps a token for its real value once PRODUCT holds one. */
export function resolve(text: string, lang: Lang) {
  const values: Record<string, string | null | undefined> = {
    "[price]": PRODUCT.price,
    "[compatibility]": PRODUCT.compatibility?.[lang],
    "[release date]": PRODUCT.releaseDate?.[lang],
    "[refund policy]": PRODUCT.refundPolicy?.[lang],
    "[installation steps]": PRODUCT.installSteps?.[lang],
    "[license terms]": PRODUCT.licenseTerms?.[lang],
  };
  return text.replace(/\[[^\]]+\]/g, (token) => values[token] ?? token);
}
