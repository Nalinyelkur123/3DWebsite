"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Heart, LogOut, MapPin, Package, User as UserIcon } from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { getProductById } from "@/data/catalog";
import { Navbar } from "@/components/navbar/Navbar";
import { Footer } from "@/components/footer/Footer";
import { ProductVisual } from "@/components/ui/ProductVisual";

type TabId = "profile" | "orders" | "addresses" | "wishlist";

export default function AccountPage() {
  const router = useRouter();
  const {
    user,
    loginDemo,
    logoutDemo,
    updateProfile,
    orders,
    addresses,
    wishlist,
    toggleWishlist,
    addToBag,
  } = useStore();

  const [activeTab, setActiveTab] = useState<TabId>("profile");
  const [editing, setEditing] = useState(false);
  const [firstName, setFirstName] = useState(user?.firstName ?? "Aanya");
  const [lastName, setLastName] = useState(user?.lastName ?? "Sharma");
  const [email, setEmail] = useState(
    user?.email ?? "aanya.sharma@lumora.example"
  );

  const wishlistProducts = wishlist
    .map((id) => getProductById(id))
    .filter((p): p is NonNullable<typeof p> => p !== undefined);

  if (!user) {
    return (
      <div className="min-h-screen bg-[#F8F5EF] text-[#1B1A17]">
        <Navbar />
        <main className="mx-auto flex max-w-md flex-col items-center px-5 pt-40 pb-28 text-center">
          <span className="meta-label text-[#B89550]">LUMORA ACCOUNT</span>
          <h1 className="font-editorial mt-2 text-4xl font-light">
            Sign in to view your account
          </h1>
          <p className="mt-3 text-sm text-[#5C574F]">
            Access your profile, order history, saved addresses, and wishlist.
          </p>
          <div className="mt-8 flex w-full flex-col gap-3">
            <Link
              href="/login"
              className="w-full bg-[#1B1A17] py-4 text-xs font-medium tracking-[0.2em] text-[#F8F5EF] uppercase"
            >
              SIGN IN
            </Link>
            <button
              type="button"
              onClick={() =>
                loginDemo({
                  firstName: "Aanya",
                  lastName: "Sharma",
                  email: "aanya.sharma@lumora.example",
                })
              }
              className="w-full border border-[#1B1A17]/25 py-3.5 text-xs font-medium tracking-[0.16em] uppercase hover:border-[#1B1A17]"
            >
              Enter Demo Account
            </button>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F8F5EF] text-[#1B1A17]">
      <Navbar />

      <main className="mx-auto max-w-6xl px-5 pt-32 pb-24 sm:px-8 lg:px-12">
        <div className="flex flex-col justify-between gap-4 border-b border-[#1B1A17]/12 pb-8 sm:flex-row sm:items-end">
          <div>
            <span className="meta-label text-[#B89550]">
              DEMO MEMBER DASHBOARD
            </span>
            <h1 className="font-editorial mt-2 text-4xl font-light sm:text-5xl">
              Hello, {user.firstName}
            </h1>
          </div>

          <button
            type="button"
            onClick={() => {
              logoutDemo();
              router.push("/login");
            }}
            className="inline-flex items-center gap-2 border border-[#1B1A17]/20 px-4 py-2.5 text-xs tracking-[0.18em] uppercase hover:border-[#1B1A17]"
          >
            <LogOut className="h-3.5 w-3.5" aria-hidden="true" />
            Logout
          </button>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Sidebar Tabs */}
          <nav
            aria-label="Account sections"
            className="flex flex-wrap gap-2 lg:col-span-3 lg:flex-col"
          >
            {[
              { id: "profile", label: "Profile", icon: UserIcon },
              { id: "orders", label: "Orders", icon: Package },
              { id: "addresses", label: "Addresses", icon: MapPin },
              { id: "wishlist", label: "Wishlist", icon: Heart },
            ].map(({ id, label, icon: Icon }) => {
              const active = activeTab === id;
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => setActiveTab(id as TabId)}
                  className={`flex items-center gap-3 border px-4 py-3 text-left text-xs tracking-[0.18em] uppercase transition-colors ${
                    active
                      ? "border-[#1B1A17] bg-[#1B1A17] text-[#F8F5EF]"
                      : "border-[#1B1A17]/15 text-[#1B1A17] hover:border-[#B89550]"
                  }`}
                >
                  <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{label}</span>
                </button>
              );
            })}
          </nav>

          {/* Content Panel */}
          <div className="lg:col-span-9">
            {activeTab === "profile" && (
              <section className="border border-[#1B1A17]/12 bg-[#F1ECE1]/50 p-6 sm:p-8">
                <div className="flex items-center justify-between">
                  <h2 className="font-editorial text-2xl font-light">
                    Profile Details
                  </h2>
                  <button
                    type="button"
                    onClick={() => setEditing((e) => !e)}
                    className="editorial-link meta-label text-[#1B1A17]"
                  >
                    {editing ? "Cancel" : "Edit Profile"}
                  </button>
                </div>

                {editing ? (
                  <form
                    onSubmit={(e) => {
                      e.preventDefault();
                      updateProfile({ firstName, lastName, email });
                      setEditing(false);
                    }}
                    className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2"
                  >
                    <div>
                      <label htmlFor="acc-fn" className="meta-label block text-[#5C574F]">
                        First Name
                      </label>
                      <input
                        id="acc-fn"
                        value={firstName}
                        onChange={(e) => setFirstName(e.target.value)}
                        className="mt-1.5 w-full border border-[#1B1A17]/20 bg-[#F8F5EF] px-3 py-2.5 text-sm"
                      />
                    </div>
                    <div>
                      <label htmlFor="acc-ln" className="meta-label block text-[#5C574F]">
                        Last Name
                      </label>
                      <input
                        id="acc-ln"
                        value={lastName}
                        onChange={(e) => setLastName(e.target.value)}
                        className="mt-1.5 w-full border border-[#1B1A17]/20 bg-[#F8F5EF] px-3 py-2.5 text-sm"
                      />
                    </div>
                    <div className="sm:col-span-2">
                      <label htmlFor="acc-em" className="meta-label block text-[#5C574F]">
                        Email
                      </label>
                      <input
                        id="acc-em"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="mt-1.5 w-full border border-[#1B1A17]/20 bg-[#F8F5EF] px-3 py-2.5 text-sm"
                      />
                    </div>
                    <div className="sm:col-span-2">
                      <button
                        type="submit"
                        className="bg-[#1B1A17] px-6 py-3 text-xs tracking-[0.2em] text-[#F8F5EF] uppercase"
                      >
                        Save Changes
                      </button>
                    </div>
                  </form>
                ) : (
                  <dl className="mt-6 divide-y divide-[#1B1A17]/10 text-sm">
                    <div className="flex justify-between py-3.5">
                      <dt className="meta-label text-[#5C574F]">NAME</dt>
                      <dd>
                        {user.firstName} {user.lastName}
                      </dd>
                    </div>
                    <div className="flex justify-between py-3.5">
                      <dt className="meta-label text-[#5C574F]">EMAIL</dt>
                      <dd>{user.email}</dd>
                    </div>
                  </dl>
                )}
              </section>
            )}

            {activeTab === "orders" && (
              <section className="space-y-4">
                <h2 className="font-editorial text-2xl font-light">
                  Order History
                </h2>
                {orders.map((order) => (
                  <div
                    key={order.id}
                    className="flex flex-wrap items-center justify-between gap-4 border border-[#1B1A17]/12 bg-[#F1ECE1]/50 p-5 text-sm"
                  >
                    <div>
                      <span className="meta-label text-[#B89550]">
                        {order.id}
                      </span>
                      <p className="mt-1 text-[#5C574F]">
                        {order.date} · {order.shippingCity}
                      </p>
                    </div>
                    <div className="text-right">
                      <span className="font-editorial block text-xl tabular-nums">
                        ₹{order.total.toLocaleString("en-IN")}
                      </span>
                      <span className="meta-label text-[#4E5D4E]">
                        {order.status}
                      </span>
                    </div>
                  </div>
                ))}
              </section>
            )}

            {activeTab === "addresses" && (
              <section className="space-y-4">
                <h2 className="font-editorial text-2xl font-light">
                  Saved Addresses
                </h2>
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  {addresses.map((addr) => (
                    <div
                      key={addr.id}
                      className="border border-[#1B1A17]/12 bg-[#F1ECE1]/50 p-5 text-sm"
                    >
                      <span className="meta-label text-[#B89550]">
                        {addr.label}
                      </span>
                      <p className="mt-2 font-medium">{addr.recipient}</p>
                      <p className="mt-1 text-[#5C574F]">{addr.line1}</p>
                      <p className="text-[#5C574F]">
                        {addr.city}, {addr.state} {addr.pincode}
                      </p>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {activeTab === "wishlist" && (
              <section className="space-y-4">
                <h2 className="font-editorial text-2xl font-light">
                  Saved Wishlist ({wishlistProducts.length})
                </h2>
                {wishlistProducts.length === 0 ? (
                  <div className="border border-[#1B1A17]/12 bg-[#F1ECE1]/40 p-8 text-center">
                    <span className="meta-label text-[#B89550]">
                      NOTHING SAVED YET
                    </span>
                    <p className="mt-2 text-sm text-[#5C574F]">
                      Explore the collection.
                    </p>
                    <Link
                      href="/shop"
                      className="mt-5 inline-block bg-[#1B1A17] px-6 py-3 text-xs tracking-[0.18em] text-[#F8F5EF] uppercase"
                    >
                      Explore Collection
                    </Link>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                    {wishlistProducts.map((product) => (
                      <div
                        key={product.id}
                        className="flex gap-4 border border-[#1B1A17]/12 bg-[#F1ECE1]/40 p-4"
                      >
                        <Link
                          href={`/product/${product.slug}`}
                          className="h-28 w-24 shrink-0 border border-[#1B1A17]/10"
                        >
                          <ProductVisual
                            product={product}
                            className="h-full w-full"
                          />
                        </Link>
                        <div className="flex flex-1 flex-col justify-between">
                          <div>
                            <Link
                              href={`/product/${product.slug}`}
                              className="font-editorial text-xl hover:text-[#B89550]"
                            >
                              {product.name}
                            </Link>
                            <p className="mt-1 text-sm tabular-nums text-[#5C574F]">
                              {product.formattedPrice}
                            </p>
                          </div>
                          <div className="flex items-center gap-3">
                            <button
                              type="button"
                              onClick={() => addToBag(product.id, 1)}
                              className="meta-label bg-[#1B1A17] px-3.5 py-2 text-[#F8F5EF]"
                            >
                              ADD TO BAG
                            </button>
                            <button
                              type="button"
                              onClick={() => toggleWishlist(product.id)}
                              className="meta-label text-[#5C574F] hover:text-[#1B1A17]"
                            >
                              REMOVE
                            </button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </section>
            )}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
