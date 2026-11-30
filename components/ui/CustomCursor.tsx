"use client";

import { useEffect, useRef, useState } from "react";

interface CustomCursorProps {
  mode: "default" | "interactive" | "drag";
  enabled: boolean;
}

export function CustomCursor({ mode, enabled }: CustomCursorProps) {
  const cursorRef = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (!enabled) return;

    const pointerFine = window.matchMedia("(pointer: fine)").matches;
    if (!pointerFine) return;

    const cursor = cursorRef.current;
    if (!cursor) return;

    let mouseX = -100;
    let mouseY = -100;
    let curX = -100;
    let curY = -100;
    let rafId = 0;

    const onMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      if (!visible) setVisible(true);
    };

    const onLeave = () => setVisible(false);

    const render = () => {
      curX += (mouseX - curX) * 0.22;
      curY += (mouseY - curY) * 0.22;
      cursor.style.transform = `translate3d(${curX}px, ${curY}px, 0) translate(-50%, -50%)`;
      rafId = requestAnimationFrame(render);
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    document.addEventListener("mouseleave", onLeave);
    rafId = requestAnimationFrame(render);

    return () => {
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseleave", onLeave);
      cancelAnimationFrame(rafId);
    };
  }, [enabled, visible]);

  if (!enabled) return null;

  const isDrag = mode === "drag";
  const isInteractive = mode === "interactive";

  return (
    <div
      ref={cursorRef}
      aria-hidden="true"
      className={`pointer-events-none fixed top-0 left-0 z-50 hidden items-center justify-center rounded-full border transition-[width,height,background-color,border-color,opacity] duration-200 md:flex ${
        visible ? "opacity-100" : "opacity-0"
      } ${
        isDrag
          ? "h-14 w-14 border-[#B89550] bg-[#1B1A17]/85 text-[#F8F5EF] backdrop-blur-xs"
          : isInteractive
            ? "h-9 w-9 border-[#B89550] bg-[#B89550]/12"
            : "h-4 w-4 border-[#1B1A17]/40 bg-transparent"
      }`}
    >
      {isDrag && (
        <span className="text-[9px] font-medium tracking-[0.2em] uppercase">
          DRAG
        </span>
      )}
    </div>
  );
}
