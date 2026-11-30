"use client";

import { useRef, useState } from "react";
import { Check, Minus, Plus, RotateCcw, Shield, Truck } from "lucide-react";
import { SERUM_PRODUCT } from "@/data/product";
import { MagneticButton } from "@/components/ui/MagneticButton";

interface PurchaseSectionProps {
  onAddToCart: (quantity: number, sourceRect?: DOMRect) => void;
  onBuyNow: (quantity: number) => void;
  onCursorInteractive: (active: boolean) => void;
}

export function PurchaseSection({
  onAddToCart,
  onBuyNow,
  onCursorInteractive,
}: PurchaseSectionProps) {
  const [quantity, setQuantity] = useState(1);
  const [addedFeedback, setAddedFeedback] = useState(false);
  const addBtnRef = useRef<HTMLDivElement>(null);

  const handleAdd = () => {
    const rect = addBtnRef.current?.getBoundingClientRect();
    onAddToCart(quantity, rect);
    setAddedFeedback(true);
    setTimeout(() => setAddedFeedback(false), 1800);
  };

  return (
    <section
      id="purchase"
      className="pointer-events-none relative z-20 border-t border-[#1B1A17]/10 py-24 sm:py-32 lg:py-40"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center">
          {/* Left: Product Details & Specifications */}
          <div className="pointer-events-auto lg:col-span-4">
            <div className="meta-label mb-4 flex items-center gap-3 text-[#5C574F]">
              <span>THE EDITION</span>
              <span className="h-px w-6 bg-[#B89550]" aria-hidden="true" />
              <span>{SERUM_PRODUCT.size}</span>
            </div>

            <h2 className="clip-reveal font-editorial text-4xl leading-[1.06] font-light text-[#1B1A17] sm:text-5xl">
              {SERUM_PRODUCT.name}
            </h2>

            <p className="reveal-up mt-4 text-sm leading-relaxed text-[#5C574F] sm:text-base">
              {SERUM_PRODUCT.subtitle}. Formulated for daily clarity,
              comfort, and a balanced luminous finish.
            </p>

            <dl className="mt-8 divide-y divide-[#1B1A17]/12 border-y border-[#1B1A17]/12">
              {SERUM_PRODUCT.specs.map((spec) => (
                <div
                  key={spec.label}
                  className="flex items-baseline justify-between gap-4 py-3 text-sm"
                >
                  <dt className="meta-label text-[#5C574F]">{spec.label}</dt>
                  <dd className="text-right text-[#1B1A17]">{spec.value}</dd>
                </div>
              ))}
            </dl>
          </div>

          {/* Center spacer for the isolated 3D bottle */}
          <div className="min-h-[260px] lg:col-span-4 lg:min-h-[440px]" />

          {/* Right: Clean Purchase Module */}
          <div className="pointer-events-auto lg:col-span-4">
            <div className="border border-[#1B1A17]/12 bg-[#F8F5EF]/95 p-6 backdrop-blur-sm sm:p-9">
              <div className="flex items-baseline justify-between border-b border-[#1B1A17]/10 pb-5">
                <div>
                  <span className="meta-label text-[#B89550]">
                    {SERUM_PRODUCT.brand}
                  </span>
                  <h3 className="font-editorial mt-1 text-2xl text-[#1B1A17]">
                    {SERUM_PRODUCT.name}
                  </h3>
                  <span className="meta-label mt-1 block text-[#5C574F]">
                    30ML
                  </span>
                </div>
                <span className="font-editorial text-3xl tabular-nums text-[#1B1A17]">
                  {SERUM_PRODUCT.formattedPrice}
                </span>
              </div>

              {/* Quantity selector */}
              <div className="mt-6 flex items-center justify-between">
                <span className="meta-label text-[#5C574F]">QUANTITY</span>
                <div className="inline-flex items-center border border-[#1B1A17]/20">
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    aria-label="Decrease quantity"
                    className="flex h-10 w-10 items-center justify-center transition-colors hover:bg-[#1B1A17]/5"
                  >
                    <Minus className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                  <span className="w-10 text-center text-sm font-medium tabular-nums">
                    {quantity}
                  </span>
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => Math.min(10, q + 1))}
                    aria-label="Increase quantity"
                    className="flex h-10 w-10 items-center justify-center transition-colors hover:bg-[#1B1A17]/5"
                  >
                    <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
              </div>

              {/* Action buttons */}
              <div
                ref={addBtnRef}
                className="mt-7 flex flex-col gap-3"
                onMouseEnter={() => onCursorInteractive(true)}
                onMouseLeave={() => onCursorInteractive(false)}
              >
                <MagneticButton
                  onClick={handleAdd}
                  variant="primary"
                  className="w-full justify-center"
                  showArrow={!addedFeedback}
                >
                  {addedFeedback ? (
                    <span className="inline-flex items-center gap-2">
                      <Check className="h-4 w-4 text-[#B89550]" aria-hidden="true" />
                      ADDED TO BAG
                    </span>
                  ) : (
                    "ADD TO BAG"
                  )}
                </MagneticButton>

                <MagneticButton
                  onClick={() => onBuyNow(quantity)}
                  variant="secondary"
                  className="w-full justify-center"
                  showArrow={false}
                >
                  BUY NOW
                </MagneticButton>
              </div>

              {/* Trust messaging */}
              <ul className="mt-6 space-y-2.5 border-t border-[#1B1A17]/10 pt-5 text-xs text-[#5C574F]">
                <li className="flex items-center gap-2.5">
                  <Truck className="h-3.5 w-3.5 text-[#B89550]" aria-hidden="true" />
                  <span>{SERUM_PRODUCT.trustNotes[0]}</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <Shield className="h-3.5 w-3.5 text-[#B89550]" aria-hidden="true" />
                  <span>{SERUM_PRODUCT.trustNotes[1]}</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <RotateCcw className="h-3.5 w-3.5 text-[#B89550]" aria-hidden="true" />
                  <span>{SERUM_PRODUCT.trustNotes[2]}</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
