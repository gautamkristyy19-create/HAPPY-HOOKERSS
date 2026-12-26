"use client";

import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { Check, Heart, ShoppingBag, X } from "lucide-react";
import { getProductColorPrice, PRODUCTS } from "@/lib/catalog";
import { createClient, isSupabaseConfigured } from "@/lib/supabase/client";
import type { CartItem, OrderRecord, UserProfile } from "@/lib/types";

interface ToastMessage {
  id: number;
  text: string;
  tone: "cart" | "wishlist" | "info";
}

interface PlaceOrderInput {
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  shippingAddress: string;
  city: string;
  state: string;
  pincode: string;
  paymentMethod: "upi" | "card" | "cod";
  discount: number;
  notes?: string;
}

interface StoreContextValue {
  cart: CartItem[];
  wishlist: string[];
  orders: OrderRecord[];
  user: UserProfile | null;
  authReady: boolean;
  isSupabaseReady: boolean;
  cartCount: number;
  cartSubtotal: number;
  addToCart: (productSlug: string, color: string, quantity?: number) => void;
  updateCartQuantity: (productSlug: string, color: string, quantity: number) => void;
  removeFromCart: (productSlug: string, color: string) => void;
  clearCart: () => void;
  toggleWishlist: (productSlug: string) => void;
  isWishlisted: (productSlug: string) => boolean;
  signIn: (email: string, password: string) => Promise<{ error?: string }>;
  signUp: (fullName: string, email: string, password: string) => Promise<{ error?: string; notice?: string }>;
  signOut: () => Promise<void>;
  placeOrder: (input: PlaceOrderInput) => Promise<{ order?: OrderRecord; error?: string }>;
  showToast: (text: string, tone?: ToastMessage["tone"]) => void;
}

const STORAGE_KEYS = {
  cart: "hh_cart_v1",
  wishlist: "hh_wishlist_v1",
  orders: "hh_orders_v1",
  demoUser: "hh_demo_user_v1",
};

const StoreContext = createContext<StoreContextValue | undefined>(undefined);

