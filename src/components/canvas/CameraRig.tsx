"use client";

import { useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { HERO_TEXT_Y_OFFSET } from "@/lib/constants";

const BASE_POSITION = new THREE.Vector3(0, 0, 10);

export default function CameraRig() {
  const { camera, mouse } = useThree();
  const targetPosition = useRef(new THREE.Vector3().copy(BASE_POSITION));

  useFrame((state) => {
    const time = state.clock.elapsedTime;

    const driftX = Math.sin(time * 0.06) * 0.4;
    const driftY = Math.cos(time * 0.05) * 0.2;

    const parallaxX = mouse.x * 0.3;
    const parallaxY = mouse.y * 0.15;

    targetPosition.current.set(
      BASE_POSITION.x + driftX + parallaxX,
      BASE_POSITION.y + driftY + parallaxY,
      BASE_POSITION.z
    );

    camera.position.lerp(targetPosition.current, 0.02);
    camera.lookAt(0, HERO_TEXT_Y_OFFSET, 0);
  });

  return null;
}