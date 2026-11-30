"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Sparkles } from "@react-three/drei";
import * as THREE from "three";
import { SerumModel, type ScrollBottleState } from "./SerumModel";
import { ProductLights } from "./ProductLights";
import { ProductFallback } from "./ProductFallback";
import { SERUM_PRODUCT } from "@/data/product";
import { CAMERA_CONFIG, type ViewportTier } from "@/lib/productStage";

export interface SerumSceneProps {
  scrollStateRef: React.MutableRefObject<ScrollBottleState>;
  cameraZRef: React.MutableRefObject<number>;
  isDarkStageRef: React.MutableRefObject<boolean>;
  targetFocusRotY: number | null;
  tier: ViewportTier;
  reducedMotion: boolean;
  preloaderDone: boolean;
  onUserInteract: () => void;
  onCursorModeChange: (mode: "default" | "drag") => void;
  onSceneReady: () => void;
}

function CameraRig({
  cameraZRef,
  fov,
}: {
  cameraZRef: React.MutableRefObject<number>;
  fov: number;
}) {
  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const nextZ = THREE.MathUtils.lerp(
      state.camera.position.z,
      cameraZRef.current,
      dt * 4.2
    );
    state.camera.position.setZ(nextZ);

    if (
      state.camera instanceof THREE.PerspectiveCamera &&
      Math.abs(state.camera.fov - fov) > 0.05
    ) {
      state.camera.fov = THREE.MathUtils.lerp(state.camera.fov, fov, dt * 4);
      state.camera.updateProjectionMatrix();
    }
  });
  return null;
}

function isWebGLAvailable(): boolean {
  if (typeof window === "undefined") return true;
  try {
    const canvas = document.createElement("canvas");
    return !!(
      window.WebGLRenderingContext &&
      (canvas.getContext("webgl2") || canvas.getContext("webgl"))
    );
  } catch {
    return false;
  }
}

export function SerumScene({
  scrollStateRef,
  cameraZRef,
  isDarkStageRef,
  targetFocusRotY,
  tier,
  reducedMotion,
  preloaderDone,
  onUserInteract,
  onCursorModeChange,
  onSceneReady,
}: SerumSceneProps) {
  const isMobile = tier === "mobile";
  const camSpec = CAMERA_CONFIG[tier];

  const [webglSupported] = useState(() => isWebGLAvailable());
  const [hasError, setHasError] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [isDragging, setIsDragging] = useState(false);

  const userRotationRef = useRef({ x: 0, y: 0 });
  const introProgressRef = useRef(reducedMotion ? 1 : 0);
  const pointerOriginRef = useRef({ x: 0, y: 0 });
  const hasInteractedRef = useRef(false);

  useEffect(() => {
    if (!webglSupported) {
      onSceneReady();
    }
  }, [onSceneReady, webglSupported]);

  // Run cinematic bottle entrance once preloader finishes
  useEffect(() => {
    if (!webglSupported) return;
    if (reducedMotion) {
      introProgressRef.current = 1;
      return;
    }
    if (!preloaderDone) return;

    let rafId = 0;
    const start = performance.now();
    const duration = 1150;

    const tick = (now: number) => {
      const elapsed = Math.min(1, (now - start) / duration);
      introProgressRef.current = 1 - Math.pow(1 - elapsed, 3);
      if (elapsed < 1) {
        rafId = requestAnimationFrame(tick);
      }
    };
    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [preloaderDone, reducedMotion, webglSupported]);

  const handlePointerDown = useCallback(
    (e: React.PointerEvent<HTMLDivElement>) => {
      setIsDragging(true);
      pointerOriginRef.current = { x: e.clientX, y: e.clientY };
      if (!hasInteractedRef.current) {
        hasInteractedRef.current = true;
        onUserInteract();
      }
    },
    [onUserInteract]
  );

  const handlePointerMove = useCallback(
    (e: React.PointerEvent<HTMLDivElement>) => {
      if (!isDragging) return;
      const dx = e.clientX - pointerOriginRef.current.x;
      const dy = e.clientY - pointerOriginRef.current.y;

      // On touch devices, prioritize natural vertical scroll over bottle pitch
      if (e.pointerType === "touch" && Math.abs(dy) > Math.abs(dx) * 1.15) {
        return;
      }

      pointerOriginRef.current = { x: e.clientX, y: e.clientY };

      const sensitivity = isMobile ? 0.0045 : 0.006;
      userRotationRef.current.y += dx * sensitivity;
      if (e.pointerType !== "touch") {
        userRotationRef.current.x = THREE.MathUtils.clamp(
          userRotationRef.current.x + dy * 0.003,
          -0.28,
          0.28
        );
      }
    },
    [isDragging, isMobile]
  );

  const handlePointerUp = useCallback(() => {
    setIsDragging(false);
  }, []);

  if (!webglSupported || hasError) {
    return (
      <div className="pointer-events-auto flex h-full w-full items-center justify-center">
        <ProductFallback
          product={SERUM_PRODUCT}
          reason={hasError ? "error" : "webgl-unsupported"}
        />
      </div>
    );
  }

  return (
    <div
      className="pointer-events-auto h-full w-full touch-pan-y select-none"
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerUp}
      onPointerLeave={() => {
        setIsDragging(false);
        setIsHovered(false);
        onCursorModeChange("default");
      }}
      onPointerEnter={() => {
        setIsHovered(true);
        if (!isMobile) onCursorModeChange("drag");
      }}
      role="region"
      aria-label="Interactive 3D LUMORA Vitamin C Brightening Serum bottle. Drag to rotate."
    >
      <Canvas
        shadows={!isMobile}
        dpr={isMobile ? [1, 1.25] : [1, 1.75]}
        camera={{
          position: [0, 0, camSpec.baseZ],
          fov: camSpec.fov,
          near: 0.1,
          far: 50,
        }}
        gl={{
          antialias: true,
          alpha: true,
          powerPreference: "high-performance",
          toneMapping: THREE.ACESFilmicToneMapping,
          toneMappingExposure: 1.04,
        }}
        onCreated={() => {
          onSceneReady();
        }}
        onError={() => {
          setHasError(true);
          onSceneReady();
        }}
      >
        <CameraRig cameraZRef={cameraZRef} fov={camSpec.fov} />
        <ProductLights isMobile={isMobile} isDarkStageRef={isDarkStageRef} />

        <SerumModel
          scrollStateRef={scrollStateRef}
          userRotationRef={userRotationRef}
          targetFocusRotY={targetFocusRotY}
          isHovered={isHovered}
          isDragging={isDragging}
          isMobile={isMobile}
          reducedMotion={reducedMotion}
          introProgressRef={introProgressRef}
        />

        {!reducedMotion && (
          <Sparkles
            count={isMobile ? 8 : 18}
            scale={[4.0, 4.2, 2.2]}
            size={isMobile ? 1.0 : 1.3}
            speed={0.14}
            opacity={0.24}
            color="#E8BA6B"
          />
        )}
      </Canvas>
    </div>
  );
}
