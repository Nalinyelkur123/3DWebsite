"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ensureGsapRegistered } from "@/lib/gsap";
import { LUMORA_ASSETS } from "@/lib/lumoraAssets";
import { Navbar } from "@/components/navbar/Navbar";
import { Footer } from "@/components/footer/Footer";

const TIMELINE_STEPS = [
  {
    code: "01 / IDEA",
    title: "The Idea",
    headline: "Skincare stripped of unnecessary noise.",
    body: "LUMORA began with a quiet frustration: too many routines demanded ten steps, harsh actives, and vague promises. We set out to craft fewer, smarter formulations that earn a permanent place on your shelf.",
    accentBg: "bg-[#F8F5EF]",
    detail: "FORMULATION FIRST · NO FILLERS",
    image: LUMORA_ASSETS.front,
    imageAlt: "LUMORA Vitamin C Brightening Serum 30ml bottle",
  },
  {
    code: "02 / FORMULA",
    title: "The Formula",
    headline: "Stabilized potency, balanced for daily comfort.",
    body: "Our flagship Vitamin C Brightening Serum pairs 15% stabilized Vitamin C with multi-weight Hyaluronic Acid, Vitamin E, and Ferulic Acid in a UV-shielded frosted glass vessel.",
    accentBg: "bg-[#F1ECE1]",
    detail: "15% VITAMIN C · HYALURONIC + FERULIC",
    image: LUMORA_ASSETS.formula,
    imageAlt: "LUMORA Vitamin C Brightening Serum formula highlight",
  },
  {
    code: "03 / RITUAL",
    title: "The Ritual",
    headline: "Three minutes that ground the start of your day.",
    body: "Great skincare should never feel like a chore. Cleanse, press two to three drops into skin, and seal with moisturizer and SPF. Consistency over complexity.",
    accentBg: "bg-[#EAE2D3]",
    detail: "AM / PM · EFFORTLESS LAYERING",
    image: LUMORA_ASSETS.droplet,
    imageAlt: "LUMORA Vitamin C Brightening Serum droplet angle",
  },
  {
    code: "04 / LUMORA",
    title: "LUMORA",
    headline: "Modern beauty, clinically grounded.",
    body: "Every bottle is designed to feel tactile, calm, and enduring — from the weight of frosted glass in your hand to the quiet radiance of healthy-looking skin.",
    accentBg: "bg-[#F4EFE4]",
    detail: "30 ML · DESIGNED FOR EVERYDAY RITUAL",
    image: LUMORA_ASSETS.detail,
    imageAlt: "LUMORA Vitamin C Brightening Serum benefits detail",
  },
];

const PRINCIPLES = [
  {
    index: "01",
    title: "INTENTIONAL",
    description: "Every formula begins with purpose.",
    note: "Zero filler ingredients or trend-driven clutter.",
  },
  {
    index: "02",
    title: "TRANSPARENT",
    description: "Simple routines. Clear information.",
    note: "Honest concentrations and straightforward usage.",
  },
  {
    index: "03",
    title: "MODERN",
    description: "Skincare designed for contemporary rituals.",
    note: "Weightless textures built for real mornings.",
  },
];

