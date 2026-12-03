import { Mail, MapPin, MessageCircle, Clock, Phone } from "lucide-react";

export const metadata = {
  title: "Contact Studio",
  description: "Reach Alpha Resin Studio in Chennai via WhatsApp, email, or studio appointment.",
};

export default function ContactPage() {
  return (
    <div className="mx-auto my-8 max-w-4xl rounded-3xl border border-white/25 bg-[#FAF8F5]/92 px-4 py-12 shadow-2xl backdrop-blur-md sm:px-6 lg:px-8">
      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#0F5E63]">
        Studio Concierge
      </p>
      <h1 className="font-display mt-2 text-4xl font-semibold text-[#1C1917] sm:text-5xl">
        Get in Touch
      </h1>
      <p className="mt-3 max-w-2xl text-base text-[#57534E]">
        Prefer ordering directly online? Every product page supports instant
        customization and PIN-code delivery checks. For bulk wedding favors or
        architectural wall commissions, reach our Chennai studio below.
      </p>

      <div className="mt-8 grid gap-5 sm:grid-cols-2">
        <div className="rounded-2xl border border-[#E7E1D6] bg-white p-6">
          <MessageCircle className="h-6 w-6 text-[#0F5E63]" />
          <h2 className="font-display mt-3 text-2xl font-semibold">
            WhatsApp Studio Desk
          </h2>
          <p className="mt-1.5 text-sm text-[#57534E]">
            Share room photos or wedding invitation swatches for palette matching.
          </p>
          <a
            href="https://wa.me/919384291622?text=Hi%20Alpha%20Resin%20Studio%2C%20I%20would%20like%20to%20enquire%20about%20a%20resin%20piece."
            target="_blank"
            rel="noreferrer"
            className="mt-4 inline-flex items-center gap-2 rounded-full bg-[#0F5E63] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#093E42]"
          >
            <MessageCircle className="h-4 w-4" />
            WhatsApp +91 93842 91622
          </a>
        </div>

        <div className="space-y-4 rounded-2xl border border-[#E7E1D6] bg-white p-6">
          <div className="flex items-start gap-3">
            <Phone className="mt-0.5 h-5 w-5 text-[#0F5E63]" />
            <div>
              <h3 className="text-sm font-semibold text-[#1C1917]">
                Phone &amp; WhatsApp
              </h3>
              <div className="flex flex-wrap items-center gap-3 text-sm">
                <a
                  href="tel:+919384291622"
                  className="font-medium text-[#0F5E63] hover:underline"
                >
                  +91 93842 91622
                </a>
                <span className="text-[#D6CFC3]">|</span>
                <a
                  href="https://wa.me/919384291622"
                  target="_blank"
                  rel="noreferrer"
                  className="text-[#57534E] hover:text-[#0F5E63] hover:underline"
                >
                  Open WhatsApp Chat →
                </a>
              </div>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <Mail className="mt-0.5 h-5 w-5 text-[#0F5E63]" />
            <div>
              <h3 className="text-sm font-semibold text-[#1C1917]">Email</h3>
              <p className="text-sm text-[#57534E]">hello@alpharesinstudio.in</p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <MapPin className="mt-0.5 h-5 w-5 text-[#0F5E63]" />
            <div>
              <h3 className="text-sm font-semibold text-[#1C1917]">Studio Address</h3>
              <p className="text-sm text-[#57534E]">
                Alwarpet, Chennai 600018, Tamil Nadu (Varmala drop-off by appointment)
              </p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <Clock className="mt-0.5 h-5 w-5 text-[#0F5E63]" />
            <div>
              <h3 className="text-sm font-semibold text-[#1C1917]">Hours</h3>
              <p className="text-sm text-[#57534E]">Mon–Sat, 10:00 AM – 7:00 PM IST</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
