"use client";

import { RITUAL_STEPS } from "@/data/product";
import { RitualApplicationStage } from "@/components/sections/RitualApplicationStage";

export function RitualSection() {
  return (
    <section
      id="ritual"
      className="pointer-events-none relative z-20 border-t border-[#1B1A17]/10 py-24 sm:py-32 lg:py-40"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:items-start">
          {/* Left: Realistic Hand + Face Serum Application Stage */}
          <div className="pointer-events-auto lg:col-span-6">
            <div className="mb-8">
              <div className="meta-label mb-4 flex items-center gap-3 text-[#5C574F]">
                <span>04 / 04</span>
                <span className="h-px w-6 bg-[#B89550]" aria-hidden="true" />
                <span>HOW TO APPLY</span>
              </div>

              <h2 className="clip-reveal font-editorial text-4xl leading-[1.04] font-light text-[#1B1A17] sm:text-5xl">
                Three quiet steps, <br />
                <span className="italic">morning and night.</span>
              </h2>
            </div>

            <RitualApplicationStage />
          </div>

          {/* Right: 3-step ritual narrative with vertical progress line */}
          <div className="pointer-events-auto relative lg:col-span-6 lg:pt-28">
            <p className="reveal-up mb-12 max-w-md text-base leading-relaxed text-[#5C574F]">
              Consistency defines the ritual. Watch how two to three drops
              press effortlessly into clean skin for a balanced, luminous finish.
            </p>

            <div className="relative pl-8 sm:pl-12">
              {/* Background track line */}
              <div
                className="absolute top-2 bottom-2 left-0 w-px bg-[#1B1A17]/15"
                aria-hidden="true"
              />
              {/* GSAP-animated fill line */}
              <div
                id="ritual-progress-line"
                className="absolute top-2 left-0 w-px origin-top bg-[#B89550]"
                style={{ height: "100%", transform: "scaleY(0)" }}
                aria-hidden="true"
              />

              <ol className="space-y-14 sm:space-y-20">
                {RITUAL_STEPS.map((item) => (
                  <li key={item.step} className="ritual-step relative">
                    <span
                      className="absolute top-2 -left-[36.5px] h-2.5 w-2.5 rounded-full border border-[#B89550] bg-[#F8F5EF] sm:-left-[52.5px]"
                      aria-hidden="true"
                    />
                    <div className="flex items-center justify-between gap-4">
                      <span className="meta-label text-[#B89550]">
                        {item.step}
                      </span>
                      <span className="meta-label text-[#5C574F]">
                        {item.timing}
                      </span>
                    </div>

                    <h3 className="font-editorial mt-3 text-3xl font-light tracking-wide text-[#1B1A17] sm:text-4xl">
                      {item.title}
                    </h3>

                    <p className="mt-2.5 max-w-md text-base leading-relaxed text-[#5C574F]">
                      {item.instruction}
                    </p>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
