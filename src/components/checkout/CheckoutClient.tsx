"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowLeft,
  Check,
  CheckCircle2,
  Copy,
  MessageCircle,
  Minus,
  Plus,
  ShieldCheck,
  ShoppingBag,
  Tag,
  Trash2,
  Truck,
} from "lucide-react";
import { useCart } from "@/components/layout/CartProvider";
import { estimateDeliveryByPin, formatINR } from "@/lib/format";
import {
  OrderCustomerDetails,
  STUDIO_DISPLAY_PHONE,
  WhatsAppOrderPayload,
  buildWhatsAppOrderMessage,
  buildWhatsAppUrl,
} from "@/lib/whatsapp";

interface ConfirmedOrder {
  payload: WhatsAppOrderPayload;
  message: string;
  whatsappUrl: string;
}

const VALID_COUPONS: Record<string, number> = {
  ALPHA10: 0.1,
  RESIN10: 0.1,
};

export function CheckoutClient() {
  const { items, subtotal, updateQuantity, removeItem, clearCart } = useCart();

  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [address, setAddress] = useState("");
  const [city, setCity] = useState("");
  const [state, setState] = useState("Tamil Nadu");
  const [pinCode, setPinCode] = useState("600001");
  const [paymentMethod, setPaymentMethod] =
    useState<OrderCustomerDetails["paymentMethod"]>("UPI");
  const [notes, setNotes] = useState("");

  const [couponInput, setCouponInput] = useState("");
  const [appliedCoupon, setAppliedCoupon] = useState<string | null>(null);
  const [couponFeedback, setCouponFeedback] = useState<string | null>(null);
  const [formError, setFormError] = useState<string | null>(null);

  const [confirmedOrder, setConfirmedOrder] = useState<ConfirmedOrder | null>(
    null
  );
  const [copiedMessage, setCopiedMessage] = useState(false);

  const discountRate = appliedCoupon ? VALID_COUPONS[appliedCoupon] ?? 0 : 0;
  const discount = Math.round(subtotal * discountRate);
  const discountedSubtotal = Math.max(0, subtotal - discount);

  const pinEstimate = useMemo(
    () => estimateDeliveryByPin(pinCode, discountedSubtotal, false),
    [pinCode, discountedSubtotal]
  );

  const shippingFee = pinEstimate.valid ? pinEstimate.shippingFee : 99;
  const total = discountedSubtotal + shippingFee;

  const handleApplyCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    const code = couponInput.trim().toUpperCase();
    if (!code) return;
    if (VALID_COUPONS[code]) {
      setAppliedCoupon(code);
      setCouponFeedback(`Coupon ${code} applied (10% off)`);
    } else {
      setAppliedCoupon(null);
      setCouponFeedback("Invalid code. Try ALPHA10 for 10% off.");
    }
  };

  const handlePlaceOrder = (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);

    if (items.length === 0) {
      setFormError("Your bag is empty.");
      return;
    }
    if (!fullName.trim() || !address.trim() || !city.trim() || !state.trim()) {
      setFormError("Please fill in your full name and complete delivery address.");
      return;
    }
    const cleanPhone = phone.replace(/\D/g, "");
    if (cleanPhone.length < 10) {
      setFormError("Please enter a valid 10-digit phone or WhatsApp number.");
      return;
    }
    if (!pinEstimate.valid) {
      setFormError("Please enter a valid 6-digit Indian PIN code.");
      return;
    }

    const orderId = `ARS-${Date.now().toString().slice(-6)}`;
    const payload: WhatsAppOrderPayload = {
      orderId,
      items: [...items],
      subtotal,
      discount,
      couponCode: appliedCoupon ?? undefined,
      shippingFee,
      total,
      customer: {
        fullName: fullName.trim(),
        phone: phone.trim(),
        email: email.trim() || undefined,
        address: address.trim(),
        city: city.trim(),
        state: state.trim(),
        pinCode: pinCode.trim(),
        paymentMethod,
        notes: notes.trim() || undefined,
      },
    };

    const message = buildWhatsAppOrderMessage(payload);
    const whatsappUrl = buildWhatsAppUrl(message);

    setConfirmedOrder({ payload, message, whatsappUrl });
    clearCart();

    // Open WhatsApp pre-filled with full order details & price to 9384291622
    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
  };

  const handleCopyMessage = async () => {
    if (!confirmedOrder) return;
    try {
      await navigator.clipboard.writeText(confirmedOrder.message);
      setCopiedMessage(true);
      setTimeout(() => setCopiedMessage(false), 2000);
    } catch {
      setCopiedMessage(true);
    }
  };

  if (confirmedOrder) {
    const { payload, message, whatsappUrl } = confirmedOrder;
    return (
      <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="rounded-3xl border border-[#E7E1D6] bg-white p-6 shadow-sm sm:p-10">
          <div className="flex items-center gap-3 text-[#0F5E63]">
            <CheckCircle2 className="h-8 w-8 shrink-0" />
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em]">
                Order Confirmed · {payload.orderId}
              </p>
              <h1 className="font-display text-3xl font-semibold text-[#1C1917] sm:text-4xl">
                Order Details Ready on WhatsApp
              </h1>
            </div>
          </div>

          <p className="mt-3 text-sm leading-relaxed text-[#57534E]">
            Your order summary and total payable amount of{" "}
            <strong className="text-[#1C1917]">{formatINR(payload.total)}</strong>{" "}
            have been prepared for Alpha Resin Studio on WhatsApp (
            <strong>{STUDIO_DISPLAY_PHONE}</strong>). If WhatsApp did not open
            automatically, tap the button below to send your order now.
          </p>

          <div className="mt-6 flex flex-wrap gap-3">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-[#0F5E63] px-6 py-3.5 text-sm font-semibold text-white shadow-md transition hover:bg-[#093E42]"
            >
              <MessageCircle className="h-4 w-4" />
              Send Order on WhatsApp ({STUDIO_DISPLAY_PHONE})
            </a>
            <button
              type="button"
              onClick={handleCopyMessage}
              className="inline-flex items-center gap-2 rounded-full border border-[#E7E1D6] bg-[#FAF8F5] px-5 py-3.5 text-sm font-semibold text-[#1C1917] hover:border-[#0F5E63]"
            >
              {copiedMessage ? (
                <>
                  <Check className="h-4 w-4 text-[#0F5E63]" /> Copied Order Text
                </>
              ) : (
                <>
                  <Copy className="h-4 w-4 text-[#57534E]" /> Copy Order Text
                </>
              )}
            </button>
          </div>

          {/* Itemized Summary */}
          <div className="mt-8 rounded-2xl border border-[#E7E1D6] bg-[#FAF8F5] p-5">
            <h2 className="font-display text-xl font-semibold text-[#1C1917]">
              Itemized Summary
            </h2>
            <ul className="mt-3 divide-y divide-[#E7E1D6] text-sm">
              {payload.items.map((item) => (
                <li
                  key={item.id}
                  className="flex items-start justify-between gap-4 py-3"
                >
                  <div>
                    <p className="font-semibold text-[#1C1917]">
                      {item.name} × {item.quantity}
                    </p>
                    <p className="text-xs text-[#78716C]">
                      {item.selectedSize} · {item.selectedColor} ·{" "}
                      {item.selectedShape}
                    </p>
                    {item.customization?.customText && (
                      <p className="text-xs text-[#0F5E63]">
                        Custom: &ldquo;{item.customization.customText}&rdquo;
                        {item.customization.customDate
                          ? ` (${item.customization.customDate})`
                          : ""}
                      </p>
                    )}
                  </div>
                  <span className="font-semibold text-[#1C1917]">
                    {formatINR(item.unitPrice * item.quantity)}
                  </span>
                </li>
              ))}
            </ul>

            <div className="mt-3 space-y-1.5 border-t border-[#E7E1D6] pt-3 text-sm">
              <div className="flex justify-between text-[#57534E]">
                <span>Subtotal</span>
                <span>{formatINR(payload.subtotal)}</span>
              </div>
              {payload.discount > 0 && (
                <div className="flex justify-between text-[#0F5E63]">
                  <span>Discount ({payload.couponCode})</span>
                  <span>-{formatINR(payload.discount)}</span>
                </div>
              )}
              <div className="flex justify-between text-[#57534E]">
                <span>Shipping</span>
                <span>
                  {payload.shippingFee === 0
                    ? "FREE"
                    : formatINR(payload.shippingFee)}
                </span>
              </div>
              <div className="flex justify-between border-t border-[#E7E1D6] pt-2 text-base font-bold text-[#1C1917]">
                <span>Total Payable (incl. GST)</span>
                <span>{formatINR(payload.total)}</span>
              </div>
            </div>
          </div>

          {/* WhatsApp Message Preview */}
          <div className="mt-6">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#78716C]">
              WhatsApp Message Preview
            </p>
            <pre className="mt-2 overflow-x-auto whitespace-pre-wrap rounded-2xl border border-[#E7E1D6] bg-[#FAF8F5] p-4 font-sans text-xs leading-relaxed text-[#1C1917]">
              {message}
            </pre>
          </div>

          <div className="mt-8">
            <Link
              href="/shop"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#0F5E63] hover:underline"
            >
              <ArrowLeft className="h-4 w-4" /> Continue Shopping
            </Link>
          </div>
        </div>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="mx-auto my-10 max-w-xl rounded-3xl border border-white/25 bg-[#FAF8F5]/92 px-4 py-16 text-center shadow-2xl backdrop-blur-md sm:px-6">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#F3EFE8] text-[#0F5E63]">
          <ShoppingBag className="h-7 w-7" />
        </div>
        <h1 className="font-display mt-4 text-3xl font-semibold text-[#1C1917]">
          Your Studio Bag is Empty
        </h1>
        <p className="mt-2 text-sm text-[#57534E]">
          Add handmade resin coasters, wall clocks, trays, or custom keepsakes
          before checking out.
        </p>
        <Link
          href="/shop"
          className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#0F5E63] px-7 py-3 text-sm font-semibold text-white hover:bg-[#093E42]"
        >
          Explore Collection
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto my-6 max-w-7xl rounded-3xl border border-white/25 bg-[#FAF8F5]/92 px-4 py-8 shadow-2xl backdrop-blur-md sm:px-6 lg:px-8 lg:py-12">
      <Link
        href="/shop"
        className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#57534E] hover:text-[#0F5E63]"
      >
        <ArrowLeft className="h-3.5 w-3.5" /> Back to Shop
      </Link>

      <h1 className="font-display mt-3 text-3xl font-semibold text-[#1C1917] sm:text-4xl">
        Checkout &amp; WhatsApp Order Dispatch
      </h1>
      <p className="mt-1.5 text-sm text-[#57534E]">
        Complete your delivery details below. Your itemized order and total
        price are sent directly to our studio WhatsApp ({STUDIO_DISPLAY_PHONE})
        for instant confirmation.
      </p>

      <div className="mt-8 grid gap-8 lg:grid-cols-12">
        {/* Left: Customer & Delivery Form */}
        <form
          onSubmit={handlePlaceOrder}
          className="space-y-6 rounded-3xl border border-[#E7E1D6] bg-white p-5 sm:p-8 lg:col-span-7"
        >
          <div>
            <h2 className="font-display text-2xl font-semibold text-[#1C1917]">
              1. Contact &amp; Delivery Address
            </h2>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              <div>
                <label className="block text-xs font-semibold text-[#1C1917]">
                  Full Name *
                </label>
                <input
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="e.g. Ananya Krishnan"
                  className="mt-1 w-full rounded-xl border border-[#E7E1D6] bg-[#FAF8F5] px-3.5 py-2.5 text-sm text-[#1C1917] focus:border-[#0F5E63] focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#1C1917]">
                  Phone / WhatsApp Number *
                </label>
                <input
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="10-digit mobile number"
                  className="mt-1 w-full rounded-xl border border-[#E7E1D6] bg-[#FAF8F5] px-3.5 py-2.5 text-sm text-[#1C1917] focus:border-[#0F5E63] focus:outline-none"
                />
              </div>
            </div>

            <div className="mt-4">
              <label className="block text-xs font-semibold text-[#1C1917]">
                Email (for GST Invoice, optional)
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="mt-1 w-full rounded-xl border border-[#E7E1D6] bg-[#FAF8F5] px-3.5 py-2.5 text-sm text-[#1C1917] focus:border-[#0F5E63] focus:outline-none"
              />
            </div>

            <div className="mt-4">
              <label className="block text-xs font-semibold text-[#1C1917]">
                Street Address / Flat &amp; Landmark *
              </label>
              <textarea
                required
                rows={2}
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                placeholder="House / Flat no., Street, Locality"
                className="mt-1 w-full rounded-xl border border-[#E7E1D6] bg-[#FAF8F5] px-3.5 py-2.5 text-sm text-[#1C1917] focus:border-[#0F5E63] focus:outline-none"
              />
            </div>

            <div className="mt-4 grid gap-4 sm:grid-cols-3">
              <div>
                <label className="block text-xs font-semibold text-[#1C1917]">
                  City *
                </label>
                <input
                  type="text"
                  required
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  placeholder="Chennai"
                  className="mt-1 w-full rounded-xl border border-[#E7E1D6] bg-[#FAF8F5] px-3.5 py-2.5 text-sm text-[#1C1917] focus:border-[#0F5E63] focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#1C1917]">
                  State *
                </label>
                <input
                  type="text"
                  required
                  value={state}
                  onChange={(e) => setState(e.target.value)}
                  className="mt-1 w-full rounded-xl border border-[#E7E1D6] bg-[#FAF8F5] px-3.5 py-2.5 text-sm text-[#1C1917] focus:border-[#0F5E63] focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#1C1917]">
                  PIN Code *
                </label>
                <input
                  type="text"
                  required
                  maxLength={6}
                  inputMode="numeric"
                  value={pinCode}
                  onChange={(e) => setPinCode(e.target.value)}
                  className="mt-1 w-full rounded-xl border border-[#E7E1D6] bg-[#FAF8F5] px-3.5 py-2.5 text-sm text-[#1C1917] focus:border-[#0F5E63] focus:outline-none"
                />
              </div>
            </div>

            {pinEstimate.valid ? (
              <p className="mt-2.5 flex items-center gap-1.5 text-xs font-medium text-[#0F5E63]">
                <Truck className="h-3.5 w-3.5" />
                {pinEstimate.regionLabel} · Estimated delivery in{" "}
                {pinEstimate.estimatedDays}
              </p>
            ) : (
              <p className="mt-2 text-xs text-red-600">
                {pinEstimate.dispatchNote}
              </p>
            )}
          </div>

          <div className="border-t border-[#E7E1D6] pt-6">
            <h2 className="font-display text-2xl font-semibold text-[#1C1917]">
              2. Payment Preference
            </h2>
            <div className="mt-3 grid gap-3 sm:grid-cols-3">
              {(["UPI", "Card / Net Banking", "Cash on Delivery"] as const).map(
                (method) => (
                  <button
                    key={method}
                    type="button"
                    onClick={() => setPaymentMethod(method)}
                    className={`rounded-2xl border px-4 py-3 text-left text-xs font-semibold transition ${
                      paymentMethod === method
                        ? "border-[#0F5E63] bg-[#0F5E63]/10 text-[#0F5E63]"
                        : "border-[#E7E1D6] bg-[#FAF8F5] text-[#1C1917] hover:border-[#0F5E63]"
                    }`}
                  >
                    {method}
                  </button>
                )
              )}
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#1C1917]">
              Gift Note or Delivery Instructions (Optional)
            </label>
            <input
              type="text"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="e.g. Gift wrap for housewarming, call before delivery"
              className="mt-1 w-full rounded-xl border border-[#E7E1D6] bg-[#FAF8F5] px-3.5 py-2.5 text-sm text-[#1C1917] focus:border-[#0F5E63] focus:outline-none"
            />
          </div>

          {formError && (
            <div className="rounded-xl bg-red-50 px-4 py-3 text-xs font-medium text-red-700">
              {formError}
            </div>
          )}

          <button
            type="submit"
            className="flex w-full items-center justify-center gap-2 rounded-full bg-[#0F5E63] py-4 text-sm font-semibold text-white shadow-md transition hover:bg-[#093E42]"
          >
            <MessageCircle className="h-4 w-4" />
            Place Order &amp; Send Details to WhatsApp · {formatINR(total)}
          </button>

          <p className="flex items-center justify-center gap-1.5 text-center text-xs text-[#78716C]">
            <ShieldCheck className="h-4 w-4 text-[#0F5E63]" />
            Order summary &amp; total price open directly in WhatsApp (
            {STUDIO_DISPLAY_PHONE})
          </p>
        </form>

        {/* Right: Bag Summary & Coupon */}
        <aside className="space-y-5 lg:col-span-5">
          <div className="rounded-3xl border border-[#E7E1D6] bg-white p-5 sm:p-6">
            <h2 className="font-display text-2xl font-semibold text-[#1C1917]">
              Order Summary ({items.length})
            </h2>

            <ul className="mt-4 divide-y divide-[#F3EFE8]">
              {items.map((item) => (
                <li key={item.id} className="flex gap-3 py-3.5">
                  <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-xl bg-[#F3EFE8]">
                    <Image
                      src={item.image}
                      alt={item.name}
                      fill
                      sizes="64px"
                      className="object-cover"
                    />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-start justify-between gap-2">
                      <p className="truncate text-sm font-semibold text-[#1C1917]">
                        {item.name}
                      </p>
                      <button
                        type="button"
                        onClick={() => removeItem(item.id)}
                        className="text-[#78716C] hover:text-red-600"
                        aria-label={`Remove ${item.name}`}
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                    <p className="text-xs text-[#78716C]">
                      {item.selectedSize} · {item.selectedColor} ·{" "}
                      {item.selectedShape}
                    </p>
                    {item.customization?.customText && (
                      <p className="text-xs text-[#0F5E63]">
                        Custom: &ldquo;{item.customization.customText}&rdquo;
                      </p>
                    )}
                    <div className="mt-2 flex items-center justify-between">
                      <div className="inline-flex items-center rounded-full border border-[#E7E1D6] bg-[#FAF8F5]">
                        <button
                          type="button"
                          onClick={() => updateQuantity(item.id, -1)}
                          className="p-1 text-[#57534E]"
                          aria-label="Decrease quantity"
                        >
                          <Minus className="h-3 w-3" />
                        </button>
                        <span className="px-2 text-xs font-semibold">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => updateQuantity(item.id, 1)}
                          className="p-1 text-[#57534E]"
                          aria-label="Increase quantity"
                        >
                          <Plus className="h-3 w-3" />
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

            {/* Coupon */}
            <form onSubmit={handleApplyCoupon} className="mt-4 flex gap-2">
              <div className="relative flex-1">
                <Tag className="pointer-events-none absolute top-1/2 left-3 h-3.5 w-3.5 -translate-y-1/2 text-[#78716C]" />
                <input
                  type="text"
                  value={couponInput}
                  onChange={(e) => setCouponInput(e.target.value)}
                  placeholder="Promo code (try ALPHA10)"
                  className="w-full rounded-xl border border-[#E7E1D6] bg-[#FAF8F5] py-2 pr-3 pl-8 text-xs uppercase text-[#1C1917] focus:border-[#0F5E63] focus:outline-none"
                />
              </div>
              <button
                type="submit"
                className="rounded-xl bg-[#1C1917] px-4 py-2 text-xs font-semibold text-white hover:bg-[#0F5E63]"
              >
                Apply
              </button>
            </form>
            {couponFeedback && (
              <p className="mt-1.5 text-xs text-[#0F5E63]">{couponFeedback}</p>
            )}

            {/* Totals */}
            <div className="mt-5 space-y-2 border-t border-[#E7E1D6] pt-4 text-sm">
              <div className="flex justify-between text-[#57534E]">
                <span>Subtotal</span>
                <span>{formatINR(subtotal)}</span>
              </div>
              {discount > 0 && (
                <div className="flex justify-between text-[#0F5E63]">
                  <span>Discount ({appliedCoupon})</span>
                  <span>-{formatINR(discount)}</span>
                </div>
              )}
              <div className="flex justify-between text-[#57534E]">
                <span>Insured Shipping</span>
                <span>
                  {shippingFee === 0 ? "FREE" : formatINR(shippingFee)}
                </span>
              </div>
              <div className="flex justify-between border-t border-[#E7E1D6] pt-3 text-base font-bold text-[#1C1917]">
                <span>Total (incl. GST)</span>
                <span>{formatINR(total)}</span>
              </div>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
