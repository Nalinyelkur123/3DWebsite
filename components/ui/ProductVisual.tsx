"use client";

import Image from "next/image";
import type { CatalogProduct, GallerySlide } from "@/data/catalog";
import { LUMORA_ASSETS } from "@/lib/lumoraAssets";

interface ProductVisualProps {
  product: CatalogProduct;
  mode?: GallerySlide["mode"];
  className?: string;
}

const PRODUCT_IMAGE_MAP: Record<
  string,
  Record<GallerySlide["mode"], string>
> = {
  "vitamin-c-serum": {
    vessel: LUMORA_ASSETS.front,
    closeup: LUMORA_ASSETS.angle,
    texture: LUMORA_ASSETS.droplet,
    actives: LUMORA_ASSETS.formula,
    ritual: LUMORA_ASSETS.detail,
  },
  "hyaluronic-cloud-serum": {
    vessel: LUMORA_ASSETS.angle,
    closeup: LUMORA_ASSETS.formula,
    texture: LUMORA_ASSETS.droplet,
    actives: LUMORA_ASSETS.front,
    ritual: LUMORA_ASSETS.detail,
  },
  "barrier-repair-cream": {
    vessel: LUMORA_ASSETS.detail,
    closeup: LUMORA_ASSETS.angle,
    texture: LUMORA_ASSETS.formula,
    actives: LUMORA_ASSETS.front,
    ritual: LUMORA_ASSETS.droplet,
  },
  "daily-glow-cleanser": {
    vessel: LUMORA_ASSETS.formula,
    closeup: LUMORA_ASSETS.detail,
    texture: LUMORA_ASSETS.angle,
    actives: LUMORA_ASSETS.droplet,
    ritual: LUMORA_ASSETS.front,
  },
};

export function ProductVisual({
  product,
  mode = "vessel",
  className = "",
}: ProductVisualProps) {
  const map =
    PRODUCT_IMAGE_MAP[product.id] ?? PRODUCT_IMAGE_MAP["vitamin-c-serum"];
  const src = map[mode];

  return (
    <div
      className={`relative flex items-center justify-center overflow-hidden bg-[#F1ECE1] ${className}`}
    >
      <div
        className="pointer-events-none absolute inset-0 opacity-45"
        style={{
          background: `radial-gradient(circle at 50% 45%, ${product.accentTone}28 0%, transparent 65%)`,
        }}
        aria-hidden="true"
      />
      <div className="relative h-[86%] w-[86%]">
        <Image
          src={src}
          alt={`${product.brand} ${product.name} — ${mode}`}
          fill
          sizes="(max-width: 767px) 280px, 420px"
          className={`object-contain drop-shadow-[0_18px_28px_rgba(27,26,23,0.14)] transition-transform duration-500 ${
            mode === "closeup" ? "scale-125 translate-y-4" : ""
          }`}
        />
      </div>
    </div>
  );
}
