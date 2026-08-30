import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { lerpChapter } from "@/content/chapters";
import { useExperience } from "@/store/experience";
import { P } from "../palette";
import { lerp, lerpV } from "../math";
import { MOTION } from "../motion";

const sunPos = new THREE.Vector3();
const sunCol = new THREE.Color();
const tmpSun = new THREE.Color();
const tmpFog = new THREE.Color();
const fogCol = new THREE.Color();

export function Lights() {
  const dir = useRef<THREE.DirectionalLight>(null);
  const hemi = useRef<THREE.HemisphereLight>(null);

  useFrame((state, raw) => {
    const dt = Math.min(raw, 0.1);
    const { progress, reducedMotion } = useExperience.getState();
    const { a, b, t } = lerpChapter(progress);
    const storm = lerp(a.storm, b.storm, t);
    const intensity = lerp(a.sun.intensity, b.sun.intensity, t);
    lerpV(sunPos, a.sun.position, b.sun.position, t);
    sunCol.setStyle(a.sun.color).lerp(tmpSun.setStyle(b.sun.color), t);
    const fogD = lerp(a.fogDensity, b.fogDensity, t);
    fogCol.setStyle(a.fogColor).lerp(tmpFog.setStyle(b.fogColor), t);

    if (dir.current) {
      if (reducedMotion) {
        dir.current.position.copy(sunPos);
        dir.current.intensity = intensity;
        dir.current.color.copy(sunCol);
      } else {
        const k = 1 - Math.exp(-MOTION.seasonLambda * dt);
        dir.current.position.lerp(sunPos, k);
        dir.current.intensity = lerp(dir.current.intensity, intensity, k);
        dir.current.color.lerp(sunCol, k);
      }
    }
    if (hemi.current) {
      hemi.current.intensity = lerp(0.78, 0.38, storm);
    }
    const fog = state.scene.fog;
    if (fog && fog instanceof THREE.FogExp2) {
      const fogK = reducedMotion ? 1 : 1 - Math.exp(-(MOTION.seasonLambda / MOTION.fogGas) * dt);
      fog.density = reducedMotion ? fogD : lerp(fog.density, fogD, fogK);
      fog.color.lerp(fogCol, fogK);
    }
    state.scene.background = fogCol.clone();
  });

  return (
    <>
      <hemisphereLight ref={hemi} args={[P.sky, P.moss, 0.78]} />
      <directionalLight ref={dir} position={[10, 16, 8]} intensity={0.9} color={P.sun} />
      <ambientLight intensity={0.4} color={P.cliffLit} />
    </>
  );
}
