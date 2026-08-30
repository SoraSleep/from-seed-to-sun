export type Project = {
  slug: string;
  category: string;
  title: string;
  role: string;
  context: string;
  problem: string;
  constraints: string;
  process: string;
  tools: string;
  result: string;
};

export const CATEGORIES = [
  { id: "ai", title: "SoraSleep AI", blurb: "Visual production, workflows, models, LoRAs, commercial work." },
  { id: "visual", title: "AI Visual Production", blurb: "Image, video, cinematic worlds, consistency, music visuals." },
  { id: "looper", title: "Seamless Video Looper", blurb: "Short clips into smooth, adjustable long-form loops." },
  { id: "audio", title: "Audio Post-Production", blurb: "Genre-aware processing — night drive, noir, EDM, R&B, punk." },
  { id: "social", title: "Creative Social Automation", blurb: "Scheduling music and stills across platforms." },
  { id: "music", title: "SoraSleep Music Universe", blurb: "Five identities. Five visual languages." },
  { id: "nubo", title: "Nubo & Nubi", blurb: "A character world for travel scenes and short-form story." },
] as const;

export const PROJECTS: Project[] = CATEGORIES.map((c) => ({
  slug: c.id,
  category: c.title,
  title: c.title,
  role: "Creator / director / builder",
  context: c.blurb,
  problem: "How to keep a solo practice coherent across image, sound and tools.",
  constraints: "Time, unstable models, and the need for repeatable systems.",
  process: "Prototype, break, keep the method. Failed iterations stay in the record.",
  tools: "ComfyUI, custom LoRAs, video pipelines, Web Audio, Three.js",
  result: "A living practice — still becoming.",
}));
