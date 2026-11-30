"use client";

import Link from "next/link";
import { Move } from "lucide-react";
import { MagneticButton } from "@/components/ui/MagneticButton";

interface HeroSectionProps {
  hasInteracted: boolean;
  onShopClick: () => void;
  onExploreClick: () => void;
  onCursorInteractive: (active: boolean) => void;
}

export function HeroSection({
  hasInteracted,
  onShopClick,
  onExploreClick,
  onCursorInteractive,
}: HeroSectionProps) {
  return (
    <section
      id="hero"
      className="pointer-events-none relative flex min-h-[100svh] items-start pt-24 pb-10 sm:items-center sm:pt-28 sm:pb-0"
    >
      <div className="mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-6 px-5 sm:px-8 lg:grid-cols-12 lg:gap-12 lg:px-12">
        {/* Left / Top editorial typography column */}
        <div className="pointer-events-auto relative z-20 lg:col-span-6">
          <div className="hero-eyebrow meta-label mb-4 flex items-center gap-3 text-[#5C574F] sm:mb-5">
            <span className="inline-block h-px w-8 bg-[#B89550]" aria-hidden="true" />
            <span>LUMORA / VITAMIN C COLLECTION</span>
          </div>

          <h1 className="font-editorial text-[clamp(2.75rem,7vw,6.2rem)] leading-[0.94] font-light tracking-[-0.02em] text-[#1B1A17]">
            <span className="block overflow-hidden">
              <span className="hero-line inline-block">BRIGHTNESS,</span>
            </span>
            <span className="block overflow-hidden">
              <span className="hero-line inline-block italic text-[#2D2A24]">
                REFINED.
              </span>
            </span>
          </h1>

          <p className="hero-copy mt-5 max-w-md text-sm leading-relaxed text-[#5C574F] sm:mt-7 sm:text-lg">
            A potent Vitamin C serum engineered to reveal smoother,
            brighter-looking skin with every ritual.
          </p>

          <div
            className="hero-cta mt-6 flex flex-wrap items-center gap-5 sm:mt-9"
            onMouseEnter={() => onCursorInteractive(true)}
            onMouseLeave={() => onCursorInteractive(false)}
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

          <div className="hero-meta mt-8 hidden items-center gap-8 border-t border-[#1B1A17]/12 pt-5 text-xs text-[#5C574F] sm:flex lg:mt-12 lg:pt-6">
            <div>
              <span className="meta-label block text-[#1B1A17]">15% COMPLEX</span>
              <span className="mt-0.5 block">Stabilized L-Ascorbic</span>
            </div>
            <div className="h-7 w-px bg-[#1B1A17]/12" aria-hidden="true" />
            <div>
              <span className="meta-label block text-[#1B1A17]">30 ML</span>
              <span className="mt-0.5 block">Daily Radiance Dropper</span>
            </div>
            <div className="h-7 w-px bg-[#1B1A17]/12" aria-hidden="true" />
            <Link
              href="/product/vitamin-c-brightening-serum"
              className="editorial-link meta-label text-[#1B1A17]"
            >
              PRODUCT DETAILS
            </Link>
          </div>
        </div>

        {/* Dedicated 3D bottle stage pocket (below text on mobile, right on desktop) */}
        <div className="relative z-20 flex min-h-[290px] items-end justify-center sm:min-h-[340px] lg:col-span-6 lg:min-h-[520px]">
          <div
            className={`pointer-events-none inline-flex items-center gap-2.5 rounded-full border border-[#1B1A17]/15 bg-[#F8F5EF]/80 px-4 py-2 backdrop-blur-sm transition-all duration-500 ${
              hasInteracted
                ? "translate-y-2 opacity-0"
                : "translate-y-0 opacity-100"
            }`}
          >
            <Move className="h-3.5 w-3.5 text-[#B89550]" aria-hidden="true" />
            <span className="meta-label text-[#1B1A17]">DRAG TO EXPLORE</span>
          </div>
        </div>
      </div>
    </section>
  );
}
