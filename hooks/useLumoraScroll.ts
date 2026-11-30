"use client";

import { useEffect, useLayoutEffect, useRef } from "react";
import { ensureGsapRegistered, ScrollTrigger } from "@/lib/gsap";
import {
  buildBaseKeyframes,
  evaluateProductState,
  type ProductKeyframe,
} from "@/lib/lumoraScrollState";

interface UseLumoraScrollParams {
  rootRef: React.RefObject<HTMLDivElement | null>;
  stageBgRef: React.RefObject<HTMLDivElement | null>;
  stageWrapRef: React.RefObject<HTMLDivElement | null>;
  progressBarRef?: React.RefObject<HTMLDivElement | null>;
  frontLayerRef: React.RefObject<HTMLDivElement | null>;
  angleLayerRef: React.RefObject<HTMLDivElement | null>;
  dropletLayerRef: React.RefObject<HTMLDivElement | null>;
  detailLayerRef: React.RefObject<HTMLDivElement | null>;
  auraRef: React.RefObject<HTMLDivElement | null>;
  isMobile: boolean;
  isTablet: boolean;
  reducedMotion: boolean;
  onDarkNavChange: (isDark: boolean) => void;
}

export function useLumoraScroll({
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
  onDarkNavChange,
}: UseLumoraScrollParams) {
  const darkNavRef = useRef(false);
  const onDarkNavRef = useRef(onDarkNavChange);

  useEffect(() => {
    onDarkNavRef.current = onDarkNavChange;
  }, [onDarkNavChange]);

  useLayoutEffect(() => {
    const gsap = ensureGsapRegistered();
    let mounted = true;
    let keyframes: ProductKeyframe[] = buildBaseKeyframes(isMobile, isTablet);

    const measureKeyframes = () => {
      const mainEl = document.getElementById("main-content");
      const totalScroll = Math.max(
        1,
        (mainEl?.scrollHeight ?? document.documentElement.scrollHeight) -
          window.innerHeight
      );
      const base = buildBaseKeyframes(isMobile, isTablet);

      let prevProgress = 0;
      keyframes = base.map((kf, idx) => {
        if (idx === 0) {
          prevProgress = 0;
          return { ...kf, progress: 0 };
        }
        if (idx === base.length - 1) {
          return { ...kf, progress: 1 };
        }
        const el = document.getElementById(kf.domId);
        if (!el) return kf;
        const raw = el.offsetTop / totalScroll;
        const clamped = Math.min(
          0.96 - (base.length - 2 - idx) * 0.02,
          Math.max(prevProgress + 0.02, raw)
        );
        prevProgress = clamped;
        return { ...kf, progress: clamped };
      });
    };

    const applyStateAtProgress = (progress: number) => {
      const state = evaluateProductState(progress, keyframes);
      const wrap = stageWrapRef.current;

      if (wrap) {
        const pxX = (state.xVw / 100) * window.innerWidth;
        const pxY = (state.yVh / 100) * window.innerHeight;
        gsap.set(wrap, {
          x: pxX,
          y: pxY,
          scale: state.scale,
          rotation: state.rotation,
          opacity: 1,
          force3D: true,
        });
      }

      if (frontLayerRef.current) {
        frontLayerRef.current.style.opacity = String(state.weights.front);
      }
      if (angleLayerRef.current) {
        angleLayerRef.current.style.opacity = String(state.weights.angle);
      }
      if (dropletLayerRef.current) {
        dropletLayerRef.current.style.opacity = String(state.weights.droplet);
      }
      if (detailLayerRef.current) {
        detailLayerRef.current.style.opacity = String(state.weights.detail);
      }
      if (auraRef.current) {
        auraRef.current.style.opacity = String(state.auraOpacity);
      }
      if (stageBgRef.current) {
        stageBgRef.current.style.backgroundColor = state.bgColor;
      }
      if (progressBarRef?.current) {
        progressBarRef.current.style.transform = `scaleX(${Math.min(1, Math.max(0, progress))})`;
      }

      if (darkNavRef.current !== state.isDark) {
        darkNavRef.current = state.isDark;
        onDarkNavRef.current(state.isDark);
      }
    };

    const ctx = gsap.context(() => {
      measureKeyframes();

      if (!reducedMotion) {
        // Single master ScrollTrigger — 100% deterministic, reversible, zero competing tweens
        const masterTrigger = ScrollTrigger.create({
          trigger: "#main-content",
          start: "top top",
          end: "bottom bottom",
          invalidateOnRefresh: true,
          onRefresh: (self) => {
            measureKeyframes();
            applyStateAtProgress(self.progress);
          },
          onUpdate: (self) => {
            applyStateAtProgress(self.progress);
          },
        });

        applyStateAtProgress(masterTrigger.progress);

        // Editorial section reveals (isolated from product transforms)
        gsap.utils.toArray<HTMLElement>(".clip-reveal").forEach((el) => {
          gsap.fromTo(
            el,
            { clipPath: "inset(0 0 100% 0)", y: 20, opacity: 0 },
            {
              clipPath: "inset(0 0 0% 0)",
              y: 0,
              opacity: 1,
              duration: 0.85,
              ease: "power3.out",
              scrollTrigger: { trigger: el, start: "top 86%", once: true },
            }
          );
        });

        gsap.utils.toArray<HTMLElement>(".reveal-up").forEach((el) => {
          gsap.fromTo(
            el,
            { y: 24, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.8,
              ease: "power3.out",
              scrollTrigger: { trigger: el, start: "top 86%", once: true },
            }
          );
        });

        gsap.fromTo(
          ".benefit-slide",
          { y: 28, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.8,
            stagger: 0.12,
            ease: "power3.out",
            scrollTrigger: {
              trigger: "#benefits",
              start: "top 72%",
              once: true,
            },
          }
        );

        gsap.fromTo(
          ".ritual-step",
          { x: -16, opacity: 0 },
          {
            x: 0,
            opacity: 1,
            duration: 0.75,
            stagger: 0.14,
            ease: "power3.out",
            scrollTrigger: {
              trigger: "#ritual",
              start: "top 70%",
              once: true,
            },
          }
        );

        const ritualLine = document.getElementById("ritual-progress-line");
        if (ritualLine) {
          gsap.to(ritualLine, {
            scaleY: 1,
            ease: "none",
            scrollTrigger: {
              trigger: "#ritual",
              start: "top 65%",
              end: "bottom 70%",
              scrub: true,
            },
          });
        }
      } else {
        // Reduced motion: static hero pose + clean background/nav sync
        applyStateAtProgress(0);
        ScrollTrigger.create({
          trigger: "#main-content",
          start: "top top",
          end: "bottom bottom",
          onUpdate: (self) => {
            const state = evaluateProductState(self.progress, keyframes);
            if (stageBgRef.current) {
              stageBgRef.current.style.backgroundColor = state.bgColor;
            }
            if (darkNavRef.current !== state.isDark) {
              darkNavRef.current = state.isDark;
              onDarkNavRef.current(state.isDark);
            }
          },
        });
      }

      ScrollTrigger.refresh();
      document.fonts?.ready.then(() => {
        if (mounted) ScrollTrigger.refresh();
      });

      // Handle direct or cross-route hash navigation (e.g. /#ritual, /#ingredients)
      const scrollToCurrentHash = () => {
        const hash = window.location.hash.replace("#", "");
        if (!hash) return;
        const target = document.getElementById(hash);
        if (target) {
          requestAnimationFrame(() => {
            target.scrollIntoView({ behavior: "auto" });
            ScrollTrigger.refresh();
            ScrollTrigger.update();
          });
        }
      };

      scrollToCurrentHash();
      window.addEventListener("hashchange", scrollToCurrentHash);

      return () => {
        window.removeEventListener("hashchange", scrollToCurrentHash);
      };
    }, rootRef);

    const handlePageShow = () => {
      if (mounted) ScrollTrigger.refresh();
    };
    window.addEventListener("pageshow", handlePageShow);

    return () => {
      mounted = false;
      window.removeEventListener("pageshow", handlePageShow);
      ctx.revert();
    };
  }, [
    angleLayerRef,
    auraRef,
    detailLayerRef,
    dropletLayerRef,
    frontLayerRef,
    isMobile,
    isTablet,
    progressBarRef,
    reducedMotion,
    rootRef,
    stageBgRef,
    stageWrapRef,
  ]);
}
