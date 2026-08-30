import { Canvas } from "@react-three/fiber";
import { Suspense } from "react";
import * as THREE from "three";
import { P } from "../palette";
import { Lights } from "../lighting/Lights";
import { Valley } from "../terrain/Valley";
import { AncientTree } from "../tree/AncientTree";
import { Water } from "../water/Water";
import { Fish } from "../fish/Fish";
import { Atmosphere } from "../atmosphere/Atmosphere";
import { CameraRig } from "./CameraRig";
import { useExperience } from "@/store/experience";

function Scene() {
  return (
    <>
      <color attach="background" args={[P.fog]} />
      <fogExp2 attach="fog" args={[P.fog, 0.02]} />
      <Lights />
      <Valley />
      <AncientTree />
      <Water />
      <Fish />
      <Atmosphere />
      <CameraRig />
    </>
  );
}

export function CanvasWorld() {
  const quality = useExperience((s) => s.quality);
  return (
    <Canvas
      className="tale-canvas"
      dpr={quality === "high" ? [1, 1.6] : [1, 1]}
      gl={{
        antialias: quality === "high",
        alpha: false,
        powerPreference: "high-performance",
        toneMapping: THREE.NoToneMapping,
        preserveDrawingBuffer: true,
      }}
      camera={{ position: [1.2, 6.95, 20.8], fov: 32, near: 0.2, far: 160 }}
      onCreated={({ gl }) => {
        gl.setClearColor(P.fog, 1);
        gl.outputColorSpace = THREE.SRGBColorSpace;
      }}
    >
      <Suspense fallback={null}>
        <Scene />
      </Suspense>
    </Canvas>
  );
}
