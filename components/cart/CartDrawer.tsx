"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { Minus, Plus, Trash2, X } from "lucide-react";
import { ensureGsapRegistered } from "@/lib/gsap";
import { LUMORA_ASSETS } from "@/lib/lumoraAssets";
import type { CartItem } from "@/types/product";

interface CartDrawerProps {
  open: boolean;
  items: CartItem[];
  onClose: () => void;
  onUpdateQty: (id: string, delta: number) => void;
  onRemoveItem: (id: string) => void;
  onClearCart: () => void;
}

export function CartDrawer({
  open,
  items,
  onClose,
  onUpdateQty,
  onRemoveItem,
}: CartDrawerProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const sheetRef = useRef<HTMLDivElement>(null);

  const subtotal = items.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  useEffect(() => {
    const dialog = dialogRef.current;
    const sheet = sheetRef.current;
    if (!dialog) return;

    if (open) {
      if (!dialog.open) {
        dialog.showModal();
      }
      if (
        sheet &&
        !window.matchMedia("(prefers-reduced-motion: reduce)").matches
      ) {
        const gsap = ensureGsapRegistered();
        const isMobileViewport = window.innerWidth < 640;
        gsap.fromTo(
          sheet,
          isMobileViewport ? { y: 48, opacity: 0 } : { x: 40, opacity: 0 },
          { x: 0, y: 0, opacity: 1, duration: 0.36, ease: "power3.out" }
        );
      }
    } else if (dialog.open) {
      dialog.close();
    }
  }, [open]);

  const handleClose = () => {
    onClose();
  };

  // Light dismiss fallback for browsers without closedby="any"
  const handleDialogClick = (e: React.MouseEvent<HTMLDialogElement>) => {
    if (sheetRef.current && !sheetRef.current.contains(e.target as Node)) {
      handleClose();
    }
  };

  return (
    <dialog
      ref={dialogRef}
      onClose={handleClose}
      onClick={handleDialogClick}
      aria-labelledby="cart-drawer-title"
      className="cart-dialog"
    >
      <div className="flex h-full w-full items-end justify-end sm:items-stretch">
        <div
          ref={sheetRef}
          className="flex max-h-[88svh] w-full flex-col justify-between rounded-t-2xl bg-[#F8F5EF] text-[#1B1A17] shadow-2xl sm:h-full sm:max-h-none sm:max-w-md sm:rounded-none"
        >
          {/* Header */}
          <div className="flex items-center justify-between border-b border-[#1B1A17]/12 px-6 py-5">
            <div>
              <h1
                id="cart-drawer-title"
                className="font-editorial text-2xl tracking-wide"
              >
                Your Bag
              </h1>
              <p className="meta-label mt-1 text-[#5C574F]">
                {items.reduce((acc, i) => acc + i.quantity, 0)} ITEM(S)
              </p>
            </div>
            <button
              type="button"
              onClick={onClose}
              autoFocus
              aria-label="Close bag"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#1B1A17]/15 transition-colors hover:bg-[#1B1A17]/5"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          {/* Body */}
          <div className="flex-1 overflow-y-auto px-6 py-6">
            {items.length === 0 ? (
              <div className="flex h-full flex-col items-center justify-center py-12 text-center">
                <span className="meta-label text-[#B89550]">
                  YOUR BAG IS WAITING
                </span>
                <p className="font-editorial mt-2 text-2xl text-[#1B1A17]">
                  Your LUMORA ritual starts here.
                </p>
                <Link
                  href="/shop"
                  onClick={handleClose}
                  className="mt-7 border border-[#1B1A17] px-6 py-3 text-xs font-medium tracking-[0.2em] uppercase transition-colors hover:bg-[#1B1A17] hover:text-[#F8F5EF]"
                >
                  EXPLORE PRODUCTS
                </Link>
              </div>
            ) : (
              <ul className="divide-y divide-[#1B1A17]/12">
                {items.map((item) => (
                  <li key={item.id} className="flex gap-4 py-5">
                    <div className="relative flex h-24 w-20 shrink-0 items-center justify-center overflow-hidden border border-[#1B1A17]/10 bg-[#F1ECE1] p-2">
                      <Image
                        src={LUMORA_ASSETS.front}
                        alt={item.name}
                        fill
                        sizes="80px"
                        className="object-contain p-1.5"
                      />
                    </div>

                    <div className="flex flex-1 flex-col justify-between">
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <h2 className="font-editorial text-lg leading-tight">
                            {item.name}
                          </h2>
                          <p className="meta-label mt-1 text-[#5C574F]">
                            {item.size}
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => onRemoveItem(item.id)}
                          aria-label={`Remove ${item.name}`}
                          className="p-1 text-[#5C574F] transition-colors hover:text-[#1B1A17]"
                        >
                          <Trash2 className="h-4 w-4" aria-hidden="true" />
                        </button>
                      </div>

                      <div className="mt-4 flex items-center justify-between">
                        <div className="inline-flex items-center border border-[#1B1A17]/20">
                          <button
                            type="button"
                            onClick={() => onUpdateQty(item.id, -1)}
                            aria-label="Decrease quantity"
                            className="flex h-8 w-8 items-center justify-center transition-colors hover:bg-[#1B1A17]/5"
                          >
                            <Minus className="h-3 w-3" aria-hidden="true" />
                          </button>
                          <span className="w-8 text-center text-xs font-medium tabular-nums">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => onUpdateQty(item.id, 1)}
                            aria-label="Increase quantity"
                            className="flex h-8 w-8 items-center justify-center transition-colors hover:bg-[#1B1A17]/5"
                          >
                            <Plus className="h-3 w-3" aria-hidden="true" />
                          </button>
                        </div>

                        <span className="text-sm font-medium tabular-nums">
                          ₹{(item.price * item.quantity).toLocaleString("en-IN")}
                        </span>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </div>

          {/* Footer */}
          {items.length > 0 && (
            <div className="border-t border-[#1B1A17]/12 bg-[#F1ECE1]/70 px-6 py-6">
              <div className="flex items-center justify-between text-sm">
                <span className="text-[#5C574F]">Complimentary Shipping</span>
                <span className="meta-label text-[#4E5D4E]">INCLUDED</span>
              </div>
              <div className="mt-3 flex items-baseline justify-between">
                <span className="meta-label text-[#5C574F]">SUBTOTAL</span>
                <span className="font-editorial text-2xl tabular-nums">
                  ₹{subtotal.toLocaleString("en-IN")}
                </span>
              </div>
              <div className="mt-5 flex flex-col gap-2.5">
                <Link
                  href="/checkout"
                  onClick={handleClose}
                  className="block w-full bg-[#1B1A17] py-4 text-center text-xs font-medium tracking-[0.22em] text-[#F8F5EF] uppercase transition-colors hover:bg-[#2F2C27]"
                >
                  Checkout
                </Link>
                <div className="flex items-center justify-between pt-1">
                  <Link
                    href="/cart"
                    onClick={handleClose}
                    className="editorial-link meta-label text-[#5C574F] hover:text-[#1B1A17]"
                  >
                    View Full Bag
                  </Link>
                  <button
                    type="button"
                    onClick={handleClose}
                    className="editorial-link meta-label text-[#5C574F] hover:text-[#1B1A17]"
                  >
                    Continue Shopping
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </dialog>
  );
}
