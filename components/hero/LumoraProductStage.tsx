"use client";

import Image from "next/image";
import { LUMORA_ASSETS } from "@/lib/lumoraAssets";

interface LumoraProductStageProps {
  stageWrapRef: React.RefObject<HTMLDivElement | null>;
  pointerTiltRef: React.RefObject<HTMLDivElement | null>;
  shadowRef: React.RefObject<HTMLDivElement | null>;
  frontLayerRef: React.RefObject<HTMLDivElement | null>;
  angleLayerRef: React.RefObject<HTMLDivElement | null>;
  dropletLayerRef: React.RefObject<HTMLDivElement | null>;
  detailLayerRef: React.RefObject<HTMLDivElement | null>;
  auraRef: React.RefObject<HTMLDivElement | null>;
  tiltOffsetDeg: number;
}

export function LumoraProductStage({
  stageWrapRef,
  pointerTiltRef,
  shadowRef,
  frontLayerRef,
  angleLayerRef,
  dropletLayerRef,
  detailLayerRef,
  auraRef,
  tiltOffsetDeg,
}: LumoraProductStageProps) {
  return (
    <div
      className="pointer-events-none fixed inset-0 z-10 flex items-center justify-center overflow-x-clip"
      aria-hidden="true"
    >
      <div
        ref={stageWrapRef}
        className="lumora-hero-product relative flex h-[36svh] w-[240px] items-center justify-center opacity-100 will-change-transform sm:h-[46svh] sm:w-[300px] lg:h-[58vh] lg:w-[380px]"
      >
        {/* Subtle studio warm amber aura (intensifies on dark sections) */}
        <div
          ref={auraRef}
          className="pointer-events-none absolute inset-6 rounded-full bg-[#D9822B]/15 opacity-30 blur-3xl"
        />

        {/* Soft studio ground shadow */}
        <div
          ref={shadowRef}
          className="pointer-events-none absolute -bottom-3 h-6 w-36 rounded-full bg-[#1B1A17]/20 blur-xl will-change-transform sm:w-44"
        />

        {/* Inner breathing + pointer parallax + ingredient tilt (isolated from GSAP scroll transform) */}
        <div ref={pointerTiltRef} className="relative h-full w-full will-change-transform">
        <div className="lumora-breathe relative h-full w-full">
        <div
          className="relative h-full w-full transition-transform duration-500 ease-out"
          style={{ transform: `rotate(${tiltOffsetDeg}deg)` }}
        >
          {/* Base Layer 1: Front hero bottle (always mounted & eager so bottle never blanks) */}
          <div ref={frontLayerRef} className="absolute inset-0 opacity-100">
            <Image
              src={LUMORA_ASSETS.front}
              alt="LUMORA Vitamin C Brightening Serum 30ml front view"
              fill
              priority
              sizes="(max-width: 767px) 240px, (max-width: 1199px) 300px, 380px"
              className="object-contain drop-shadow-[0_24px_36px_rgba(27,26,23,0.16)]"
            />
          </div>

          {/* Layer 2: Angled 3/4 bottle (eagerly loaded for instant scroll crossfade) */}
          <div ref={angleLayerRef} className="absolute inset-0 opacity-0">
            <Image
              src={LUMORA_ASSETS.angle}
              alt="LUMORA Vitamin C Brightening Serum angled view"
              fill
              loading="eager"
              sizes="(max-width: 767px) 240px, (max-width: 1199px) 300px, 380px"
              className="object-contain drop-shadow-[0_24px_36px_rgba(27,26,23,0.16)]"
            />
          </div>

          {/* Layer 3: Droplet & citrus active angle */}
          <div ref={dropletLayerRef} className="absolute inset-0 opacity-0">
            <Image
              src={LUMORA_ASSETS.droplet}
              alt="LUMORA Vitamin C Brightening Serum active droplet view"
              fill
              loading="eager"
              sizes="(max-width: 767px) 240px, (max-width: 1199px) 300px, 380px"
              className="object-contain drop-shadow-[0_24px_36px_rgba(27,26,23,0.16)]"
            />
          </div>

          {/* Layer 4: Detail / benefits label */}
          <div ref={detailLayerRef} className="absolute inset-0 opacity-0">
            <Image
              src={LUMORA_ASSETS.detail}
              alt="LUMORA Vitamin C Brightening Serum benefits label view"
              fill
              loading="eager"
              sizes="(max-width: 767px) 240px, (max-width: 1199px) 300px, 380px"
              className="object-contain drop-shadow-[0_24px_36px_rgba(27,26,23,0.16)]"
            />
          </div>
        </div>
        </div>
        </div>
      </div>
    </div>
  );
}
