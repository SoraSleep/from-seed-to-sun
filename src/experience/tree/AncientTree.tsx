import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { lerpChapter } from "@/content/chapters";
import { useExperience } from "@/store/experience";
import { P } from "../palette";
import { MOTION } from "../motion";
import { worldMaps } from "../textures";
import { lerp } from "../math";

type Cluster = {
  p: [number, number, number];
  r: number;
  sx: number;
  sz: number;
  mat: 0 | 1 | 2;
};

const INNER: Cluster[] = [
  { p: [0.2, 3.05, -0.4], r: 1.35, sx: 1.7, sz: 1.45, mat: 1 },
  { p: [-0.7, 2.95, -0.15], r: 1.1, sx: 1.55, sz: 1.35, mat: 2 },
  { p: [0.95, 2.92, 0.1], r: 1.15, sx: 1.6, sz: 1.3, mat: 0 },
  { p: [0.05, 3.35, -0.85], r: 1.05, sx: 1.65, sz: 1.4, mat: 1 },
  { p: [0.5, 2.7, -0.25], r: 0.95, sx: 1.5, sz: 1.25, mat: 2 },
  { p: [-0.15, 3.15, 0.35], r: 0.85, sx: 1.4, sz: 1.2, mat: 1 },
  { p: [0.7, 3.2, -0.55], r: 0.9, sx: 1.45, sz: 1.2, mat: 0 },
];

const MID: Cluster[] = [
  { p: [2.15, 2.75, -0.5], r: 1.15, sx: 1.75, sz: 1.35, mat: 0 },
  { p: [-1.75, 2.8, -0.65], r: 1.05, sx: 1.55, sz: 1.3, mat: 1 },
  { p: [1.45, 3.35, -1.35], r: 1.1, sx: 1.6, sz: 1.4, mat: 0 },
  { p: [-1.05, 3.3, -1.55], r: 0.95, sx: 1.5, sz: 1.3, mat: 2 },
  { p: [0.65, 3.65, 0.15], r: 0.9, sx: 1.55, sz: 1.2, mat: 1 },
  { p: [1.25, 2.5, -1.85], r: 0.95, sx: 1.7, sz: 1.25, mat: 2 },
  { p: [1.85, 3.05, 0.55], r: 0.85, sx: 1.45, sz: 1.15, mat: 0 },
  { p: [-0.85, 2.55, 0.75], r: 0.75, sx: 1.35, sz: 1.1, mat: 1 },
];

const RIM: Cluster[] = [
  { p: [3.15, 2.35, -1.05], r: 0.8, sx: 1.6, sz: 1.25, mat: 0 },
  { p: [-2.65, 2.4, -0.85], r: 0.75, sx: 1.45, sz: 1.2, mat: 2 },
  { p: [2.45, 3.25, 0.95], r: 0.7, sx: 1.5, sz: 1.15, mat: 0 },
  { p: [0.25, 3.95, -1.75], r: 0.75, sx: 1.55, sz: 1.25, mat: 1 },
  { p: [1.75, 2.15, 1.25], r: 0.65, sx: 1.4, sz: 1.1, mat: 2 },
  { p: [-1.55, 3.55, 0.55], r: 0.68, sx: 1.35, sz: 1.1, mat: 1 },
  { p: [2.85, 2.85, 0.15], r: 0.62, sx: 1.4, sz: 1.15, mat: 0 },
];

const FLAT = 0.34;
const WIND_HZ = (Math.PI * 2) / 7;

function Layer({
  clusters,
  mats,
}: {
  clusters: Cluster[];
  mats: THREE.MeshLambertMaterial[];
}) {
  return (
    <group>
      {clusters.map((c, i) => (
        <mesh key={i} position={c.p} scale={[c.sx, FLAT, c.sz]}>
          <icosahedronGeometry args={[c.r, 1]} />
          <primitive object={mats[c.mat]} attach="material" />
        </mesh>
      ))}
    </group>
  );
}

