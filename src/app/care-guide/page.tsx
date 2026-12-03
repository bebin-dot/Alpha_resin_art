import { Droplets, ShieldAlert, Sun, Thermometer } from "lucide-react";

export const metadata = {
  title: "Resin Care Guide",
  description: "How to clean, display, and protect your handmade epoxy resin art for years of gloss.",
};

const TIPS = [
  {
    icon: Droplets,
    title: "Gentle Cleaning Only",
    body: "Wipe dust or beverage rings with a soft microfiber cloth and plain water or mild dish soap. Avoid acetone, alcohol sprays, or abrasive scrub pads that can dull the mirror topcoat.",
  },
  {
    icon: Thermometer,
    title: "Heat & Kitchenware Use",
    body: "Our coasters handle hot chai and coffee mugs up to 75°C. Avoid placing pressure cookers, hot cast-iron pans straight from a flame, or sharp steak knives directly onto resin trays.",
  },
  {
    icon: Sun,
    title: "Sunlight & Color Longevity",
    body: "All pieces use UV-inhibited resin, yet prolonged harsh afternoon sun on preserved wedding flowers can gradually warm natural petals. Display keepsakes indoors in bright indirect light.",
  },
  {
    icon: ShieldAlert,
    title: "Wall Mounting & Jewelry Care",
    body: "Mount clocks and birch panels on masonry wall plugs rated for the stated weight. Store botanical resin jewelry in its velvet pouch away from perfume mists.",
  },
];

export default function CareGuidePage() {
  return (
    <div className="mx-auto my-8 max-w-4xl rounded-3xl border border-white/25 bg-[#FAF8F5]/92 px-4 py-12 shadow-2xl backdrop-blur-md sm:px-6 lg:px-8">
      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#0F5E63]">
        Preserve The Shine
      </p>
      <h1 className="font-display mt-2 text-4xl font-semibold text-[#1C1917] sm:text-5xl">
        Resin Art Care Guide
      </h1>
      <p className="mt-3 text-base text-[#57534E]">
        Cured epoxy resin is shatter-resistant and water-proof, yet a few simple
        habits keep its glass-like depth flawless for decades.
      </p>

      <div className="mt-8 grid gap-5 sm:grid-cols-2">
        {TIPS.map((tip) => {
          const Icon = tip.icon;
          return (
            <div
              key={tip.title}
              className="rounded-2xl border border-[#E7E1D6] bg-white p-6"
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#F3EFE8] text-[#0F5E63]">
                <Icon className="h-5 w-5" />
              </div>
              <h2 className="font-display mt-4 text-2xl font-semibold text-[#1C1917]">
                {tip.title}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[#57534E]">
                {tip.body}
              </p>
            </div>
          );
        })}
      </div>
    </div>
  );
}
