import { CHAPTERS } from "@/content/chapters";
import { CATEGORIES } from "@/content/projects";
import { COPY, LOCALES, type Locale } from "@/content/i18n";
import { useExperience, type OverlayId } from "@/store/experience";
import { useState } from "react";

export function Overlay() {
  const chapterIndex = useExperience((s) => s.chapterIndex);
  const overlay = useExperience((s) => s.overlay);
  const setOverlay = useExperience((s) => s.setOverlay);
  const setProgress = useExperience((s) => s.setProgress);
  const soundOn = useExperience((s) => s.soundOn);
  const setSoundOn = useExperience((s) => s.setSoundOn);
  const locale = useExperience((s) => s.locale);
  const setLocale = useExperience((s) => s.setLocale);
  const phase = useExperience((s) => s.phase);
  const bootPct = useExperience((s) => s.bootPct);
  const ui = COPY[locale];
  const ch = CHAPTERS[chapterIndex];
  const copy = ui.chapters[ch.id];

  if (phase === "boot") {
    return (
      <div className="shell">
        <p className="boot-pct">{String(Math.floor(bootPct)).padStart(2, "0")} %</p>
      </div>
    );
  }

  return (
    <div className="shell">
      <p className="wordmark">SoraSleep</p>

      <div className="hud-meta">
        <button type="button" className="nav-btn" onClick={() => setSoundOn(!soundOn)}>
          {soundOn ? ui.sound : ui.mute}
        </button>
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

      <ol className="chap-stack" aria-label="Chapters">
        {CHAPTERS.map((c, i) => (
          <li key={c.id}>
            <button
              type="button"
              className={i === chapterIndex ? "chap-btn is-on" : "chap-btn"}
              onClick={() => setProgress(i / (CHAPTERS.length - 1))}
              aria-current={i === chapterIndex ? "true" : undefined}
            >
              {c.num}
            </button>
          </li>
        ))}
        <li className="chap-total">/ 09</li>
      </ol>

      <article className="copy" key={`${locale}-${ch.id}`}>
        <p className="overline">
          {ch.num} — {copy.title}
        </p>
        <Display text={copy.line} locale={locale} />
        {copy.secondary ? <p className="secondary">{copy.secondary}</p> : null}
        <p className="body">{copy.body}</p>
        {copy.items ? (
          <ul className="meta-list">
            {copy.items.map((it) => (
              <li key={it}>{it}</li>
            ))}
          </ul>
        ) : null}
        {copy.stats ? (
          <ul className="stats">
            {copy.stats.map((s) => (
              <li key={s.v}>
                <strong>{s.k}</strong>
                <span>{s.v}</span>
              </li>
            ))}
          </ul>
        ) : null}
        {ch.id === "shelter" || ch.id === "season" ? (
          <div className="cta-row">
            <button type="button" className="cta" onClick={() => setOverlay("archive")}>
              {ui.explore}
            </button>
            {ch.id === "season" ? (
              <button type="button" className="cta" onClick={() => setOverlay("contact")}>
                {ui.collaborate}
              </button>
            ) : null}
          </div>
        ) : null}
      </article>

      <p className="scroll-hint">{ui.scroll}</p>

      {overlay ? <Panel id={overlay} onClose={() => setOverlay(null)} /> : null}
    </div>
  );
}

function Display({ text, locale }: { text: string; locale: Locale }) {
  const parts = locale === "zh" ? [text] : text.split(/(\s+)/);
  let n = 0;
  return (
    <h2 className="display">
      {parts.map((w, idx) => {
        if (/^\s+$/.test(w)) return <span key={idx}>{w}</span>;
        const delay = Math.min(n, 6) * 70;
        n += 1;
        return (
          <span key={idx} className="word" style={{ animationDelay: `${delay}ms` }}>
            {w}
          </span>
        );
      })}
    </h2>
  );
}

function Panel({ id, onClose }: { id: NonNullable<OverlayId>; onClose: () => void }) {
  const locale = useExperience((s) => s.locale);
  const ui = COPY[locale];
  const [out, setOut] = useState(false);
  const close = () => {
    setOut(true);
    window.setTimeout(onClose, 330);
  };
  return (
    <aside className={out ? "panel is-out" : "panel"} role="dialog" aria-modal="true">
      <button type="button" className="panel-close" onClick={close}>
        {ui.close}
      </button>
      {id === "archive" ? (
        <>
          <p className="overline">{ui.archive}</p>
          <h2 className="panel-title">{ui.archiveTitle}</h2>
          <ul className="archive-list">
            {CATEGORIES.map((c) => (
              <li key={c.id}>
                <strong>{c.title}</strong>
                <span>{c.blurb}</span>
              </li>
            ))}
          </ul>
        </>
      ) : (
        <>
          <p className="overline">Contact</p>
          <h2 className="panel-title">{ui.contactTitle}</h2>
          <p className="body">{ui.contactBody}</p>
        </>
      )}
    </aside>
  );
}
