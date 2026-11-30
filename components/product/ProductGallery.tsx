"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Maximize2, X, ZoomIn } from "lucide-react";
import type { CatalogProduct } from "@/data/catalog";
import { ProductVisual } from "@/components/ui/ProductVisual";

interface ProductGalleryProps {
  product: CatalogProduct;
}

export function ProductGallery({ product }: ProductGalleryProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [zoomed, setZoomed] = useState(false);

  const dialogRef = useRef<HTMLDialogElement>(null);
  const slides = product.gallery;
  const activeSlide = slides[activeIndex] ?? slides[0];

  const handleNext = useCallback(() => {
    setZoomed(false);
    setActiveIndex((prev) => (prev + 1) % slides.length);
  }, [slides.length]);

  const handlePrev = useCallback(() => {
    setZoomed(false);
    setActiveIndex((prev) => (prev - 1 + slides.length) % slides.length);
  }, [slides.length]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (lightboxOpen) {
      if (!dialog.open) dialog.showModal();
    } else if (dialog.open) {
      dialog.close();
    }
  }, [lightboxOpen]);

  useEffect(() => {
    if (!lightboxOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") handleNext();
      if (e.key === "ArrowLeft") handlePrev();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [lightboxOpen, handleNext, handlePrev]);

  return (
    <div>
      {/* Main image frame with hover zoom + click to open lightbox */}
      <div className="group relative overflow-hidden border border-[#1B1A17]/10 bg-[#F1ECE1]">
        <button
          type="button"
          onClick={() => setLightboxOpen(true)}
          aria-label={`Open ${activeSlide.label} in fullscreen lightbox`}
          className="block h-[380px] w-full cursor-zoom-in text-left sm:h-[500px]"
        >
          <ProductVisual
            product={product}
            mode={activeSlide.mode}
            className="h-full w-full transition-transform duration-500 ease-out group-hover:scale-[1.03]"
          />
        </button>

        <div className="pointer-events-none absolute right-4 bottom-4 left-4 flex items-center justify-between">
          <span className="meta-label border border-[#1B1A17]/15 bg-[#F8F5EF]/90 px-3 py-1.5 text-[#1B1A17] backdrop-blur-xs">
            {activeSlide.label} — {activeSlide.caption}
          </span>
          <span className="inline-flex h-9 w-9 items-center justify-center border border-[#1B1A17]/15 bg-[#F8F5EF]/90 text-[#1B1A17]">
            <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
          </span>
        </div>
      </div>

      {/* Thumbnail strip */}
      <div className="mt-3 grid grid-cols-5 gap-2.5">
        {slides.map((slide, idx) => {
          const isActive = idx === activeIndex;
          return (
            <button
              key={slide.id}
              type="button"
              onClick={() => setActiveIndex(idx)}
              aria-label={`View ${slide.label}`}
              aria-pressed={isActive}
              className={`relative aspect-square overflow-hidden border transition-all ${
                isActive
                  ? "border-[#1B1A17] ring-1 ring-[#1B1A17]"
                  : "border-[#1B1A17]/15 opacity-70 hover:opacity-100"
              }`}
            >
              <ProductVisual
                product={product}
                mode={slide.mode}
                className="h-full w-full"
              />
            </button>
          );
        })}
      </div>

      {/* Fullscreen Lightbox Dialog */}
      <dialog
        ref={dialogRef}
        onClose={() => {
          setLightboxOpen(false);
          setZoomed(false);
        }}
        aria-label={`${product.name} image lightbox`}
        className="cart-dialog"
      >
        <div className="flex h-full w-full flex-col justify-between bg-[#151412]/95 p-5 text-[#F8F5EF] sm:p-8">
          <div className="flex items-center justify-between">
            <span className="meta-label text-[#E8DEC8]">
              0{activeIndex + 1} / 0{slides.length} · {activeSlide.label}
            </span>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setZoomed((z) => !z)}
                aria-label={zoomed ? "Reset zoom" : "Zoom image"}
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#F8F5EF]/20 hover:bg-[#F8F5EF]/10"
              >
                <ZoomIn className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => setLightboxOpen(false)}
                autoFocus
                aria-label="Close lightbox"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#F8F5EF]/20 hover:bg-[#F8F5EF]/10"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          <div className="relative flex flex-1 items-center justify-center overflow-hidden py-6">
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous image"
              className="absolute left-2 z-10 inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#F8F5EF]/20 bg-[#151412]/70 hover:bg-[#F8F5EF]/10 sm:left-6"
            >
              <ChevronLeft className="h-5 w-5" aria-hidden="true" />
            </button>

            <div
              className={`h-[65vh] w-full max-w-2xl overflow-hidden transition-transform duration-300 ${
                zoomed ? "scale-125 cursor-zoom-out" : "scale-100 cursor-zoom-in"
              }`}
              onClick={() => setZoomed((z) => !z)}
            >
              <ProductVisual
                product={product}
                mode={activeSlide.mode}
                className="h-full w-full"
              />
            </div>

            <button
              type="button"
              onClick={handleNext}
              aria-label="Next image"
              className="absolute right-2 z-10 inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#F8F5EF]/20 bg-[#151412]/70 hover:bg-[#F8F5EF]/10 sm:right-6"
            >
              <ChevronRight className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>

          <p className="text-center text-sm text-[#F8F5EF]/70">
            {activeSlide.caption}
          </p>
        </div>
      </dialog>
    </div>
  );
}
