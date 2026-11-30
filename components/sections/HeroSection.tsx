"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import Image from "next/image";
import { ArrowDown } from "lucide-react";
import { ensureGsapRegistered, ScrollTrigger } from "@/lib/gsap";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { MagneticButton } from "@/components/ui/MagneticButton";

interface HeroSectionProps {
  onShopClick: () => void;
  onExploreClick: () => void;
  onCursorInteractive: (active: boolean) => void;
}

export function HeroSection({
  onShopClick,
  onExploreClick,
  onCursorInteractive,
}: HeroSectionProps) {
  const reducedMotion = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);
  const spotlightRef = useRef<HTMLDivElement>(null);
  const portraitLayerRef = useRef<HTMLDivElement>(null);
  const radiantPortraitRef = useRef<HTMLDivElement>(null);
  const typeLayerRef = useRef<HTMLDivElement>(null);
  const scrollHintRef = useRef<HTMLDivElement>(null);

  const [productHovered, setProductHovered] = useState(false);

  // Multi-layer cursor parallax + soft spotlight (desktop fine pointer only)
  useEffect(() => {
    if (reducedMotion) return;
    if (!window.matchMedia("(pointer: fine)").matches) return;

    const section = sectionRef.current;
    const spotlight = spotlightRef.current;
    const portrait = portraitLayerRef.current;
    const typo = typeLayerRef.current;
    if (!section || !portrait || !typo) return;

    const gsap = ensureGsapRegistered();
    const pX = gsap.quickTo(portrait, "x", { duration: 0.85, ease: "power3.out" });
    const pY = gsap.quickTo(portrait, "y", { duration: 0.85, ease: "power3.out" });
    const tX = gsap.quickTo(typo, "x", { duration: 0.75, ease: "power3.out" });
    const tY = gsap.quickTo(typo, "y", { duration: 0.75, ease: "power3.out" });

    const onMove = (e: MouseEvent) => {
      const rect = section.getBoundingClientRect();
      const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
      const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;

      pX(nx * 10);
      pY(ny * 8);
      tX(nx * 16);
      tY(ny * 12);

      if (spotlight) {
        spotlight.style.background = `radial-gradient(520px circle at ${e.clientX}px ${e.clientY}px, rgba(217, 130, 43, 0.08), transparent 70%)`;
      }
    };

    section.addEventListener("mousemove", onMove, { passive: true });
    return () => {
      section.removeEventListener("mousemove", onMove);
    };
  }, [reducedMotion]);

  // Scrubbed Hero -> Formula transformation (portrait + typography + subtle radiant skin shift)
  useLayoutEffect(() => {
    if (reducedMotion) return;
    const section = sectionRef.current;
    if (!section) return;

    const gsap = ensureGsapRegistered();
    const ctx = gsap.context(() => {
      if (portraitLayerRef.current) {
        gsap.to(portraitLayerRef.current, {
          y: -70,
          opacity: 0,
          scale: 0.96,
          ease: "none",
          scrollTrigger: {
            trigger: section,
            start: "top top",
            end: "85% top",
            scrub: true,
          },
        });
      }

      if (radiantPortraitRef.current) {
        gsap.to(radiantPortraitRef.current, {
          opacity: 0.85,
          ease: "none",
          scrollTrigger: {
            trigger: section,
            start: "top top",
            end: "55% top",
            scrub: true,
          },
        });
      }

      if (typeLayerRef.current) {
        gsap.to(typeLayerRef.current, {
          y: -90,
          opacity: 0,
          ease: "none",
          scrollTrigger: {
            trigger: section,
            start: "top top",
            end: "75% top",
            scrub: true,
          },
        });
      }

      if (scrollHintRef.current) {
        gsap.to(scrollHintRef.current, {
          opacity: 0,
          y: 10,
          ease: "none",
          scrollTrigger: {
            trigger: section,
            start: "top top",
            end: "18% top",
            scrub: true,
          },
        });
      }

      ScrollTrigger.refresh();
    }, sectionRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section
      ref={sectionRef}
      id="hero"
      className="pointer-events-none relative flex min-h-[108svh] flex-col justify-between overflow-x-clip pt-24 pb-10 sm:pt-28 sm:pb-12"
    >
      {/* Layer 02: Subtle cursor-following radial spotlight */}
      <div
        ref={spotlightRef}
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 transition-opacity duration-500"
      />

      {/* Top Editorial Micro-Details */}
      <div className="mx-auto flex w-full max-w-7xl items-center justify-between px-5 sm:px-8 lg:px-12">
        <div className="hero-eyebrow meta-label flex items-center gap-3 text-[#5C574F]">
          <span className="h-px w-7 bg-[#B89550]" aria-hidden="true" />
          <span>LUMORA / 01</span>
        </div>
        <div className="hero-eyebrow meta-label hidden text-[#5C574F] sm:block">
          FORMULATED FOR DAILY RITUALS · 30 ML
        </div>
      </div>

      {/* Central Spatial Composition: Human Face + Oversized Typography + Interactive Product Zone */}
      <div className="relative mx-auto my-auto grid w-full max-w-7xl grid-cols-1 items-center px-5 py-6 sm:px-8 lg:grid-cols-12 lg:px-12">
        {/* Layer 03: Realistic Human Skincare Portrait */}
        <div className="relative flex justify-center lg:col-span-7 lg:justify-start">
          <div
            ref={portraitLayerRef}
            className="relative aspect-[3/4] w-[72vw] max-w-[340px] overflow-hidden border border-[#1B1A17]/10 bg-[#F1ECE1] will-change-transform sm:max-w-[380px] lg:ml-10 lg:max-w-[430px]"
          >
            <Image
              src="/images/ritual/01-cleanse.jpg"
              alt="LUMORA Skin In Motion editorial skincare portrait"
              fill
              priority
              sizes="(max-width: 767px) 72vw, 430px"
              className="object-cover object-top"
            />
            {/* Subtle radiant-skin transition layer as user begins scrolling */}
            <div
              ref={radiantPortraitRef}
              className="pointer-events-none absolute inset-0 opacity-0"
            >
              <Image
                src="/images/ritual/05-finish.jpg"
                alt=""
                fill
                loading="eager"
                sizes="(max-width: 767px) 72vw, 430px"
                className="object-cover object-top"
              />
            </div>

            <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#151412]/35 via-transparent to-transparent p-4">
              <span className="meta-label text-[10px] text-[#F8F5EF]/85">
                SKIN IN MOTION · VITAMIN C BRIGHTENING SERUM
              </span>
            </div>
          </div>
        </div>

        {/* Layer 04: Asymmetrical Oversized Editorial Typography + Interactive Product Hover Zone */}
        <div
          ref={typeLayerRef}
          className="pointer-events-auto relative z-20 mt-6 flex flex-col items-start will-change-transform lg:col-span-5 lg:-ml-16 lg:mt-0"
        >
          <h1 className="font-editorial text-[clamp(3.1rem,7.8vw,6.8rem)] leading-[0.9] font-light tracking-[-0.025em] text-[#1B1A17]">
            <span className="block overflow-hidden">
              <span className="hero-line inline-block">RADIANCE,</span>
            </span>
            <span className="block overflow-hidden pl-8 sm:pl-14 lg:pl-16">
              <span className="hero-line inline-block italic text-[#2D2A24]">
                REFINED.
              </span>
            </span>
          </h1>

          <p className="hero-copy mt-5 max-w-sm text-sm leading-relaxed text-[#5C574F] sm:mt-6 sm:text-base">
            15% stabilized Vitamin C with Hyaluronic &amp; Ferulic Acid —
            engineered for visibly smoother, luminous skin.
          </p>

          <div
            className="hero-cta mt-7 flex flex-wrap items-center gap-5"
            onMouseEnter={() => {
              onCursorInteractive(true);
              setProductHovered(true);
            }}
            onMouseLeave={() => {
              onCursorInteractive(false);
              setProductHovered(false);
            }}
          >
            <MagneticButton onClick={onShopClick} variant="primary">
              SHOP THE SERUM
            </MagneticButton>

            <button
              type="button"
              onClick={onExploreClick}
              className="editorial-link meta-label py-2 text-[#1B1A17]"
            >
              EXPLORE FORMULA
            </button>
          </div>

          {/* Interactive Product Callout Labels (appear on product/CTA hover) */}
          <div
            className={`mt-6 hidden items-center gap-6 border-t border-[#1B1A17]/12 pt-4 transition-all duration-300 lg:flex ${
              productHovered ? "opacity-100" : "opacity-65"
            }`}
          >
            <div className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-[#D9822B]" />
              <span className="meta-label text-[10px] text-[#1B1A17]">
                15% VITAMIN C
              </span>
            </div>
            <div className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-[#B89550]" />
              <span className="meta-label text-[10px] text-[#1B1A17]">
                FERULIC + HYALURONIC
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Scroll Indicator */}
      <div
        ref={scrollHintRef}
        className="mx-auto flex w-full max-w-7xl items-center justify-between px-5 sm:px-8 lg:px-12"
      >
        <div className="meta-label flex items-center gap-3 text-[#5C574F]">
          <ArrowDown className="h-3.5 w-3.5 animate-bounce text-[#B89550]" aria-hidden="true" />
          <span>SCROLL TO DISCOVER</span>
        </div>
        <span className="meta-label hidden text-[#5C574F] sm:inline">
          30 ML · AM / PM
        </span>
      </div>
    </section>
  );
}
