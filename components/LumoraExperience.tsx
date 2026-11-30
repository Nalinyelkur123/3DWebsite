"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { ensureGsapRegistered } from "@/lib/gsap";
import { useStore } from "@/context/StoreContext";
import { SERUM_PRODUCT } from "@/data/product";
import type { IngredientHotspot } from "@/types/product";
import { useMediaQuery } from "@/hooks/useMediaQuery";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { useLumoraScroll } from "@/hooks/useLumoraScroll";
import { Preloader } from "@/components/ui/Preloader";
import { CustomCursor } from "@/components/ui/CustomCursor";
import { Navbar } from "@/components/navbar/Navbar";
import { LumoraProductStage } from "@/components/hero/LumoraProductStage";
import { HeroSection } from "@/components/sections/HeroSection";
import { IntroSection } from "@/components/sections/IntroSection";
import { IngredientsSection } from "@/components/sections/IngredientsSection";
import { BenefitsSection } from "@/components/sections/BenefitsSection";
import { CinematicMomentSection } from "@/components/sections/CinematicMomentSection";
import { RitualSection } from "@/components/sections/RitualSection";
import { PurchaseSection } from "@/components/sections/PurchaseSection";
import { FinalCtaSection } from "@/components/sections/FinalCtaSection";
import { Footer } from "@/components/footer/Footer";

