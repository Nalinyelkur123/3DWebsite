"use client";

import { Suspense, useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { ArrowLeft, Eye, EyeOff, Loader2 } from "lucide-react";
import { ensureGsapRegistered } from "@/lib/gsap";
import { LUMORA_ASSETS } from "@/lib/lumoraAssets";
import { useStore } from "@/context/StoreContext";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function LoginFormContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { user, loginDemo } = useStore();

  const rawRedirect = searchParams.get("redirect");
  const destination =
    rawRedirect && rawRedirect.startsWith("/") && !rawRedirect.startsWith("//")
      ? rawRedirect
      : "/account";

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);
  const [touched, setTouched] = useState<{ email?: boolean; password?: boolean }>(
    {}
  );
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);

  const pageRef = useRef<HTMLDivElement>(null);

  // Redirect already authenticated users cleanly
  useEffect(() => {
    if (user) {
      router.replace(destination);
    }
  }, [user, destination, router]);

  // Subtle entrance animation (no homepage ScrollTrigger or Lenis)
  useEffect(() => {
    const el = pageRef.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }
    const gsap = ensureGsapRegistered();
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".login-reveal",
        { y: 14, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.55,
          stagger: 0.08,
          ease: "power3.out",
          clearProps: "transform",
        }
      );
    }, pageRef);

    return () => ctx.revert();
  }, []);

  const showEmailError = Boolean(touched.email || submitted);
  const emailError = !showEmailError
    ? null
    : !email.trim()
      ? "Email is required."
      : !EMAIL_REGEX.test(email.trim())
        ? "Please enter a valid email address."
        : null;

  const showPasswordError = Boolean(touched.password || submitted);
  const passwordError = !showPasswordError
    ? null
    : !password
      ? "Password is required."
      : password.length < 6
        ? "Password must be at least 6 characters."
        : null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isSubmitting) return;

    setSubmitted(true);
    setFormError(null);

    const trimmedEmail = email.trim();
    if (!trimmedEmail || !EMAIL_REGEX.test(trimmedEmail) || password.length < 6) {
      return;
    }

    setIsSubmitting(true);
    try {
      await new Promise((resolve) => setTimeout(resolve, 420));
      const namePart = trimmedEmail.split("@")[0] || "Member";
      const cleanName = namePart.replace(/[^a-zA-Z]/g, "") || "Member";
      loginDemo(
        {
          firstName: cleanName.charAt(0).toUpperCase() + cleanName.slice(1),
          lastName: "Member",
          email: trimmedEmail,
        },
        rememberMe
      );
      router.push(destination);
    } catch {
      setFormError(
        "Something went wrong. Please check your connection and try again."
      );
      setIsSubmitting(false);
    }
  };

  if (user) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#F8F5EF] px-5 text-sm text-[#5C574F]">
        Redirecting to your LUMORA account...
      </div>
    );
  }

  return (
    <div
      ref={pageRef}
      className="min-h-screen bg-[#F8F5EF] text-[#1B1A17] lg:grid lg:grid-cols-12"
    >
      {/* Left Editorial Brand Column (Desktop) */}
      <aside className="hidden flex-col justify-between border-r border-[#1B1A17]/10 bg-[#F1ECE1] p-12 lg:col-span-6 lg:flex xl:p-16">
        <div className="login-reveal flex items-center justify-between">
          <Link
            href="/"
            className="font-editorial text-2xl tracking-[0.28em] uppercase"
          >
            LUMORA
          </Link>
          <Link
            href="/"
            className="editorial-link meta-label text-[#5C574F] hover:text-[#1B1A17]"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Back to store</span>
          </Link>
        </div>

        <div className="login-reveal relative my-auto flex flex-col items-center py-8">
          <div className="relative h-[340px] w-[240px] xl:h-[380px] xl:w-[270px]">
            <div
              className="pointer-events-none absolute inset-6 rounded-full bg-[#D9822B]/15 blur-3xl"
              aria-hidden="true"
            />
            <Image
              src={LUMORA_ASSETS.angle}
              alt="LUMORA Vitamin C Brightening Serum 30ml"
              fill
              priority
              sizes="280px"
              className="object-contain drop-shadow-[0_24px_34px_rgba(27,26,23,0.16)]"
            />
          </div>

          <div className="mt-8 max-w-md text-center">
            <span className="meta-label text-[#B89550]">
              MEMBER RITUAL · 30 ML
            </span>
            <h2 className="font-editorial mt-3 text-4xl leading-[1.02] font-light xl:text-5xl">
              YOUR RITUAL, <br />
              <span className="italic">CONTINUES.</span>
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[#5C574F]">
              Sign in to access your LUMORA account, orders, saved products and
              skincare ritual.
            </p>
          </div>
        </div>

        <div className="login-reveal flex items-center justify-between border-t border-[#1B1A17]/10 pt-6 text-xs text-[#5C574F]">
          <span className="meta-label">VITAMIN C BRIGHTENING SERUM</span>
          <span>LUMORA LAB</span>
        </div>
      </aside>

      {/* Right Authentication Panel */}
      <main className="flex min-h-screen flex-col justify-between px-5 py-7 sm:px-8 lg:col-span-6 lg:justify-center lg:px-14">
        {/* Mobile Minimal Header */}
        <div className="flex items-center justify-between lg:hidden">
          <Link
            href="/"
            className="font-editorial text-xl tracking-[0.28em] uppercase"
          >
            LUMORA
          </Link>
          <Link
            href="/"
            className="editorial-link meta-label text-[#5C574F] hover:text-[#1B1A17]"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Back to store</span>
          </Link>
        </div>

        <div className="mx-auto my-auto w-full max-w-[430px] py-10 lg:py-0">
          {/* Compact Mobile Product Visual */}
          <div className="login-reveal mb-7 flex items-center gap-4 border border-[#1B1A17]/10 bg-[#F1ECE1]/70 p-3.5 lg:hidden">
            <div className="relative h-16 w-12 shrink-0">
              <Image
                src={LUMORA_ASSETS.front}
                alt="LUMORA Vitamin C Brightening Serum"
                fill
                sizes="48px"
                className="object-contain"
              />
            </div>
            <div>
              <span className="meta-label text-[#B89550]">LUMORA RITUAL</span>
              <p className="font-editorial text-lg leading-tight">
                Your ritual, continues.
              </p>
            </div>
          </div>

          <div className="login-reveal">
            <span className="meta-label text-[#B89550]">ACCOUNT ACCESS</span>
            <h1 className="font-editorial mt-2 text-4xl font-light tracking-tight sm:text-5xl">
              Welcome back.
            </h1>
            <p className="mt-2.5 text-sm text-[#5C574F]">
              Sign in to continue your LUMORA ritual.
            </p>
          </div>

          <form
            onSubmit={handleSubmit}
            className="login-reveal mt-8 space-y-5"
            noValidate
          >
            {formError && (
              <div
                role="alert"
                className="border border-[#B89550] bg-[#B89550]/10 px-4 py-3 text-sm text-[#1B1A17]"
              >
                {formError}
              </div>
            )}

            <div>
              <label
                htmlFor="login-email"
                className="meta-label block text-[#5C574F]"
              >
                Email address
              </label>
              <input
                id="login-email"
                name="email"
                type="email"
                autoComplete="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (formError) setFormError(null);
                }}
                onBlur={() => setTouched((t) => ({ ...t, email: true }))}
                aria-invalid={Boolean(emailError)}
                aria-describedby={emailError ? "login-email-error" : undefined}
                placeholder="Enter your email address"
                required
                className={`mt-2 w-full border bg-transparent px-4 py-3.5 text-sm text-[#1B1A17] placeholder:text-[#5C574F]/55 transition-colors focus:outline-none ${
                  emailError
                    ? "border-[#9C651C]"
                    : "border-[#1B1A17]/20 focus:border-[#1B1A17]"
                }`}
              />
              {emailError && (
                <p
                  id="login-email-error"
                  role="alert"
                  className="mt-1.5 text-xs text-[#9C651C]"
                >
                  {emailError}
                </p>
              )}
            </div>

            <div>
              <div className="flex items-center justify-between">
                <label
                  htmlFor="login-password"
                  className="meta-label block text-[#5C574F]"
                >
                  Password
                </label>
                <Link
                  href="/forgot-password"
                  className="editorial-link text-xs text-[#5C574F] hover:text-[#1B1A17]"
                >
                  Forgot password?
                </Link>
              </div>

              <div className="relative mt-2">
                <input
                  id="login-password"
                  name="password"
                  type={showPassword ? "text" : "password"}
                  autoComplete="current-password"
                  value={password}
                  onChange={(e) => {
                    setPassword(e.target.value);
                    if (formError) setFormError(null);
                  }}
                  onBlur={() => setTouched((t) => ({ ...t, password: true }))}
                  aria-invalid={Boolean(passwordError)}
                  aria-describedby={
                    passwordError ? "login-password-error" : undefined
                  }
                  placeholder="Enter your password"
                  required
                  className={`w-full border bg-transparent px-4 py-3.5 pr-12 text-sm text-[#1B1A17] placeholder:text-[#5C574F]/55 transition-colors focus:outline-none ${
                    passwordError
                      ? "border-[#9C651C]"
                      : "border-[#1B1A17]/20 focus:border-[#1B1A17]"
                  }`}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((s) => !s)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  aria-pressed={showPassword}
                  className="absolute top-1/2 right-3 -translate-y-1/2 p-1.5 text-[#5C574F] transition-colors hover:text-[#1B1A17]"
                >
                  {showPassword ? (
                    <EyeOff className="h-4 w-4" aria-hidden="true" />
                  ) : (
                    <Eye className="h-4 w-4" aria-hidden="true" />
                  )}
                </button>
              </div>
              {passwordError && (
                <p
                  id="login-password-error"
                  role="alert"
                  className="mt-1.5 text-xs text-[#9C651C]"
                >
                  {passwordError}
                </p>
              )}
            </div>

            <div className="flex items-center justify-between pt-1">
              <label className="inline-flex cursor-pointer items-center gap-2.5 text-xs text-[#5C574F] select-none">
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  className="h-4 w-4 accent-[#1B1A17]"
                />
                <span>Remember me</span>
              </label>
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="flex min-h-[48px] w-full items-center justify-center gap-2.5 bg-[#1B1A17] py-4 text-xs font-medium tracking-[0.22em] text-[#F8F5EF] uppercase transition-colors hover:bg-[#2F2C27] disabled:cursor-not-allowed disabled:opacity-70"
            >
              {isSubmitting ? (
                <>
                  <Loader2
                    className="h-4 w-4 animate-spin"
                    aria-hidden="true"
                  />
                  <span>SIGNING IN...</span>
                </>
              ) : (
                <span>SIGN IN</span>
              )}
            </button>
          </form>

          <div className="login-reveal mt-8 border-t border-[#1B1A17]/12 pt-6 text-center text-sm text-[#5C574F]">
            <span>New to LUMORA? </span>
            <Link
              href="/register"
              className="editorial-link font-medium text-[#1B1A17]"
            >
              Create an account
            </Link>
          </div>
        </div>

        {/* Mobile bottom note */}
        <div className="text-center text-xs text-[#5C574F]/70 lg:hidden">
          © 2026 LUMORA Skincare
        </div>
      </main>
    </div>
  );
}

export default function LoginPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-[#F8F5EF] px-5 pt-32 text-center text-sm text-[#5C574F]">
          Loading sign in...
        </div>
      }
    >
      <LoginFormContent />
    </Suspense>
  );
}
