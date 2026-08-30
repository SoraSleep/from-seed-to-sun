import { useEffect } from "react";
import { useExperience } from "@/store/experience";

export function useScrollProgress() {
  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    useExperience.getState().setReducedMotion(reduced);

    const onWheel = (e: WheelEvent) => {
      const st = useExperience.getState();
      if (st.overlay || st.phase !== "play") return;
      e.preventDefault();
      st.setProgress(st.progress + e.deltaY * 0.00042);
    };

    let touchY = 0;
    const onTouchStart = (e: TouchEvent) => {
      touchY = e.touches[0]?.clientY ?? 0;
    };
    const onTouchMove = (e: TouchEvent) => {
      const st = useExperience.getState();
      if (st.overlay || st.phase !== "play") return;
      const y = e.touches[0]?.clientY ?? touchY;
      const dy = touchY - y;
      touchY = y;
      st.setProgress(st.progress + dy * 0.0018);
    };

    const onKey = (e: KeyboardEvent) => {
      const st = useExperience.getState();
      if (e.key === "Escape") st.setOverlay(null);
      if (st.overlay || st.phase !== "play") return;
      if (e.key === "ArrowDown" || e.key === "j" || e.key === "PageDown") {
        e.preventDefault();
        st.setProgress(st.progress + 0.04);
      }
      if (e.key === "ArrowUp" || e.key === "k" || e.key === "PageUp") {
        e.preventDefault();
        st.setProgress(st.progress - 0.04);
      }
      const num = Number(e.key);
      if (num >= 1 && num <= 9) st.setProgress((num - 1) / 8);
    };

    window.addEventListener("wheel", onWheel, { passive: false });
    window.addEventListener("touchstart", onTouchStart, { passive: true });
    window.addEventListener("touchmove", onTouchMove, { passive: true });
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("wheel", onWheel);
      window.removeEventListener("touchstart", onTouchStart);
      window.removeEventListener("touchmove", onTouchMove);
      window.removeEventListener("keydown", onKey);
    };
  }, []);
}
