"use client";

import React, { createContext, useContext, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import Image from "next/image";
import { Minus, Plus, ShoppingBag, Trash2, X, ShieldCheck, ArrowRight, MessageCircle } from "lucide-react";
import { CartItem } from "@/types/store";
import { formatINR } from "@/lib/format";
import { buildQuickBagWhatsAppUrl } from "@/lib/whatsapp";

interface CartContextValue {
  items: CartItem[];
  totalItems: number;
  subtotal: number;
  isOpen: boolean;
  openCart: () => void;
  closeCart: () => void;
  addItem: (item: Omit<CartItem, "id">, openDrawer?: boolean) => void;
  updateQuantity: (id: string, delta: number) => void;
  removeItem: (id: string) => void;
  clearCart: () => void;
}

const CartContext = createContext<CartContextValue | null>(null);
const STORAGE_KEY = "alpha-resin-cart-v1";
const EMPTY_CART: CartItem[] = [];
let cachedRaw: string | null = null;
let cachedParsed: CartItem[] = EMPTY_CART;
const listeners = new Set<() => void>();

function subscribeCart(cb: () => void) {
  listeners.add(cb);
  const onStorage = (e: StorageEvent) => {
    if (e.key === STORAGE_KEY) cb();
  };
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(cb);
    window.removeEventListener("storage", onStorage);
  };
}

function getCartSnapshot(): CartItem[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw === cachedRaw) return cachedParsed;
    cachedRaw = raw;
    cachedParsed = raw ? (JSON.parse(raw) as CartItem[]) : EMPTY_CART;
    return cachedParsed;
  } catch {
    return EMPTY_CART;
  }
}

function getServerSnapshot(): CartItem[] {
  return EMPTY_CART;
}

function writeCart(next: CartItem[]) {
  try {
    const raw = JSON.stringify(next);
    cachedRaw = raw;
    cachedParsed = next;
    localStorage.setItem(STORAGE_KEY, raw);
  } catch {
    // Ignore storage quota errors
  }
  listeners.forEach((cb) => cb());
}

