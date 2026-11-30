"use client";

export function CinematicMomentSection() {
  return (
    <section
      id="cinematic-moment"
      className="pointer-events-none relative z-20 flex min-h-[100svh] flex-col justify-between py-24 text-[#F8F5EF] sm:py-32"
    >
      <div className="mx-auto flex w-full max-w-7xl flex-col items-center px-5 text-center sm:px-8 lg:px-12">
        <div className="meta-label text-[#B89550]">
          LUMORA LAB · 30ML / DAILY SERUM
        </div>

        <h2 className="clip-reveal font-editorial mt-5 text-[clamp(2.75rem,6.8vw,6.2rem)] leading-[0.95] font-light tracking-[-0.02em] text-[#F8F5EF]">
          YOUR MORNING <br />
          <span className="italic text-[#E8DEC8]">GLOW, BOTTLED.</span>
        </h2>
      </div>

      {/* Generous central stage for the hero-scale 3D bottle */}
      <div className="min-h-[300px] sm:min-h-[360px]" aria-hidden="true" />

      <div className="mx-auto flex w-full max-w-4xl flex-wrap items-center justify-center gap-6 border-t border-[#F8F5EF]/15 px-5 pt-7 text-center sm:gap-8">
        <span className="meta-label text-[#F8F5EF]/75">
          UV-SHIELDED FROSTED GLASS
        </span>
        <span className="h-1 w-1 rounded-full bg-[#B89550]" aria-hidden="true" />
        <span className="meta-label text-[#F8F5EF]/75">
          30 ML CONCENTRATED SERUM
        </span>
        <span className="h-1 w-1 rounded-full bg-[#B89550]" aria-hidden="true" />
        <span className="meta-label text-[#F8F5EF]/75">AM / PM</span>
      </div>
    </section>
  );
}
