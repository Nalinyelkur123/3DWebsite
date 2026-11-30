"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import { ensureGsapRegistered } from "@/lib/gsap";

export function PageTransition({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const gsap = ensureGsapRegistered();

    // Never leave a CSS transform on the root wrapper (it breaks position: fixed children)
    if (
      pathname === "/" ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      gsap.killTweensOf(el);
      gsap.set(el, { clearProps: "all" });
      return;
    }

    const tween = gsap.fromTo(
      el,
      { opacity: 0.85 },
      {
        opacity: 1,
        duration: 0.22,
        ease: "power2.out",
        clearProps: "opacity",
      }
    );

    return () => {
      tween.kill();
      gsap.set(el, { clearProps: "all" });
    };
  }, [pathname]);

  return <div ref={containerRef}>{children}</div>;
}
