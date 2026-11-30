"use client";

import Image from "next/image";

export interface FaceHotspot {
  id: string;
  label: string;
  instruction: string;
  stepIndex: number;
  top: string;
  left: string;
}

export const FACE_HOTSPOTS: FaceHotspot[] = [
  {
    id: "forehead",
    label: "FOREHEAD",
    instruction: "USE LIGHT, EVEN PRESSURE — Smooth outward toward the temples.",
    stepIndex: 3,
    top: "27%",
    left: "50%",
  },
  {
    id: "cheek-left",
    label: "CHEEK",
    instruction: "GENTLY PRESS INTO SKIN — Warm 2–3 drops across cheekbones.",
    stepIndex: 2,
    top: "52%",
    left: "34%",
  },
  {
    id: "cheek-right",
    label: "CHEEK",
    instruction: "GENTLY PRESS INTO SKIN — Sweep upward from center.",
    stepIndex: 2,
    top: "52%",
    left: "66%",
  },
  {
    id: "nose",
    label: "NOSE",
    instruction: "LIGHT TOUCH — Tap remaining serum along the bridge.",
    stepIndex: 3,
    top: "49%",
    left: "50%",
  },
  {
    id: "chin",
    label: "CHIN",
    instruction: "LET IT ABSORB — Final gentle press for balanced hydration.",
    stepIndex: 4,
    top: "68%",
    left: "50%",
  },
];

export const RITUAL_FRAMES = [
  {
    src: "/images/ritual/01-cleanse.jpg",
    alt: "Clean, dry skin prepared for LUMORA Vitamin C Brightening Serum",
  },
  {
    src: "/images/ritual/02-dispense.jpg",
    alt: "Glass dropper dispensing golden-amber Vitamin C serum onto fingertips",
  },
  {
    src: "/images/ritual/03-apply-cheek.jpg",
    alt: "Fingertips gently pressing LUMORA serum onto the cheek",
  },
  {
    src: "/images/ritual/04-apply-forehead.jpg",
    alt: "Fingertips smoothing serum upward across the forehead toward the temple",
  },
  {
    src: "/images/ritual/05-finish.jpg",
    alt: "Absorbed serum leaving a subtle, natural, hydrated skin finish",
  },
] as const;

interface RitualApplicationStageProps {
  cameraWrapRef: React.RefObject<HTMLDivElement | null>;
  frameRefs: React.MutableRefObject<Array<HTMLDivElement | null>>;
  activeHotspot: FaceHotspot | null;
  onSelectHotspot: (hotspot: FaceHotspot) => void;
  actionCaption: string;
}

export function RitualApplicationStage({
  cameraWrapRef,
  frameRefs,
  activeHotspot,
  onSelectHotspot,
  actionCaption,
}: RitualApplicationStageProps) {
  return (
    <div className="relative mx-auto w-full max-w-[440px] overflow-hidden border border-[#1B1A17]/12 bg-[#F1ECE1]">
      {/* Camera zoom/pan container */}
      <div
        ref={cameraWrapRef}
        className="relative aspect-[3/4] w-full will-change-transform"
      >
        {RITUAL_FRAMES.map((frame, idx) => (
          <div
            key={frame.src}
            ref={(el) => {
              frameRefs.current[idx] = el;
            }}
            className="absolute inset-0"
            style={{ opacity: idx === 0 ? 1 : 0 }}
          >
            <Image
              src={frame.src}
              alt={frame.alt}
              fill
              loading="eager"
              sizes="(max-width: 767px) 92vw, 440px"
              className="object-cover"
            />
          </div>
        ))}
      </div>

      {/* Subtle interactive face area hotspots */}
      <div className="absolute inset-0 z-10">
        {FACE_HOTSPOTS.map((spot) => {
          const isActive = activeHotspot?.id === spot.id;
          return (
            <button
              key={spot.id}
              type="button"
              onClick={() => onSelectHotspot(spot)}
              onMouseEnter={() => onSelectHotspot(spot)}
              aria-label={`${spot.label}: ${spot.instruction}`}
              style={{ top: spot.top, left: spot.left }}
              className={`group absolute -translate-x-1/2 -translate-y-1/2 p-2 focus:outline-none`}
            >
              <span
                className={`flex h-3.5 w-3.5 items-center justify-center rounded-full border transition-all duration-300 ${
                  isActive
                    ? "scale-125 border-[#F8F5EF] bg-[#B89550] shadow-[0_0_0_5px_rgba(184,149,80,0.28)]"
                    : "border-[#F8F5EF]/90 bg-[#1B1A17]/45 group-hover:scale-110 group-hover:bg-[#B89550]"
                }`}
              >
                <span className="h-1 w-1 rounded-full bg-[#F8F5EF]" />
              </span>
            </button>
          );
        })}
      </div>

      {/* Live synchronized action caption */}
      <div className="pointer-events-none absolute right-4 bottom-4 left-4 z-20 border border-[#1B1A17]/10 bg-[#F8F5EF]/90 px-4 py-3 backdrop-blur-sm">
        <span className="meta-label block text-[#B89550]">
          {activeHotspot ? activeHotspot.label : "DAILY APPLICATION"}
        </span>
        <p className="mt-1 text-xs font-medium tracking-wide text-[#1B1A17]">
          {activeHotspot ? activeHotspot.instruction : actionCaption}
        </p>
      </div>
    </div>
  );
}
