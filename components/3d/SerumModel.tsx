"use client";

import { useEffect, useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

export interface ScrollBottleState {
  x: number;
  y: number;
  z: number;
  rotY: number;
  rotX: number;
  scale: number;
}

interface SerumModelProps {
  scrollStateRef: React.MutableRefObject<ScrollBottleState>;
  userRotationRef: React.MutableRefObject<{ x: number; y: number }>;
  targetFocusRotY: number | null;
  isHovered: boolean;
  isDragging: boolean;
  isMobile: boolean;
  reducedMotion: boolean;
  introProgressRef: React.MutableRefObject<number>;
}

/**
 * Generates a high-resolution tactile cream paper label texture
 * with fine typography and subtle paper grain.
 */
function createLabelTexture(): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 1024;
  canvas.height = 1024;
  const ctx = canvas.getContext("2d");

  if (ctx) {
    // Warm cream paper base
    ctx.fillStyle = "#F6F1E7";
    ctx.fillRect(0, 0, 1024, 1024);

    // Subtle organic paper grain
    for (let i = 0; i < 6500; i++) {
      const x = Math.random() * 1024;
      const y = Math.random() * 1024;
      const alpha = Math.random() * 0.035;
      ctx.fillStyle =
        i % 2 === 0
          ? `rgba(27, 26, 23, ${alpha})`
          : `rgba(255, 255, 255, ${alpha * 1.4})`;
      ctx.fillRect(x, y, 2, 2);
    }

    // Center the front-facing label artwork around u = 0.5 (x = 512)
    const cx = 512;

    // Fine champagne gold hairline frame
    ctx.strokeStyle = "rgba(184, 149, 80, 0.55)";
    ctx.lineWidth = 2;
    ctx.strokeRect(232, 92, 560, 840);

    // Brand wordmark
    ctx.fillStyle = "#1B1A17";
    ctx.textAlign = "center";
    ctx.font = '500 58px "Cormorant Garamond", Georgia, serif';
    ctx.fillText("L U M O R A", cx, 235);

    // Hairline divider
    ctx.strokeStyle = "#B89550";
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(cx - 72, 275);
    ctx.lineTo(cx + 72, 275);
    ctx.stroke();

    // Product title
    ctx.fillStyle = "#1B1A17";
    ctx.font = '500 28px "Manrope", system-ui, sans-serif';
    ctx.fillText("VITAMIN C", cx, 365);

    ctx.fillStyle = "#5C574F";
    ctx.font = '400 21px "Manrope", system-ui, sans-serif';
    ctx.fillText("BRIGHTENING SERUM", cx, 408);

    // Concentration badge
    ctx.fillStyle = "#B89550";
    ctx.font = '600 18px "Manrope", system-ui, sans-serif';
    ctx.fillText("15% VITAMIN C COMPLEX", cx, 535);

    ctx.fillStyle = "#5C574F";
    ctx.font = '400 16px "Manrope", system-ui, sans-serif';
    ctx.fillText("HYALURONIC + FERULIC", cx, 570);

    // Bottom editorial metadata
    ctx.strokeStyle = "rgba(27, 26, 23, 0.14)";
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(310, 745);
    ctx.lineTo(714, 745);
    ctx.stroke();

    ctx.fillStyle = "#1B1A17";
    ctx.font = '500 19px "Manrope", system-ui, sans-serif';
    ctx.fillText("30 ML  /  1.01 FL OZ", cx, 800);

    ctx.fillStyle = "#5C574F";
    ctx.font = '400 14px "Manrope", system-ui, sans-serif';
    ctx.fillText("LUMORA LAB · DAILY RITUAL", cx, 840);
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 8;
  texture.needsUpdate = true;
  return texture;
}

export function SerumModel({
  scrollStateRef,
  userRotationRef,
  targetFocusRotY,
  isHovered,
  isDragging,
  isMobile,
  reducedMotion,
  introProgressRef,
}: SerumModelProps) {
  const productGroupRef = useRef<THREE.Group>(null);
  const idleAngleRef = useRef(0);
  const idleTimeRef = useRef(0);
  const currentRotYRef = useRef(-0.18);
  const currentRotXRef = useRef(0.05);
  const currentScaleRef = useRef(0.88);

  // Sculpted 30ml apothecary bottle outer profile
  const bottleGeometry = useMemo(() => {
    const points: THREE.Vector2[] = [
      new THREE.Vector2(0.0, -1.55),
      new THREE.Vector2(0.56, -1.55),
      new THREE.Vector2(0.68, -1.5),
      new THREE.Vector2(0.73, -1.4),
      new THREE.Vector2(0.74, -1.25),
      new THREE.Vector2(0.74, 0.42),
      new THREE.Vector2(0.72, 0.58),
      new THREE.Vector2(0.62, 0.74),
      new THREE.Vector2(0.42, 0.88),
      new THREE.Vector2(0.31, 0.96),
      new THREE.Vector2(0.3, 1.12),
      new THREE.Vector2(0.32, 1.15),
      new THREE.Vector2(0.28, 1.17),
    ];
    const geo = new THREE.LatheGeometry(points, isMobile ? 40 : 64);
    geo.computeVertexNormals();
    return geo;
  }, [isMobile]);

  // Inner warm amber serum liquid profile with subtle top meniscus
  const liquidGeometry = useMemo(() => {
    const points: THREE.Vector2[] = [
      new THREE.Vector2(0.0, -1.32),
      new THREE.Vector2(0.58, -1.32),
      new THREE.Vector2(0.64, -1.24),
      new THREE.Vector2(0.65, -1.1),
      new THREE.Vector2(0.65, 0.38),
      new THREE.Vector2(0.62, 0.42),
      new THREE.Vector2(0.35, 0.39),
      new THREE.Vector2(0.0, 0.38),
    ];
    const geo = new THREE.LatheGeometry(points, isMobile ? 32 : 48);
    geo.computeVertexNormals();
    return geo;
  }, [isMobile]);

  // Sculpted silicone dropper bulb
  const bulbGeometry = useMemo(() => {
    const points: THREE.Vector2[] = [
      new THREE.Vector2(0.0, 1.88),
      new THREE.Vector2(0.11, 1.87),
      new THREE.Vector2(0.2, 1.81),
      new THREE.Vector2(0.23, 1.7),
      new THREE.Vector2(0.24, 1.46),
      new THREE.Vector2(0.26, 1.38),
      new THREE.Vector2(0.0, 1.38),
    ];
    const geo = new THREE.LatheGeometry(points, isMobile ? 28 : 48);
    geo.computeVertexNormals();
    return geo;
  }, [isMobile]);

  // Brushed metallic collar with subtle stepped chamfer
  const collarGeometry = useMemo(() => {
    const points: THREE.Vector2[] = [
      new THREE.Vector2(0.29, 1.06),
      new THREE.Vector2(0.35, 1.07),
      new THREE.Vector2(0.355, 1.12),
      new THREE.Vector2(0.355, 1.34),
      new THREE.Vector2(0.34, 1.38),
      new THREE.Vector2(0.26, 1.4),
      new THREE.Vector2(0.0, 1.4),
    ];
    const geo = new THREE.LatheGeometry(points, isMobile ? 32 : 56);
    geo.computeVertexNormals();
    return geo;
  }, [isMobile]);

  const labelTexture = useMemo(() => createLabelTexture(), []);

  useEffect(() => {
    return () => {
      bottleGeometry.dispose();
      liquidGeometry.dispose();
      bulbGeometry.dispose();
      collarGeometry.dispose();
      labelTexture.dispose();
    };
  }, [
    bottleGeometry,
    liquidGeometry,
    bulbGeometry,
    collarGeometry,
    labelTexture,
  ]);

  // Suspended micro-bubbles inside serum for organic realism
  const bubbles = useMemo(
    () => [
      { pos: [0.22, -0.45, 0.18] as [number, number, number], r: 0.022 },
      { pos: [-0.28, -0.82, 0.14] as [number, number, number], r: 0.016 },
      { pos: [0.12, -1.04, -0.22] as [number, number, number], r: 0.019 },
      { pos: [-0.16, 0.12, 0.25] as [number, number, number], r: 0.013 },
    ],
    []
  );

  useFrame((_, delta) => {
    const group = productGroupRef.current;
    if (!group) return;

    const dt = Math.min(delta, 0.05);
    const s = scrollStateRef.current;

    // Gentle idle rotation (scroll always has priority; pauses during drag or focus)
    if (!isDragging && !reducedMotion && targetFocusRotY === null) {
      idleTimeRef.current += dt;
      const speedMod = 0.08 + 0.04 * Math.sin(idleTimeRef.current * 0.6);
      idleAngleRef.current += dt * Math.max(0.02, speedMod);
    }

    // Smoothly return user pitch offset when drag ends
    if (!isDragging) {
      userRotationRef.current.x = THREE.MathUtils.lerp(
        userRotationRef.current.x,
        0,
        dt * 2.8
      );
      if (targetFocusRotY !== null) {
        userRotationRef.current.y = THREE.MathUtils.lerp(
          userRotationRef.current.y,
          0,
          dt * 3.8
        );
      }
    }

    const intro = introProgressRef.current;
    const baseRotY =
      targetFocusRotY !== null
        ? targetFocusRotY
        : s.rotY + idleAngleRef.current + userRotationRef.current.y;

    const targetRotX =
      s.rotX + userRotationRef.current.x + (isHovered && !isDragging ? -0.03 : 0);
    const hoverScaleBoost = isHovered && !isDragging ? 1.025 : 1.0;
    const targetScale = s.scale * (0.88 + 0.12 * intro) * hoverScaleBoost;
    const introLift = (1 - intro) * -0.18;

    currentRotYRef.current = THREE.MathUtils.lerp(
      currentRotYRef.current,
      baseRotY,
      dt * 5.5
    );
    currentRotXRef.current = THREE.MathUtils.lerp(
      currentRotXRef.current,
      targetRotX,
      dt * 5.5
    );
    currentScaleRef.current = THREE.MathUtils.lerp(
      currentScaleRef.current,
      targetScale,
      dt * 5.5
    );

    const floatY = reducedMotion
      ? 0
      : Math.sin(idleTimeRef.current * 1.15) * 0.028;

    group.position.x = THREE.MathUtils.lerp(group.position.x, s.x, dt * 5.5);
    group.position.y = THREE.MathUtils.lerp(
      group.position.y,
      s.y + floatY + introLift,
      dt * 5.5
    );
    group.position.z = THREE.MathUtils.lerp(group.position.z, s.z, dt * 5.5);

    group.rotation.y = currentRotYRef.current;
    group.rotation.x = currentRotXRef.current;
    group.scale.setScalar(currentScaleRef.current);
  });

  // Model bounding height is -1.55 (base) to +1.88 (bulb tip); offset -0.165 centers origin
  return (
    <group ref={productGroupRef}>
      <group position={[0, -0.165, 0]}>
      {/* Frosted glass outer vessel */}
      <mesh geometry={bottleGeometry} castShadow={!isMobile} receiveShadow>
        <meshPhysicalMaterial
          color="#F7F2E8"
          transmission={isMobile ? 0.78 : 0.92}
          opacity={1}
          transparent
          roughness={0.22}
          metalness={0.02}
          thickness={0.48}
          ior={1.52}
          clearcoat={0.4}
          clearcoatRoughness={0.14}
          attenuationColor="#F5ECE0"
          attenuationDistance={2.2}
          envMapIntensity={1.35}
        />
      </mesh>

      {/* Warm amber Vitamin C serum inside */}
      <mesh geometry={liquidGeometry}>
        <meshPhysicalMaterial
          color="#DB7E26"
          transmission={isMobile ? 0.55 : 0.72}
          opacity={0.94}
          transparent
          roughness={0.08}
          ior={1.36}
          thickness={0.85}
          attenuationColor="#BD510D"
          attenuationDistance={0.9}
          envMapIntensity={1.1}
        />
      </mesh>

      {/* Suspended micro-bubbles */}
      {!isMobile &&
        bubbles.map((b, idx) => (
          <mesh key={idx} position={b.pos}>
            <sphereGeometry args={[b.r, 12, 12]} />
            <meshPhysicalMaterial
              color="#FFF6E6"
              transmission={0.85}
              roughness={0.05}
              ior={1.33}
              transparent
              opacity={0.65}
            />
          </mesh>
        ))}

      {/* Internal glass pipette stem */}
      <mesh position={[0, 0.45, 0]}>
        <cylinderGeometry args={[0.042, 0.035, 1.35, 20]} />
        <meshPhysicalMaterial
          color="#FFFFFF"
          transmission={0.92}
          roughness={0.08}
          ior={1.5}
          transparent
          opacity={0.75}
        />
      </mesh>

      {/* Delicate amber droplet at pipette tip */}
      <mesh position={[0, -0.25, 0]}>
        <sphereGeometry args={[0.052, 16, 16]} />
        <meshPhysicalMaterial
          color="#E08228"
          transmission={0.75}
          roughness={0.06}
          ior={1.36}
          transparent
          opacity={0.92}
        />
      </mesh>

      {/* Minimal cream paper label wrapped around body, front centered at +Z */}
      <mesh position={[0, -0.44, 0]}>
        <cylinderGeometry
          args={[
            0.744,
            0.744,
            1.24,
            isMobile ? 40 : 64,
            1,
            true,
            -Math.PI * 0.72,
            Math.PI * 1.44,
          ]}
        />
        <meshStandardMaterial
          map={labelTexture}
          roughness={0.86}
          metalness={0.02}
          envMapIntensity={0.65}
        />
      </mesh>

      {/* Brushed champagne gold collar */}
      <mesh geometry={collarGeometry} castShadow={!isMobile}>
        <meshStandardMaterial
          color="#C9AF7A"
          metalness={0.88}
          roughness={0.24}
          envMapIntensity={1.4}
        />
      </mesh>

      {/* Fine metallic knurl ring detail */}
      <mesh position={[0, 1.22, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.354, 0.009, 12, 48]} />
        <meshStandardMaterial
          color="#B39356"
          metalness={0.9}
          roughness={0.22}
        />
      </mesh>

      {/* Matte charcoal-espresso dropper bulb */}
      <mesh geometry={bulbGeometry} castShadow={!isMobile}>
        <meshStandardMaterial
          color="#24211D"
          roughness={0.62}
          metalness={0.06}
          envMapIntensity={0.8}
        />
      </mesh>
      </group>
    </group>
  );
}
