"use client";

import { useLayoutEffect, useRef, useState } from "react";
import Image from "next/image";
import { ensureGsapRegistered, ScrollTrigger } from "@/lib/gsap";
import { useReducedMotion } from "@/hooks/useReducedMotion";

export interface RitualFrameStep {
  id: string;
  step: string;
  label: string;
  cue: string;
  instruction: string;
  image: string;
  alt: string;
  zoomScale: number;
  zoomOrigin: string;
}

const RITUAL_FRAMES: RitualFrameStep[] = [
  {
    id: "cleanse",
    step: "01",
    label: "CLEANSE",
    cue: "PREP — CLEAN, DRY SKIN",
    instruction: "Start with clean, dry skin.",
    image: "/images/ritual/01-cleanse.jpg",
    alt: "Clean, dry skin prepared for LUMORA serum application",
    zoomScale: 1.0,
    zoomOrigin: "50% 45%",
  },
  {
    id: "dispense",
    step: "02",
    label: "DISPENSE",
    cue: "2–3 DROPS ON FINGERTIPS",
    instruction: "Dispense 2–3 golden drops onto fingertips.",
    image: "/images/ritual/02-dispense.jpg",
    alt: "Glass dropper dispensing golden LUMORA Vitamin C serum onto fingertips",
    zoomScale: 1.04,
    zoomOrigin: "55% 65%",
  },
  {
    id: "apply",
    step: "03",
    label: "APPLY",
    cue: "GENTLY PRESS INTO SKIN",
    instruction: "Press fingertips gently into cheeks.",
    image: "/images/ritual/03-apply-cheek.jpg",
    alt: "Fingertips gently pressing LUMORA serum into the cheek",
    zoomScale: 1.07,
    zoomOrigin: "42% 52%",
  },
  {
    id: "absorb",
    step: "04",
    label: "ABSORB",
    cue: "USE LIGHT, EVEN PRESSURE",
    instruction: "Smooth upward across forehead toward temples.",
    image: "/images/ritual/04-apply-forehead.jpg",
    alt: "Fingertips smoothing LUMORA serum upward across forehead",
    zoomScale: 1.06,
    zoomOrigin: "45% 32%",
  },
  {
    id: "finish",
    step: "05",
    label: "FINISH",
    cue: "LET IT ABSORB",
    instruction: "Follow with moisturizer and SPF for a luminous finish.",
    image: "/images/ritual/05-finish.jpg",
    alt: "Naturally hydrated, luminous skin after serum absorption",
    zoomScale: 1.0,
    zoomOrigin: "50% 45%",
  },
];

const FACE_HOTSPOTS = [
  {
    id: "forehead",
    label: "FOREHEAD",
    stepIndex: 3,
    top: "27%",
    left: "50%",
    tip: "Smooth outward toward temples",
  },
  {
    id: "cheek-left",
    label: "CHEEK",
    stepIndex: 2,
    top: "53%",
    left: "36%",
    tip: "Press gently into skin",
  },
  {
    id: "chin",
    label: "NOSE / CHIN",
    stepIndex: 4,
    top: "68%",
    left: "50%",
    tip: "Final gentle press to seal",
  },
];

