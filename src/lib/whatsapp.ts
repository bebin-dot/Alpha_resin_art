import { CartItem } from "@/types/store";
import { formatINR } from "@/lib/format";

export const STUDIO_WHATSAPP_NUMBER = "919384291622";
export const STUDIO_DISPLAY_PHONE = "+91 93842 91622";

export interface OrderCustomerDetails {
  fullName: string;
  phone: string;
  email?: string;
  address: string;
  city: string;
  state: string;
  pinCode: string;
  paymentMethod: "UPI" | "Card / Net Banking" | "Cash on Delivery";
  notes?: string;
}

export interface WhatsAppOrderPayload {
  orderId: string;
  items: CartItem[];
  subtotal: number;
  discount: number;
  couponCode?: string;
  shippingFee: number;
  total: number;
  customer: OrderCustomerDetails;
}

function formatCartItemsBlock(items: CartItem[]): string {
  return items
    .map((item, index) => {
      const lines = [
        `${index + 1}. *${item.name}*`,
        `   Variant: ${item.selectedSize} | ${item.selectedColor} | ${item.selectedShape}`,
        `   Qty: ${item.quantity} × ${formatINR(item.unitPrice)} = ${formatINR(item.unitPrice * item.quantity)}`,
      ];
      if (item.customization?.customText) {
        lines.push(`   Custom Text: "${item.customization.customText}"`);
      }
      if (item.customization?.customDate) {
        lines.push(`   Custom Date: ${item.customization.customDate}`);
      }
      if (item.customization?.referencePhotoName) {
        lines.push(`   Reference Photo: ${item.customization.referencePhotoName}`);
      }
      return lines.join("\n");
    })
    .join("\n\n");
}

export function buildWhatsAppOrderMessage(payload: WhatsAppOrderPayload): string {
  const {
    orderId,
    items,
    subtotal,
    discount,
    couponCode,
    shippingFee,
    total,
    customer,
  } = payload;

  const lines: string[] = [
    `*New Order — Alpha Resin Studio*`,
    `Order ID: *${orderId}*`,
    ``,
    `*Order Items:*`,
    formatCartItemsBlock(items),
    ``,
    `*Price Summary:*`,
    `Subtotal: ${formatINR(subtotal)}`,
  ];

  if (discount > 0) {
    lines.push(
      `Discount${couponCode ? ` (${couponCode})` : ""}: -${formatINR(discount)}`
    );
  }

  lines.push(
    `Shipping: ${shippingFee === 0 ? "FREE" : formatINR(shippingFee)}`,
    `*Total Payable (incl. GST): ${formatINR(total)}*`,
    `Payment Mode: ${customer.paymentMethod}`,
    ``,
    `*Delivery Details:*`,
    `Name: ${customer.fullName}`,
    `Phone: ${customer.phone}`,
    customer.email ? `Email: ${customer.email}` : "",
    `Address: ${customer.address}, ${customer.city}, ${customer.state} - ${customer.pinCode}`,
    customer.notes ? `Notes: ${customer.notes}` : "",
  );

  return lines.filter((line) => line !== "").join("\n");
}

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${STUDIO_WHATSAPP_NUMBER}?text=${encodeURIComponent(
    message
  )}`;
}

export function buildQuickBagWhatsAppUrl(
  items: CartItem[],
  subtotal: number
): string {
  const message = [
    `*Quick Order Enquiry — Alpha Resin Studio*`,
    ``,
    `*Items in Bag:*`,
    formatCartItemsBlock(items),
    ``,
    `*Bag Subtotal (incl. GST): ${formatINR(subtotal)}*`,
    `Please confirm availability & payment link.`,
  ].join("\n");

  return buildWhatsAppUrl(message);
}
