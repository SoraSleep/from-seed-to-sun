import * as THREE from "three";
import type { Triple } from "@/content/chapters";

export function lerp(a: number, b: number, t: number) {
  return a + (b - a) * t;
}

export function lerpV(out: THREE.Vector3, a: Triple, b: Triple, t: number) {
  out.set(lerp(a[0], b[0], t), lerp(a[1], b[1], t), lerp(a[2], b[2], t));
  return out;
}

export function expDamp(current: number, target: number, lambda: number, dt: number) {
  return lerp(current, target, 1 - Math.exp(-lambda * dt));
}

export function hex(c: string) {
  return new THREE.Color(c);
}
