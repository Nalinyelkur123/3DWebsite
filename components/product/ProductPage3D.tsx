"use client";

import { useEffect, useRef, useState } from "react";
import { Minus, Plus, RotateCcw } from "lucide-react";
import { SerumScene } from "@/components/3d/SerumScene";
import type { ScrollBottleState } from "@/components/3d/SerumModel";
import { useMediaQuery } from "@/hooks/useMediaQuery";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { getViewportTier } from "@/lib/productStage";

export function ProductPage3D() {
  const isMobile = useMediaQuery("(max-width: 767px)");
  const isTablet = useMediaQuery("(max-width: 1199px)");
  const reducedMotion = useReducedMotion();
  const tier = getViewportTier(isMobile, isTablet);

  const [zoomOffset, setZoomOffset] = useState(0);
  const [hasInteracted, setHasInteracted] = useState(false);

  const scrollStateRef = useRef<ScrollBottleState>({
    x: 0,
    y: 0,
    z: 0,
    rotY: -0.15,
    rotX: 0.05,
    scale: isMobile ? 0.85 : 1.0,
  });

  const baseZ = isMobile ? 6.0 : 5.2;
  const cameraZRef = useRef<number>(baseZ);

  useEffect(() => {
    cameraZRef.current = Math.max(3.6, Math.min(7.2, baseZ + zoomOffset));
  }, [baseZ, zoomOffset]);

  const isDarkStageRef = useRef<boolean>(false);

  return (
    <div className="relative h-[420px] w-full overflow-hidden border border-[#1B1A17]/10 bg-[#F1ECE1] sm:h-[540px] lg:h-[620px]">
      <SerumScene
        scrollStateRef={scrollStateRef}
        cameraZRef={cameraZRef}
        isDarkStageRef={isDarkStageRef}
        targetFocusRotY={null}
        tier={tier}
        reducedMotion={reducedMotion}
        preloaderDone={true}
        onUserInteract={() => setHasInteracted(true)}
        onCursorModeChange={() => {}}
        onSceneReady={() => {}}
      />

      {/* Direct 3D zoom & reset controls */}
      <div className="absolute right-4 bottom-4 z-20 flex items-center gap-1.5 border border-[#1B1A17]/15 bg-[#F8F5EF]/90 p-1 backdrop-blur-sm">
        <button
          type="button"
          onClick={() => setZoomOffset((z) => Math.max(-1.4, z - 0.45))}
          aria-label="Zoom in 3D bottle"
          className="flex h-8 w-8 items-center justify-center hover:bg-[#1B1A17]/5"
        >
          <Plus className="h-3.5 w-3.5" aria-hidden="true" />
        </button>
        <button
          type="button"
          onClick={() => setZoomOffset((z) => Math.min(1.4, z + 0.45))}
          aria-label="Zoom out 3D bottle"
          className="flex h-8 w-8 items-center justify-center hover:bg-[#1B1A17]/5"
        >
          <Minus className="h-3.5 w-3.5" aria-hidden="true" />
        </button>
        <button
          type="button"
          onClick={() => setZoomOffset(0)}
          aria-label="Reset 3D zoom"
          className="flex h-8 w-8 items-center justify-center hover:bg-[#1B1A17]/5"
        >
          <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
        </button>
      </div>

      {!hasInteracted && (
        <div className="pointer-events-none absolute bottom-4 left-4 z-20 border border-[#1B1A17]/15 bg-[#F8F5EF]/90 px-3.5 py-1.5 backdrop-blur-sm">
          <span className="meta-label text-[#1B1A17]">DRAG TO ROTATE 360°</span>
        </div>
      )}
    </div>
  );
}