const ROOTS: { p: [number, number, number]; r: [number, number, number]; s: [number, number, number] }[] = [
  { p: [-0.9, 2.05, 0.7], r: [0.55, 0.2, 0.95], s: [1, 1.15, 1] },
  { p: [1.05, 2.0, 0.55], r: [0.45, -0.3, -0.9], s: [1, 1.05, 1] },
  { p: [0.15, 1.95, -1.15], r: [1.05, 0.1, 0.15], s: [1, 1.2, 1] },
  { p: [-1.2, 1.7, -0.35], r: [0.7, 0.6, 1.1], s: [0.85, 1, 0.85] },
  { p: [1.35, 1.65, -0.2], r: [0.65, -0.5, -1.05], s: [0.9, 1, 0.9] },
  { p: [0.4, 1.55, 1.35], r: [0.95, 0.2, 0.25], s: [0.8, 0.95, 0.8] },
  { p: [-0.35, 1.45, 1.5], r: [1.15, -0.15, 0.4], s: [0.75, 0.9, 0.75] },
];

function Sprout() {
  return (
    <group position={[1.55, 2.05, 1.55]}>
      <mesh>
        <sphereGeometry args={[0.06, 8, 8]} />
        <meshLambertMaterial color={P.bark} />
      </mesh>
      <mesh position={[0, 0.16, 0]}>
        <coneGeometry args={[0.07, 0.26, 5]} />
        <meshLambertMaterial color={P.grassLit} />
      </mesh>
    </group>
  );
}

