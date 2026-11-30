"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useStore } from "@/context/StoreContext";
import { Navbar } from "@/components/navbar/Navbar";
import { Footer } from "@/components/footer/Footer";

export default function RegisterPage() {
  const router = useRouter();
  const { loginDemo } = useStore();

  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!firstName.trim() || !lastName.trim()) {
      setError("First name and last name are required.");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError("Please enter a valid email address.");
      return;
    }
    if (password.length < 8) {
      setError("Password must be at least 8 characters long.");
      return;
    }
    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    loginDemo({
      firstName: firstName.trim(),
      lastName: lastName.trim(),
      email: email.trim(),
    });
    router.push("/account");
  };

  return (
    <div className="min-h-screen bg-[#F8F5EF] text-[#1B1A17]">
      <Navbar />

      <main className="mx-auto flex max-w-md flex-col px-5 pt-36 pb-24 sm:px-6">
        <span className="meta-label text-[#B89550]">LUMORA ACCOUNT</span>
        <h1 className="font-editorial mt-2 text-4xl font-light sm:text-5xl">
          Create Account
        </h1>
        <p className="mt-2 text-sm text-[#5C574F]">
          Join LUMORA for streamlined checkout, order tracking, and saved
          rituals.
        </p>

        <form onSubmit={handleSubmit} className="mt-8 space-y-4" noValidate>
          {error && (
            <div
              role="alert"
              className="border border-[#B89550] bg-[#B89550]/10 px-4 py-3 text-sm"
            >
              {error}
            </div>
          )}

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="reg-first" className="meta-label block text-[#5C574F]">
                First Name
              </label>
              <input
                id="reg-first"
                type="text"
                value={firstName}
                onChange={(e) => setFirstName(e.target.value)}
                required
                className="mt-1.5 w-full border border-[#1B1A17]/20 bg-transparent px-3.5 py-2.5 text-sm focus:border-[#1B1A17] focus:outline-none"
              />
            </div>
            <div>
              <label htmlFor="reg-last" className="meta-label block text-[#5C574F]">
                Last Name
              </label>
              <input
                id="reg-last"
                type="text"
                value={lastName}
                onChange={(e) => setLastName(e.target.value)}
                required
                className="mt-1.5 w-full border border-[#1B1A17]/20 bg-transparent px-3.5 py-2.5 text-sm focus:border-[#1B1A17] focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label htmlFor="reg-email" className="meta-label block text-[#5C574F]">
              Email
            </label>
            <input
              id="reg-email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="mt-1.5 w-full border border-[#1B1A17]/20 bg-transparent px-3.5 py-2.5 text-sm focus:border-[#1B1A17] focus:outline-none"
            />
          </div>

          <div>
            <label htmlFor="reg-pw" className="meta-label block text-[#5C574F]">
              Password (min. 8 characters)
            </label>
            <input
              id="reg-pw"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              className="mt-1.5 w-full border border-[#1B1A17]/20 bg-transparent px-3.5 py-2.5 text-sm focus:border-[#1B1A17] focus:outline-none"
            />
          </div>

          <div>
            <label htmlFor="reg-confirm" className="meta-label block text-[#5C574F]">
              Confirm Password
            </label>
            <input
              id="reg-confirm"
              type="password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              required
              className="mt-1.5 w-full border border-[#1B1A17]/20 bg-transparent px-3.5 py-2.5 text-sm focus:border-[#1B1A17] focus:outline-none"
            />
          </div>

          <button
            type="submit"
            className="mt-2 w-full bg-[#1B1A17] py-4 text-xs font-medium tracking-[0.22em] text-[#F8F5EF] uppercase transition-colors hover:bg-[#2F2C27]"
          >
            Create Account
          </button>
        </form>

        <div className="mt-8 border-t border-[#1B1A17]/12 pt-6 text-center text-sm text-[#5C574F]">
          Already have an account?{" "}
          <Link
            href="/login"
            className="editorial-link font-medium text-[#1B1A17]"
          >
            SIGN IN
          </Link>
        </div>
      </main>

      <Footer />
    </div>
  );
}
