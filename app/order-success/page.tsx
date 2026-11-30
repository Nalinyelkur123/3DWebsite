"use client";

import { Suspense, useEffect, useRef } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Check } from "lucide-react";
import { ensureGsapRegistered } from "@/lib/gsap";
import { Navbar } from "@/components/navbar/Navbar";
import { Footer } from "@/components/footer/Footer";

function OrderSuccessContent() {
  const searchParams = useSearchParams();
  const orderId = searchParams.get("orderId") ?? "LUM-2026-8412";
  const badgeRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (
      badgeRef.current &&
      !window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      const gsap = ensureGsapRegistered();
      gsap.fromTo(
        badgeRef.current,
        { scale: 0.7, opacity: 0 },
        { scale: 1, opacity: 1, duration: 0.6, ease: "back.out(1.7)" }
      );
    }
  }, []);

  return (
    <main className="mx-auto flex max-w-2xl flex-col items-center px-5 pt-36 pb-28 text-center sm:px-8">
      <div
        ref={badgeRef}
        className="flex h-16 w-16 items-center justify-center rounded-full border border-[#4E5D4E]/30 bg-[#4E5D4E]/10 text-[#4E5D4E]"
      >
        <Check className="h-7 w-7" aria-hidden="true" />
      </div>

      <span className="meta-label mt-7 text-[#B89550]">ORDER CONFIRMED</span>

      <h1 className="font-editorial mt-3 text-4xl font-light sm:text-5xl">
        Thank you for choosing LUMORA.
      </h1>

      <p className="mt-4 max-w-md text-sm leading-relaxed text-[#5C574F]">
        Your formulation is being prepared at LUMORA Lab. A confirmation note
        and tracking details are available in your account.
      </p>

      <div className="mt-9 w-full max-w-md divide-y divide-[#1B1A17]/12 border border-[#1B1A17]/12 bg-[#F1ECE1]/60 px-6 py-2 text-left text-sm">
        <div className="flex justify-between py-3.5">
          <span className="meta-label text-[#5C574F]">ORDER ID</span>
          <span className="font-medium tabular-nums">{orderId}</span>
        </div>
        <div className="flex justify-between py-3.5">
          <span className="meta-label text-[#5C574F]">ESTIMATED DELIVERY</span>
          <span>2–4 Business Days</span>
        </div>
      </div>

      <div className="mt-9 flex flex-wrap justify-center gap-4">
        <Link
          href="/shop"
          className="bg-[#1B1A17] px-8 py-4 text-xs font-medium tracking-[0.2em] text-[#F8F5EF] uppercase transition-colors hover:bg-[#2F2C27]"
        >
          CONTINUE SHOPPING
        </Link>
        <Link
          href="/account"
          className="border border-[#1B1A17]/25 px-7 py-4 text-xs font-medium tracking-[0.2em] text-[#1B1A17] uppercase transition-colors hover:border-[#1B1A17]"
        >
          VIEW ORDERS
        </Link>
      </div>
    </main>
  );
}

export default function OrderSuccessPage() {
  return (
    <div className="min-h-screen bg-[#F8F5EF] text-[#1B1A17]">
      <Navbar />
      <Suspense
        fallback={
          <main className="mx-auto max-w-2xl px-5 pt-40 pb-28 text-center text-sm text-[#5C574F]">
            Loading confirmation...
          </main>
        }
      >
        <OrderSuccessContent />
      </Suspense>
      <Footer />
    </div>
  );
}
