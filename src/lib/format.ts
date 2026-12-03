export function formatINR(amount: number): string {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount);
}

export function getDiscountPercent(price: number, salePrice?: number): number | null {
  if (!salePrice || salePrice >= price) return null;
  return Math.round(((price - salePrice) / price) * 100);
}

export interface PinDeliveryEstimate {
  valid: boolean;
  regionLabel: string;
  estimatedDays: string;
  dispatchNote: string;
  shippingFee: number;
  codAvailable: boolean;
}

export function estimateDeliveryByPin(
  pin: string,
  subtotal = 0,
  isMadeToOrder = false
): PinDeliveryEstimate {
  const cleaned = pin.trim();
  if (!/^[1-9][0-9]{5}$/.test(cleaned)) {
    return {
      valid: false,
      regionLabel: "Invalid PIN code",
      estimatedDays: "",
      dispatchNote: "Enter a valid 6-digit Indian PIN code (e.g. 600001).",
      shippingFee: 0,
      codAvailable: false,
    };
  }

  const prefix2 = parseInt(cleaned.slice(0, 2), 10);
  const freeThreshold = 1999;

  // Tamil Nadu & Puducherry (60-64)
  if (prefix2 >= 60 && prefix2 <= 64) {
    return {
      valid: true,
      regionLabel: "Tamil Nadu Express Zone",
      estimatedDays: isMadeToOrder ? "6–9 business days" : "2–3 business days",
      dispatchNote: isMadeToOrder
        ? "Includes 4–5 days custom curing & gold-leaf finishing"
        : "Dispatched within 24 hours from our Chennai studio",
      shippingFee: subtotal >= freeThreshold ? 0 : 79,
      codAvailable: true,
    };
  }

  // South India & Major Metros
  if (
    [11, 40, 50, 56, 68, 70].includes(prefix2) ||
    (prefix2 >= 50 && prefix2 <= 69)
  ) {
    return {
      valid: true,
      regionLabel: "South & Metro Air Express",
      estimatedDays: isMadeToOrder ? "8–11 business days" : "4–5 business days",
      dispatchNote: "Double-boxed honeycomb foam protection included",
      shippingFee: subtotal >= freeThreshold ? 0 : 99,
      codAvailable: true,
    };
  }

  // Rest of India
  return {
    valid: true,
    regionLabel: "Pan-India Insured Courier",
    estimatedDays: isMadeToOrder ? "9–13 business days" : "5–7 business days",
    dispatchNote: "Insured fragile parcel via Delhivery / Bluedart",
    shippingFee: subtotal >= freeThreshold ? 0 : 129,
    codAvailable: prefix2 < 78,
  };
}
