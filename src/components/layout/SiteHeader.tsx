"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Menu, Search, ShoppingBag, Sparkles, X } from "lucide-react";
import { useCart } from "./CartProvider";

const NAV_LINKS = [
  { href: "/shop", label: "Shop All" },
  { href: "/collections/coasters", label: "Coasters" },
  { href: "/collections/clocks", label: "Clocks" },
  { href: "/collections/wall-art", label: "Wall Art" },
  { href: "/collections/jewelry", label: "Jewelry" },
  { href: "/collections/trays", label: "Trays" },
  { href: "/collections/custom-nameplates", label: "Custom Gifts" },
  { href: "/about", label: "Our Story" },
];

export function SiteHeader() {
  const { totalItems, openCart } = useCart();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const router = useRouter();

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const q = searchQuery.trim();
    setSearchOpen(false);
    router.push(q ? `/shop?q=${encodeURIComponent(q)}` : "/shop");
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[#E7E1D6] bg-[#FAF8F5]/95 backdrop-blur-md">
      {/* Announcement Bar */}
      <div className="bg-[#0A3D42] px-4 py-2 text-center text-[11px] font-medium tracking-wide text-[#FAF8F5] sm:text-xs">
        <span className="inline-flex flex-wrap items-center justify-center gap-x-2 gap-y-1">
          <span className="inline-flex items-center gap-1.5">
            <Sparkles className="h-3.5 w-3.5 text-[#C59B43]" />
            Hand-poured in small batches · Free insured Pan-India delivery over ₹1,999
          </span>
          <span className="hidden text-white/40 sm:inline">|</span>
          <a
            href="https://wa.me/919384291622?text=Hi%20Alpha%20Resin%20Studio%2C%20I%20have%20a%20question%20about%20a%20piece."
            target="_blank"
            rel="noreferrer"
            className="font-semibold text-[#F4EBD4] underline-offset-2 hover:underline"
          >
            WhatsApp Studio: +91 93842 91622
          </a>
        </span>
      </div>

      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        {/* Left: Mobile Menu + Brand */}
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => setMobileMenuOpen(true)}
            className="rounded-lg p-2 text-[#1C1917] hover:bg-[#F3EFE8] lg:hidden"
            aria-label="Open navigation menu"
          >
            <Menu className="h-5 w-5" />
          </button>

          <Link href="/" className="flex items-center gap-2.5">
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-[#0F5E63] via-[#1C7C82] to-[#C59B43] text-xs font-bold text-white shadow-sm">
              A
            </span>
            <div className="leading-none">
              <span className="font-display block text-xl font-semibold tracking-tight text-[#1C1917] sm:text-2xl">
                Alpha Resin Studio
              </span>
              <span className="hidden text-[10px] uppercase tracking-[0.2em] text-[#78716C] sm:block">
                Handcrafted Luxury Resin Art
              </span>
            </div>
          </Link>
        </div>

        {/* Center: Desktop Navigation */}
        <nav className="hidden items-center gap-5 xl:gap-6 lg:flex" aria-label="Main navigation">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-[#57534E] transition hover:text-[#0F5E63]"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* Right: Search & Bag */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setSearchOpen((prev) => !prev)}
            className="rounded-full p-2.5 text-[#1C1917] transition hover:bg-[#F3EFE8]"
            aria-label="Search products"
          >
            <Search className="h-5 w-5" />
          </button>

          <button
            type="button"
            onClick={openCart}
            className="relative inline-flex items-center gap-2 rounded-full border border-[#E7E1D6] bg-white px-3.5 py-2 text-sm font-medium text-[#1C1917] shadow-xs transition hover:border-[#0F5E63] hover:text-[#0F5E63]"
            aria-label={`Open shopping bag with ${totalItems} items`}
          >
            <ShoppingBag className="h-4 w-4 text-[#0F5E63]" />
            <span className="hidden sm:inline">Bag</span>
            <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-[#0F5E63] px-1.5 text-[11px] font-semibold text-white">
              {totalItems}
            </span>
          </button>
        </div>
      </div>

      {/* Expandable Search Bar */}
      {searchOpen && (
        <div className="border-t border-[#E7E1D6] bg-white px-4 py-3 sm:px-6">
          <form
            onSubmit={handleSearchSubmit}
            className="mx-auto flex max-w-2xl items-center gap-2"
          >
            <div className="relative flex-1">
              <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#78716C]" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search ocean coasters, geode clocks, varmala preservation..."
                className="w-full rounded-full border border-[#E7E1D6] bg-[#FAF8F5] py-2.5 pr-4 pl-10 text-sm text-[#1C1917] placeholder:text-[#78716C] focus:border-[#0F5E63] focus:outline-none"
                autoFocus
              />
            </div>
            <button
              type="submit"
              className="rounded-full bg-[#0F5E63] px-5 py-2.5 text-sm font-medium text-white transition hover:bg-[#093E42]"
            >
              Search
            </button>
          </form>
        </div>
      )}

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div
            className="fixed inset-0 bg-black/45"
            onClick={() => setMobileMenuOpen(false)}
          />
          <div className="relative z-10 flex h-full w-80 max-w-[85vw] flex-col bg-[#FAF8F5] p-6 shadow-2xl">
            <div className="flex items-center justify-between border-b border-[#E7E1D6] pb-4">
              <span className="font-display text-2xl font-semibold text-[#1C1917]">
                Alpha Resin Studio
              </span>
              <button
                type="button"
                onClick={() => setMobileMenuOpen(false)}
                className="rounded-full p-1.5 text-[#57534E]"
                aria-label="Close menu"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <nav className="mt-5 flex flex-col gap-1">
              {NAV_LINKS.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="rounded-xl px-3 py-2.5 text-base font-medium text-[#1C1917] hover:bg-[#F3EFE8]"
                >
                  {link.label}
                </Link>
              ))}
              <hr className="my-3 border-[#E7E1D6]" />
              <Link
                href="/care-guide"
                onClick={() => setMobileMenuOpen(false)}
                className="rounded-xl px-3 py-2 text-sm text-[#57534E] hover:bg-[#F3EFE8]"
              >
                Resin Care Guide
              </Link>
              <Link
                href="/faq"
                onClick={() => setMobileMenuOpen(false)}
                className="rounded-xl px-3 py-2 text-sm text-[#57534E] hover:bg-[#F3EFE8]"
              >
                FAQs &amp; Shipping
              </Link>
              <Link
                href="/contact"
                onClick={() => setMobileMenuOpen(false)}
                className="rounded-xl px-3 py-2 text-sm text-[#57534E] hover:bg-[#F3EFE8]"
              >
                Contact Studio
              </Link>
              <a
                href="https://wa.me/919384291622?text=Hi%20Alpha%20Resin%20Studio%2C%20I%20would%20like%20to%20enquire%20about%20a%20piece."
                target="_blank"
                rel="noreferrer"
                className="mt-2 inline-flex items-center justify-center rounded-full bg-[#0F5E63] px-4 py-2.5 text-xs font-semibold text-white"
              >
                WhatsApp: +91 93842 91622
              </a>
            </nav>
          </div>
        </div>
      )}
    </header>
  );
}