export function LumoraExperience() {
  const router = useRouter();
  const { addToBag } = useStore();
  const isMobile = useMediaQuery("(max-width: 767px)");
  const isTablet = useMediaQuery("(max-width: 1199px)");
  const reducedMotion = useReducedMotion();

  const [preloaderDone, setPreloaderDone] = useState(false);
  const [cursorMode, setCursorMode] = useState<"default" | "interactive">(
    "default"
  );
  const [darkNav, setDarkNav] = useState(false);
  const [activeIngredient, setActiveIngredient] =
    useState<IngredientHotspot | null>(null);

  const rootRef = useRef<HTMLDivElement>(null);
  const stageBgRef = useRef<HTMLDivElement>(null);
  const stageWrapRef = useRef<HTMLDivElement>(null);
  const pointerTiltRef = useRef<HTMLDivElement>(null);
  const shadowRef = useRef<HTMLDivElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);
  const frontLayerRef = useRef<HTMLDivElement>(null);
  const angleLayerRef = useRef<HTMLDivElement>(null);
  const dropletLayerRef = useRef<HTMLDivElement>(null);
  const detailLayerRef = useRef<HTMLDivElement>(null);
  const auraRef = useRef<HTMLDivElement>(null);

  // Single deterministic scroll controller
  useLumoraScroll({
    rootRef,
    stageBgRef,
    stageWrapRef,
    progressBarRef,
    frontLayerRef,
    angleLayerRef,
    dropletLayerRef,
    detailLayerRef,
    auraRef,
    isMobile,
    isTablet,
    reducedMotion,
    onDarkNavChange: setDarkNav,
  });

  // Desktop-only subtle pointer parallax on inner product wrapper (never conflicts with scroll)
  useEffect(() => {
    if (isMobile || reducedMotion) return;
    const tiltEl = pointerTiltRef.current;
    const shadowEl = shadowRef.current;
    if (!tiltEl || !shadowEl) return;
    if (!window.matchMedia("(pointer: fine)").matches) return;

    const gsap = ensureGsapRegistered();
    const rotTo = gsap.quickTo(tiltEl, "rotation", { duration: 0.7, ease: "power3.out" });
    const xTo = gsap.quickTo(tiltEl, "x", { duration: 0.7, ease: "power3.out" });
    const shadowXTo = gsap.quickTo(shadowEl, "x", { duration: 0.8, ease: "power3.out" });

    const onMove = (e: MouseEvent) => {
      const nx = (e.clientX / window.innerWidth - 0.5) * 2; // -1..1
      rotTo(nx * 2.2);
      xTo(nx * 8);
      shadowXTo(-nx * 10);
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    return () => {
      window.removeEventListener("mousemove", onMove);
    };
  }, [isMobile, reducedMotion]);

  // Hero Entrance Sequence (runs once when preloader completes)
  useEffect(() => {
    if (!preloaderDone) return;
    const gsap = ensureGsapRegistered();

    if (reducedMotion) {
      gsap.set(
        ".hero-eyebrow, .hero-line, .hero-copy, .hero-cta, .hero-meta, .lumora-hero-product",
        { opacity: 1, y: 0, yPercent: 0, scale: 1 }
      );
      return;
    }

    const ctx = gsap.context(() => {
      const tl = gsap.timeline();
      tl.fromTo(
        ".hero-eyebrow",
        { y: 14, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.65, ease: "power3.out" },
        0.1
      )
        .fromTo(
          ".hero-line",
          { yPercent: 110, opacity: 0 },
          {
            yPercent: 0,
            opacity: 1,
            duration: 0.75,
            stagger: 0.12,
            ease: "power3.out",
          },
          0.25
        )
        .fromTo(
          ".hero-copy",
          { y: 16, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.8, ease: "power3.out" },
          0.45
        )
        .fromTo(
          ".hero-cta",
          { y: 14, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.9, ease: "power3.out" },
          0.6
        )
        .fromTo(
          ".hero-meta",
          { y: 12, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.75, ease: "power3.out" },
          0.72
        );
    }, rootRef);

    return () => ctx.revert();
  }, [preloaderDone, reducedMotion]);

  const scrollToSection = useCallback(
    (sectionId: string) => {
      const target = document.getElementById(sectionId);
      if (!target) return;
      target.scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth" });
    },
    [reducedMotion]
  );

  const handleAddToCart = (quantity: number, sourceRect?: DOMRect) => {
    addToBag(SERUM_PRODUCT.id, quantity, { sourceRect, openDrawer: true });
  };

  const handleBuyNow = (quantity: number) => {
    addToBag(SERUM_PRODUCT.id, quantity, { openDrawer: false });
    router.push("/checkout");
  };

  const handleCursorInteractive = (active: boolean) => {
    setCursorMode(active ? "interactive" : "default");
  };

  const tiltOffsetDeg = activeIngredient
    ? activeIngredient.focusRotationY * 4
    : 0;

  return (
    <div ref={rootRef} className="relative min-h-screen text-[#1B1A17]">
      <div
        ref={stageBgRef}
        aria-hidden="true"
        className="fixed inset-0 z-0 bg-[#F8F5EF]"
      />

      <a
        href="#main-content"
        className="visually-hidden fixed top-4 left-4 z-50 bg-[#1B1A17] px-4 py-2 text-xs tracking-widest text-[#F8F5EF] uppercase"
      >
        Skip to content
      </a>

      <Preloader
        sceneReady={true}
        reducedMotion={reducedMotion}
        onComplete={() => setPreloaderDone(true)}
      />

      <CustomCursor mode={cursorMode} enabled={!isMobile && !reducedMotion} />

      <Navbar onNavigate={scrollToSection} darkBackground={darkNav} />

      {/* Whisper-thin editorial scroll progress indicator */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed top-0 right-0 left-0 z-50 h-[2px] bg-transparent"
      >
        <div
          ref={progressBarRef}
          className="h-full w-full origin-left bg-[#B89550]"
          style={{ transform: "scaleX(0)" }}
        />
      </div>

      <LumoraProductStage
        stageWrapRef={stageWrapRef}
        pointerTiltRef={pointerTiltRef}
        shadowRef={shadowRef}
        frontLayerRef={frontLayerRef}
        angleLayerRef={angleLayerRef}
        dropletLayerRef={dropletLayerRef}
        detailLayerRef={detailLayerRef}
        auraRef={auraRef}
        tiltOffsetDeg={tiltOffsetDeg}
      />

      <main id="main-content" tabIndex={-1} className="relative z-20">
        <HeroSection
          onShopClick={() => scrollToSection("purchase")}
          onExploreClick={() => scrollToSection("formula")}
          onCursorInteractive={handleCursorInteractive}
        />

        <IntroSection />

        <IngredientsSection
          activeIngredientId={activeIngredient?.id ?? null}
          onSelectIngredient={(ing) => setActiveIngredient(ing)}
          onCursorInteractive={handleCursorInteractive}
        />

        <BenefitsSection />

        <CinematicMomentSection />

        <RitualSection />

        <PurchaseSection
          onAddToCart={handleAddToCart}
          onBuyNow={handleBuyNow}
          onCursorInteractive={handleCursorInteractive}
        />

        <FinalCtaSection
          onShopClick={() => scrollToSection("purchase")}
          onCursorInteractive={handleCursorInteractive}
        />
      </main>

      <Footer onNavigate={scrollToSection} />
    </div>
  );
}
