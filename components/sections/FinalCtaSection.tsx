"use client";

import { MagneticButton } from "@/components/ui/MagneticButton";

interface FinalCtaSectionProps {
  onShopClick: () => void;
  onCursorInteractive: (active: boolean) => void;
}

export function FinalCtaSection({
  onShopClick,
  onCursorInteractive,
}: FinalCtaSectionProps) {
  return (
    <section
      id="final-cta"
      className="pointer-events-none relative z-20 flex min-h-[85svh] flex-col items-center justify-end pb-24 pt-48 text-[#F8F5EF] sm:pb-28 sm:pt-56"
    >
      <div className="pointer-events-auto mx-auto flex w-full max-w-5xl flex-col items-center px-5 text-center sm:px-8">
        <span className="meta-label text-[#B89550]">
          LUMORA · VITAMIN C BRIGHTENING SERUM
        </span>

        <h2 className="clip-reveal font-editorial mt-5 text-[clamp(2.65rem,6.2vw,5.5rem)] leading-[0.96] font-light tracking-[-0.02em]">
          MEET YOUR <br />
          <span className="italic text-[#E8DEC8]">BRIGHTER RITUAL.</span>
        </h2>

        <div
          className="mt-9"
          onMouseEnter={() => onCursorInteractive(true)}
          onMouseLeave={() => onCursorInteractive(false)}
        >
          <MagneticButton onClick={onShopClick} variant="light">
            SHOP LUMORA
          </MagneticButton>
        </div>
      </div>
    </section>
  );
}
