"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ChevronDown,
  Heart,
  Minus,
  Plus,
  RotateCcw,
  Shield,
  Star,
  Truck,
} from "lucide-react";
import { ensureGsapRegistered } from "@/lib/gsap";
import { CATALOG_PRODUCTS, type CatalogProduct } from "@/data/catalog";
import { useStore } from "@/context/StoreContext";
import { Navbar } from "@/components/navbar/Navbar";
import { Footer } from "@/components/footer/Footer";
import { ProductGallery } from "@/components/product/ProductGallery";
import { IngredientExplorer } from "@/components/product/IngredientExplorer";
import { ProductCard } from "@/components/shop/ProductCard";
import { QuickViewModal } from "@/components/shop/QuickViewModal";

interface ProductDetailClientProps {
  product: CatalogProduct | null;
}

export function ProductDetailClient({ product }: ProductDetailClientProps) {
  const router = useRouter();
  const { addToBag, toggleWishlist, isWishlisted } = useStore();

  const [quantity, setQuantity] = useState(1);
  const [openAccordion, setOpenAccordion] = useState<string>("description");
  const [showStickyBar, setShowStickyBar] = useState(false);
  const [quickViewProduct, setQuickViewProduct] =
    useState<CatalogProduct | null>(null);

  const mainCtaRef = useRef<HTMLDivElement>(null);
  const infoColRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const col = infoColRef.current;
    if (!col || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }
    const gsap = ensureGsapRegistered();
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".pdp-stagger",
        { y: 14, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.55,
          stagger: 0.06,
          ease: "power3.out",
          clearProps: "transform",
        }
      );
    }, infoColRef);
    return () => ctx.revert();
  }, []);

  useEffect(() => {
    const el = mainCtaRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setShowStickyBar(
          !entry.isIntersecting && entry.boundingClientRect.top < 0
        );
      },
      { threshold: 0 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  if (!product) {
    return (
      <div className="min-h-screen bg-[#F8F5EF] text-[#1B1A17]">
        <Navbar />
        <main className="mx-auto flex max-w-3xl flex-col items-center px-5 pt-40 pb-28 text-center">
          <h1 className="font-editorial text-4xl">Formulation Not Found</h1>
          <p className="mt-3 text-sm text-[#5C574F]">
            The product you requested is unavailable.
          </p>
          <Link
            href="/shop"
            className="mt-8 bg-[#1B1A17] px-6 py-3.5 text-xs tracking-[0.2em] text-[#F8F5EF] uppercase"
          >
            Return to Shop
          </Link>
        </main>
        <Footer />
      </div>
    );
  }

  const wishlisted = isWishlisted(product.id);
  const accordions = [
    {
      id: "description",
      title: "Description",
      content: product.fullDescription,
    },
    {
      id: "ingredients",
      title: "Ingredients",
      content: product.ingredientsList,
    },
    {
      id: "how-to-use",
      title: "How to Use",
      content: product.howToUse.join(" "),
    },
    {
      id: "shipping",
      title: "Shipping & Returns",
      content:
        "Complimentary express shipping across India within 2–4 business days. Unopened or gently tested bottles may be returned within 30 days.",
    },
  ];

  return (
    <div className="min-h-screen bg-[#F8F5EF] text-[#1B1A17]">
      <Navbar />

      <main className="mx-auto max-w-7xl px-5 pt-28 pb-28 sm:px-8 lg:px-12 lg:pt-32">
        <nav
          aria-label="Breadcrumb"
          className="mb-8 flex items-center gap-2 text-xs text-[#5C574F]"
        >
          <Link href="/" className="hover:text-[#1B1A17]">
            Home
          </Link>
          <span>/</span>
          <Link href="/shop" className="hover:text-[#1B1A17]">
            Shop
          </Link>
          <span>/</span>
          <span className="text-[#1B1A17]">{product.name}</span>
        </nav>

        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start">
          <div className="lg:sticky lg:top-28 lg:col-span-6">
            <ProductGallery product={product} />
          </div>

          <div ref={infoColRef} className="lg:col-span-6">
            <div className="pdp-stagger flex items-center justify-between">
              <span className="meta-label text-[#B89550]">
                {product.brand} · {product.category}
              </span>
              <button
                type="button"
                onClick={() => toggleWishlist(product.id)}
                aria-label={
                  wishlisted ? "Remove from wishlist" : "Save to wishlist"
                }
                className="inline-flex items-center gap-1.5 text-xs text-[#5C574F] hover:text-[#1B1A17]"
              >
                <Heart
                  className={`h-4 w-4 ${
                    wishlisted ? "fill-[#B89550] text-[#B89550]" : ""
                  }`}
                  aria-hidden="true"
                />
                <span className="meta-label">
                  {wishlisted ? "SAVED" : "WISHLIST"}
                </span>
              </button>
            </div>

            <h1 className="pdp-stagger font-editorial mt-3 text-4xl font-light text-[#1B1A17] sm:text-5xl">
              {product.name}
            </h1>

            <div className="pdp-stagger mt-3 flex flex-wrap items-center gap-4 text-xs text-[#5C574F]">
              <div
                className="flex items-center gap-1"
                aria-label={`Rated ${product.rating} out of 5`}
              >
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    className={`h-3.5 w-3.5 ${
                      i < Math.round(product.rating)
                        ? "fill-[#B89550] text-[#B89550]"
                        : "text-[#1B1A17]/20"
                    }`}
                    aria-hidden="true"
                  />
                ))}
                <span className="ml-1.5 tabular-nums">
                  {product.rating} ({product.reviewCount})
                </span>
              </div>
              <span aria-hidden="true">·</span>
              <span className="meta-label">{product.size}</span>
            </div>

            <div className="pdp-stagger font-editorial mt-5 text-3xl tabular-nums text-[#1B1A17]">
              {product.formattedPrice}
            </div>

            <p className="pdp-stagger mt-4 text-base leading-relaxed text-[#5C574F]">
              {product.shortDescription}
            </p>

            <div className="mt-6 flex flex-wrap gap-2">
              {product.keyActives.map((active) => (
                <span
                  key={active}
                  className="meta-label border border-[#1B1A17]/15 bg-[#F1ECE1]/60 px-3 py-1.5 text-[#1B1A17]"
                >
                  {active}
                </span>
              ))}
            </div>

            <IngredientExplorer notes={product.ingredientNotes} />

            <div
              ref={mainCtaRef}
              className="mt-8 space-y-4 border-t border-[#1B1A17]/12 pt-6"
            >
              <div className="flex items-center justify-between">
                <span className="meta-label text-[#5C574F]">QUANTITY</span>
                <div className="inline-flex items-center border border-[#1B1A17]/20">
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    aria-label="Decrease quantity"
                    className="flex h-10 w-10 items-center justify-center hover:bg-[#1B1A17]/5"
                  >
                    <Minus className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                  <span className="w-10 text-center text-sm tabular-nums">
                    {quantity}
                  </span>
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => Math.min(10, q + 1))}
                    aria-label="Increase quantity"
                    className="flex h-10 w-10 items-center justify-center hover:bg-[#1B1A17]/5"
                  >
                    <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <button
                  type="button"
                  onClick={(e) => {
                    const rect = e.currentTarget.getBoundingClientRect();
                    addToBag(product.id, quantity, {
                      sourceRect: rect,
                      openDrawer: true,
                    });
                  }}
                  className="min-h-[48px] bg-[#1B1A17] px-6 py-3.5 text-xs font-medium tracking-[0.2em] text-[#F8F5EF] uppercase transition-colors hover:bg-[#2F2C27]"
                >
                  ADD TO BAG
                </button>
                <button
                  type="button"
                  onClick={() => {
                    addToBag(product.id, quantity, { openDrawer: false });
                    router.push("/checkout");
                  }}
                  className="min-h-[48px] border border-[#1B1A17] px-6 py-3.5 text-xs font-medium tracking-[0.2em] text-[#1B1A17] uppercase transition-colors hover:bg-[#1B1A17]/5"
                >
                  BUY NOW
                </button>
              </div>
            </div>

            <ul className="mt-6 grid grid-cols-1 gap-2.5 border-y border-[#1B1A17]/12 py-5 text-xs text-[#5C574F] sm:grid-cols-3">
              <li className="flex items-center gap-2">
                <Truck className="h-3.5 w-3.5 text-[#B89550]" aria-hidden="true" />
                <span>Free express shipping</span>
              </li>
              <li className="flex items-center gap-2">
                <Shield className="h-3.5 w-3.5 text-[#B89550]" aria-hidden="true" />
                <span>Secure checkout</span>
              </li>
              <li className="flex items-center gap-2">
                <RotateCcw className="h-3.5 w-3.5 text-[#B89550]" aria-hidden="true" />
                <span>30-day returns</span>
              </li>
            </ul>

            <div className="mt-4 divide-y divide-[#1B1A17]/12 border-b border-[#1B1A17]/12">
              {accordions.map((acc) => {
                const isOpen = openAccordion === acc.id;
                return (
                  <div key={acc.id}>
                    <button
                      type="button"
                      onClick={() => setOpenAccordion(isOpen ? "" : acc.id)}
                      aria-expanded={isOpen}
                      className="flex w-full items-center justify-between py-4 text-left"
                    >
                      <span className="meta-label text-[#1B1A17]">
                        {acc.title}
                      </span>
                      <ChevronDown
                        className={`h-4 w-4 text-[#5C574F] transition-transform duration-300 ${
                          isOpen ? "rotate-180" : ""
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                    <div
                      className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out ${
                        isOpen
                          ? "grid-rows-[1fr] opacity-100"
                          : "grid-rows-[0fr] opacity-0"
                      }`}
                    >
                      <div className="overflow-hidden">
                        <p className="pb-5 text-sm leading-relaxed text-[#5C574F]">
                          {acc.content}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Related Formulations */}
        <section
          aria-labelledby="related-heading"
          className="mt-24 border-t border-[#1B1A17]/12 pt-16"
        >
          <div className="mb-10 flex items-baseline justify-between">
            <div>
              <span className="meta-label text-[#B89550]">
                COMPLETE THE RITUAL
              </span>
              <h2
                id="related-heading"
                className="font-editorial mt-2 text-3xl font-light sm:text-4xl"
              >
                Pair With Your Routine
              </h2>
            </div>
            <Link
              href="/shop"
              className="editorial-link meta-label text-[#1B1A17]"
            >
              VIEW ALL
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {CATALOG_PRODUCTS.filter((p) => p.id !== product.id)
              .slice(0, 3)
              .map((rel) => (
                <ProductCard
                  key={rel.id}
                  product={rel}
                  onQuickView={setQuickViewProduct}
                />
              ))}
          </div>
        </section>
      </main>

      <QuickViewModal
        product={quickViewProduct}
        onClose={() => setQuickViewProduct(null)}
      />

      {/* Mobile Sticky Bottom Purchase Bar */}
      <div
        className={`fixed right-0 bottom-0 left-0 z-30 border-t border-[#1B1A17]/12 bg-[#F8F5EF]/95 px-5 py-3 backdrop-blur-md transition-transform duration-300 lg:hidden ${
          showStickyBar ? "translate-y-0" : "translate-y-full"
        }`}
      >
        <div className="flex items-center justify-between gap-4">
          <div>
            <span className="block text-xs text-[#5C574F]">{product.name}</span>
            <span className="font-editorial text-xl tabular-nums">
              {product.formattedPrice}
            </span>
          </div>
          <button
            type="button"
            onClick={(e) => {
              const rect = e.currentTarget.getBoundingClientRect();
              addToBag(product.id, quantity, {
                sourceRect: rect,
                openDrawer: true,
              });
            }}
            className="meta-label min-h-[42px] bg-[#1B1A17] px-6 py-2.5 text-[#F8F5EF]"
          >
            ADD TO BAG
          </button>
        </div>
      </div>

      <Footer />
    </div>
  );
}
