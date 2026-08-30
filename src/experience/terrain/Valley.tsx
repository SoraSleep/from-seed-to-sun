import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { P } from "../palette";
import { MOTION } from "../motion";
import { worldMaps } from "../textures";
import { lerpChapter } from "@/content/chapters";
import { useExperience } from "@/store/experience";
import { lerp } from "../math";

function makeTerrain() {
  const geo = new THREE.PlaneGeometry(90, 90, 72, 72);
  geo.rotateX(-Math.PI / 2);
  const pos = geo.attributes.position;
  const colors = new Float32Array(pos.count * 3);
  const grass = new THREE.Color(P.grass);
  const grassLit = new THREE.Color(P.grassLit);
  const moss = new THREE.Color(P.moss);
  const stone = new THREE.Color(P.stoneDark);
  const tmp = new THREE.Color();

  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i);
    const z = pos.getZ(i);
    const r = Math.hypot(x, z);
    const bowl = -0.1 * Math.sin(x * 0.07) * Math.cos(z * 0.06);
    const rim = r > 30 ? (r - 30) * 0.4 : 0;
    const noise = Math.sin(x * 1.7) * Math.cos(z * 1.3) * 0.08;
    let y = bowl + rim + noise;
    const inLake = r > 4.2 && r < 14.5 && z < 3.2;
    if (inLake) y = -0.55 + noise * 0.1;
    else if (r < 4.2) y += 0.35;
    pos.setY(i, y);
    const onPath = Math.abs(x) < 1.15 && z > 2.4 && z < 12;
    tmp.copy(onPath ? stone : r < 5 ? moss : z > 4 ? grassLit : grass);
    colors[i * 3] = tmp.r;
    colors[i * 3 + 1] = tmp.g;
    colors[i * 3 + 2] = tmp.b;
  }
  geo.setAttribute("color", new THREE.BufferAttribute(colors, 3));
  geo.computeVertexNormals();
  return geo;
}

const ROCKS: { p: [number, number, number]; s: [number, number, number]; r: [number, number, number]; moss: boolean }[] = [
  { p: [0, 0.35, 0.1], s: [3.4, 1.5, 2.9], r: [0.08, 0.25, 0.04], moss: false },
  { p: [0.55, 1.25, -0.35], s: [2.3, 1.55, 2.1], r: [0.12, 0.4, 0.06], moss: true },
  { p: [-0.75, 1.05, 0.55], s: [1.9, 1.25, 1.7], r: [0.18, -0.35, 0.1], moss: true },
  { p: [0.15, 2.15, 0.05], s: [1.7, 0.72, 1.45], r: [0.04, 0.12, 0], moss: false },
  { p: [1.55, 0.55, 0.85], s: [1.25, 0.85, 1.15], r: [0.3, 0.55, 0.08], moss: true },
  { p: [-1.35, 0.48, -0.85], s: [1.45, 0.95, 1.25], r: [-0.22, 0.7, 0.05], moss: false },
  { p: [0.9, 0.22, 1.75], s: [1.1, 0.55, 1.35], r: [0.35, 0.2, 0], moss: true },
  { p: [-0.4, 0.15, 1.9], s: [0.95, 0.45, 1.1], r: [0.2, -0.4, 0.05], moss: false },
];

function Outcrop() {
  const maps = useMemo(() => worldMaps(), []);
  return (
    <group>
      {ROCKS.map((rk, i) => (
        <mesh key={i} position={rk.p} rotation={rk.r} scale={rk.s}>
          <dodecahedronGeometry args={[0.85, 0]} />
          <meshLambertMaterial map={rk.moss ? maps.moss : maps.rock} color="#e8e8e8" />
        </mesh>
      ))}
    </group>
  );
}

function Path() {
  const maps = useMemo(() => worldMaps(), []);
  const slabs = useMemo(() => {
    const out: { p: [number, number, number]; s: [number, number, number]; y: number }[] = [];
    for (let i = 0; i < 14; i++) {
      const t = i / 13;
      const z = 3.1 + t * 8.2;
      const x = Math.sin(t * 1.4) * 0.55;
      out.push({ p: [x, 0.11, z], s: [1.25 - t * 0.15, 0.08, 0.72], y: t * 0.2 });
    }
    return out;
  }, []);
  return (
    <group>
      {slabs.map((s, i) => (
        <mesh key={i} position={s.p} rotation={[0.02, s.y, 0]}>
          <boxGeometry args={[...s.s]} />
          <meshLambertMaterial map={i % 3 ? maps.rock : maps.moss} color="#d8d8d8" />
        </mesh>
      ))}
    </group>
  );
}

