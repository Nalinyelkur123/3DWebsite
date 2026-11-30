"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Menu, Search, ShoppingBag, User, X } from "lucide-react";
import { ensureGsapRegistered } from "@/lib/gsap";
import { useStore } from "@/context/StoreContext";
import { CATALOG_PRODUCTS } from "@/data/catalog";

interface NavbarProps {
  onNavigate?: (sectionId: string) => void;
  darkBackground?: boolean;
}

export function Navbar({
  onNavigate,
  darkBackground = false,
}: NavbarProps) {
  const pathname = usePathname();
  const router = useRouter();
  const { cartCount, setCartOpen, bagButtonRef, user } = useStore();

  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const mobileMenuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!mobileMenuOpen || !mobileMenuRef.current) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const gsap = ensureGsapRegistered();
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".mobile-nav-item",
        { x: 18, opacity: 0 },
        {
          x: 0,
          opacity: 1,
          duration: 0.42,
          stagger: 0.05,
          ease: "power3.out",
          clearProps: "transform",
        }
      );
    }, mobileMenuRef);
    return () => ctx.revert();
  }, [mobileMenuOpen]);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (!mobileMenuOpen && !searchOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMobileMenuOpen(false);
        setSearchOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [mobileMenuOpen, searchOpen]);

  const handleSectionLink = (
    e: React.MouseEvent<HTMLAnchorElement>,
    sectionId: string
  ) => {
    setMobileMenuOpen(false);
    if (pathname === "/") {
      e.preventDefault();
      if (onNavigate) {
        onNavigate(sectionId);
      } else {
        document
          .getElementById(sectionId)
          ?.scrollIntoView({ behavior: "smooth" });
      }
      window.history.replaceState(null, "", `/#${sectionId}`);
    } else {
      e.preventDefault();
      router.push(`/#${sectionId}`);
    }
  };

  const filteredProducts = CATALOG_PRODUCTS.filter((p) => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return true;
    return (
      p.name.toLowerCase().includes(q) ||
      p.category.toLowerCase().includes(q) ||
      p.tagline.toLowerCase().includes(q)
    );
  });

  const surfaceClass = darkBackground
    ? "bg-[#151412]/85 text-[#F8F5EF] border-[#F8F5EF]/10"
    : scrolled || pathname !== "/"
      ? "bg-[#F8F5EF]/92 text-[#1B1A17] border-[#1B1A17]/10"
      : "bg-transparent text-[#1B1A17] border-transparent";

  return (
    <>
      <header
        className={`fixed top-0 right-0 left-0 z-40 border-b backdrop-blur-md transition-[padding,background-color,color,border-color] duration-300 ${surfaceClass} ${
          scrolled ? "py-3.5" : "py-5"
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 sm:px-8 lg:px-12">
          {/* Left: Brand wordmark */}
          <Link
            href="/"
            className="font-editorial shrink-0 text-xl tracking-[0.28em] uppercase sm:text-2xl"
          >
            LUMORA
          </Link>

          {/* Desktop center links */}
          <nav aria-label="Primary" className="hidden lg:block">
            <ul className="flex items-center gap-7 xl:gap-10">
              <li>
                <Link
                  href="/shop"
                  className="editorial-link meta-label whitespace-nowrap py-1"
                >
                  SHOP
                </Link>
              </li>
              <li>
                <Link
                  href="/product/vitamin-c-brightening-serum"
                  className="editorial-link meta-label whitespace-nowrap py-1"
                >
                  THE SERUM
                </Link>
              </li>
              <li>
                <Link
                  href="/#ingredients"
                  onClick={(e) => handleSectionLink(e, "ingredients")}
                  className="editorial-link meta-label whitespace-nowrap py-1"
                >
                  INGREDIENTS
                </Link>
              </li>
              <li>
                <Link
                  href="/#ritual"
                  onClick={(e) => handleSectionLink(e, "ritual")}
                  className="editorial-link meta-label whitespace-nowrap py-1"
                >
                  RITUAL
                </Link>
              </li>
              <li>
                <Link
                  href="/about"
                  className="editorial-link meta-label whitespace-nowrap py-1"
                >
                  ABOUT
                </Link>
              </li>
            </ul>
          </nav>

          {/* Right actions: Search, Account, Bag, Mobile Menu */}
          <div className="flex shrink-0 items-center gap-1 sm:gap-3">
            <button
              type="button"
              onClick={() => setSearchOpen((prev) => !prev)}
              aria-label="Search LUMORA products"
              aria-expanded={searchOpen}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full transition-colors hover:bg-current/10"
            >
              <Search className="h-4 w-4" aria-hidden="true" />
            </button>

            <Link
              href={user ? "/account" : "/login"}
              aria-label={user ? "Account dashboard" : "Sign in"}
              className="hidden h-10 w-10 items-center justify-center rounded-full transition-colors hover:bg-current/10 sm:inline-flex"
            >
              <User className="h-4 w-4" aria-hidden="true" />
            </Link>

            <button
              ref={bagButtonRef}
              type="button"
              onClick={() => setCartOpen(true)}
              aria-label={`Shopping bag, ${cartCount} item${cartCount === 1 ? "" : "s"}`}
              className="relative inline-flex h-10 items-center gap-2 rounded-full px-2.5 transition-colors hover:bg-current/10"
            >
              <ShoppingBag className="h-4 w-4" aria-hidden="true" />
              <span className="meta-label tabular-nums">{cartCount}</span>
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={mobileMenuOpen}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full transition-colors hover:bg-current/10 lg:hidden"
            >
              <Menu className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Dynamic Product Search Panel */}
        {searchOpen && (
          <div className="border-t border-[#1B1A17]/10 bg-[#F8F5EF] px-5 py-6 text-[#1B1A17] shadow-xl sm:px-8">
            <div className="mx-auto max-w-3xl">
              <div className="flex items-center gap-3 border-b border-[#1B1A17]/20 pb-2.5">
                <Search className="h-4 w-4 text-[#5C574F]" aria-hidden="true" />
                <label htmlFor="lumora-global-search" className="visually-hidden">
                  Search LUMORA products
                </label>
                <input
                  id="lumora-global-search"
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search LUMORA"
                  autoFocus
                  className="w-full bg-transparent text-sm text-[#1B1A17] placeholder:text-[#5C574F]/60 focus:outline-none"
                />
                <button
                  type="button"
                  onClick={() => setSearchOpen(false)}
                  aria-label="Close search"
                  className="p-1 text-[#5C574F] hover:text-[#1B1A17]"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>

              <ul className="mt-4 divide-y divide-[#1B1A17]/10">
                {filteredProducts.length === 0 ? (
                  <li className="py-4 text-sm text-[#5C574F]">
                    No formulations matched &ldquo;{searchQuery}&rdquo;.
                  </li>
                ) : (
                  filteredProducts.map((product) => (
                    <li key={product.id}>
                      <Link
                        href={`/product/${product.slug}`}
                        onClick={() => {
                          setSearchOpen(false);
                          setSearchQuery("");
                        }}
                        className="flex items-center justify-between gap-4 py-3 transition-colors hover:text-[#B89550]"
                      >
                        <div>
                          <span className="font-editorial block text-lg text-[#1B1A17]">
                            {product.name}
                          </span>
                          <span className="meta-label text-[#5C574F]">
                            {product.tagline}
                          </span>
                        </div>
                        <span className="text-sm font-medium tabular-nums text-[#1B1A17]">
                          {product.formattedPrice}
                        </span>
                      </Link>
                    </li>
                  ))
                )}
              </ul>
            </div>
          </div>
        )}
      </header>

      {/* Mobile full-screen navigation overlay */}
      {mobileMenuOpen && (
        <div
          ref={mobileMenuRef}
          className="fixed inset-0 z-50 bg-[#151412] text-[#F8F5EF] lg:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
        >
          <div className="flex h-full flex-col justify-between overflow-y-auto p-6">
            <div className="flex items-center justify-between">
              <span className="font-editorial text-xl tracking-[0.28em] uppercase">
                LUMORA
              </span>
              <button
                type="button"
                onClick={() => setMobileMenuOpen(false)}
                autoFocus
                aria-label="Close navigation menu"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#F8F5EF]/20"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <nav aria-label="Mobile" className="my-8">
              <ul className="flex flex-col gap-4">
                {[
                  { label: "SHOP", href: "/shop" },
                  {
                    label: "THE SERUM",
                    href: "/product/vitamin-c-brightening-serum",
                  },
                  { label: "INGREDIENTS", href: "/#ingredients", section: "ingredients" },
                  { label: "RITUAL", href: "/#ritual", section: "ritual" },
                  { label: "ABOUT", href: "/about" },
                  { label: "ACCOUNT", href: user ? "/account" : "/login" },
                  { label: "CART", href: "/cart" },
                ].map((item, idx) => (
                  <li key={item.label} className="mobile-nav-item">
                    <Link
                      href={item.href}
                      onClick={(e) => {
                        if (item.section) {
                          handleSectionLink(e, item.section);
                        } else {
                          setMobileMenuOpen(false);
                        }
                      }}
                      className="flex items-baseline justify-between border-b border-[#F8F5EF]/10 pb-3.5 text-left"
                    >
                      <span className="font-editorial text-3xl tracking-wide">
                        {item.label}
                      </span>
                      <span className="meta-label text-[#B89550]">
                        0{idx + 1}
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>

            <div className="meta-label text-[#F8F5EF]/60">
              LUMORA · VITAMIN C BRIGHTENING SERUM · 30 ML
            </div>
          </div>
        </div>
      )}
    </>
  );
}
