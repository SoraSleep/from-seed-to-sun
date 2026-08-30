import * as THREE from "three";
import { P } from "./palette";

function hexRgb(hex: string): [number, number, number] {
  const n = parseInt(hex.slice(1), 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}

function noise2(x: number, y: number) {
  const s = Math.sin(x * 12.9898 + y * 78.233) * 43758.5453;
  return s - Math.floor(s);
}

function fbm(x: number, y: number) {
  return (
    noise2(x, y) * 0.5 +
    noise2(x * 2.1, y * 2.3) * 0.25 +
    noise2(x * 4.2, y * 4.1) * 0.125 +
    noise2(x * 8.1, y * 7.9) * 0.125
  );
}

function makeAlbedo(colors: string[], size: number, stretchY = 1) {
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = size;
  const ctx = canvas.getContext("2d", { willReadFrequently: true });
  if (!ctx) throw new Error("no 2d");
  const img = ctx.createImageData(size, size);
  const rgbs = colors.map(hexRgb);
  const data = img.data;
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const u = x / size;
      const v = y / size;
      const n = fbm(u * 6, v * 6 * stretchY);
      const n2 = fbm(u * 18 + 4, v * 14 * stretchY);
      let pick = rgbs[0];
      if (n > 0.62 && rgbs[1]) pick = rgbs[1];
      else if (n < 0.32 && rgbs[2]) pick = rgbs[2];
      const k = 0.78 + n2 * 0.4;
      const i = (y * size + x) * 4;
      data[i] = Math.min(255, pick[0] * k);
      data[i + 1] = Math.min(255, pick[1] * k);
      data[i + 2] = Math.min(255, pick[2] * k);
      data[i + 3] = 255;
    }
  }
  ctx.putImageData(img, 0, 0);
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.anisotropy = 4;
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

export type WorldMaps = {
  rock: THREE.CanvasTexture;
  moss: THREE.CanvasTexture;
  bark: THREE.CanvasTexture;
  grass: THREE.CanvasTexture;
  blossom: THREE.CanvasTexture;
};

let cached: WorldMaps | null = null;

export function worldMaps(): WorldMaps {
  if (cached) return cached;
  if (typeof document === "undefined") {
    const dummy = new THREE.DataTexture(new Uint8Array([80, 80, 80, 255]), 1, 1);
    dummy.needsUpdate = true;
    cached = { rock: dummy, moss: dummy, bark: dummy, grass: dummy, blossom: dummy } as unknown as WorldMaps;
    return cached;
  }
  cached = {
    rock: makeAlbedo([P.cliff, P.stone, P.stoneDark], 256, 1),
    moss: makeAlbedo([P.moss, P.grass, P.cliff], 256, 1),
    bark: makeAlbedo([P.bark, P.barkLit, P.barkScar], 256, 2.4),
    grass: makeAlbedo([P.grassLit, P.grass, P.moss], 128, 3),
    blossom: makeAlbedo([P.blossom, P.blossomDeep, P.blossomShadow], 128, 1),
  };
  cached.rock.repeat.set(2, 2);
  cached.moss.repeat.set(2, 2);
  cached.bark.repeat.set(1.2, 3);
  cached.grass.repeat.set(1, 2);
  cached.blossom.repeat.set(2, 2);
  return cached;
}
