"use client";

import { INGREDIENTS } from "@/data/product";
import type { IngredientHotspot } from "@/types/product";

interface IngredientsSectionProps {
  activeIngredientId: string | null;
  onSelectIngredient: (ingredient: IngredientHotspot | null) => void;
  onCursorInteractive: (active: boolean) => void;
}

export function IngredientsSection({
  activeIngredientId,
  onSelectIngredient,
  onCursorInteractive,
}: IngredientsSectionProps) {
  const activeIngredient =
    INGREDIENTS.find((item) => item.id === activeIngredientId) ??
    INGREDIENTS[0];

  return (
    <section
      id="ingredients"
      className="pointer-events-none relative z-20 min-h-[95svh] border-t border-[#1B1A17]/10 py-24 sm:py-32 lg:py-40"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center">
          {/* Left space reserved for 3D bottle + interactive markers */}
          <div className="pointer-events-auto relative flex min-h-[260px] flex-col justify-between lg:col-span-6 lg:min-h-[500px]">
            <div>
              <div className="meta-label mb-4 flex items-center gap-3 text-[#5C574F]">
                <span>02 / 04</span>
                <span className="h-px w-6 bg-[#B89550]" aria-hidden="true" />
                <span>ACTIVE ARCHITECTURE</span>
              </div>
              <h2 className="reveal-up font-editorial text-4xl leading-[1.02] font-light text-[#1B1A17] sm:text-5xl lg:text-6xl">
                A FORMULA WITH <br />
                <span className="italic">PURPOSE.</span>
              </h2>
            </div>

            {/* Interactive ingredient markers around the bottle */}
            <div
              className="mt-8 flex flex-wrap gap-2.5 lg:mt-0"
              role="tablist"
              aria-label="Key active ingredients"
              onMouseEnter={() => onCursorInteractive(true)}
              onMouseLeave={() => onCursorInteractive(false)}
            >
              {INGREDIENTS.map((item) => {
                const isActive = activeIngredient.id === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => onSelectIngredient(item)}
                    onMouseEnter={() => onSelectIngredient(item)}
                    className={`group inline-flex min-h-[40px] items-center gap-2.5 rounded-full border px-4 py-2 text-left transition-all duration-300 ${
                      isActive
                        ? "border-[#1B1A17] bg-[#1B1A17] text-[#F8F5EF]"
                        : "border-[#1B1A17]/20 bg-[#F8F5EF]/80 text-[#1B1A17] hover:border-[#B89550]"
                    }`}
                  >
                    <span
                      className={`h-2 w-2 rounded-full transition-transform duration-300 ${
                        isActive
                          ? "scale-110 bg-[#D9822B]"
                          : "bg-[#B89550]/60 group-hover:scale-110"
                      }`}
                      aria-hidden="true"
                    />
                    <span className="meta-label">{item.shortLabel}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right editorial ingredient list & active spotlight */}
          <div className="pointer-events-auto lg:col-span-6">
            {/* Active spotlight with SVG connecting line */}
            <div
              key={activeIngredient.id}
              className="lumora-fade-up relative mb-10 border-l-2 border-[#B89550] pl-6"
            >
              <svg
                viewBox="0 0 120 2"
                className="mb-3 hidden h-0.5 w-24 lg:block"
                aria-hidden="true"
              >
                <line
                  x1="0"
                  y1="1"
                  x2="120"
                  y2="1"
                  stroke="#B89550"
                  strokeWidth="1.5"
                  strokeDasharray="120"
                  strokeDashoffset="0"
                />
              </svg>
              <div className="flex items-center gap-3">
                <span className="meta-label text-[#B89550]">
                  {activeIngredient.index} · {activeIngredient.concentration}
                </span>
                <span className="h-px flex-1 bg-[#1B1A17]/15" aria-hidden="true" />
              </div>
              <h3 className="font-editorial mt-3 text-3xl font-light text-[#1B1A17]">
                {activeIngredient.name}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#5C574F] sm:text-base">
                {activeIngredient.description}
              </p>
            </div>

            {/* Full ingredient index */}
            <div className="divide-y divide-[#1B1A17]/12 border-t border-[#1B1A17]/12">
              {INGREDIENTS.map((item) => {
                const isSelected = activeIngredient.id === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => onSelectIngredient(item)}
                    className={`flex w-full items-start justify-between gap-4 py-5 text-left transition-colors ${
                      isSelected ? "opacity-100" : "opacity-65 hover:opacity-100"
                    }`}
                  >
                    <div>
                      <div className="flex items-center gap-3">
                        <span className="meta-label text-[#B89550]">
                          {item.index}
                        </span>
                        <span className="font-editorial text-2xl text-[#1B1A17]">
                          {item.name}
                        </span>
                      </div>
                      <p className="mt-1.5 max-w-md text-sm text-[#5C574F]">
                        {item.description}
                      </p>
                    </div>
                    <span className="meta-label shrink-0 pt-1 text-[#5C574F]">
                      {item.concentration}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
