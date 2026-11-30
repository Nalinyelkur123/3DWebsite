"use client";

import { BENEFITS } from "@/data/product";

export function BenefitsSection() {
  return (
    <section
      id="benefits"
      className="pointer-events-none relative z-20 border-t border-[#1B1A17]/10 py-24 sm:py-32 lg:py-40"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center">
          {/* Left 7 columns: editorial heading + staggered typographic benefits */}
          <div className="pointer-events-auto lg:col-span-7">
            <div className="mb-14">
              <div className="meta-label mb-4 flex items-center gap-3 text-[#5C574F]">
                <span>03 / 04</span>
                <span className="h-px w-6 bg-[#B89550]" aria-hidden="true" />
                <span>CLINICAL CONFIDENCE</span>
              </div>
              <h2 className="clip-reveal font-editorial text-4xl leading-[1.02] font-light text-[#1B1A17] sm:text-5xl lg:text-6xl">
                VISIBLE RESULTS. <br />
                <span className="italic">A SIMPLE RITUAL.</span>
              </h2>
              <p className="reveal-up mt-5 max-w-md text-sm leading-relaxed text-[#5C574F]">
                Engineered to layer effortlessly into your morning and evening
                routine without heaviness or stickiness.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-x-10 gap-y-10 sm:grid-cols-2 lg:gap-y-14">
              {BENEFITS.map((benefit, idx) => (
                <article
                  key={benefit.id}
                  className={`benefit-slide border-t border-[#1B1A17]/15 pt-6 ${
                    idx % 2 === 1 ? "sm:translate-y-8" : ""
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="meta-label text-[#B89550]">
                      {benefit.index}
                    </span>
                    <span className="meta-label text-right text-[#5C574F]">
                      {benefit.detail}
                    </span>
                  </div>

                  <h3 className="font-editorial mt-4 text-3xl font-light tracking-wide text-[#1B1A17] sm:text-4xl">
                    {benefit.title}
                  </h3>

                  <p className="mt-2.5 text-sm leading-relaxed text-[#5C574F] sm:text-base">
                    {benefit.description}
                  </p>
                </article>
              ))}
            </div>
          </div>

          {/* Right 5 columns: dedicated visual pocket for the 3D bottle */}
          <div className="min-h-[240px] lg:col-span-5 lg:min-h-[480px]" />
        </div>
      </div>
    </section>
  );
}