export function CartProvider({ children }: { children: React.ReactNode }) {
  const items = useSyncExternalStore(
    subscribeCart,
    getCartSnapshot,
    getServerSnapshot
  );
  const [isOpen, setIsOpen] = useState(false);

  const addItem = (incoming: Omit<CartItem, "id">, openDrawer = true) => {
    const signature = [
      incoming.productId,
      incoming.selectedSize,
      incoming.selectedColor,
      incoming.selectedShape,
      incoming.customization?.customText ?? "",
      incoming.customization?.customDate ?? "",
    ].join("|");

    const current = getCartSnapshot();
    const existing = current.find((i) => i.id === signature);
    const next = existing
      ? current.map((i) =>
          i.id === signature
            ? { ...i, quantity: i.quantity + incoming.quantity }
            : i
        )
      : [...current, { ...incoming, id: signature }];
    writeCart(next);
    if (openDrawer) {
      setIsOpen(true);
    }
  };

  const updateQuantity = (id: string, delta: number) => {
    const next = getCartSnapshot()
      .map((i) => (i.id === id ? { ...i, quantity: i.quantity + delta } : i))
      .filter((i) => i.quantity > 0);
    writeCart(next);
  };

  const removeItem = (id: string) => {
    writeCart(getCartSnapshot().filter((i) => i.id !== id));
  };

  const clearCart = () => {
    writeCart([]);
  };

  const totalItems = items.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = items.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0);

  return (
    <CartContext.Provider
      value={{
        items,
        totalItems,
        subtotal,
        isOpen,
        openCart: () => setIsOpen(true),
        closeCart: () => setIsOpen(false),
        addItem,
        updateQuantity,
        removeItem,
        clearCart,
      }}
    >
      {children}

      {/* Slide-out Cart Drawer */}
      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex justify-end bg-black/45 backdrop-blur-[2px]"
          role="dialog"
          aria-modal="true"
          aria-label="Shopping Bag"
        >
          <div className="fixed inset-0" onClick={() => setIsOpen(false)} />
          <aside className="relative z-10 flex h-full w-full max-w-md flex-col bg-[#FAF8F5] shadow-2xl">
            <div className="flex items-center justify-between border-b border-[#E7E1D6] px-5 py-4">
              <div className="flex items-center gap-2.5">
                <ShoppingBag className="h-5 w-5 text-[#0F5E63]" />
                <h2 className="font-display text-2xl font-semibold text-[#1C1917]">
                  Your Bag ({totalItems})
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                className="rounded-full p-2 text-[#57534E] transition hover:bg-[#F3EFE8] hover:text-[#1C1917]"
                aria-label="Close bag"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {subtotal < 1999 && items.length > 0 && (
              <div className="bg-[#F3EFE8] px-5 py-2.5 text-xs text-[#57534E]">
                Add <strong className="text-[#0F5E63]">{formatINR(1999 - subtotal)}</strong> more for complimentary insured Pan-India shipping.
              </div>
            )}
            {subtotal >= 1999 && (
              <div className="bg-[#0F5E63]/10 px-5 py-2.5 text-xs font-medium text-[#0F5E63]">
                Unlocked: Complimentary insured fragile shipping across India.
              </div>
            )}

            <div className="flex-1 overflow-y-auto px-5 py-4">
              {items.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center text-center">
                  <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-[#F3EFE8] text-[#0F5E63]">
                    <ShoppingBag className="h-7 w-7" />
                  </div>
                  <p className="font-display text-2xl text-[#1C1917]">
                    Your studio bag is empty
                  </p>
                  <p className="mt-1.5 max-w-xs text-sm text-[#57534E]">
                    Explore hand-poured ocean coasters, geode clocks, and bespoke keepsakes.
                  </p>
                  <Link
                    href="/shop"
                    onClick={() => setIsOpen(false)}
                    className="mt-5 inline-flex items-center gap-2 rounded-full bg-[#0F5E63] px-6 py-2.5 text-sm font-medium text-white transition hover:bg-[#093E42]"
                  >
                    Browse Collection <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              ) : (
                <ul className="space-y-4">
                  {items.map((item) => (
                    <li
                      key={item.id}
                      className="flex gap-3.5 rounded-2xl border border-[#E7E1D6] bg-white p-3"
                    >
                      <Link
                        href={`/products/${item.slug}`}
                        onClick={() => setIsOpen(false)}
                        className="relative h-20 w-20 shrink-0 overflow-hidden rounded-xl bg-[#F3EFE8]"
                      >
                        <Image
                          src={item.image}
                          alt={item.name}
                          fill
                          sizes="80px"
                          className="object-cover"
                        />
                      </Link>
                      <div className="flex flex-1 flex-col justify-between">
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <Link
                              href={`/products/${item.slug}`}
                              onClick={() => setIsOpen(false)}
                              className="text-sm font-semibold text-[#1C1917] hover:text-[#0F5E63]"
                            >
                              {item.name}
                            </Link>
                            <p className="mt-0.5 text-xs text-[#78716C]">
                              {item.selectedSize} · {item.selectedColor} · {item.selectedShape}
                            </p>
                            {item.customization?.customText && (
                              <p className="mt-0.5 text-xs text-[#0F5E63]">
                                Custom: &ldquo;{item.customization.customText}&rdquo;
                                {item.customization.customDate ? ` (${item.customization.customDate})` : ""}
                              </p>
                            )}
                          </div>
                          <button
                            type="button"
                            onClick={() => removeItem(item.id)}
                            className="p-1 text-[#78716C] hover:text-red-600"
                            aria-label={`Remove ${item.name}`}
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>

                        <div className="mt-2 flex items-center justify-between">
                          <div className="inline-flex items-center rounded-full border border-[#E7E1D6] bg-[#FAF8F5]">
                            <button
                              type="button"
                              onClick={() => updateQuantity(item.id, -1)}
                              className="p-1.5 text-[#57534E] hover:text-[#1C1917]"
                              aria-label="Decrease quantity"
                            >
                              <Minus className="h-3.5 w-3.5" />
                            </button>
                            <span className="px-2.5 text-xs font-semibold text-[#1C1917]">
                              {item.quantity}
                            </span>
                            <button
                              type="button"
                              onClick={() => updateQuantity(item.id, 1)}
                              className="p-1.5 text-[#57534E] hover:text-[#1C1917]"
                              aria-label="Increase quantity"
                            >
                              <Plus className="h-3.5 w-3.5" />
                            </button>
                          </div>
                          <span className="text-sm font-semibold text-[#1C1917]">
                            {formatINR(item.unitPrice * item.quantity)}
                          </span>
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {items.length > 0 && (
              <div className="border-t border-[#E7E1D6] bg-white px-5 py-4">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-[#57534E]">Subtotal (incl. GST)</span>
                  <span className="text-lg font-semibold text-[#1C1917]">
                    {formatINR(subtotal)}
                  </span>
                </div>
                <p className="mt-1 flex items-center gap-1.5 text-xs text-[#78716C]">
                  <ShieldCheck className="h-3.5 w-3.5 text-[#0F5E63]" />
                  Order details &amp; price are sent straight to WhatsApp (+91 93842 91622)
                </p>
                <div className="mt-3 grid grid-cols-2 gap-2.5">
                  <a
                    href={buildQuickBagWhatsAppUrl(items, subtotal)}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center justify-center gap-1.5 rounded-full border border-[#0F5E63] px-3 py-3 text-xs font-semibold text-[#0F5E63] transition hover:bg-[#0F5E63]/5"
                  >
                    <MessageCircle className="h-3.5 w-3.5" />
                    Quick WhatsApp
                  </a>
                  <Link
                    href="/checkout"
                    onClick={() => setIsOpen(false)}
                    className="flex items-center justify-center gap-1.5 rounded-full bg-[#0F5E63] px-4 py-3 text-xs font-semibold text-white transition hover:bg-[#093E42]"
                  >
                    Checkout <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            )}
          </aside>
        </div>
      )}
    </CartContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) {
    throw new Error("useCart must be used within CartProvider");
  }
  return ctx;
}
