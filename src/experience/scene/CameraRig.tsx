import { useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { lerpChapter } from "@/content/chapters";
import { useExperience } from "@/store/experience";
import { lerp, lerpV } from "../math";
import { MOTION } from "../motion";

const pos = new THREE.Vector3();
const tgt = new THREE.Vector3();
const look = new THREE.Vector3();

export function CameraRig() {
  const { camera } = useThree();
  const ready = useRef(false);

  useFrame((_, raw) => {
    const dt = Math.min(raw, 0.1);
    const cam = camera as THREE.PerspectiveCamera;
    const { progress, reducedMotion } = useExperience.getState();
    const { a, b, t } = lerpChapter(progress);
    lerpV(pos, a.camera.pos, b.camera.pos, t);
    lerpV(tgt, a.camera.target, b.camera.target, t);
    const fov = lerp(a.camera.fov, b.camera.fov, t);

    if (!ready.current || reducedMotion) {
      cam.position.copy(pos);
      look.copy(tgt);
      cam.lookAt(look);
      cam.fov = fov;
      cam.updateProjectionMatrix();
      ready.current = true;
      return;
    }

    const k = 1 - Math.exp(-MOTION.seasonLambda * dt);
    cam.position.lerp(pos, k);
    look.lerp(tgt, k);
    cam.lookAt(look);
    cam.fov = lerp(cam.fov, fov, k);
    cam.updateProjectionMatrix();
  });

  return null;
}
