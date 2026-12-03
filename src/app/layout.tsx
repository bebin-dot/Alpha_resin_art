import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { CartProvider } from "@/components/layout/CartProvider";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";

const cormorant = localFont({
  src: "./fonts/CormorantGaramond.ttf",
  variable: "--font-cormorant",
  weight: "500 700",
  display: "swap",
});

const jakarta = localFont({
  src: "./fonts/PlusJakartaSans.ttf",
  variable: "--font-jakarta",
  weight: "400 700",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"
  ),
  title: {
    default: "Alpha Resin Studio | Handcrafted Luxury Resin Art & Custom Gifts",
    template: "%s | Alpha Resin Studio",
  },
  description:
    "Discover handmade epoxy resin coasters, geode wall clocks, fluid wall art, botanical jewelry, serving trays, and custom varmala preservation crafted in India.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${jakarta.variable} h-full antialiased`}
    >
      <body className="relative min-h-full flex flex-col bg-[#0B0D0F] text-[#1C1917]">
        <div
          aria-hidden="true"
          className="fixed inset-0 -z-20 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: "url('/images/site-background.jpg')" }}
        />
        <div
          aria-hidden="true"
          className="fixed inset-0 -z-10 bg-gradient-to-b from-black/55 via-black/40 to-black/70"
        />
        <CartProvider>
          <SiteHeader />
          <main className="flex-1">{children}</main>
          <SiteFooter />
        </CartProvider>
      </body>
    </html>
  );
}
