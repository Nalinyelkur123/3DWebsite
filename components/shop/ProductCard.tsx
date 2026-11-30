"use client";

import Link from "next/link";
import { ArrowRight, Eye, Heart } from "lucide-react";
import type { CatalogProduct } from "@/data/catalog";
import { useStore } from "@/context/StoreContext";
import { ProductVisual } from "@/components/ui/ProductVisual";

interface ProductCardProps {
  product: CatalogProduct;
  onQuickView: (product: CatalogProduct) => void;
}

export function ProductCard({ product, onQuickView }: ProductCardProps) {
  const { addToBag, toggleWishlist, isWishlisted } = useStore();
  const wishlisted = isWishlisted(product.id);

  return (
    <article className="group flex flex-col">
      <div className="relative overflow-hidden border border-[#1B1A17]/10 bg-[#F1ECE1]">
        <Link
          href={`/product/${product.slug}`}
          className="relative block aspect-[4/5] overflow-hidden"
        >
          {/* Primary vessel visual */}
          <ProductVisual
            product={product}
            mode="vessel"
            className="h-full w-full transition-all duration-500 ease-out group-hover:scale-[1.03] group-hover:opacity-0"
          />
          {/* Secondary texture visual on desktop hover */}
          <ProductVisual
            product={product}
            mode="texture"
            className="absolute inset-0 h-full w-full scale-105 opacity-0 transition-all duration-500 ease-out group-hover:scale-100 group-hover:opacity-100"
          />
        </Link>

        {/* Wishlist heart */}
        <button
          type="button"
          onClick={() => toggleWishlist(product.id)}
          aria-label={
            wishlisted
              ? `Remove ${product.name} from wishlist`
              : `Save ${product.name} to wishlist`
          }
          className="absolute top-3 right-3 z-10 inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#1B1A17]/10 bg-[#F8F5EF]/90 text-[#1B1A17] transition-transform duration-200 hover:scale-110 active:scale-95"
        >
          <Heart
            className={`h-4 w-4 transition-colors ${
              wishlisted ? "fill-[#B89550] text-[#B89550]" : "text-[#1B1A17]"
            }`}
            aria-hidden="true"
          />
        </button>

        {/* Quick View trigger */}
        <button
          type="button"
          onClick={() => onQuickView(product)}
          className="meta-label absolute right-3 bottom-3 left-3 z-10 flex min-h-[38px] items-center justify-center gap-2 border border-[#1B1A17]/15 bg-[#F8F5EF]/95 py-2 text-[#1B1A17] opacity-95 backdrop-blur-xs transition-all duration-300 hover:bg-[#1B1A17] hover:text-[#F8F5EF] lg:translate-y-2 lg:opacity-0 lg:group-hover:translate-y-0 lg:group-hover:opacity-100"
        >
          <Eye className="h-3.5 w-3.5" aria-hidden="true" />
          QUICK VIEW
        </button>
      </div>

      <div className="mt-5 flex flex-1 flex-col justify-between">
        <div>
          <div className="flex items-baseline justify-between gap-2">
            <span className="meta-label text-[#B89550]">
              {product.category}
            </span>
            <span className="meta-label text-[#5C574F]">{product.size}</span>
          </div>

          <Link
            href={`/product/${product.slug}`}
            className="font-editorial mt-1.5 block text-2xl font-light text-[#1B1A17] transition-colors hover:text-[#B89550]"
          >
            {product.name}
          </Link>

          <p className="mt-2 text-sm leading-relaxed text-[#5C574F]">
            {product.shortDescription}
          </p>
        </div>

        <div className="mt-5 flex items-center justify-between gap-3 border-t border-[#1B1A17]/10 pt-4">
          <span className="font-editorial text-xl tabular-nums">
            {product.formattedPrice}
          </span>

          <button
            type="button"
            onClick={(e) => {
              const rect = e.currentTarget.getBoundingClientRect();
              addToBag(product.id, 1, {
                sourceRect: rect,
                openDrawer: true,
              });
            }}
            className="group/btn meta-label inline-flex min-h-[38px] items-center gap-2 border border-[#1B1A17] bg-[#1B1A17] px-4 py-2 text-[#F8F5EF] transition-all duration-200 hover:bg-[#2F2C27] active:scale-[0.98]"
          >
            <span>ADD TO BAG</span>
            <ArrowRight
              className="h-3 w-3 transition-transform duration-200 group-hover/btn:translate-x-0.5"
              aria-hidden="true"
            />
          </button>
        </div>
      </div>
    </article>
  );
}
