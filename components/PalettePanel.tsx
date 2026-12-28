"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import { useI18n } from "@/lib/i18n";
import { DUR, EASE } from "@/lib/motion";
import { scrollToTarget } from "@/lib/scroll";
import { sound } from "@/lib/sound";
import { useDialog } from "@/lib/useDialog";

type Command = {
  id: string;
  en: string;
  ar: string;
  hintEn: string;
  hintAr: string;
  run: () => void;
};

export default function PalettePanel({ open, onClose }: { open: boolean; onClose: () => void }) {
  const { lang, setLang } = useI18n();
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [at, setAt] = useState(0);
  const [toast, setToast] = useState("");
  const list = useRef<HTMLUListElement>(null);
  const panel = useDialog<HTMLDivElement>(open, onClose);
  const ar = lang === "ar";

  useEffect(() => {
    if (open) return;
    setQuery("");
    setAt(0);
  }, [open]);
  useEffect(() => {
    if (!toast) return;
    const id = window.setTimeout(() => setToast(""), 2400);
    return () => window.clearTimeout(id);
  }, [toast]);
  useEffect(() => {
    list.current?.querySelector('[aria-selected="true"]')?.scrollIntoView({ block: "nearest" });
  }, [at]);

  const jump = (id: string) => () => {
    const el = document.getElementById(id);
    // Wait for the dialog to release the page before moving it.
    if (el) window.setTimeout(() => scrollToTarget(el), DUR.instant * 1000);
    else router.push(`/#${id}`);
  };
  const visit = (url: string) => () => window.open(url, "_blank", "noopener,noreferrer");
  const copy = (text: string, label: string) => () => {
    navigator.clipboard
      ?.writeText(text)
      .then(() => setToast(ar ? `تم نسخ ${label}` : `Copied ${label} to clipboard`))
      .catch(() => {});
  };

  const commands: Command[] = [
    { id: "work", en: "Featured Case Studies & Work", ar: "أعمال الاستوديو ودراسات الحالة", hintEn: "8 curated brand projects", hintAr: "٨ مشاريع هوية مختارة", run: jump("work") },
    { id: "services", en: "Services & Capabilities", ar: "الخدمات والقدرات التصميمية", hintEn: "Logos, systems, calligraphy", hintAr: "شعارات، أنظمة، خط عربي", run: jump("services") },
    { id: "estimator", en: "Project Scope & Budget Estimator", ar: "حاسبة نطاق وميزانية المشروع", hintEn: "Interactive pricing calculator", hintAr: "حاسبة تسعير تفاعلية فورية", run: jump("estimator") },
    { id: "pricing", en: "Studio Investment & Packages", ar: "باقات الاستثمار والأسعار", hintEn: "Essential, Professional, Enterprise", hintAr: "الأساسية، الاحترافية، المؤسسية", run: jump("pricing") },
    { id: "about", en: "About BLACK-MAK Studio", ar: "عن استوديو بلاك ماك", hintEn: "Design philosophy & background", hintAr: "فلسفة التصميم والنشأة", run: jump("about") },
    { id: "start", en: "Start a Project Brief", ar: "بدء مشروع جديد واستمارة البريف", hintEn: "Send direct project brief", hintAr: "إرسال تفاصيل المشروع مباشرة", run: jump("start-a-project") },
    { id: "cortex", en: "MAK CORTEX", ar: "MAK CORTEX", hintEn: "Adobe Illustrator extension", hintAr: "إضافة لبرنامج Adobe Illustrator", run: () => router.push("/mak-cortex") },
    {
      id: "whatsapp",
      en: "Fast Track via WhatsApp",
      ar: "تواصل مباشر وفوري عبر واتساب",
      hintEn: "+20 101 779 9516",
      hintAr: "+20 101 779 9516",
      run: visit(`https://wa.me/201017799516?text=${encodeURIComponent("Hello BLACK-MAK Studio, I would like to discuss a brand identity project.")}`),
    },
    { id: "behance", en: "Official Behance Portfolio", ar: "معرض الأعمال الرسمي على بيهانس", hintEn: "Full case studies & archive", hintAr: "دراسات الحالة الكاملة والأرشيف", run: visit("https://www.behance.net/Muhmed-alaa-el-bank") },
    { id: "cv", en: "Designer Dossier & Personal CV", ar: "السيرة الذاتية وملف المصمم الشخصي", hintEn: "Interactive Swiss portfolio", hintAr: "الملف التفاعلي الموثق", run: visit("https://black-mak.github.io/muhamed-cv/") },
    { id: "lang", en: "التبديل إلى العربية", ar: "Switch to English", hintEn: "واجهة باللغة العربية", hintAr: "English interface", run: () => setLang(ar ? "en" : "ar") },
    {
      id: "sound",
      en: sound.isMuted() ? "Unmute Studio Sound" : "Mute Studio Sound",
      ar: sound.isMuted() ? "تفعيل المؤثرات الصوتية" : "كتم المؤثرات الصوتية",
      hintEn: "Subtle mechanical haptics",
      hintAr: "نقرات لمسية ميكانيكية خفيفة",
      run: () => {
        const muted = sound.toggleMute();
        setToast(muted ? (ar ? "تم كتم الصوت" : "Sound Muted") : ar ? "تم تفعيل الصوت" : "Sound Enabled");
      },
    },
    { id: "email", en: "Copy Direct Email Address", ar: "نسخ البريد الإلكتروني المباشر", hintEn: "makeenmuhamed31@gmail.com", hintAr: "makeenmuhamed31@gmail.com", run: copy("makeenmuhamed31@gmail.com", "Email") },
    { id: "phone", en: "Copy WhatsApp / Direct Phone", ar: "نسخ رقم الواتساب والهاتف", hintEn: "+20 101 779 9516", hintAr: "+20 101 779 9516", run: copy("+201017799516", "Phone") },
  ];
  const q = query.trim().toLowerCase();
  const shown = commands.filter((c) => !q || [c.en, c.ar, c.hintEn, c.hintAr].some((s) => s.toLowerCase().includes(q)));

  const pick = (c: Command | undefined) => {
    if (!c) return;
    sound.click("crisp");
    onClose();
    c.run();
  };
  const onKeyDown = (e: KeyboardEvent) => {
    if (e.key === "Enter") {
      e.preventDefault();
      pick(shown[at]);
    }
    const step = e.key === "ArrowDown" ? 1 : e.key === "ArrowUp" ? -1 : 0;
    if (!step || !shown.length) return;
    e.preventDefault();
    setAt((i) => (i + step + shown.length) % shown.length);
  };

  return (
    <>
      <p
        role="status"
        className={`fixed bottom-24 left-1/2 z-[220] -translate-x-1/2 bg-ink px-5 py-3 font-bold text-bg transition-opacity ${toast ? "" : "pointer-events-none opacity-0"}`}
      >
        {toast}
      </p>
      <AnimatePresence>
        {open ? (
          <motion.div
            className="fixed inset-0 z-[200] flex items-start justify-center px-4 pt-[12vh]"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: DUR.instant, ease: EASE.out }}
          >
            <div className="absolute inset-0 bg-bg/90" onClick={onClose} />
            <motion.div
              ref={panel}
              role="dialog"
              aria-modal="true"
              aria-label={ar ? "قائمة سريعة" : "Quick actions"}
              data-lenis-prevent
              onKeyDown={onKeyDown}
              className="relative flex max-h-[72vh] w-full max-w-xl flex-col border border-line-strong bg-surface"
              initial={{ y: -12 }}
              animate={{ y: 0 }}
              exit={{ y: -12 }}
              transition={{ duration: DUR.quick, ease: EASE.out }}
            >
              <input
                type="text"
                role="combobox"
                aria-expanded="true"
                aria-controls="palette-list"
                aria-activedescendant={shown[at] ? `palette-${shown[at].id}` : undefined}
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setAt(0);
                }}
                placeholder={ar ? "ابحث عن قسم، خدمة، أو إجراء سريع..." : "Type a command, section, or action..."}
                aria-label={ar ? "ابحث" : "Search commands"}
                className="min-h-[4rem] w-full border-b border-line bg-transparent px-5 text-lg outline-none placeholder:text-faint"
              />
              <ul ref={list} id="palette-list" role="listbox" className="overflow-y-auto p-2">
                {shown.map((c, i) => (
                  <li
                    key={c.id}
                    id={`palette-${c.id}`}
                    role="option"
                    aria-selected={i === at}
                    onClick={() => pick(c)}
                    onPointerMove={() => setAt(i)}
                    className={`cursor-pointer px-3 py-2.5 ${i === at ? "bg-ink text-bg" : ""}`}
                  >
                    <span className="block font-bold">{ar ? c.ar : c.en}</span>
                    <span dir="auto" className={`block text-sm ${i === at ? "" : "text-muted"}`}>
                      {ar ? c.hintAr : c.hintEn}
                    </span>
                  </li>
                ))}
                {!shown.length ? (
                  <li className="px-3 py-8 text-center text-muted">{ar ? "لا توجد نتائج مطابقة" : "No matching commands"}</li>
                ) : null}
              </ul>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
