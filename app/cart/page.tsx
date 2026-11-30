"use client";

import Link from "next/link";
import { Minus, Plus, Trash2 } from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { getProductById } from "@/data/catalog";
import { Navbar } from "@/components/navbar/Navbar";
import { Footer } from "@/components/footer/Footer";
import { ProductVisual } from "@/components/ui/ProductVisual";

export default function CartPage() {
  const { cart, cartSubtotal, updateCartQty, removeFromCart } = useStore();

  const items = cart
    .map((entry) => {
      const product = getProductById(entry.productId);
      return product ? { product, quantity: entry.quantity } : null;
    })
    .filter((x): x is NonNullable<typeof x> => x !== null);

  return (
    <div className="min-h-screen bg-[#F8F5EF] text-[#1B1A17]">
      <Navbar />

      <main className="mx-auto max-w-6xl px-5 pt-32 pb-24 sm:px-8 lg:px-12">
        <div className="border-b border-[#1B1A17]/12 pb-8">
          <span className="meta-label text-[#B89550]">LUMORA · YOUR BAG</span>
          <h1 className="font-editorial mt-2 text-4xl font-light sm:text-5xl">
            Shopping Bag
          </h1>
        </div>

        {items.length === 0 ? (
          <div className="py-24 text-center">
            <span className="meta-label text-[#B89550]">
              YOUR BAG IS WAITING
            </span>
            <p className="font-editorial mt-3 text-3xl font-light">
              Your LUMORA ritual starts here.
            </p>
            <Link
              href="/shop"
              className="mt-8 inline-block bg-[#1B1A17] px-8 py-4 text-xs font-medium tracking-[0.2em] text-[#F8F5EF] uppercase transition-colors hover:bg-[#2F2C27]"
            >
              EXPLORE PRODUCTS
            </Link>
          </div>
        ) : (
          <div className="mt-10 grid grid-cols-1 gap-12 lg:grid-cols-12">
            <ul className="divide-y divide-[#1B1A17]/12 lg:col-span-8">
              {items.map(({ product, quantity }) => (
                <li
                  key={product.id}
                  className="flex flex-col gap-5 py-6 sm:flex-row sm:items-center"
                >
                  <Link
                    href={`/product/${product.slug}`}
                    className="h-32 w-28 shrink-0 border border-[#1B1A17]/10"
                  >
                    <ProductVisual product={product} className="h-full w-full" />
                  </Link>

                  <div className="flex flex-1 flex-col justify-between gap-4 sm:flex-row sm:items-center">
                    <div>
                      <span className="meta-label text-[#B89550]">
                        {product.category}
                      </span>
                      <Link
                        href={`/product/${product.slug}`}
                        className="font-editorial mt-1 block text-2xl font-light hover:text-[#B89550]"
                      >
                        {product.name}
                      </Link>
                      <span className="meta-label mt-1 block text-[#5C574F]">
                        {product.size}
                      </span>
                    </div>

                    <div className="flex items-center gap-6">
                      <div className="inline-flex items-center border border-[#1B1A17]/20">
                        <button
                          type="button"
                          onClick={() => updateCartQty(product.id, -1)}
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
                          onClick={() => updateCartQty(product.id, 1)}
                          aria-label="Increase quantity"
                          className="flex h-9 w-9 items-center justify-center hover:bg-[#1B1A17]/5"
                        >
                          <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                        </button>
                      </div>

                      <span className="w-24 text-right font-editorial text-xl tabular-nums">
                        ₹{(product.price * quantity).toLocaleString("en-IN")}
                      </span>

                      <button
                        type="button"
                        onClick={() => removeFromCart(product.id)}
                        aria-label={`Remove ${product.name}`}
                        className="p-1.5 text-[#5C574F] hover:text-[#1B1A17]"
                      >
                        <Trash2 className="h-4 w-4" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                </li>
              ))}
            </ul>

            <aside className="lg:col-span-4">
              <div className="border border-[#1B1A17]/12 bg-[#F1ECE1]/70 p-7">
                <h2 className="font-editorial text-2xl font-light">
                  Order Summary
                </h2>
                <div className="mt-6 space-y-3 border-b border-[#1B1A17]/12 pb-5 text-sm">
                  <div className="flex justify-between">
                    <span className="text-[#5C574F]">Subtotal</span>
                    <span className="tabular-nums">
                      ₹{cartSubtotal.toLocaleString("en-IN")}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#5C574F]">Express Shipping</span>
                    <span className="meta-label text-[#4E5D4E]">FREE</span>
                  </div>
                </div>
                <div className="mt-5 flex items-baseline justify-between">
                  <span className="meta-label text-[#5C574F]">TOTAL</span>
                  <span className="font-editorial text-3xl tabular-nums">
                    ₹{cartSubtotal.toLocaleString("en-IN")}
                  </span>
                </div>

                <Link
                  href="/checkout"
                  className="mt-7 block w-full bg-[#1B1A17] py-4 text-center text-xs font-medium tracking-[0.2em] text-[#F8F5EF] uppercase transition-colors hover:bg-[#2F2C27]"
                >
                  Checkout
                </Link>

                <Link
                  href="/shop"
                  className="editorial-link meta-label mx-auto mt-4 block w-fit text-[#5C574F] hover:text-[#1B1A17]"
                >
                  Continue Shopping
                </Link>
              </div>
            </aside>
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
}
