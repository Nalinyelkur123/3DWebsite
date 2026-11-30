"use client";

import { useRef } from "react";
import { ArrowRight } from "lucide-react";

interface MagneticButtonProps {
  children: React.ReactNode;
  onClick?: () => void;
  variant?: "primary" | "secondary" | "light";
  className?: string;
  showArrow?: boolean;
  type?: "button" | "submit";
  ariaLabel?: string;
}

export function MagneticButton({
  children,
  onClick,
  variant = "primary",
  className = "",
  showArrow = true,
  type = "button",
  ariaLabel,
}: MagneticButtonProps) {
  const btnRef = useRef<HTMLButtonElement>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLButtonElement>) => {
    const el = btnRef.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const rect = el.getBoundingClientRect();
    const dx = (e.clientX - (rect.left + rect.width / 2)) * 0.14;
    const dy = (e.clientY - (rect.top + rect.height / 2)) * 0.18;
    el.style.transform = `translate3d(${dx}px, ${dy}px, 0)`;
  };

  const handleMouseLeave = () => {
    if (btnRef.current) {
      btnRef.current.style.transform = "translate3d(0, 0, 0)";
    }
  };

  const baseStyles =
    "group relative inline-flex min-h-[44px] items-center justify-center gap-3 px-7 py-3.5 text-xs font-medium tracking-[0.2em] uppercase transition-[transform,background-color,color,border-color] duration-300 ease-out cursor-pointer";

  const variants = {
    primary:
      "bg-[#1B1A17] text-[#F8F5EF] hover:bg-[#2F2C27] border border-[#1B1A17]",
    secondary:
      "bg-transparent text-[#1B1A17] border border-[#1B1A17]/25 hover:border-[#1B1A17] hover:bg-[#1B1A17]/5",
    light:
      "bg-[#F8F5EF] text-[#1B1A17] hover:bg-[#E8DEC8] border border-[#F8F5EF]",
  };

  return (
    <button
      ref={btnRef}
      type={type}
      onClick={onClick}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      aria-label={ariaLabel}
      className={`${baseStyles} ${variants[variant]} ${className}`}
    >
      <span className="transition-transform duration-300 group-hover:-translate-x-0.5">
        {children}
      </span>
      {showArrow && (
        <ArrowRight
          className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1"
          aria-hidden="true"
        />
      )}
    </button>
  );
}
