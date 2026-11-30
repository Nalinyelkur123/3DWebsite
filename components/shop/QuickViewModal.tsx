"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Minus, Plus, X } from "lucide-react";
import { ensureGsapRegistered } from "@/lib/gsap";
import type { CatalogProduct } from "@/data/catalog";
import { useStore } from "@/context/StoreContext";
import { ProductVisual } from "@/components/ui/ProductVisual";

interface QuickViewModalProps {
  product: CatalogProduct | null;
  onClose: () => void;
}

export function QuickViewModal({ product, onClose }: QuickViewModalProps) {
  const { addToBag } = useStore();
  const [quantity, setQuantity] = useState(1);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const btnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    const card = cardRef.current;
    if (!dialog) return;

    if (product) {
      if (!dialog.open) {
        dialog.showModal();
      }
      if (
        card &&
        !window.matchMedia("(prefers-reduced-motion: reduce)").matches
      ) {
        const gsap = ensureGsapRegistered();
        gsap.fromTo(
          card,
          { scale: 0.94, opacity: 0, y: 16 },
          { scale: 1, opacity: 1, y: 0, duration: 0.32, ease: "power3.out" }
        );
      }
    } else if (dialog.open) {
      dialog.close();
    }
  }, [product]);

  if (!product) {
    return <dialog ref={dialogRef} className="hidden" />;
  }

  return (
    <dialog
      ref={dialogRef}
      onClose={onClose}
      onClick={(e) => {
        if (cardRef.current && !cardRef.current.contains(e.target as Node)) {
          onClose();
        }
      }}
      aria-labelledby="quick-view-title"
      className="cart-dialog"
    >
      <div className="flex min-h-full w-full items-center justify-center p-4 sm:p-6">
        <div
          ref={cardRef}
          className="relative grid w-full max-w-3xl grid-cols-1 overflow-hidden border border-[#1B1A17]/15 bg-[#F8F5EF] text-[#1B1A17] shadow-2xl md:grid-cols-2"
        >
          <button
            type="button"
            onClick={onClose}
            autoFocus
            aria-label="Close quick view"
            className="absolute top-4 right-4 z-20 inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#1B1A17]/15 bg-[#F8F5EF]/90 transition-colors hover:bg-[#1B1A17]/5"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>

          <ProductVisual product={product} className="min-h-[260px] md:min-h-[420px]" />

          <div className="flex flex-col justify-between p-6 sm:p-8">
            <div>
              <span className="meta-label text-[#B89550]">
                {product.brand} · {product.category}
              </span>
              <h1
                id="quick-view-title"
                className="font-editorial mt-2 text-3xl font-light text-[#1B1A17]"
              >
                {product.name}
              </h1>
              <div className="mt-2 flex items-baseline gap-3">
                <span className="font-editorial text-2xl tabular-nums">
                  {product.formattedPrice}
                </span>
                <span className="meta-label text-[#5C574F]">{product.size}</span>
              </div>
              <p className="mt-4 text-sm leading-relaxed text-[#5C574F]">
                {product.shortDescription}
              </p>
            </div>

            <div className="mt-8 space-y-4">
              <div className="flex items-center justify-between">
                <span className="meta-label text-[#5C574F]">QUANTITY</span>
                <div className="inline-flex items-center border border-[#1B1A17]/20">
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    aria-label="Decrease quantity"
                    className="flex h-9 w-9 items-center justify-center hover:bg-[#1B1A17]/5"
                  >
                    <Minus className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                  <span className="w-9 text-center text-sm tabular-nums">
                    {quantity}
                  </span>
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => Math.min(10, q + 1))}
                    aria-label="Increase quantity"
                    className="flex h-9 w-9 items-center justify-center hover:bg-[#1B1A17]/5"
                  >
                    <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
              </div>

              <button
                ref={btnRef}
                type="button"
                onClick={() => {
                  const rect = btnRef.current?.getBoundingClientRect();
                  addToBag(product.id, quantity, {
                    sourceRect: rect,
                    openDrawer: true,
                  });
                  onClose();
                }}
                className="w-full bg-[#1B1A17] py-3.5 text-xs font-medium tracking-[0.2em] text-[#F8F5EF] uppercase transition-colors hover:bg-[#2F2C27]"
              >
                Add to Bag — ₹
                {(product.price * quantity).toLocaleString("en-IN")}
              </button>

              <Link
                href={`/product/${product.slug}`}
                onClick={onClose}
                className="editorial-link meta-label block w-fit pt-1 text-[#5C574F] hover:text-[#1B1A17]"
              >
                View Full Product Details
              </Link>
            </div>
          </div>
        </div>
      </div>
    </dialog>
  );
}
