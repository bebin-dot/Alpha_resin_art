import { CheckoutClient } from "@/components/checkout/CheckoutClient";

export const metadata = {
  title: "Checkout",
  description:
    "Review your handmade resin art order, calculate Pan-India shipping, and dispatch order details to Alpha Resin Studio on WhatsApp.",
};

export default function CheckoutPage() {
  return <CheckoutClient />;
}
