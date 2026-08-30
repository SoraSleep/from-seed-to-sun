import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { P } from "../palette";
import { lerpChapter } from "@/content/chapters";
import { useExperience } from "@/store/experience";
import { lerp } from "../math";
import { MOTION } from "../motion";

const vert = /* glsl */ `
  varying vec2 vUv;
  uniform float uTime;
  uniform float uStorm;
  void main() {
    vUv = uv;
    vec3 p = position;
    float amp = 0.035 * (1.0 + uStorm * 1.3);
    p.z += sin(position.x * 1.8 + uTime * (0.55 + uStorm)) * amp;
    p.z += cos(position.y * 1.4 + uTime * 0.4) * amp * 0.7;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
  }
`;

const frag = /* glsl */ `
  varying vec2 vUv;
  uniform float uTime;
  uniform float uStorm;
  uniform vec3 uDeep;
  uniform vec3 uShallow;
  void main() {
    float w = sin(vUv.x * 28.0 + uTime * 0.35) * 0.04 + sin(vUv.y * 22.0 - uTime * 0.28) * 0.04;
    vec3 col = mix(uShallow, uDeep, 0.38 + w + uStorm * 0.2);
    float spec = pow(max(sin(vUv.x * 40.0 + uTime) * 0.5 + 0.5, 0.0), 8.0) * (0.08 + uStorm * 0.06);
    gl_FragColor = vec4(col + spec, 0.78);
  }
`;

export function Water() {
  const mat = useRef<THREE.ShaderMaterial>(null);
  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uStorm: { value: 0 },
      uDeep: { value: new THREE.Color(P.waterDeep) },
      uShallow: { value: new THREE.Color(P.waterShallow) },
    }),
    [],
  );

  useFrame((_, raw) => {
    const dt = Math.min(raw, 0.1);
    const { progress, reducedMotion } = useExperience.getState();
    const { a, b, t } = lerpChapter(progress);
    const storm = lerp(a.storm, b.storm, t);
    if (!mat.current) return;
    if (!reducedMotion) {
      mat.current.uniforms.uTime.value += dt * (0.7 + storm * 0.9);
    }
    const k = reducedMotion ? 1 : 1 - Math.exp(-(MOTION.seasonLambda / MOTION.waterFluid) * dt);
    mat.current.uniforms.uStorm.value = lerp(mat.current.uniforms.uStorm.value, storm, k);
  });

  return (
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.08, 0]} renderOrder={-1}>
      <ringGeometry args={[4.35, 14.2, 72]} />
      <shaderMaterial
        ref={mat}
        uniforms={uniforms}
        vertexShader={vert}
        fragmentShader={frag}
        transparent
        depthWrite
        side={THREE.DoubleSide}
      />
    </mesh>
  );
}
