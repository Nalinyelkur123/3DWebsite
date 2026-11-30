"use client";

import { SERUM_PRODUCT } from "@/data/product";

export function IntroSection() {
  return (
    <section
      id="formula"
      className="pointer-events-none relative z-20 border-t border-[#1B1A17]/10 py-24 sm:py-32 lg:py-40"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:items-start">
          {/* Left editorial intro */}
          <div className="pointer-events-auto lg:col-span-4">
            <div className="meta-label mb-5 flex items-center gap-3 text-[#5C574F]">
              <span>01 / 04</span>
              <span className="h-px w-6 bg-[#B89550]" aria-hidden="true" />
              <span>THE FORMULA</span>
            </div>

            <h2 className="clip-reveal font-editorial text-4xl leading-[1.06] font-light text-[#1B1A17] sm:text-5xl">
              Not just another brightening serum.
            </h2>

            <p className="reveal-up mt-6 max-w-md text-base leading-relaxed text-[#5C574F]">
              {SERUM_PRODUCT.description}
            </p>
          </div>

          {/* Center spacer reserved for 3D bottle */}
          <div className="min-h-[220px] lg:col-span-4 lg:min-h-[340px]" />

          {/* Right typographic stats */}
          <div className="pointer-events-auto lg:col-span-4">
            <div className="divide-y divide-[#1B1A17]/12 border-y border-[#1B1A17]/12">
              {SERUM_PRODUCT.stats.map((stat) => (
                <div
                  key={stat.label}
                  className="reveal-up flex items-baseline justify-between gap-6 py-6 sm:py-7"
                >
                  <div>
                    <span className="font-editorial text-4xl font-light tracking-tight text-[#1B1A17] sm:text-5xl">
                      {stat.value}
                    </span>
                  </div>
                  <div className="text-right">
                    <span className="meta-label block text-[#1B1A17]">
                      {stat.label}
                    </span>
                    <span className="mt-1 block text-xs text-[#5C574F]">
                      {stat.note}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
