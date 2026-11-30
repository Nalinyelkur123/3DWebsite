"use client";

import {
  createContext,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";
import { ensureGsapRegistered } from "@/lib/gsap";
import { getProductById, type CatalogProduct } from "@/data/catalog";
import { CartDrawer } from "@/components/cart/CartDrawer";
import { PageTransition } from "@/components/ui/PageTransition";

export interface StoreCartItem {
  productId: string;
  quantity: number;
}

export interface DemoUser {
  firstName: string;
  lastName: string;
  email: string;
}

export interface DemoOrder {
  id: string;
  date: string;
  items: Array<{ product: CatalogProduct; quantity: number }>;
  total: number;
  status: string;
  shippingCity: string;
}

export interface SavedAddress {
  id: string;
  label: string;
  recipient: string;
  line1: string;
  city: string;
  state: string;
  pincode: string;
}

interface StoreContextValue {
  cart: StoreCartItem[];
  cartCount: number;
  cartSubtotal: number;
  cartOpen: boolean;
  setCartOpen: (open: boolean) => void;
  addToBag: (
    productId: string,
    quantity?: number,
    options?: { sourceRect?: DOMRect; openDrawer?: boolean }
  ) => void;
  updateCartQty: (productId: string, delta: number) => void;
  removeFromCart: (productId: string) => void;
  clearCart: () => void;
  wishlist: string[];
  toggleWishlist: (productId: string) => void;
  isWishlisted: (productId: string) => boolean;
  user: DemoUser | null;
  loginDemo: (user: DemoUser, remember?: boolean) => void;
  logoutDemo: () => void;
  updateProfile: (user: DemoUser) => void;
  orders: DemoOrder[];
  placeDemoOrder: (shippingCity: string) => DemoOrder;
  addresses: SavedAddress[];
  addAddress: (address: Omit<SavedAddress, "id">) => void;
  bagButtonRef: React.RefObject<HTMLButtonElement | null>;
  toastMessage: string | null;
}

const StoreContext = createContext<StoreContextValue | null>(null);

const STORAGE_KEY = "lumora_store_v1";

interface PersistedState {
  cart: StoreCartItem[];
  wishlist: string[];
  user: DemoUser | null;
  orders: DemoOrder[];
  addresses: SavedAddress[];
}

const DEFAULT_PERSISTED: PersistedState = {
  cart: [],
  wishlist: ["vitamin-c-serum"],
  user: null,
  orders: [
    {
      id: "LMR-481920",
      date: "Nov 18, 2026",
      items: [],
      total: 1899,
      status: "Delivered",
      shippingCity: "Mumbai",
    },
  ],
  addresses: [
    {
      id: "addr-1",
      label: "Home",
      recipient: "Aanya Sharma",
      line1: "402 Sea Breeze, Pali Hill, Bandra West",
      city: "Mumbai",
      state: "Maharashtra",
      pincode: "400050",
    },
  ],
};

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<PersistedState>(DEFAULT_PERSISTED);
  const hydratedRef = useRef(false);

  const [cartOpen, setCartOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [persistUser, setPersistUser] = useState(true);

  const bagButtonRef = useRef<HTMLButtonElement>(null);
  const flyingDotRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    queueMicrotask(() => {
      try {
        const raw = window.localStorage.getItem(STORAGE_KEY);
        if (raw) {
          setState({ ...DEFAULT_PERSISTED, ...JSON.parse(raw) });
        }
      } catch {
        // Ignore storage errors
      } finally {
        hydratedRef.current = true;
      }
    });
  }, []);

  useEffect(() => {
    if (!hydratedRef.current) return;
    try {
      const toSave: PersistedState = persistUser
        ? state
        : { ...state, user: null };
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(toSave));
    } catch {
      // Ignore storage quota errors
    }
  }, [state, persistUser]);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 2600);
  };

  const addToBag = (
    productId: string,
    quantity = 1,
    options?: { sourceRect?: DOMRect; openDrawer?: boolean }
  ) => {
    const product = getProductById(productId);
    if (!product) return;

    setState((prev) => {
      const existing = prev.cart.find((item) => item.productId === productId);
      const nextCart = existing
        ? prev.cart.map((item) =>
            item.productId === productId
              ? { ...item, quantity: item.quantity + quantity }
              : item
          )
        : [...prev.cart, { productId, quantity }];
      return { ...prev, cart: nextCart };
    });

    showToast("Added to your bag");

    const dot = flyingDotRef.current;
    const bag = bagButtonRef.current;
    const reducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (dot && bag && options?.sourceRect && !reducedMotion) {
      const gsap = ensureGsapRegistered();
      const bagRect = bag.getBoundingClientRect();
      gsap.killTweensOf(dot);
      gsap.set(dot, {
        opacity: 1,
        scale: 1,
        x: options.sourceRect.left + options.sourceRect.width * 0.5,
        y: options.sourceRect.top + options.sourceRect.height * 0.5,
      });
      gsap.to(dot, {
        x: bagRect.left + bagRect.width * 0.5,
        y: bagRect.top + bagRect.height * 0.5,
        scale: 0.4,
        opacity: 0,
        duration: 0.52,
        ease: "power3.inOut",
        onComplete: () => {
          gsap.fromTo(
            bag,
            { scale: 1 },
            { scale: 1.18, duration: 0.14, yoyo: true, repeat: 1 }
          );
          if (options?.openDrawer !== false) {
            setCartOpen(true);
          }
        },
      });
    } else if (options?.openDrawer !== false) {
      setCartOpen(true);
    }
  };

  const updateCartQty = (productId: string, delta: number) => {
    setState((prev) => ({
      ...prev,
      cart: prev.cart
        .map((item) =>
          item.productId === productId
            ? { ...item, quantity: Math.max(0, item.quantity + delta) }
            : item
        )
        .filter((item) => item.quantity > 0),
    }));
  };

  const removeFromCart = (productId: string) => {
    setState((prev) => ({
      ...prev,
      cart: prev.cart.filter((item) => item.productId !== productId),
    }));
  };

  const clearCart = () => {
    setState((prev) => ({ ...prev, cart: [] }));
  };

  const toggleWishlist = (productId: string) => {
    setState((prev) => {
      const exists = prev.wishlist.includes(productId);
      const next = exists
        ? prev.wishlist.filter((id) => id !== productId)
        : [...prev.wishlist, productId];
      return { ...prev, wishlist: next };
    });
  };

  const isWishlisted = (productId: string) => state.wishlist.includes(productId);

  const loginDemo = (user: DemoUser, remember = true) => {
    setPersistUser(remember);
    setState((prev) => ({ ...prev, user }));
  };

  const logoutDemo = () => {
    setState((prev) => ({ ...prev, user: null }));
  };

  const updateProfile = (user: DemoUser) => {
    setState((prev) => ({ ...prev, user }));
    showToast("Profile updated");
  };

  const placeDemoOrder = (shippingCity: string): DemoOrder => {
    const lineItems = state.cart
      .map((item) => {
        const product = getProductById(item.productId);
        return product ? { product, quantity: item.quantity } : null;
      })
      .filter((x): x is { product: CatalogProduct; quantity: number } => x !== null);

    const total = lineItems.reduce(
      (sum, entry) => sum + entry.product.price * entry.quantity,
      0
    );

    const order: DemoOrder = {
      id: `LMR-${Math.floor(100000 + Math.random() * 900000)}`,
      date: "Today",
      items: lineItems,
      total,
      status: "Confirmed",
      shippingCity,
    };

    setState((prev) => ({
      ...prev,
      cart: [],
      orders: [order, ...prev.orders],
    }));

    return order;
  };

  const addAddress = (address: Omit<SavedAddress, "id">) => {
    setState((prev) => ({
      ...prev,
      addresses: [
        ...prev.addresses,
        { ...address, id: `addr-${Date.now()}` },
      ],
    }));
    showToast("Address saved");
  };

  const cartCount = state.cart.reduce((sum, item) => sum + item.quantity, 0);
  const cartSubtotal = state.cart.reduce((sum, item) => {
    const product = getProductById(item.productId);
    return sum + (product ? product.price * item.quantity : 0);
  }, 0);

  const drawerItems = state.cart
    .map((item) => {
      const product = getProductById(item.productId);
      if (!product) return null;
      return {
        id: product.id,
        name: product.name,
        size: product.size.split("/")[0].trim(),
        price: product.price,
        formattedPrice: product.formattedPrice,
        quantity: item.quantity,
      };
    })
    .filter((x): x is NonNullable<typeof x> => x !== null);

  return (
    <StoreContext.Provider
      value={{
        cart: state.cart,
        cartCount,
        cartSubtotal,
        cartOpen,
        setCartOpen,
        addToBag,
        updateCartQty,
        removeFromCart,
        clearCart,
        wishlist: state.wishlist,
        toggleWishlist,
        isWishlisted,
        user: state.user,
        loginDemo,
        logoutDemo,
        updateProfile,
        orders: state.orders,
        placeDemoOrder,
        addresses: state.addresses,
        addAddress,
        bagButtonRef,
        toastMessage,
      }}
    >
      <PageTransition>{children}</PageTransition>

      {/* Global flying droplet for Add-to-Bag micro-interaction */}
      <div
        ref={flyingDotRef}
        aria-hidden="true"
        className="pointer-events-none fixed top-0 left-0 z-50 h-5 w-5 -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#F8F5EF] bg-[#D9822B] opacity-0 shadow-md"
      />

      {/* Global toast */}
      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed right-6 bottom-6 z-50 border border-[#1B1A17]/15 bg-[#1B1A17] px-5 py-3 text-xs tracking-[0.14em] text-[#F8F5EF] uppercase shadow-xl"
        >
          {toastMessage}
        </div>
      )}

      {/* Global Cart Drawer */}
      <CartDrawer
        open={cartOpen}
        items={drawerItems}
        onClose={() => setCartOpen(false)}
        onUpdateQty={updateCartQty}
        onRemoveItem={removeFromCart}
        onClearCart={clearCart}
      />
    </StoreContext.Provider>
  );
}

export function useStore(): StoreContextValue {
  const ctx = useContext(StoreContext);
  if (!ctx) {
    throw new Error("useStore must be used within StoreProvider");
  }
  return ctx;
}
