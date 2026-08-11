"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

export default function GlobeCanvas() {
  const groupRef = useRef<THREE.Group>(null);
  const wireRef = useRef<THREE.Mesh>(null);
  const ring1Ref = useRef<THREE.Mesh>(null);
  const ring2Ref = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    const time = state.clock.elapsedTime;

    if (groupRef.current) {
      groupRef.current.rotation.y += 0.0015;
      groupRef.current.rotation.x = Math.sin(time * 0.08) * 0.05;
    }

    if (wireRef.current) {
      wireRef.current.rotation.y -= 0.003;
    }

    if (ring1Ref.current) {
      ring1Ref.current.rotation.x = time * 0.2;
      ring1Ref.current.rotation.y = time * 0.15;
    }

    if (ring2Ref.current) {
      ring2Ref.current.rotation.x = time * 0.18;
      ring2Ref.current.rotation.z = time * 0.12;
    }
  });

  return (
    <group ref={groupRef} position={[0, 3, -12]}>

      {/* Main sphere */}
      <mesh>
        <sphereGeometry args={[12, 64, 64]} />
        <meshStandardMaterial
          color="#0a1628"
          metalness={0.9}
          roughness={0.15}
          envMapIntensity={0.6}
        />
      </mesh>

      {/* Wireframe overlay */}
      <mesh ref={wireRef}>
        <sphereGeometry args={[12.1, 40, 40]} />
        <meshBasicMaterial
          color="#2563eb"
          wireframe
          transparent
          opacity={0.08}
        />
      </mesh>

      {/* Orbit ring 1 */}
      <mesh ref={ring1Ref}>
        <torusGeometry args={[15, 0.02, 16, 120]} />
        <meshBasicMaterial
          color="#3b82f6"
          transparent
          opacity={0.25}
        />
      </mesh>

      {/* Orbit ring 2 */}
      <mesh ref={ring2Ref} rotation={[Math.PI / 2.5, 0.25, 0]}>
        <torusGeometry args={[17, 0.015, 16, 120]} />
        <meshBasicMaterial
          color="#60a5fa"
          transparent
          opacity={0.15}
        />
      </mesh>

      {/* Floating data points */}
      {Array.from({ length: 80 }).map((_, i) => (
        <mesh
          key={i}
          position={[
            Math.sin(i * 1.7) * 13,
            Math.cos(i * 1.2) * 11,
            Math.sin(i * 0.9) * 8,
          ]}
        >
          <sphereGeometry args={[0.04, 8, 8]} />
          <meshBasicMaterial
            color="#2563eb"
            transparent
            opacity={0.5}
          />
        </mesh>
      ))}

    </group>
  );
}