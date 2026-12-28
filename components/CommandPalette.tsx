"use client";

import dynamic from "next/dynamic";
import { useCallback, useEffect, useState } from "react";
import { sound } from "@/lib/sound";

const Panel = dynamic(() => import("./PalettePanel"), { ssr: false });

/** Listens for Cmd/Ctrl+K and the header button. The panel loads on first use. */
export default function CommandPalette() {
  const [open, setOpen] = useState(false);
  const [used, setUsed] = useState(false);

  useEffect(() => {
    if (open) setUsed(true);
  }, [open]);
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (!(e.metaKey || e.ctrlKey) || e.key.toLowerCase() !== "k") return;
      e.preventDefault();
      sound.click("pop");
      setOpen((v) => !v);
    };
    const onOpen = () => {
      sound.click("pop");
      setOpen(true);
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener("open-command-palette", onOpen);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("open-command-palette", onOpen);
    };
  }, []);

  const close = useCallback(() => setOpen(false), []);
  return used ? <Panel open={open} onClose={close} /> : null;
}