function safeReadJSON<T>(key: string, fallback: T): T {
  if (typeof window === "undefined") return fallback;
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [wishlist, setWishlist] = useState<string[]>([]);
  const [orders, setOrders] = useState<OrderRecord[]>([]);
  const [user, setUser] = useState<UserProfile | null>(null);
  const [hydrated, setHydrated] = useState(false);
  const [authReady, setAuthReady] = useState(false);
  const [toast, setToast] = useState<ToastMessage | null>(null);

  const isSupabaseReady = isSupabaseConfigured();

  const showToast = useCallback((text: string, tone: ToastMessage["tone"] = "info") => {
    setToast({ id: Date.now(), text, tone });
  }, []);

  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(() => setToast(null), 2800);
    return () => window.clearTimeout(timer);
  }, [toast]);

  // Initial hydrate from localStorage + Supabase session check
  useEffect(() => {
    setCart(safeReadJSON<CartItem[]>(STORAGE_KEYS.cart, []));
    setWishlist(safeReadJSON<string[]>(STORAGE_KEYS.wishlist, []));
    setOrders(safeReadJSON<OrderRecord[]>(STORAGE_KEYS.orders, []));
    setHydrated(true);

    const supabase = createClient();
    if (!supabase) {
      const savedDemo = safeReadJSON<UserProfile | null>(STORAGE_KEYS.demoUser, null);
      setUser(savedDemo);
      setAuthReady(true);
      return;
    }

    supabase.auth.getUser().then(({ data }) => {
      if (data.user) {
        setUser({
          id: data.user.id,
          email: data.user.email ?? "",
          fullName:
            (data.user.user_metadata?.full_name as string) ||
            data.user.email?.split("@")[0] ||
            "Friend",
          isSupabaseAuth: true,
        });
      }
      setAuthReady(true);
    });

    const { data: listener } = supabase.auth.onAuthStateChange((_event, session) => {
      if (session?.user) {
        setUser({
          id: session.user.id,
          email: session.user.email ?? "",
          fullName:
            (session.user.user_metadata?.full_name as string) ||
            session.user.email?.split("@")[0] ||
            "Friend",
          isSupabaseAuth: true,
        });
      } else {
        setUser(null);
      }
    });

    return () => {
      listener.subscription.unsubscribe();
    };
  }, []);

  // Load Supabase user-specific wishlist and orders when authenticated
  useEffect(() => {
    if (!user?.isSupabaseAuth) return;
    const supabase = createClient();
    if (!supabase) return;

    supabase
      .from("wishlists")
      .select("product_slug")
      .eq("user_id", user.id)
      .then(({ data }) => {
        if (data) {
          setWishlist(data.map((row) => row.product_slug as string));
        }
      });

    supabase
      .from("orders")
      .select("*")
      .eq("user_id", user.id)
      .order("created_at", { ascending: false })
      .then(({ data }) => {
        if (data) {
          const mapped: OrderRecord[] = data.map((row) => ({
            id: row.id,
            orderNumber: row.order_number,
            customerName: row.customer_name,
            customerEmail: row.customer_email,
            customerPhone: row.customer_phone,
            shippingAddress: row.shipping_address,
            city: row.city,
            state: row.state,
            pincode: row.pincode,
            paymentMethod: row.payment_method,
            subtotal: row.subtotal,
            shippingFee: row.shipping_fee,
            discount: row.discount,
            total: row.total,
            status: row.status,
            notes: row.notes ?? undefined,
            items: Array.isArray(row.items) ? row.items : [],
            createdAt: row.created_at,
          }));
          setOrders(mapped);
        }
      });
  }, [user]);

  // Persist local state
  useEffect(() => {
    if (!hydrated) return;
    window.localStorage.setItem(STORAGE_KEYS.cart, JSON.stringify(cart));
  }, [cart, hydrated]);

  useEffect(() => {
    if (!hydrated) return;
    window.localStorage.setItem(STORAGE_KEYS.wishlist, JSON.stringify(wishlist));
  }, [wishlist, hydrated]);

  useEffect(() => {
    if (!hydrated) return;
    window.localStorage.setItem(STORAGE_KEYS.orders, JSON.stringify(orders));
  }, [orders, hydrated]);

  const addToCart = useCallback(
    (productSlug: string, color: string, quantity = 1) => {
      const product = PRODUCTS.find((p) => p.slug === productSlug);
      setCart((prev) => {
        const index = prev.findIndex(
          (item) => item.productSlug === productSlug && item.color === color
        );
        if (index >= 0) {
          const next = [...prev];
          next[index] = {
            ...next[index],
            quantity: Math.min(20, next[index].quantity + quantity),
          };
          return next;
        }
        return [...prev, { productSlug, color, quantity }];
      });
      showToast(
        product ? `Added ${product.name} to bag ♡` : "Added item to bag ♡",
        "cart"
      );
    },
    [showToast]
  );

  const updateCartQuantity = useCallback(
    (productSlug: string, color: string, quantity: number) => {
      if (quantity <= 0) {
        setCart((prev) =>
          prev.filter((item) => !(item.productSlug === productSlug && item.color === color))
        );
        return;
      }
      setCart((prev) =>
        prev.map((item) =>
          item.productSlug === productSlug && item.color === color
            ? { ...item, quantity: Math.min(20, quantity) }
            : item
        )
      );
    },
    []
  );

  const removeFromCart = useCallback((productSlug: string, color: string) => {
    setCart((prev) =>
      prev.filter((item) => !(item.productSlug === productSlug && item.color === color))
    );
  }, []);

  const clearCart = useCallback(() => setCart([]), []);

  const toggleWishlist = useCallback(
    (productSlug: string) => {
      const product = PRODUCTS.find((p) => p.slug === productSlug);
      let added = false;
      setWishlist((prev) => {
        if (prev.includes(productSlug)) {
          added = false;
          return prev.filter((slug) => slug !== productSlug);
        }
        added = true;
        return [...prev, productSlug];
      });

      if (user?.isSupabaseAuth) {
        const supabase = createClient();
        if (supabase) {
          if (added) {
            supabase.from("wishlists").upsert({ user_id: user.id, product_slug: productSlug });
          } else {
            supabase
              .from("wishlists")
              .delete()
              .eq("user_id", user.id)
              .eq("product_slug", productSlug);
          }
        }
      }

      showToast(
        added
          ? `Saved ${product?.name ?? "item"} to wishlist`
          : `Removed from wishlist`,
        "wishlist"
      );
    },
    [showToast, user]
  );

  const isWishlisted = useCallback(
    (productSlug: string) => wishlist.includes(productSlug),
    [wishlist]
  );

  const cartCount = useMemo(
    () => cart.reduce((sum, item) => sum + item.quantity, 0),
    [cart]
  );

  const cartSubtotal = useMemo(
    () =>
      cart.reduce((sum, item) => {
        const product = PRODUCTS.find((p) => p.slug === item.productSlug);
        const unitPrice = product ? getProductColorPrice(product, item.color) : 0;
        return sum + unitPrice * item.quantity;
      }, 0),
    [cart]
  );

  const signIn = useCallback(
    async (email: string, password: string) => {
      const cleanEmail = email.trim().toLowerCase();
      if (!cleanEmail || !password) {
        return { error: "Please enter both your email and password." };
      }

      const supabase = createClient();
      if (supabase) {
        const { error } = await supabase.auth.signInWithPassword({
          email: cleanEmail,
          password,
        });
        if (error) return { error: error.message };
        showToast("Welcome back to Happy Hookers ♡", "info");
        return {};
      }

      // Local demo fallback when Supabase env keys are not yet connected
      const demoUser: UserProfile = {
        id: "demo-" + cleanEmail.replace(/[^a-z0-9]/g, ""),
        email: cleanEmail,
        fullName: cleanEmail
          .split("@")[0]
          .replace(/[._-]/g, " ")
          .replace(/\b\w/g, (c) => c.toUpperCase()),
        isSupabaseAuth: false,
      };
      setUser(demoUser);
      window.localStorage.setItem(STORAGE_KEYS.demoUser, JSON.stringify(demoUser));
      showToast("Signed in locally — connect Supabase for live auth ♡", "info");
      return {};
    },
    [showToast]
  );

  const signUp = useCallback(
    async (fullName: string, email: string, password: string) => {
      const cleanName = fullName.trim();
      const cleanEmail = email.trim().toLowerCase();
      if (!cleanName || !cleanEmail || password.length < 6) {
        return { error: "Please enter your name, email, and a password of 6+ characters." };
      }

      const supabase = createClient();
      if (supabase) {
        const { data, error } = await supabase.auth.signUp({
          email: cleanEmail,
          password,
          options: { data: { full_name: cleanName } },
        });
        if (error) return { error: error.message };
        if (!data.session) {
          return {
            notice: "Account created! Please check your email inbox to confirm your address.",
          };
        }
        showToast(`Welcome, ${cleanName} ♡`, "info");
        return {};
      }

      const demoUser: UserProfile = {
        id: "demo-" + Date.now(),
        email: cleanEmail,
        fullName: cleanName,
        isSupabaseAuth: false,
      };
      setUser(demoUser);
      window.localStorage.setItem(STORAGE_KEYS.demoUser, JSON.stringify(demoUser));
      showToast(`Welcome, ${cleanName} ♡`, "info");
      return {};
    },
    [showToast]
  );

  const signOut = useCallback(async () => {
    const supabase = createClient();
    if (supabase) {
      await supabase.auth.signOut();
    }
    window.localStorage.removeItem(STORAGE_KEYS.demoUser);
    setUser(null);
    showToast("You have been signed out", "info");
  }, [showToast]);

  const placeOrder = useCallback(
    async (input: PlaceOrderInput) => {
      if (cart.length === 0) {
        return { error: "Your shopping bag is currently empty." };
      }

      const orderItems = cart
        .map((ci) => {
          const product = PRODUCTS.find((p) => p.slug === ci.productSlug);
          if (!product) return null;
          const colorMatch = product.colors.find((c) => c.name === ci.color);
          const colorImage =
            typeof colorMatch?.imageIndex === "number" && product.images[colorMatch.imageIndex]
              ? product.images[colorMatch.imageIndex]
              : product.images[0];
          return {
            productSlug: product.slug,
            name: product.name,
            image: colorImage,
            color: ci.color,
            price: getProductColorPrice(product, ci.color),
            quantity: ci.quantity,
          };
        })
        .filter((x): x is NonNullable<typeof x> => Boolean(x));

      const subtotal = orderItems.reduce((sum, i) => sum + i.price * i.quantity, 0);
      const shippingFee = subtotal >= 1499 ? 0 : 99;
      const discount = Math.min(input.discount, subtotal);
      const total = Math.max(0, subtotal + shippingFee - discount);
      const orderNumber = `HH-${new Date().getFullYear().toString().slice(-2)}${Math.floor(
        10000 + Math.random() * 90000
      )}`;

      const newOrder: OrderRecord = {
        id: crypto.randomUUID ? crypto.randomUUID() : String(Date.now()),
        orderNumber,
        customerName: input.customerName,
        customerEmail: input.customerEmail,
        customerPhone: input.customerPhone,
        shippingAddress: input.shippingAddress,
        city: input.city,
        state: input.state,
        pincode: input.pincode,
        paymentMethod: input.paymentMethod,
        subtotal,
        shippingFee,
        discount,
        total,
        status: "confirmed",
        notes: input.notes,
        items: orderItems,
        createdAt: new Date().toISOString(),
      };

      const supabase = createClient();
      if (supabase) {
        const { error } = await supabase.from("orders").insert({
          order_number: newOrder.orderNumber,
          user_id: user?.isSupabaseAuth ? user.id : null,
          customer_name: newOrder.customerName,
          customer_email: newOrder.customerEmail,
          customer_phone: newOrder.customerPhone,
          shipping_address: newOrder.shippingAddress,
          city: newOrder.city,
          state: newOrder.state,
          pincode: newOrder.pincode,
          payment_method: newOrder.paymentMethod,
          subtotal: newOrder.subtotal,
          shipping_fee: newOrder.shippingFee,
          discount: newOrder.discount,
          total: newOrder.total,
          status: newOrder.status,
          notes: newOrder.notes ?? null,
          items: newOrder.items,
        });
        if (error) {
          console.warn("Supabase order insert fallback to local:", error.message);
        }
      }

      setOrders((prev) => [newOrder, ...prev]);
      setCart([]);
      showToast(`Order ${orderNumber} placed with love ♡`, "info");
      return { order: newOrder };
    },
    [cart, showToast, user]
  );

  const value = useMemo<StoreContextValue>(
    () => ({
      cart,
      wishlist,
      orders,
      user,
      authReady,
      isSupabaseReady,
      cartCount,
      cartSubtotal,
      addToCart,
      updateCartQuantity,
      removeFromCart,
      clearCart,
      toggleWishlist,
      isWishlisted,
      signIn,
      signUp,
      signOut,
      placeOrder,
      showToast,
    }),
    [
      cart,
      wishlist,
      orders,
      user,
      authReady,
      isSupabaseReady,
      cartCount,
      cartSubtotal,
      addToCart,
      updateCartQuantity,
      removeFromCart,
      clearCart,
      toggleWishlist,
      isWishlisted,
      signIn,
      signUp,
      signOut,
      placeOrder,
      showToast,
    ]
  );

  return (
    <StoreContext.Provider value={value}>
      {children}
      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-6 right-6 z-50 flex items-center gap-3 rounded-full bg-cocoa text-cream px-5 py-3 shadow-[0_12px_32px_rgba(62,47,39,0.22)] text-sm font-medium max-w-sm"
        >
          <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-blush/25 text-blush">
            {toast.tone === "cart" ? (
              <ShoppingBag className="h-3.5 w-3.5" />
            ) : toast.tone === "wishlist" ? (
              <Heart className="h-3.5 w-3.5 fill-current" />
            ) : (
              <Check className="h-3.5 w-3.5" />
            )}
          </span>
          <span className="truncate">{toast.text}</span>
          <button
            type="button"
            onClick={() => setToast(null)}
            className="text-cream/70 hover:text-cream transition-colors ml-1"
            aria-label="Dismiss notification"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        </div>
      )}
    </StoreContext.Provider>
  );
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error("useStore must be used inside StoreProvider");
  return ctx;
}
