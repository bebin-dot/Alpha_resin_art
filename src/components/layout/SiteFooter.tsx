import Link from "next/link";
import { MessageCircle, Phone, ShieldCheck, Sparkles, Truck } from "lucide-react";

export function SiteFooter() {
  return (
    <footer className="border-t border-[#E7E1D6] bg-[#1C1917] text-[#FAF8F5]">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <div className="flex items-center gap-2.5">
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-[#0F5E63] to-[#C59B43] text-xs font-bold text-white">
                A
              </span>
              <span className="font-display text-2xl font-semibold">
                Alpha Resin Studio
              </span>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-[#D6CFC3]">
              Gallery-grade handmade epoxy resin coasters, geode wall clocks,
              serving trays, botanical jewelry, and custom keepsakes poured in
              Chennai and shipped safely across India.
            </p>
            <div className="mt-5 flex flex-wrap gap-3 text-xs text-[#D6CFC3]">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 px-3 py-1">
                <Sparkles className="h-3.5 w-3.5 text-[#C59B43]" />
                UV-Resistant Resin
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 px-3 py-1">
                <Truck className="h-3.5 w-3.5 text-[#C59B43]" />
                Pan-India Insured
              </span>
            </div>
          </div>

          <div>
            <h3 className="font-display text-lg font-semibold text-white">
              Collections
            </h3>
            <ul className="mt-3 space-y-2 text-sm text-[#D6CFC3]">
              <li>
                <Link href="/collections/coasters" className="hover:text-white">
                  Ocean &amp; Geode Coasters
                </Link>
              </li>
              <li>
                <Link href="/collections/clocks" className="hover:text-white">
                  Resin Wall Clocks
                </Link>
              </li>
              <li>
                <Link href="/collections/wall-art" className="hover:text-white">
                  Statement Wall Art
                </Link>
              </li>
              <li>
                <Link href="/collections/jewelry" className="hover:text-white">
                  Botanical Jewelry
                </Link>
              </li>
              <li>
                <Link href="/collections/trays" className="hover:text-white">
                  Serving &amp; Vanity Trays
                </Link>
              </li>
              <li>
                <Link href="/collections/custom-nameplates" className="hover:text-white">
                  Custom Nameplates &amp; Varmala
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-display text-lg font-semibold text-white">
              Studio &amp; Support
            </h3>
            <ul className="mt-3 space-y-2 text-sm text-[#D6CFC3]">
              <li>
                <Link href="/about" className="hover:text-white">
                  Our Story &amp; Process
                </Link>
              </li>
              <li>
                <Link href="/care-guide" className="hover:text-white">
                  Resin Care Guide
                </Link>
              </li>
              <li>
                <Link href="/faq" className="hover:text-white">
                  Shipping, Returns &amp; FAQ
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-white">
                  Contact Studio
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-display text-lg font-semibold text-white">
              Need Custom Art?
            </h3>
            <p className="mt-3 text-sm text-[#D6CFC3]">
              Preserve wedding garlands, housewarming nameplates, or match your
              living room palette.
            </p>
            <a
              href="https://wa.me/919384291622?text=Hi%20Alpha%20Resin%20Studio%2C%20I%20would%20like%20to%20enquire%20about%20a%20custom%20resin%20piece."
              target="_blank"
              rel="noreferrer"
              className="mt-4 inline-flex items-center gap-2 rounded-full bg-[#0F5E63] px-5 py-2.5 text-sm font-medium text-white transition hover:bg-[#14747A]"
            >
              <MessageCircle className="h-4 w-4" />
              Chat on WhatsApp · 9384291622
            </a>
            <div className="mt-3">
              <a
                href="tel:+919384291622"
                className="inline-flex items-center gap-1.5 text-xs font-medium text-[#D6CFC3] hover:text-white"
              >
                <Phone className="h-3.5 w-3.5 text-[#C59B43]" />
                Call / WhatsApp: +91 93842 91622
              </a>
            </div>
            <p className="mt-4 flex items-center gap-1.5 text-xs text-[#A8A29E]">
              <ShieldCheck className="h-4 w-4 text-[#C59B43]" />
              100% Secure Payments · GST Invoices Provided
            </p>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 text-xs text-[#A8A29E] sm:flex-row">
          <p>© 2026 Alpha Resin Studio. Handcrafted in Chennai, India.</p>
          <p>All pieces are one-of-a-kind hand-poured epoxy art.</p>
        </div>
      </div>
    </footer>
  );
}
