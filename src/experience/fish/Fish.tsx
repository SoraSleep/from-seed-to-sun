import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { P } from "../palette";
import { MOTION } from "../motion";
import { useExperience } from "@/store/experience";

function KoiBody({ ink }: { ink: boolean }) {
  const main = ink ? P.bone : P.blossomShadow;
  const spot = ink ? P.barkScar : P.bone;
  return (
    <group>
      <mesh scale={[0.62, 0.18, 0.26]}>
        <sphereGeometry args={[1, 12, 8]} />
        <meshLambertMaterial color={main} />
      </mesh>
      <mesh position={[0.18, 0.04, 0.08]} scale={[0.16, 0.1, 0.12]}>
        <sphereGeometry args={[1, 8, 6]} />
        <meshLambertMaterial color={spot} />
      </mesh>
      <mesh position={[-0.42, 0, 0]} rotation={[0, 0, 0.35]} scale={[0.28, 0.14, 0.03]}>
        <boxGeometry args={[1, 1, 1]} />
        <meshLambertMaterial color={main} />
      </mesh>
      <mesh position={[0.05, 0.12, 0]} scale={[0.22, 0.16, 0.02]}>
        <boxGeometry args={[1, 1, 1]} />
        <meshLambertMaterial color={spot} />
      </mesh>
    </group>
  );
}

function OneKoi({
  period,
  rx,
  rz,
  cx,
  cz,
  ink,
  phase,
}: {
  period: number;
  rx: number;
  rz: number;
  cx: number;
  cz: number;
  ink: boolean;
  phase: number;
}) {
  const ref = useRef<THREE.Group>(null);
  const prev = useRef(new THREE.Vector3());

  useFrame((state) => {
    const g = ref.current;
    if (!g) return;
    const reduced = useExperience.getState().reducedMotion;
    const t = reduced ? phase : state.clock.elapsedTime;
    const a = (t / period) * Math.PI * 2 + phase;
    g.position.set(cx + Math.cos(a) * rx, 0.05, cz + Math.sin(a) * rz);
    if (!reduced) {
      const dx = g.position.x - prev.current.x;
      const dz = g.position.z - prev.current.z;
      if (dx * dx + dz * dz > 1e-8) g.rotation.y = Math.atan2(dx, dz);
    }
    prev.current.copy(g.position);
  });

  return (
    <group ref={ref}>
      <KoiBody ink={ink} />
    </group>
  );
}

export function Fish() {
  return (
    <group>
      <OneKoi period={MOTION.koiPeriodA} rx={5.6} rz={3.4} cx={2.4} cz={5.2} ink={false} phase={0.4} />
      <OneKoi period={MOTION.koiPeriodB} rx={4.8} rz={2.8} cx={-2.1} cz={6.0} ink phase={2.1} />
    </group>
  );
}
