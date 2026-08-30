This conversation belongs to a Grok project. The project's files are mounted at `/workspace/artifacts` — look there for user-provided sources before concluding the workspace has no project files. Files written there persist to the project across conversations.

## Locked art direction (2026-08-31)

- Title: **From Seed to Sun** / SoraSleep / Trần Quyết Thắng
- **No seated figure.** Landscape is the autobiography.
- Visual north star: one ancient tree **rooted in a rock outcrop**, dense grass, one foreground path, **exactly two koi** in the ring lake, cliff mist. No person, no lantern, no temple stairs.
- DNA: `artifacts/design-dna/from-seed-to-sun.json` (measured). Palette in `src/experience/palette.ts`.
- Motion: Premium / calm. Camera lerp only. No game flying.

## design-dna (installed)

`.grok/skills/design-dna/` — measure, don't guess hex. Persist JSON under `/workspace/artifacts/design-dna/`. Implement in TanStack Start, not a one-file HTML dump.

## motion-design (installed)

`.grok/skills/motion-design/` — intent before animation. CSS overlay + exp camera lerp. No Framer/GSAP unless asked. Honor `prefers-reduced-motion`.
