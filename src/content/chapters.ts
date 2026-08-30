export type Triple = [number, number, number];

export type Chapter = {
  id: string;
  num: string;
  /** Wide locked framing — seasons change weather, not zoom. */
  camera: { pos: Triple; target: Triple; fov: number };
  sun: { intensity: number; color: string; position: Triple };
  fogDensity: number;
  fogColor: string;
  treeAge: number;
  storm: number;
  canopy: string;
  petals: number;
};

const LOOK: Triple = [0, 3.4, -2];
const FOV = 32;
const Z = 20.8;
const Y = 6.95;

export const CHAPTERS: Chapter[] = [
  {
    id: "seed",
    num: "01",
    camera: { pos: [1.2, Y, Z], target: LOOK, fov: FOV },
    sun: { intensity: 0.28, color: "#7d858e", position: [-16, 7, -8] },
    fogDensity: 0.03,
    fogColor: "#2a3238",
    treeAge: 0.5,
    storm: 0.05,
    canopy: "#4a5550",
    petals: 0,
  },
  {
    id: "roots",
    num: "02",
    camera: { pos: [1.9, Y, Z], target: LOOK, fov: FOV },
    sun: { intensity: 0.48, color: "#b7c0c4", position: [-10, 11, -4] },
    fogDensity: 0.024,
    fogColor: "#3a4448",
    treeAge: 0.58,
    storm: 0.1,
    canopy: "#6b7a68",
    petals: 0,
  },
  {
    id: "trunk",
    num: "03",
    camera: { pos: [1.4, Y, Z], target: LOOK, fov: FOV },
    sun: { intensity: 0.95, color: "#e8d4b8", position: [10, 16, 8] },
    fogDensity: 0.015,
    fogColor: "#4a545e",
    treeAge: 0.7,
    storm: 0,
    canopy: "#8fa88a",
    petals: 0,
  },
  {
    id: "storm",
    num: "04",
    camera: { pos: [-0.3, Y, Z], target: LOOK, fov: FOV },
    sun: { intensity: 0.18, color: "#8a949c", position: [-8, 5, 4] },
    fogDensity: 0.042,
    fogColor: "#2c3338",
    treeAge: 0.8,
    storm: 1,
    canopy: "#3d4548",
    petals: 0,
  },
  {
    id: "scar",
    num: "05",
    camera: { pos: [1.6, Y, Z], target: LOOK, fov: FOV },
    sun: { intensity: 0.72, color: "#edc9a3", position: [8, 12, 3] },
    fogDensity: 0.017,
    fogColor: "#4a524c",
    treeAge: 0.86,
    storm: 0.12,
    canopy: "#7d8a72",
    petals: 0,
  },
  {
    id: "canopy",
    num: "06",
    camera: { pos: [1.2, Y, Z], target: LOOK, fov: FOV },
    sun: { intensity: 1.22, color: "#ffe6c4", position: [6, 20, 4] },
    fogDensity: 0.012,
    fogColor: "#657179",
    treeAge: 0.92,
    storm: 0,
    canopy: "#bf99a9",
    petals: 1,
  },
  {
    id: "water",
    num: "07",
    camera: { pos: [1.7, Y, Z], target: LOOK, fov: FOV },
    sun: { intensity: 0.56, color: "#c5d0d4", position: [6, 10, 10] },
    fogDensity: 0.02,
    fogColor: "#3e4c52",
    treeAge: 0.92,
    storm: 0,
    canopy: "#8a9aa0",
    petals: 0.1,
  },
  {
    id: "shelter",
    num: "08",
    camera: { pos: [0.7, Y, Z], target: LOOK, fov: FOV },
    sun: { intensity: 0.88, color: "#e6d2b4", position: [6, 14, 4] },
    fogDensity: 0.014,
    fogColor: "#4a5458",
    treeAge: 0.96,
    storm: 0,
    canopy: "#c4a090",
    petals: 0.25,
  },
  {
    id: "season",
    num: "09",
    camera: { pos: [0.4, Y, Z], target: LOOK, fov: FOV },
    sun: { intensity: 1.12, color: "#f0ddc0", position: [12, 20, 6] },
    fogDensity: 0.016,
    fogColor: "#536067",
    treeAge: 1,
    storm: 0,
    canopy: "#bf99a9",
    petals: 0.85,
  },
];

export const CHAPTER_COUNT = CHAPTERS.length;

export function chapterAt(progress: number) {
  const i = Math.round(progress * (CHAPTER_COUNT - 1));
  return Math.min(CHAPTER_COUNT - 1, Math.max(0, i));
}

export function lerpChapter(progress: number) {
  const scaled = progress * (CHAPTER_COUNT - 1);
  const i = Math.min(CHAPTER_COUNT - 2, Math.max(0, Math.floor(scaled)));
  const t = scaled - i;
  return { a: CHAPTERS[i], b: CHAPTERS[i + 1], t, index: chapterAt(progress) };
}
