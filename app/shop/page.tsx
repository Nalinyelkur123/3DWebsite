"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { ensureGsapRegistered } from "@/lib/gsap";
import { CATALOG_PRODUCTS, type CatalogProduct } from "@/data/catalog";
import { Navbar } from "@/components/navbar/Navbar";
import { Footer } from "@/components/footer/Footer";
import { ProductCard } from "@/components/shop/ProductCard";
import { QuickViewModal } from "@/components/shop/QuickViewModal";

const CATEGORIES = ["All", "Serums", "Moisturizers", "Cleansers"] as const;
type SortOption = "featured" | "price-asc" | "price-desc";

export default function ShopPage() {
  const [selectedCategory, setSelectedCategory] =
    useState<(typeof CATEGORIES)[number]>("All");
  const [sortBy, setSortBy] = useState<SortOption>("featured");
  const [quickViewProduct, setQuickViewProduct] =
    useState<CatalogProduct | null>(null);
  const gridRef = useRef<HTMLDivElement>(null);

  const visibleProducts = useMemo(() => {
    const filtered =
      selectedCategory === "All"
        ? CATALOG_PRODUCTS
        : CATALOG_PRODUCTS.filter((p) => p.category === selectedCategory);

    if (sortBy === "price-asc") {
      return [...filtered].sort((a, b) => a.price - b.price);
    }
    if (sortBy === "price-desc") {
      return [...filtered].sort((a, b) => b.price - a.price);
    }
    return [...filtered].sort(
      (a, b) => Number(Boolean(b.featured)) - Number(Boolean(a.featured))
    );
  }, [selectedCategory, sortBy]);

  useEffect(() => {
    const el = gridRef.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }
    const gsap = ensureGsapRegistered();
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".shop-card-item",
        { opacity: 0, y: 12 },
        {
          opacity: 1,
          y: 0,
          duration: 0.35,
          stagger: 0.05,
          ease: "power2.out",
          clearProps: "transform",
        }
      );
    }, gridRef);
    return () => ctx.revert();
  }, [selectedCategory, sortBy]);

  return (
    <div className="min-h-screen bg-[#F8F5EF] text-[#1B1A17]">
      <Navbar />

      <main className="mx-auto max-w-7xl px-5 pt-32 pb-24 sm:px-8 lg:px-12">
        {/* Editorial Shop Hero */}
        <div className="flex flex-col justify-between gap-8 border-b border-[#1B1A17]/12 pb-10 md:flex-row md:items-end">
          <div>
            <span className="meta-label text-[#B89550]">
              THE COLLECTION · 04 FORMULATIONS
            </span>
            <h1 className="font-editorial mt-3 text-5xl font-light tracking-tight sm:text-6xl">
              THE LUMORA EDIT
            </h1>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#5C574F]">
            Thoughtfully formulated essentials designed to become part of your
            daily ritual.
          </p>
        </div>

        {/* Category Filter + Sort Bar */}
        <div className="mt-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div
            className="flex flex-wrap gap-2"
            role="tablist"
            aria-label="Filter formulations by category"
          >
            {CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedCategory(category)}
                  className={`meta-label min-h-[38px] border px-4 py-2 transition-colors ${
                    active
                      ? "border-[#1B1A17] bg-[#1B1A17] text-[#F8F5EF]"
                      : "border-[#1B1A17]/20 bg-transparent text-[#1B1A17] hover:border-[#B89550]"
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-3">
            <label htmlFor="shop-sort" className="meta-label text-[#5C574F]">
              SORT
            </label>
            <select
              id="shop-sort"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as SortOption)}
              className="border border-[#1B1A17]/20 bg-transparent px-3 py-2 text-xs tracking-[0.12em] text-[#1B1A17] uppercase focus:border-[#1B1A17] focus:outline-none"
            >
              <option value="featured">Featured</option>
              <option value="price-asc">Price Low → High</option>
              <option value="price-desc">Price High → Low</option>
            </select>
          </div>
        </div>

        {/* Product Grid */}
        <div
          ref={gridRef}
          className="mt-12 grid grid-cols-1 gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-4"
        >
          {visibleProducts.map((product) => (
            <div key={product.id} className="shop-card-item">
              <ProductCard
                product={product}
                onQuickView={setQuickViewProduct}
              />
            </div>
          ))}
        </div>
      </main>

      <Footer />

      <QuickViewModal
        product={quickViewProduct}
        onClose={() => setQuickViewProduct(null)}
      />
    </div>
  );
}
