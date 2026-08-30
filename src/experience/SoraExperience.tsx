import { Component, lazy, Suspense, useEffect, type ReactNode } from "react";
import { Overlay } from "@/ui/Overlay";
import { useScrollProgress } from "./useScrollProgress";
import { CHAPTERS } from "@/content/chapters";
import { COPY, LOCALES } from "@/content/i18n";
import { useExperience } from "@/store/experience";

const CanvasWorld = lazy(() =>
  import("./scene/CanvasWorld").then((m) => ({ default: m.CanvasWorld })),
);

class CanvasGuard extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  componentDidCatch() {
    useExperience.getState().setWebgl(false);
  }
  render() {
    if (this.state.failed) return <HtmlFallback />;
    return this.props.children;
  }
}

function HtmlFallback() {
  const locale = useExperience((s) => s.locale);
  const setLocale = useExperience((s) => s.setLocale);
  const ui = COPY[locale];
  return (
    <main className="fallback">
      <p className="wordmark">SoraSleep</p>
      <div className="fallback-bar">
        {LOCALES.map((l) => (
          <button
            key={l.id}
            type="button"
            className={locale === l.id ? "nav-btn is-on" : "nav-btn"}
            onClick={() => setLocale(l.id)}
          >
            {l.label}
          </button>
        ))}
      </div>
      {CHAPTERS.map((c) => {
        const copy = ui.chapters[c.id];
        return (
          <article key={c.id}>
            <p className="overline">
              {c.num} / 09 — {copy.title}
            </p>
            <h2 className="display">{copy.line}</h2>
            <p className="body">{copy.body}</p>
          </article>
        );
      })}
    </main>
  );
}

function useBoot() {
  useEffect(() => {
    const { reducedMotion, setPhase, setBootPct, locale } = useExperience.getState();
    document.documentElement.lang = locale;
    if (reducedMotion) {
      setBootPct(100);
      setPhase("play");
      return;
    }
    const start = performance.now();
    let id = 0;
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / 1400);
      setBootPct(t * 100);
      if (t >= 1) {
        setPhase("play");
        return;
      }
      id = requestAnimationFrame(tick);
    };
    id = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(id);
  }, []);
}

export function SoraExperience() {
  useScrollProgress();
  useBoot();
  const webgl = useExperience((s) => s.webgl);

  return (
    <div className={webgl ? "fixed inset-0 overflow-hidden bg-bg text-fg" : "min-h-full overflow-auto bg-bg text-fg"}>
      <h1 className="sr-only">SoraSleep — From Seed to Sun</h1>
      {webgl ? (
        <CanvasGuard>
          <Suspense fallback={<div className="absolute inset-0 bg-bg" />}>
            <CanvasWorld />
          </Suspense>
        </CanvasGuard>
      ) : (
        <HtmlFallback />
      )}
      {webgl ? <Overlay /> : null}
    </div>
  );
}