export function RitualApplicationStage() {
  const reducedMotion = useReducedMotion();
  const containerRef = useRef<HTMLDivElement>(null);
  const cameraRef = useRef<HTMLDivElement>(null);
  const layerRefs = useRef<Array<HTMLDivElement | null>>([]);

  const [activeIndex, setActiveIndex] = useState(0);
  const [manualIndex, setManualIndex] = useState<number | null>(null);
  const activeIdxRef = useRef(0);

  useLayoutEffect(() => {
    if (reducedMotion || manualIndex !== null) return;
    const el = containerRef.current;
    if (!el) return;

    const gsap = ensureGsapRegistered();
    const ctx = gsap.context(() => {
      const updateFromProgress = (progress: number) => {
        const total = RITUAL_FRAMES.length - 1;
        const scaled = Math.min(total, Math.max(0, progress * total));
        const lower = Math.floor(scaled);
        const upper = Math.min(total, lower + 1);
        const t = scaled - lower;

        layerRefs.current.forEach((layer, idx) => {
          if (!layer) return;
          if (idx === 0) {
            layer.style.opacity = "1";
          } else if (idx === lower) {
            layer.style.opacity = String(1 - t);
          } else if (idx === upper) {
            layer.style.opacity = String(t);
          } else {
            layer.style.opacity = idx < lower ? "0" : "0";
          }
        });

        const cam = cameraRef.current;
        if (cam) {
          const frameA = RITUAL_FRAMES[lower];
          const frameB = RITUAL_FRAMES[upper];
          const scale =
            frameA.zoomScale + (frameB.zoomScale - frameA.zoomScale) * t;
          cam.style.transformOrigin = frameB.zoomOrigin;
          cam.style.transform = `scale(${scale.toFixed(3)})`;
        }

        const nearest = Math.round(scaled);
        if (activeIdxRef.current !== nearest) {
          activeIdxRef.current = nearest;
          setActiveIndex(nearest);
        }
      };

      ScrollTrigger.create({
        trigger: "#ritual",
        start: "top 65%",
        end: "bottom 75%",
        invalidateOnRefresh: true,
        onUpdate: (self) => updateFromProgress(self.progress),
        onRefresh: (self) => updateFromProgress(self.progress),
      });
    }, containerRef);

    return () => ctx.revert();
  }, [reducedMotion, manualIndex]);

  const displayedIndex = manualIndex !== null ? manualIndex : activeIndex;
  const activeFrame = RITUAL_FRAMES[displayedIndex] ?? RITUAL_FRAMES[0];

  // When manually previewing a hotspot/step, show that exact frame
  const getLayerOpacity = (idx: number): number | undefined => {
    if (manualIndex !== null || reducedMotion) {
      return idx === displayedIndex ? 1 : 0;
    }
    return undefined;
  };

  return (
    <div ref={containerRef} className="pointer-events-auto">
      {/* 3:4 Editorial Portrait Frame */}
      <div className="relative mx-auto aspect-[3/4] w-full max-w-[440px] overflow-hidden border border-[#1B1A17]/12 bg-[#F1ECE1]">
        <div
          ref={cameraRef}
          className="relative h-full w-full transition-transform duration-300 ease-out will-change-transform"
        >
          {RITUAL_FRAMES.map((frame, idx) => (
            <div
              key={frame.id}
              ref={(el) => {
                layerRefs.current[idx] = el;
              }}
              className="absolute inset-0 transition-opacity duration-200"
              style={{
                opacity:
                  getLayerOpacity(idx) ?? (idx === 0 ? 1 : 0),
              }}
            >
              <Image
                src={frame.image}
                alt={frame.alt}
                fill
                loading="eager"
                sizes="(max-width: 767px) 92vw, 440px"
                className="object-cover"
              />
            </div>
          ))}
        </div>

        {/* Interactive Facial Hotspots */}
        {FACE_HOTSPOTS.map((spot) => {
          const isHot = displayedIndex === spot.stepIndex;
          return (
            <button
              key={spot.id}
              type="button"
              onClick={() =>
                setManualIndex(
                  manualIndex === spot.stepIndex ? null : spot.stepIndex
                )
              }
              onMouseEnter={() => setManualIndex(spot.stepIndex)}
              onMouseLeave={() => setManualIndex(null)}
              aria-label={`${spot.label}: ${spot.tip}`}
              style={{ top: spot.top, left: spot.left }}
              className="group absolute z-10 -translate-x-1/2 -translate-y-1/2 p-2"
            >
              <span
                className={`relative flex h-3.5 w-3.5 items-center justify-center rounded-full border border-[#F8F5EF] transition-transform duration-300 ${
                  isHot
                    ? "scale-125 bg-[#D9822B]"
                    : "bg-[#1B1A17]/70 group-hover:scale-125"
                }`}
              >
                {!reducedMotion && (
                  <span className="absolute inset-0 animate-ping rounded-full bg-[#B89550]/60" />
                )}
              </span>
              <span className="meta-label pointer-events-none absolute top-full left-1/2 mt-1 -translate-x-1/2 whitespace-nowrap border border-[#1B1A17]/15 bg-[#F8F5EF]/95 px-2.5 py-1 text-[10px] text-[#1B1A17] opacity-0 shadow-sm transition-opacity duration-200 group-hover:opacity-100">
                {spot.label}
              </span>
            </button>
          );
        })}

        {/* Synchronized Action Caption Bar */}
        <div className="absolute right-3 bottom-3 left-3 z-10 border border-[#1B1A17]/12 bg-[#F8F5EF]/92 px-4 py-3 backdrop-blur-sm">
          <div className="flex items-center justify-between gap-2">
            <span className="meta-label text-[#B89550]">
              {activeFrame.step} · {activeFrame.cue}
            </span>
            {manualIndex !== null && (
              <button
                type="button"
                onClick={() => setManualIndex(null)}
                className="meta-label text-[10px] text-[#5C574F] underline"
              >
                SYNC SCROLL
              </button>
            )}
          </div>
          <p className="mt-1 text-sm text-[#1B1A17]">
            {activeFrame.instruction}
          </p>
        </div>
      </div>

      {/* 5-Step Progress Selector */}
      <div
        className="mx-auto mt-5 flex max-w-[440px] items-center justify-between gap-1 border-t border-[#1B1A17]/12 pt-4"
        role="tablist"
        aria-label="Serum application steps"
      >
        {RITUAL_FRAMES.map((frame, idx) => {
          const active = idx === displayedIndex;
          return (
            <button
              key={frame.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() =>
                setManualIndex(manualIndex === idx ? null : idx)
              }
              className={`flex flex-col items-start border-t-2 pt-2 text-left transition-all duration-300 ${
                active
                  ? "border-[#B89550] text-[#1B1A17]"
                  : "border-transparent text-[#5C574F]/65 hover:text-[#1B1A17]"
              }`}
            >
              <span className="meta-label text-[10px]">{frame.step}</span>
              <span className="meta-label mt-0.5 text-[10px]">
                {frame.label}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
