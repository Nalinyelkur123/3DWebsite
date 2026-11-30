"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

interface FooterProps {
  onNavigate?: (sectionId: string) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  const [email, setEmail] = useState("");
  const [newsletterState, setNewsletterState] = useState<
    "idle" | "error" | "subscribed"
  >("idle");

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setNewsletterState("error");
      return;
    }
    setNewsletterState("subscribed");
    setEmail("");
  };

  return (
    <footer className="relative z-20 border-t border-[#F8F5EF]/10 bg-[#151412] py-20 text-[#F8F5EF]">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12">
          {/* Brand + Newsletter */}
          <div className="lg:col-span-5">
            <Link
              href="/"
              className="font-editorial text-3xl tracking-[0.28em] uppercase"
            >
              LUMORA
            </Link>
            <p className="mt-2 text-sm text-[#F8F5EF]/60">Skincare, refined.</p>

            <div className="mt-10 max-w-sm">
              <span className="meta-label text-[#B89550]">
                JOIN THE LUMORA LETTER
              </span>
              <p className="mt-2 text-xs leading-relaxed text-[#F8F5EF]/65">
                Notes on formulation, daily rituals, and early access to new
                editions.
              </p>

              <form onSubmit={handleSubscribe} className="mt-4" noValidate>
                <div className="flex border-b border-[#F8F5EF]/25 pb-2 focus-within:border-[#B89550]">
                  <label htmlFor="footer-newsletter" className="visually-hidden">
                    Email address
                  </label>
                  <input
                    id="footer-newsletter"
                    type="email"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (newsletterState === "error") setNewsletterState("idle");
                    }}
                    placeholder="Email address"
                    className="w-full bg-transparent text-sm text-[#F8F5EF] placeholder:text-[#F8F5EF]/40 focus:outline-none"
                  />
                  <button
                    type="submit"
                    className="meta-label inline-flex shrink-0 items-center gap-1.5 text-[#F8F5EF] hover:text-[#B89550]"
                  >
                    <span>SUBSCRIBE</span>
                    <ArrowRight className="h-3 w-3" aria-hidden="true" />
                  </button>
                </div>

                {newsletterState === "error" && (
                  <p role="alert" className="mt-2 text-xs text-[#E8BA6B]">
                    Please enter a valid email address.
                  </p>
                )}
                {newsletterState === "subscribed" && (
                  <p role="status" className="mt-2 text-xs text-[#E8DEC8]">
                    You&apos;re on the list.
                  </p>
                )}
              </form>
            </div>
          </div>

          {/* 4 Navigation Columns */}
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-4 lg:col-span-7">
            <div>
              <h2 className="meta-label text-[#B89550]">SHOP</h2>
              <ul className="mt-4 space-y-2.5 text-sm text-[#F8F5EF]/75">
                <li>
                  <Link href="/shop" className="hover:text-[#F8F5EF]">
                    All Products
                  </Link>
                </li>
                <li>
                  <Link
                    href="/product/vitamin-c-brightening-serum"
                    className="hover:text-[#F8F5EF]"
                  >
                    Serums
                  </Link>
                </li>
                <li>
                  <Link
                    href="/product/barrier-repair-cream"
                    className="hover:text-[#F8F5EF]"
                  >
                    Moisturizers
                  </Link>
                </li>
                <li>
                  <Link
                    href="/product/daily-glow-cleanser"
                    className="hover:text-[#F8F5EF]"
                  >
                    Cleansers
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h2 className="meta-label text-[#B89550]">LUMORA</h2>
              <ul className="mt-4 space-y-2.5 text-sm text-[#F8F5EF]/75">
                <li>
                  <Link href="/about" className="hover:text-[#F8F5EF]">
                    About
                  </Link>
                </li>
                <li>
                  <Link href="/about" className="hover:text-[#F8F5EF]">
                    Our Philosophy
                  </Link>
                </li>
                <li>
                  <a
                    href="mailto:care@lumora.example"
                    className="hover:text-[#F8F5EF]"
                  >
                    Contact
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h2 className="meta-label text-[#B89550]">SUPPORT</h2>
              <ul className="mt-4 space-y-2.5 text-sm text-[#F8F5EF]/75">
                <li>
                  <Link href="/cart" className="hover:text-[#F8F5EF]">
                    Shipping
                  </Link>
                </li>
                <li>
                  <Link href="/account" className="hover:text-[#F8F5EF]">
                    Returns
                  </Link>
                </li>
                <li>
                  {onNavigate ? (
                    <button
                      type="button"
                      onClick={() => onNavigate("ritual")}
                      className="hover:text-[#F8F5EF]"
                    >
                      FAQ
                    </button>
                  ) : (
                    <Link href="/#ritual" className="hover:text-[#F8F5EF]">
                      FAQ
                    </Link>
                  )}
                </li>
              </ul>
            </div>

            <div>
              <h2 className="meta-label text-[#B89550]">FOLLOW</h2>
              <ul className="mt-4 space-y-2.5 text-sm text-[#F8F5EF]/75">
                <li>
                  <Link href="/about" className="hover:text-[#F8F5EF]">
                    Instagram
                  </Link>
                </li>
                <li>
                  <Link href="/shop" className="hover:text-[#F8F5EF]">
                    Pinterest
                  </Link>
                </li>
                <li>
                  <a
                    href="mailto:care@lumora.example"
                    className="hover:text-[#F8F5EF]"
                  >
                    Email
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-16 flex flex-col justify-between gap-4 border-t border-[#F8F5EF]/10 pt-8 text-xs text-[#F8F5EF]/45 sm:flex-row sm:items-center">
          <p>© 2026 LUMORA Skincare. All rights reserved.</p>
          <div className="flex gap-6">
            <Link href="/about" className="hover:text-[#F8F5EF]/80">
              Privacy
            </Link>
            <Link href="/about" className="hover:text-[#F8F5EF]/80">
              Terms
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
