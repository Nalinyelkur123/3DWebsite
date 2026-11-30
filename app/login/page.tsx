"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Eye, EyeOff } from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { Navbar } from "@/components/navbar/Navbar";
import { Footer } from "@/components/footer/Footer";

export default function LoginPage() {
  const router = useRouter();
  const { loginDemo } = useStore();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.includes("@") || password.length < 6) {
      setError("Please enter a valid email and a password of at least 6 characters.");
      return;
    }

    const namePart = email.split("@")[0];
    loginDemo({
      firstName: namePart.charAt(0).toUpperCase() + namePart.slice(1),
      lastName: "Member",
      email: email.trim(),
    });
    router.push("/account");
  };

  const handleGoogleDemo = () => {
    loginDemo({
      firstName: "Aanya",
      lastName: "Sharma",
      email: "aanya.sharma@lumora.example",
    });
    router.push("/account");
  };

  return (
    <div className="min-h-screen bg-[#F8F5EF] text-[#1B1A17]">
      <Navbar />

      <main className="mx-auto flex max-w-md flex-col px-5 pt-36 pb-24 sm:px-6">
        <span className="meta-label text-[#B89550]">LUMORA ACCOUNT</span>
        <h1 className="font-editorial mt-2 text-4xl font-light sm:text-5xl">
          Welcome back.
        </h1>
        <p className="mt-2 text-sm text-[#5C574F]">
          Sign in to access your orders, saved addresses, and wishlist.
        </p>

        <form onSubmit={handleSubmit} className="mt-8 space-y-5" noValidate>
          {error && (
            <div
              role="alert"
              className="border border-[#B89550] bg-[#B89550]/10 px-4 py-3 text-sm"
            >
              {error}
            </div>
          )}

          <div>
            <label htmlFor="login-email" className="meta-label block text-[#5C574F]">
              Email
            </label>
            <input
              id="login-email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              placeholder="you@example.com"
              className="mt-1.5 w-full border border-[#1B1A17]/20 bg-transparent px-3.5 py-3 text-sm focus:border-[#1B1A17] focus:outline-none"
            />
          </div>

          <div>
            <label htmlFor="login-password" className="meta-label block text-[#5C574F]">
              Password
            </label>
            <div className="relative mt-1.5">
              <input
                id="login-password"
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="w-full border border-[#1B1A17]/20 bg-transparent px-3.5 py-3 pr-11 text-sm focus:border-[#1B1A17] focus:outline-none"
              />
              <button
                type="button"
                onClick={() => setShowPassword((s) => !s)}
                aria-label={showPassword ? "Hide password" : "Show password"}
                className="absolute top-1/2 right-3 -translate-y-1/2 p-1 text-[#5C574F] hover:text-[#1B1A17]"
              >
                {showPassword ? (
                  <EyeOff className="h-4 w-4" aria-hidden="true" />
                ) : (
                  <Eye className="h-4 w-4" aria-hidden="true" />
                )}
              </button>
            </div>
          </div>

          <div className="flex items-center justify-between text-xs">
            <label className="flex items-center gap-2 text-[#5C574F]">
              <input
                type="checkbox"
                checked={rememberMe}
                onChange={(e) => setRememberMe(e.target.checked)}
                className="accent-[#1B1A17]"
              />
              Remember me
            </label>
            <Link
              href="/forgot-password"
              className="editorial-link text-[#5C574F] hover:text-[#1B1A17]"
            >
              Forgot password?
            </Link>
          </div>

          <button
            type="submit"
            className="w-full bg-[#1B1A17] py-4 text-xs font-medium tracking-[0.22em] text-[#F8F5EF] uppercase transition-colors hover:bg-[#2F2C27]"
          >
            SIGN IN
          </button>

          <button
            type="button"
            onClick={handleGoogleDemo}
            className="w-full border border-[#1B1A17]/25 py-3.5 text-xs font-medium tracking-[0.16em] text-[#1B1A17] uppercase transition-colors hover:border-[#1B1A17]"
          >
            Continue with Google (Demo)
          </button>
        </form>

        <div className="mt-8 border-t border-[#1B1A17]/12 pt-6 text-center text-sm text-[#5C574F]">
          Don&apos;t have an account?{" "}
          <Link
            href="/register"
            className="editorial-link font-medium text-[#1B1A17]"
          >
            CREATE ACCOUNT
          </Link>
        </div>
      </main>

      <Footer />
    </div>
  );
}
