import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { P } from "../palette";
import { lerpChapter } from "@/content/chapters";
import { useExperience } from "@/store/experience";
import { lerp } from "../math";
import { MOTION } from "../motion";

function Waterfall({ position, rotY }: { position: [number, number, number]; rotY: number }) {
  return (
    <mesh position={position} rotation={[0, rotY, 0]}>
      <planeGeometry args={[3.2, 18]} />
      <meshBasicMaterial
        color={P.bone}
        transparent
        opacity={0.14}
        depthWrite={false}
        side={THREE.DoubleSide}
      />
    </mesh>
  );
}

function Petals() {
  const mesh = useRef<THREE.InstancedMesh>(null);
  const amount = useRef(0);
  const n = 12;
  const dummy = useMemo(() => new THREE.Object3D(), []);
  const seeds = useMemo(
    () =>
      Array.from({ length: n }, () => ({
        x: (Math.random() - 0.5) * 10,
        y: 4 + Math.random() * 8,
        z: (Math.random() - 0.5) * 8,
        s: 0.05 + Math.random() * 0.05,
        sp: 0.2 + Math.random() * 0.18,
      })),
    [],
  );

  useFrame((state, raw) => {
    const dt = Math.min(raw, 0.1);
    const { progress, reducedMotion } = useExperience.getState();
    const { a, b, t } = lerpChapter(progress);
    const target = lerp(a.petals, b.petals, t);
    amount.current = reducedMotion ? target : lerp(amount.current, target, 1 - Math.exp(-MOTION.seasonLambda * dt));
    if (!mesh.current) return;
    mesh.current.visible = amount.current > 0.04;
    const mat = mesh.current.material as THREE.MeshBasicMaterial;
    mat.opacity = 0.65 * amount.current;
    if (reducedMotion) return;
    const time = state.clock.elapsedTime;
    seeds.forEach((p, i) => {
      const y = ((p.y - time * p.sp) % 10 + 10) % 10 + 2;
      dummy.position.set(p.x + Math.sin(time * 0.3 + i) * 0.4, y, p.z);
      dummy.rotation.set(time * 0.4 + i, time * 0.2, 0);
      dummy.scale.setScalar(p.s * amount.current);
      dummy.updateMatrix();
      mesh.current!.setMatrixAt(i, dummy.matrix);
    });
    mesh.current.instanceMatrix.needsUpdate = true;
  });

  return (
    <instancedMesh ref={mesh} args={[undefined, undefined, n]}>
      <planeGeometry args={[1, 0.6]} />
      <meshBasicMaterial color={P.blossom} transparent opacity={0.65} side={THREE.DoubleSide} depthWrite={false} />
    </instancedMesh>
  );
}

function Rain() {
  const mesh = useRef<THREE.InstancedMesh>(null);
  const wet = useRef(0);
  const dummy = useMemo(() => new THREE.Object3D(), []);
  const n = 10;
  const seeds = useMemo(
    () =>
      Array.from({ length: n }, () => ({
        x: (Math.random() - 0.5) * 16,
        z: (Math.random() - 0.5) * 12,
        y: Math.random() * 12,
        sp: 8 + Math.random() * 6,
      })),
    [],
  );

  useFrame((state, raw) => {
    const dt = Math.min(raw, 0.1);
    const { progress, reducedMotion } = useExperience.getState();
    const { a, b, t } = lerpChapter(progress);
    const target = lerp(a.storm, b.storm, t);
    wet.current = reducedMotion ? target : lerp(wet.current, target, 1 - Math.exp(-MOTION.seasonLambda * dt));
    if (!mesh.current) return;
    mesh.current.visible = wet.current > 0.2;
    (mesh.current.material as THREE.MeshBasicMaterial).opacity = 0.22 * wet.current;
    if (reducedMotion) return;
    const time = state.clock.elapsedTime;
    seeds.forEach((p, i) => {
      const y = 12 - ((time * p.sp + p.y) % 14);
      dummy.position.set(p.x, y, p.z);
      dummy.rotation.set(0.15, 0, 0);
      dummy.scale.set(0.015, 0.55, 0.015);
      dummy.updateMatrix();
      mesh.current!.setMatrixAt(i, dummy.matrix);
    });
    mesh.current.instanceMatrix.needsUpdate = true;
  });

  return (
    <instancedMesh ref={mesh} args={[undefined, undefined, n]}>
      <boxGeometry args={[1, 1, 1]} />
      <meshBasicMaterial color={P.bone} transparent opacity={0.2} depthWrite={false} />
    </instancedMesh>
  );
}

export function Atmosphere() {
  const quality = useExperience((s) => s.quality);
  return (
    <group>
      <mesh position={[0, 2.4, -6]}>
        <planeGeometry args={[40, 10]} />
        <meshBasicMaterial color={P.fog} transparent opacity={0.18} depthWrite={false} />
      </mesh>
      <mesh position={[-8, 1.2, 4]} rotation={[0, 0.4, 0]}>
        <planeGeometry args={[18, 4]} />
        <meshBasicMaterial color={P.fog} transparent opacity={0.14} depthWrite={false} />
      </mesh>
      <Waterfall position={[-14, 8, -16]} rotY={0.5} />
      <Waterfall position={[16, 8.5, -14]} rotY={-0.45} />
      <Waterfall position={[-2, 10, -26]} rotY={0.1} />
      {quality === "high" ? (
        <>
          <Petals />
          <Rain />
        </>
      ) : null}
    </group>
  );
}
