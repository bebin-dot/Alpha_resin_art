export const metadata = {
  title: "FAQ & Shipping Policy",
  description: "Answers on Pan-India shipping, Tamil Nadu express delivery, fragile replacements, and custom varmala orders.",
};

const FAQS = [
  {
    q: "How long does delivery take across India?",
    a: "Ready-made pieces dispatch within 24–48 hours from Chennai. Delivery takes 2–3 business days within Tamil Nadu and 4–7 business days across metros and rest of India. Made-to-order nameplates ship in 5–7 days; varmala flower preservations require 12–14 days for silica drying and multi-layer curing.",
  },
  {
    q: "What happens if an item is damaged in transit?",
    a: "Every parcel is insured and double-boxed with honeycomb foam corners. If anything arrives chipped or cracked, share an unboxing video within 48 hours of delivery and we replace it free of cost.",
  },
  {
    q: "How do I send my wedding varmala or bouquet flowers?",
    a: "Right after placing a custom varmala order, you receive step-by-step breathable box packing instructions and our Chennai studio address. You can courier blooms via any express parcel service within 3–5 days of your ceremony.",
  },
  {
    q: "Can I preview my custom nameplate before the final resin pour?",
    a: "Yes! For all personalized nameplates and varmala blocks, we share a high-resolution digital font and layout mockup for your approval before locking the letters in resin.",
  },
  {
    q: "Do you provide GST invoices and Cash on Delivery?",
    a: "Yes, every order includes an automated GST-compliant invoice. Cash on Delivery is available on eligible ready-made orders, while custom personalized orders require an advance confirmation.",
  },
];

export default function FaqPage() {
  return (
    <div className="mx-auto my-8 max-w-3xl rounded-3xl border border-white/25 bg-[#FAF8F5]/92 px-4 py-12 shadow-2xl backdrop-blur-md sm:px-6 lg:px-8">
      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#0F5E63]">
        Policies &amp; Help
      </p>
      <h1 className="font-display mt-2 text-4xl font-semibold text-[#1C1917] sm:text-5xl">
        Frequently Asked Questions
      </h1>
      <div className="mt-8 space-y-4">
        {FAQS.map((item) => (
          <div
            key={item.q}
            className="rounded-2xl border border-[#E7E1D6] bg-white p-6"
          >
            <h2 className="font-display text-2xl font-semibold text-[#1C1917]">
              {item.q}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#57534E]">
              {item.a}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
