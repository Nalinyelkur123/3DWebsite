"use client";

import { useState } from "react";
import Link from "next/link";
import { Navbar } from "@/components/navbar/Navbar";
import { Footer } from "@/components/footer/Footer";

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "sent" | "error">("idle");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setStatus("error");
      return;
    }
    setStatus("sent");
  };

  return (
    <div className="min-h-screen bg-[#F8F5EF] text-[#1B1A17]">
      <Navbar />

      <main className="mx-auto flex max-w-md flex-col px-5 pt-36 pb-24 sm:px-6">
        <span className="meta-label text-[#B89550]">ACCOUNT RECOVERY</span>
        <h1 className="font-editorial mt-2 text-4xl font-light sm:text-5xl">
          Reset Password
        </h1>
        <p className="mt-2 text-sm text-[#5C574F]">
          Enter your email address and we will send instructions to reset your
          password.
        </p>

        <form onSubmit={handleSubmit} className="mt-8 space-y-5" noValidate>
          {status === "error" && (
            <div
              role="alert"
              className="border border-[#B89550] bg-[#B89550]/10 px-4 py-3 text-sm"
            >
              Please enter a valid email address.
            </div>
          )}

          {status === "sent" && (
            <div
              role="status"
              className="border border-[#4E5D4E] bg-[#4E5D4E]/10 px-4 py-3 text-sm text-[#1B1A17]"
            >
              Reset instructions have been sent to <strong>{email}</strong> (demo
              mode).
            </div>
          )}

          <div>
            <label htmlFor="fp-email" className="meta-label block text-[#5C574F]">
              Email
            </label>
            <input
              id="fp-email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              placeholder="you@example.com"
              className="mt-1.5 w-full border border-[#1B1A17]/20 bg-transparent px-3.5 py-3 text-sm focus:border-[#1B1A17] focus:outline-none"
            />
          </div>

          <button
            type="submit"
            className="w-full bg-[#1B1A17] py-4 text-xs font-medium tracking-[0.22em] text-[#F8F5EF] uppercase transition-colors hover:bg-[#2F2C27]"
          >
            SEND RESET LINK
          </button>
        </form>

        <div className="mt-8 border-t border-[#1B1A17]/12 pt-6 text-center text-sm text-[#5C574F]">
          <Link
            href="/login"
            className="editorial-link font-medium text-[#1B1A17]"
          >
            Back to Sign In
          </Link>
        </div>
      </main>

      <Footer />
    </div>
  );
}