export function AncientTree() {
  const group = useRef<THREE.Group>(null);
  const canopy = useRef<THREE.Group>(null);
  const inner = useRef<THREE.Group>(null);
  const mid = useRef<THREE.Group>(null);
  const rim = useRef<THREE.Group>(null);
  const age = useRef(0.5);
  const sprout = useRef<THREE.Group>(null);

  const mats = useMemo(() => {
    const maps = worldMaps();
    return {
      bark: new THREE.MeshLambertMaterial({ map: maps.bark, color: "#e4ddd6" }),
      barkLit: new THREE.MeshLambertMaterial({ map: maps.bark, color: "#efe6dc" }),
      scar: new THREE.MeshLambertMaterial({ color: P.barkScar }),
      blossom: new THREE.MeshLambertMaterial({ map: maps.blossom, color: "#f0e4ea" }),
      blossomDeep: new THREE.MeshLambertMaterial({ map: maps.blossom, color: "#d8c4cc" }),
      shadow: new THREE.MeshLambertMaterial({ map: maps.blossom, color: "#b8a4aa" }),
    };
  }, []);

  const canopyCol = useMemo(() => new THREE.Color(), []);
  const canopyTarget = useMemo(() => new THREE.Color(), []);
  const canopyB = useMemo(() => new THREE.Color(), []);

  useFrame((_, raw) => {
    const dt = Math.min(raw, 0.1);
    const { progress, reducedMotion } = useExperience.getState();
    const { a, b, t } = lerpChapter(progress);
    const target = lerp(a.treeAge, b.treeAge, t);
    age.current = reducedMotion ? target : lerp(age.current, target, 1 - Math.exp(-1.4 * dt));
    const g = age.current;
    if (group.current) {
      const s = 0.88 + g * 0.14;
      group.current.scale.setScalar(s);
    }
    if (canopy.current) {
      const storm = lerp(a.storm, b.storm, t);
      const wind = reducedMotion ? 0 : Math.sin(performance.now() * 0.001 * WIND_HZ) * MOTION.canopyAmp * (1 + storm * 1.2);
      canopy.current.rotation.z = wind;
      canopy.current.rotation.x = wind * 0.35;
    }
    if (inner.current) inner.current.scale.setScalar(0.92 + g * 0.08);
    if (mid.current) {
      const m = Math.min(1, Math.max(0, (g - 0.42) / 0.28));
      mid.current.scale.setScalar(m);
      mid.current.visible = m > 0.04;
    }
    if (rim.current) {
      const r = Math.min(1, Math.max(0, (g - 0.68) / 0.22));
      rim.current.scale.setScalar(r);
      rim.current.visible = r > 0.04;
    }
    if (sprout.current) {
      const show = g > 0.92 ? (g - 0.92) / 0.08 : 0;
      sprout.current.scale.setScalar(show);
      sprout.current.visible = show > 0.05;
    }
    canopyTarget.setStyle(a.canopy).lerp(canopyB.setStyle(b.canopy), t);
    const k = reducedMotion ? 1 : 1 - Math.exp(-MOTION.seasonLambda * dt);
    canopyCol.lerp(canopyTarget, k);
    mats.blossom.color.copy(canopyCol);
    mats.blossomDeep.color.copy(canopyCol).multiplyScalar(0.78);
    mats.shadow.color.copy(canopyCol).multiplyScalar(0.55);
  });

  return (
    <group>
      <group ref={sprout}>
        <Sprout />
      </group>
      {ROOTS.map((rt, i) => (
        <mesh key={i} position={rt.p} rotation={rt.r} scale={rt.s}>
          <cylinderGeometry args={[0.07, 0.2, 1.7, 5]} />
          <primitive object={mats.bark} attach="material" />
        </mesh>
      ))}
      <group ref={group} position={[0.05, 2.35, 0]}>
        <mesh position={[0, 2.5, 0]} rotation={[0.06, 0.18, -0.14]}>
          <cylinderGeometry args={[0.48, 0.95, 5.2, 9]} />
          <primitive object={mats.bark} attach="material" />
        </mesh>
        <mesh position={[-0.18, 2.4, 0.58]} rotation={[0.15, 0.35, 0.08]}>
          <boxGeometry args={[0.32, 1.7, 0.1]} />
          <primitive object={mats.scar} attach="material" />
        </mesh>
        <mesh position={[1.55, 4.5, -0.35]} rotation={[0.5, 0.2, 0.92]}>
          <cylinderGeometry args={[0.1, 0.26, 3.0, 6]} />
          <primitive object={mats.barkLit} attach="material" />
        </mesh>
        <mesh position={[-1.7, 4.3, 0.25]} rotation={[-0.38, -0.28, -0.88]}>
          <cylinderGeometry args={[0.09, 0.22, 2.7, 6]} />
          <primitive object={mats.bark} attach="material" />
        </mesh>
        <mesh position={[0.35, 5.5, -1.55]} rotation={[1.05, 0.1, -0.18]}>
          <cylinderGeometry args={[0.07, 0.16, 2.1, 5]} />
          <primitive object={mats.barkLit} attach="material" />
        </mesh>
        <mesh position={[2.2, 3.5, 0.15]} rotation={[0.2, 0.4, 1.32]}>
          <cylinderGeometry args={[0.06, 0.14, 1.7, 5]} />
          <primitive object={mats.bark} attach="material" />
        </mesh>
        <mesh position={[-1.05, 3.1, 1.35]} rotation={[1.18, 0.35, 0.28]}>
          <cylinderGeometry args={[0.055, 0.13, 1.35, 5]} />
          <primitive object={mats.scar} attach="material" />
        </mesh>
        <group ref={canopy} position={[0.15, 2.85, -0.2]}>
          <group ref={inner}>
            <Layer clusters={INNER} mats={[mats.blossom, mats.blossomDeep, mats.shadow]} />
          </group>
          <group ref={mid}>
            <Layer clusters={MID} mats={[mats.blossom, mats.blossomDeep, mats.shadow]} />
          </group>
          <group ref={rim}>
            <Layer clusters={RIM} mats={[mats.blossom, mats.blossomDeep, mats.shadow]} />
          </group>
        </group>
      </group>
      {[
        [-18, 6.5, -17, 0.55],
        [20, 7.2, -15, 0.5],
        [-6, 9.5, -26, 0.7],
        [12, 8.8, -24, 0.6],
      ].map((d, i) => (
        <group key={i} position={[d[0], d[1], d[2]]} scale={d[3]}>
          <mesh position={[0, 1.4, 0]}>
            <cylinderGeometry args={[0.2, 0.35, 2.8, 5]} />
            <primitive object={mats.bark} attach="material" />
          </mesh>
          <mesh position={[0.2, 3.4, 0]} scale={[1, 0.55, 1]}>
            <icosahedronGeometry args={[1.6, 1]} />
            <primitive object={mats.blossomDeep} attach="material" />
          </mesh>
        </group>
      ))}
    </group>
  );
}
