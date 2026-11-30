"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { ContactShadows, Environment, Lightformer } from "@react-three/drei";
import * as THREE from "three";

interface ProductLightsProps {
  isMobile: boolean;
  isDarkStageRef: React.MutableRefObject<boolean>;
}

export function ProductLights({ isMobile, isDarkStageRef }: ProductLightsProps) {
  const rimLightRef = useRef<THREE.SpotLight>(null);
  const backGlowRef = useRef<THREE.PointLight>(null);

  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.05);
    const dark = isDarkStageRef.current;

    if (rimLightRef.current) {
      rimLightRef.current.intensity = THREE.MathUtils.lerp(
        rimLightRef.current.intensity,
        dark ? 3.4 : 2.3,
        dt * 3
      );
    }
    if (backGlowRef.current) {
      backGlowRef.current.intensity = THREE.MathUtils.lerp(
        backGlowRef.current.intensity,
        dark ? 1.35 : 0.7,
        dt * 3
      );
    }
  });

  return (
    <>
      <ambientLight intensity={0.42} color="#FFF9F0" />

      {/* Primary studio key light */}
      <directionalLight
        position={[4.5, 6.2, 5.5]}
        intensity={2.05}
        color="#FFF5E6"
        castShadow={!isMobile}
        shadow-mapSize-width={isMobile ? 512 : 1024}
        shadow-mapSize-height={isMobile ? 512 : 1024}
        shadow-bias={-0.0002}
      />

      {/* Warm ivory fill from lower left */}
      <directionalLight
        position={[-4.5, 1.5, 3.2]}
        intensity={0.9}
        color="#F3DFC1"
      />

      {/* Crisp rim light for glass silhouette separation */}
      <spotLight
        ref={rimLightRef}
        position={[-2.4, 4.8, -5.2]}
        angle={0.45}
        penumbra={0.9}
        intensity={2.3}
        color="#FFEAD0"
      />

      {/* Subtle warm glow behind amber serum */}
      <pointLight
        ref={backGlowRef}
        position={[0.3, -0.25, -1.6]}
        intensity={0.7}
        color="#E69B45"
      />

      {/* Procedural studio softbox environment */}
      <Environment resolution={isMobile ? 128 : 256}>
        <group rotation={[-Math.PI / 4, 0, 0]}>
          <Lightformer
            form="rect"
            intensity={2.3}
            color="#FFFBF4"
            scale={[8, 4, 1]}
            position={[0, 5, 0]}
            rotation={[Math.PI / 2, 0, 0]}
          />
          <Lightformer
            form="rect"
            intensity={2.6}
            color="#FFF4E3"
            scale={[2.2, 10, 1]}
            position={[5, 0, 2]}
            rotation={[0, -Math.PI / 2.2, 0]}
          />
          <Lightformer
            form="rect"
            intensity={1.5}
            color="#F4F1EA"
            scale={[3, 9, 1]}
            position={[-5.5, 0, 1]}
            rotation={[0, Math.PI / 2.1, 0]}
          />
          <Lightformer
            form="ring"
            intensity={1.7}
            color="#E8A458"
            scale={[4, 4, 1]}
            position={[0, 1.5, -5]}
          />
        </group>
      </Environment>

      <ContactShadows
        position={[0, -1.74, 0]}
        opacity={isMobile ? 0.24 : 0.32}
        scale={6.2}
        blur={2.4}
        far={3.5}
        resolution={isMobile ? 256 : 512}
        color="#2B2318"
      />
    </>
  );
}
