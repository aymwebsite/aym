"use client";

import { Canvas } from "@react-three/fiber";
import { ReactNode } from "react";
import CameraRig from "./CameraRig";

interface SceneProps {
  children?: ReactNode;
}

export default function Scene({ children }: SceneProps) {
  return (
    <Canvas
      className="pointer-events-none absolute inset-0"
      camera={{ position: [0, 0, 10], fov: 55 }}
      dpr={[1, 2]}
    >
      <color attach="background" args={["#000000"]} />
      <fog attach="fog" args={["#000000", 8, 30]} />

      <CameraRig />

      {children}
    </Canvas>
  );
}