export default function AboutPage() {
  const [activeStepIdx, setActiveStepIdx] = useState(0);
  const currentStep = TIMELINE_STEPS[activeStepIdx];
  const aboutRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = aboutRef.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }
    const gsap = ensureGsapRegistered();
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".about-hero-stagger",
        { y: 18, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.7,
          stagger: 0.1,
          ease: "power3.out",
          clearProps: "transform",
        }
      );
      gsap.fromTo(
        ".about-hero-image",
        { clipPath: "inset(8% 0 0 0)", scale: 1.07, opacity: 0 },
        {
          clipPath: "inset(0% 0 0 0)",
          scale: 1,
          opacity: 1,
          duration: 0.9,
          ease: "power3.out",
          clearProps: "transform,clipPath",
        }
      );
    }, aboutRef);
    return () => ctx.revert();
  }, []);

  return (
    <div ref={aboutRef} className="min-h-screen bg-[#F8F5EF] text-[#1B1A17]">
      <Navbar />

      <main>
        {/* Editorial Hero */}
        <section className="mx-auto max-w-7xl px-5 pt-32 pb-20 sm:px-8 lg:px-12 lg:pt-40 lg:pb-24">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <div className="about-hero-stagger meta-label mb-5 flex items-center gap-3 text-[#5C574F]">
                <span className="h-px w-8 bg-[#B89550]" aria-hidden="true" />
                <span>ABOUT LUMORA · BRAND PHILOSOPHY</span>
              </div>

              <h1 className="about-hero-stagger font-editorial text-[clamp(3rem,7vw,6.2rem)] leading-[0.94] font-light tracking-[-0.02em]">
                SKINCARE, <br />
                <span className="italic text-[#2D2A24]">WITH INTENTION.</span>
              </h1>

              <p className="about-hero-stagger mt-8 max-w-xl text-base leading-relaxed text-[#5C574F] sm:text-lg">
                LUMORA was created around a simple idea: great skincare should
                feel considered, effective and effortless enough to become part
                of your everyday ritual.
              </p>
            </div>

            <div className="lg:col-span-5">
              <div className="about-hero-image relative flex aspect-[4/5] items-center justify-center overflow-hidden border border-[#1B1A17]/10 bg-[#F1ECE1] p-8">
                <div className="relative h-full w-full">
                  <Image
                    src={LUMORA_ASSETS.angle}
                    alt="LUMORA Vitamin C Brightening Serum studio portrait"
                    fill
                    priority
                    sizes="(max-width: 1023px) 90vw, 420px"
                    className="object-contain drop-shadow-[0_22px_34px_rgba(27,26,23,0.16)]"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Editorial Story Columns */}
        <section className="border-t border-[#1B1A17]/12 py-20 sm:py-28">
          <div className="mx-auto grid max-w-7xl grid-cols-1 gap-14 px-5 sm:px-8 lg:grid-cols-3 lg:px-12">
            <article>
              <span className="meta-label text-[#B89550]">01 · THE IDEA</span>
              <h2 className="font-editorial mt-3 text-3xl font-light">
                Why LUMORA exists.
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-[#5C574F] sm:text-base">
                Modern skincare often confuses complexity with results. We
                created LUMORA to restore calm clarity — focused formulas that
                respect your skin barrier and your time.
              </p>
            </article>

            <article>
              <span className="meta-label text-[#B89550]">02 · THE FORMULA</span>
              <h2 className="font-editorial mt-3 text-3xl font-light">
                Intentional formulations.
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-[#5C574F] sm:text-base">
                Every active is selected for synergy and skin compatibility. Our
                Vitamin C Complex is paired with Hyaluronic Acid, Vitamin E, and
                Ferulic Acid for balanced daily radiance.
              </p>
            </article>

            <article>
              <span className="meta-label text-[#B89550]">03 · THE RITUAL</span>
              <h2 className="font-editorial mt-3 text-3xl font-light">
                A consistent daily ritual.
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-[#5C574F] sm:text-base">
                Real skin transformation is quiet and cumulative. Two to three
                drops each morning build visible brightness without disrupting
                your routine.
              </p>
            </article>
          </div>
        </section>

        {/* Interactive Horizontal Timeline */}
        <section
          className={`border-y border-[#1B1A17]/12 py-20 transition-colors duration-500 sm:py-28 ${currentStep.accentBg}`}
        >
          <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
            <div
              className="flex flex-wrap gap-3 border-b border-[#1B1A17]/12 pb-6 sm:gap-6"
              role="tablist"
              aria-label="LUMORA story timeline"
            >
              {TIMELINE_STEPS.map((step, idx) => {
                const active = idx === activeStepIdx;
                return (
                  <button
                    key={step.code}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setActiveStepIdx(idx)}
                    onMouseEnter={() => setActiveStepIdx(idx)}
                    className={`meta-label px-4 py-2.5 transition-all duration-300 ${
                      active
                        ? "bg-[#1B1A17] text-[#F8F5EF]"
                        : "text-[#5C574F] hover:text-[#1B1A17]"
                    }`}
                  >
                    {step.code}
                  </button>
                );
              })}
            </div>

            <div className="mt-12 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
              <div key={currentStep.code} className="lumora-fade-up lg:col-span-7">
                <span className="meta-label text-[#B89550]">
                  {currentStep.detail}
                </span>
                <h2 className="font-editorial mt-4 text-4xl leading-[1.05] font-light sm:text-5xl">
                  {currentStep.headline}
                </h2>
                <p className="mt-5 max-w-xl text-base leading-relaxed text-[#5C574F]">
                  {currentStep.body}
                </p>
              </div>

              <div className="relative flex aspect-[4/5] items-center justify-center overflow-hidden border border-[#1B1A17]/12 bg-[#F8F5EF]/80 p-8 lg:col-span-5">
                <div className="relative h-full w-full">
                  <Image
                    key={currentStep.code}
                    src={currentStep.image}
                    alt={currentStep.imageAlt}
                    fill
                    sizes="(max-width: 1023px) 90vw, 420px"
                    className="object-contain drop-shadow-[0_18px_30px_rgba(27,26,23,0.14)] transition-opacity duration-300"
                  />
                </div>
                <span className="meta-label absolute bottom-4 left-5 text-[#5C574F]">
                  0{activeStepIdx + 1} · {currentStep.title}
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* Three Brand Principles */}
        <section className="mx-auto max-w-7xl px-5 py-24 sm:px-8 lg:px-12">
          <div className="mb-12">
            <span className="meta-label text-[#5C574F]">OUR PRINCIPLES</span>
          </div>

          <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
            {PRINCIPLES.map((item) => (
              <article
                key={item.title}
                className="group border border-[#1B1A17]/12 bg-[#F8F5EF] p-8 transition-all duration-300 hover:border-[#B89550] hover:bg-[#F1ECE1]/60"
              >
                <span className="meta-label text-[#B89550]">{item.index}</span>
                <h3 className="font-editorial mt-5 text-3xl font-light tracking-wide transition-transform duration-300 group-hover:translate-x-1">
                  {item.title}
                </h3>
                <p className="mt-3 text-base text-[#1B1A17]">
                  {item.description}
                </p>
                <p className="mt-2 text-sm text-[#5C574F]">{item.note}</p>
              </article>
            ))}
          </div>
        </section>

        {/* Final CTA */}
        <section className="border-t border-[#1B1A17]/12 bg-[#151412] py-24 text-center text-[#F8F5EF] sm:py-32">
          <div className="mx-auto max-w-3xl px-5">
            <span className="meta-label text-[#B89550]">THE FLAGSHIP</span>
            <h2 className="font-editorial mt-5 text-4xl leading-[0.98] font-light sm:text-6xl">
              A BETTER RITUAL <br />
              <span className="italic text-[#E8DEC8]">STARTS HERE.</span>
            </h2>
            <Link
              href="/product/vitamin-c-brightening-serum"
              className="group mt-10 inline-flex items-center gap-3 bg-[#F8F5EF] px-8 py-4 text-xs font-medium tracking-[0.2em] text-[#1B1A17] uppercase transition-colors hover:bg-[#E8DEC8]"
            >
              <span>EXPLORE THE SERUM</span>
              <ArrowRight
                className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
