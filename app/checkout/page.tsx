"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Lock } from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { getProductById } from "@/data/catalog";
import { Navbar } from "@/components/navbar/Navbar";
import { Footer } from "@/components/footer/Footer";

export default function CheckoutPage() {
  const router = useRouter();
  const { cart, cartSubtotal, user, placeDemoOrder } = useStore();

  const [email, setEmail] = useState(user?.email ?? "");
  const [phone, setPhone] = useState("");
  const [fullName, setFullName] = useState(
    user ? `${user.firstName} ${user.lastName}`.trim() : ""
  );
  const [address, setAddress] = useState("");
  const [city, setCity] = useState("");
  const [stateName, setStateName] = useState("");
  const [pincode, setPincode] = useState("");
  const [paymentMethod, setPaymentMethod] = useState<"card" | "upi" | "cod">(
    "upi"
  );
  const [touched, setTouched] = useState<Record<string, boolean>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const emailError =
    touched.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())
      ? "Enter a valid email address."
      : null;
  const phoneError =
    touched.phone && !/^\d{10,12}$/.test(phone.trim())
      ? "Enter a 10–12 digit phone number (numbers only)."
      : null;
  const pincodeError =
    touched.pincode && !/^\d{5,6}$/.test(pincode.trim())
      ? "Enter a valid 5–6 digit pincode."
      : null;

  const items = cart
    .map((entry) => {
      const product = getProductById(entry.productId);
      return product ? { product, quantity: entry.quantity } : null;
    })
    .filter((x): x is NonNullable<typeof x> => x !== null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (isSubmitting) return;
    setTouched({ email: true, phone: true, pincode: true });
    if (items.length === 0) {
      setError("Your bag is empty.");
      return;
    }
    if (
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim()) ||
      !/^\d{10,12}$/.test(phone.trim()) ||
      !fullName.trim() ||
      !address.trim() ||
      !city.trim() ||
      !stateName.trim() ||
      !/^\d{5,6}$/.test(pincode.trim())
    ) {
      setError("Please review the highlighted contact and delivery fields.");
      return;
    }

    setIsSubmitting(true);
    const order = placeDemoOrder(city.trim());
    router.push(`/order-success?orderId=${encodeURIComponent(order.id)}`);
  };

  return (
    <div className="min-h-screen bg-[#F8F5EF] text-[#1B1A17]">
      <Navbar />

      <main className="mx-auto max-w-6xl px-5 pt-32 pb-24 sm:px-8 lg:px-12">
        <div className="border-b border-[#1B1A17]/12 pb-8">
          <span className="meta-label text-[#B89550]">
            LUMORA · SECURE CHECKOUT
          </span>
          <h1 className="font-editorial mt-2 text-4xl font-light sm:text-5xl">
            Checkout
          </h1>
        </div>

        {items.length === 0 ? (
          <div className="py-20 text-center">
            <p className="font-editorial text-3xl font-light">
              No items in your bag to check out.
            </p>
            <Link
              href="/shop"
              className="mt-7 inline-block bg-[#1B1A17] px-7 py-3.5 text-xs tracking-[0.2em] text-[#F8F5EF] uppercase"
            >
              Shop Formulations
            </Link>
          </div>
        ) : (
          <form
            onSubmit={handleSubmit}
            className="mt-10 grid grid-cols-1 gap-12 lg:grid-cols-12"
            noValidate
          >
            {/* Left Form */}
            <div className="space-y-10 lg:col-span-7">
              {error && (
                <div
                  role="alert"
                  className="border border-[#B89550] bg-[#B89550]/10 px-4 py-3 text-sm text-[#1B1A17]"
                >
                  {error}
                </div>
              )}

              <section aria-labelledby="checkout-contact">
                <h2
                  id="checkout-contact"
                  className="font-editorial text-2xl font-light"
                >
                  01. Contact
                </h2>
                <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="co-email" className="meta-label block text-[#5C574F]">
                      Email
                    </label>
                    <input
                      id="co-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      onBlur={() => setTouched((t) => ({ ...t, email: true }))}
                      required
                      placeholder="you@example.com"
                      className="mt-1.5 w-full border border-[#1B1A17]/20 bg-transparent px-3.5 py-2.5 text-sm focus:border-[#1B1A17] focus:outline-none"
                    />
                    {emailError && (
                      <p className="mt-1 text-xs text-[#9C651C]">{emailError}</p>
                    )}
                  </div>
                  <div>
                    <label htmlFor="co-phone" className="meta-label block text-[#5C574F]">
                      Phone
                    </label>
                    <input
                      id="co-phone"
                      type="tel"
                      inputMode="numeric"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value.replace(/\D/g, ""))}
                      onBlur={() => setTouched((t) => ({ ...t, phone: true }))}
                      required
                      placeholder="9876543210"
                      className="mt-1.5 w-full border border-[#1B1A17]/20 bg-transparent px-3.5 py-2.5 text-sm focus:border-[#1B1A17] focus:outline-none"
                    />
                    {phoneError && (
                      <p className="mt-1 text-xs text-[#9C651C]">{phoneError}</p>
                    )}
                  </div>
                </div>
              </section>

              <section aria-labelledby="checkout-delivery">
                <h2
                  id="checkout-delivery"
                  className="font-editorial text-2xl font-light"
                >
                  02. Delivery
                </h2>
                <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div className="sm:col-span-2">
                    <label htmlFor="co-name" className="meta-label block text-[#5C574F]">
                      Full Name
                    </label>
                    <input
                      id="co-name"
                      type="text"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      required
                      className="mt-1.5 w-full border border-[#1B1A17]/20 bg-transparent px-3.5 py-2.5 text-sm focus:border-[#1B1A17] focus:outline-none"
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label htmlFor="co-addr" className="meta-label block text-[#5C574F]">
                      Address
                    </label>
                    <input
                      id="co-addr"
                      type="text"
                      value={address}
                      onChange={(e) => setAddress(e.target.value)}
                      required
                      className="mt-1.5 w-full border border-[#1B1A17]/20 bg-transparent px-3.5 py-2.5 text-sm focus:border-[#1B1A17] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label htmlFor="co-city" className="meta-label block text-[#5C574F]">
                      City
                    </label>
                    <input
                      id="co-city"
                      type="text"
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                      required
                      className="mt-1.5 w-full border border-[#1B1A17]/20 bg-transparent px-3.5 py-2.5 text-sm focus:border-[#1B1A17] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label htmlFor="co-state" className="meta-label block text-[#5C574F]">
                      State
                    </label>
                    <input
                      id="co-state"
                      type="text"
                      value={stateName}
                      onChange={(e) => setStateName(e.target.value)}
                      required
                      className="mt-1.5 w-full border border-[#1B1A17]/20 bg-transparent px-3.5 py-2.5 text-sm focus:border-[#1B1A17] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label htmlFor="co-pin" className="meta-label block text-[#5C574F]">
                      Pincode
                    </label>
                    <input
                      id="co-pin"
                      type="text"
                      inputMode="numeric"
                      value={pincode}
                      onChange={(e) => setPincode(e.target.value.replace(/\D/g, ""))}
                      onBlur={() => setTouched((t) => ({ ...t, pincode: true }))}
                      required
                      className="mt-1.5 w-full border border-[#1B1A17]/20 bg-transparent px-3.5 py-2.5 text-sm focus:border-[#1B1A17] focus:outline-none"
                    />
                    {pincodeError && (
                      <p className="mt-1 text-xs text-[#9C651C]">{pincodeError}</p>
                    )}
                  </div>
                </div>
              </section>

              <section aria-labelledby="checkout-payment">
                <h2
                  id="checkout-payment"
                  className="font-editorial text-2xl font-light"
                >
                  03. Payment
                </h2>
                <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-3">
                  {[
                    { id: "upi", label: "UPI / QR" },
                    { id: "card", label: "Credit / Debit Card" },
                    { id: "cod", label: "Cash on Delivery" },
                  ].map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() =>
                        setPaymentMethod(opt.id as "card" | "upi" | "cod")
                      }
                      className={`meta-label border px-4 py-3.5 text-center transition-colors ${
                        paymentMethod === opt.id
                          ? "border-[#1B1A17] bg-[#1B1A17] text-[#F8F5EF]"
                          : "border-[#1B1A17]/20 text-[#1B1A17] hover:border-[#B89550]"
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
                <p className="mt-3 flex items-center gap-2 text-xs text-[#5C574F]">
                  <Lock className="h-3.5 w-3.5 text-[#B89550]" aria-hidden="true" />
                  Simulated D2C checkout — no real payment is processed.
                </p>
              </section>
            </div>

            {/* Right Summary */}
            <aside className="lg:col-span-5">
              <div className="border border-[#1B1A17]/12 bg-[#F1ECE1]/70 p-7">
                <h2 className="font-editorial text-2xl font-light">
                  Order Summary
                </h2>
                <ul className="mt-5 divide-y divide-[#1B1A17]/10 border-b border-[#1B1A17]/12">
                  {items.map(({ product, quantity }) => (
                    <li
                      key={product.id}
                      className="flex items-baseline justify-between gap-4 py-3.5 text-sm"
                    >
                      <div>
                        <span className="block font-medium">{product.name}</span>
                        <span className="meta-label text-[#5C574F]">
                          QTY {quantity} · {product.size.split("/")[0].trim()}
                        </span>
                      </div>
                      <span className="tabular-nums">
                        ₹{(product.price * quantity).toLocaleString("en-IN")}
                      </span>
                    </li>
                  ))}
                </ul>

                <div className="mt-5 space-y-2.5 text-sm">
                  <div className="flex justify-between">
                    <span className="text-[#5C574F]">Subtotal</span>
                    <span className="tabular-nums">
                      ₹{cartSubtotal.toLocaleString("en-IN")}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#5C574F]">Shipping</span>
                    <span className="meta-label text-[#4E5D4E]">FREE</span>
                  </div>
                </div>

                <div className="mt-5 flex items-baseline justify-between border-t border-[#1B1A17]/12 pt-5">
                  <span className="meta-label text-[#5C574F]">TOTAL</span>
                  <span className="font-editorial text-3xl tabular-nums">
                    ₹{cartSubtotal.toLocaleString("en-IN")}
                  </span>
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="mt-7 w-full bg-[#1B1A17] py-4 text-xs font-medium tracking-[0.22em] text-[#F8F5EF] uppercase transition-colors hover:bg-[#2F2C27] disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {isSubmitting ? "PROCESSING..." : "PLACE ORDER"}
                </button>
              </div>
            </aside>
          </form>
        )}
      </main>

      <Footer />
    </div>
  );
}