function Grass() {
  const mesh = useRef<THREE.InstancedMesh>(null);
  const quality = useExperience((s) => s.quality);
  const maps = useMemo(() => worldMaps(), []);
  const bases = useMemo(() => {
    const n = quality === "high" ? 620 : 160;
    const list: { p: THREE.Vector3; ry: number; s: number; ph: number }[] = [];
    let guard = 0;
    while (list.length < n && guard < n * 8) {
      guard += 1;
      const a = Math.random() * Math.PI * 2;
      const band = Math.random();
      let r: number;
      let y = 0.16;
      if (band < 0.55) {
        r = 14.6 + Math.random() * 9;
      } else if (band < 0.85) {
        r = 2.2 + Math.random() * 2.4;
        y = 2.05 + Math.random() * 0.25;
      } else {
        r = 8 + Math.random() * 5;
        y = 0.14;
      }
      const x = Math.cos(a) * r;
      const z = Math.sin(a) * r;
      const onPath = Math.abs(x) < 1.2 && z > 2.6 && z < 12;
      const inWater = Math.hypot(x, z) > 4.4 && Math.hypot(x, z) < 14.2 && z < 3.4;
      if (onPath || inWater) continue;
      list.push({
        p: new THREE.Vector3(x, y, z),
        ry: Math.random() * 6,
        s: 0.7 + Math.random() * 1.5,
        ph: Math.random() * 6,
      });
    }
    return list;
  }, [quality]);

  const dummy = useMemo(() => new THREE.Object3D(), []);

  useFrame((state) => {
    const m = mesh.current;
    if (!m) return;
    const { reducedMotion, progress } = useExperience.getState();
    const { a, b: chB, t: ct } = lerpChapter(progress);
    const storm = lerp(a.storm, chB.storm, ct);
    const amp = MOTION.grassAmp * (1 + storm * 1.4);
    const t = state.clock.elapsedTime;
    bases.forEach((b, i) => {
      dummy.position.copy(b.p);
      const wind = reducedMotion ? 0 : Math.sin(t * MOTION.windGrass + b.ph) * amp;
      dummy.rotation.set(0.12 + wind, b.ry, wind * 0.6);
      dummy.scale.setScalar(b.s);
      dummy.updateMatrix();
      m.setMatrixAt(i, dummy.matrix);
    });
    m.instanceMatrix.needsUpdate = true;
  });

  return (
    <instancedMesh ref={mesh} args={[undefined, undefined, bases.length]}>
      <coneGeometry args={[0.055, 0.42, 3]} />
      <meshLambertMaterial map={maps.grass} color="#d0d8d2" />
    </instancedMesh>
  );
}

function Mountain({
  position,
  scale,
  rot,
  far,
}: {
  position: [number, number, number];
  scale: [number, number, number];
  rot?: number;
  far?: boolean;
}) {
  const maps = useMemo(() => worldMaps(), []);
  const rock = far ? "#9aa4ac" : "#c8ced2";
  return (
    <group position={position} rotation={[0, rot ?? 0, 0]} scale={scale}>
      <mesh position={[0, -0.22, 0]}>
        <cylinderGeometry args={[0.5, 1.32, 0.5, 22]} />
        <meshLambertMaterial map={maps.rock} color={rock} />
      </mesh>
      <mesh position={[0.1, 0.16, -0.06]} rotation={[0.05, 0.18, 0.04]}>
        <cylinderGeometry args={[0.26, 0.64, 0.44, 20]} />
        <meshLambertMaterial map={maps.rock} color={rock} />
      </mesh>
      <mesh position={[0.06, 0.5, -0.1]}>
        <coneGeometry args={[0.32, 0.38, 16]} />
        <meshLambertMaterial map={maps.rock} color={rock} />
      </mesh>
      <mesh position={[-0.42, -0.06, 0.18]} rotation={[0.12, 0.45, -0.08]}>
        <cylinderGeometry args={[0.2, 0.5, 0.4, 16]} />
        <meshLambertMaterial map={maps.rock} color={rock} />
      </mesh>
      {far ? null : (
        <>
          <mesh position={[0.22, 0.02, 0.42]} scale={[0.22, 0.09, 0.14]}>
            <dodecahedronGeometry args={[1, 0]} />
            <meshLambertMaterial map={maps.moss} color="#c5d0c6" />
          </mesh>
          <mesh position={[-0.18, 0.12, 0.28]} scale={[0.16, 0.07, 0.12]}>
            <dodecahedronGeometry args={[1, 0]} />
            <meshLambertMaterial map={maps.moss} color="#c5d0c6" />
          </mesh>
          <mesh position={[0.08, -0.18, 0.55]} scale={[0.2, 0.08, 0.15]}>
            <dodecahedronGeometry args={[1, 0]} />
            <meshLambertMaterial map={maps.moss} color="#c5d0c6" />
          </mesh>
        </>
      )}
    </group>
  );
}

export function Valley() {
  const geo = useMemo(() => makeTerrain(), []);
  return (
    <group>
      <mesh geometry={geo} receiveShadow>
        <meshLambertMaterial vertexColors />
      </mesh>
      <Outcrop />
      <Path />
      <Grass />
      <Mountain position={[-22, 9.5, -18]} scale={[8.5, 20, 8.5]} rot={0.35} />
      <Mountain position={[24, 10, -16]} scale={[9.5, 22, 9]} rot={-0.28} />
      <Mountain position={[-10, 12, -27]} scale={[12, 26, 11]} rot={0.12} far />
      <Mountain position={[11, 11.5, -29]} scale={[11, 24, 10]} rot={-0.18} far />
      <Mountain position={[-27, 7.5, -5]} scale={[7.5, 16, 7]} rot={0.65} />
      <Mountain position={[29, 8, -3]} scale={[8, 18, 7.5]} rot={-0.55} />
      <Mountain position={[-4, 13.5, -34]} scale={[14, 22, 12]} rot={0.05} far />
      <Mountain position={[18, 9, -22]} scale={[7, 16, 6.5]} rot={-0.4} far />
    </group>
  );
}
