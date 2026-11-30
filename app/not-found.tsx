import Link from "next/link";
import { Navbar } from "@/components/navbar/Navbar";
import { Footer } from "@/components/footer/Footer";

export default function NotFoundPage() {
  return (
    <div className="min-h-screen bg-[#F8F5EF] text-[#1B1A17]">
      <Navbar />
      <main className="mx-auto flex max-w-2xl flex-col items-center px-5 pt-40 pb-28 text-center">
        <span className="meta-label text-[#B89550]">404 · PAGE NOT FOUND</span>
        <h1 className="font-editorial mt-3 text-5xl font-light">
          This page could not be found.
        </h1>
        <p className="mt-4 max-w-md text-sm leading-relaxed text-[#5C574F]">
          The formulation or page you requested is unavailable. Return to the
          LUMORA storefront to continue your ritual.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <Link
            href="/"
            className="bg-[#1B1A17] px-7 py-3.5 text-xs font-medium tracking-[0.2em] text-[#F8F5EF] uppercase transition-colors hover:bg-[#2F2C27]"
          >
            Return Home
          </Link>
          <Link
            href="/shop"
            className="border border-[#1B1A17]/25 px-7 py-3.5 text-xs font-medium tracking-[0.2em] text-[#1B1A17] uppercase transition-colors hover:border-[#1B1A17]"
          >
            Explore Shop
          </Link>
        </div>
      </main>
      <Footer />
    </div>
  );
}
