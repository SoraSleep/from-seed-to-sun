import { create } from "zustand";
import { CHAPTERS, chapterAt } from "@/content/chapters";
import { detectLocale, type Locale } from "@/content/i18n";

export type OverlayId = "archive" | "contact" | null;

type State = {
  progress: number;
  chapterIndex: number;
  overlay: OverlayId;
  soundOn: boolean;
  reducedMotion: boolean;
  quality: "high" | "low";
  webgl: boolean;
  locale: Locale;
  phase: "boot" | "play";
  bootPct: number;
  setProgress: (p: number) => void;
  setOverlay: (id: OverlayId) => void;
  setSoundOn: (v: boolean) => void;
  setReducedMotion: (v: boolean) => void;
  setQuality: (q: "high" | "low") => void;
  setWebgl: (v: boolean) => void;
  setLocale: (l: Locale) => void;
  setPhase: (p: "boot" | "play") => void;
  setBootPct: (n: number) => void;
};

function detectQuality(): "high" | "low" {
  if (typeof navigator === "undefined") return "high";
  const conn = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
  const mem = (navigator as Navigator & { deviceMemory?: number }).deviceMemory;
  if (conn?.saveData) return "low";
  if (mem !== undefined && mem <= 2) return "low";
  return "high";
}

export const useExperience = create<State>((set) => ({
  progress: 0,
  chapterIndex: 0,
  overlay: null,
  soundOn: false,
  reducedMotion: false,
  quality: detectQuality(),
  webgl: true,
  locale: detectLocale(),
  phase: "boot",
  bootPct: 0,
  setProgress: (p) => {
    const progress = Math.min(1, Math.max(0, p));
    set({ progress, chapterIndex: chapterAt(progress) });
  },
  setOverlay: (overlay) => set({ overlay }),
  setSoundOn: (soundOn) => set({ soundOn }),
  setReducedMotion: (reducedMotion) => set({ reducedMotion }),
  setQuality: (quality) => set({ quality }),
  setWebgl: (webgl) => set({ webgl }),
  setLocale: (locale) => {
    try {
      localStorage.setItem("sora-locale", locale);
    } catch {
      /* ignore */
    }
    if (typeof document !== "undefined") document.documentElement.lang = locale;
    set({ locale });
  },
  setPhase: (phase) => set({ phase }),
  setBootPct: (bootPct) => set({ bootPct }),
}));

export { CHAPTERS };
