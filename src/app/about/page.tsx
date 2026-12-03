import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Layers, ShieldCheck, Sparkles } from "lucide-react";

export const metadata = {
  title: "Our Story",
  description: "Meet the Chennai resin studio behind Alpha Resin Studio's multi-layered handmade art.",
};

export default function AboutPage() {
  return (
    <div className="mx-auto my-8 max-w-5xl rounded-3xl border border-white/25 bg-[#FAF8F5]/92 px-4 py-12 shadow-2xl backdrop-blur-md sm:px-6 lg:px-8">
      <div className="text-center">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#0F5E63]">
          Chennai Craft Studio
        </p>
        <h1 className="font-display mt-2 text-4xl font-semibold text-[#1C1917] sm:text-5xl">
          Poured in Small Batches. Cured Like Glass.
        </h1>
        <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-[#57534E]">
          Alpha Resin Studio started with a simple frustration: buying handmade
          resin art in India meant waiting days for Instagram DM replies and
          manual bank transfers. We built a transparent, gallery-grade studio
          where every piece is photographed in honest daylight and shipped safely
          to your door.
        </p>
      </div>

      <div className="relative mt-10 aspect-[16/9] overflow-hidden rounded-3xl border border-[#E7E1D6] shadow-lg">
        <Image
          src="/images/hero-resin-2.jpg"
          alt="Handmade resin serving tray, coasters, and amethyst geode on travertine plinth"
          fill
          sizes="(max-width: 1024px) 100vw, 960px"
          className="object-cover"
        />
      </div>

      <div className="mt-12 grid gap-6 md:grid-cols-3">
        <div className="rounded-2xl border border-[#E7E1D6] bg-white p-6">
          <Layers className="h-6 w-6 text-[#0F5E63]" />
          <h2 className="font-display mt-3 text-2xl font-semibold">
            72-Hour Multi-Layer Cure
          </h2>
          <p className="mt-2 text-sm text-[#57534E]">
            Every ocean wave and geode depth takes 3 to 5 separate pours in a
            dust-free tent for zero cloudiness and mirror gloss.
          </p>
        </div>
        <div className="rounded-2xl border border-[#E7E1D6] bg-white p-6">
          <Sparkles className="h-6 w-6 text-[#C59B43]" />
          <h2 className="font-display mt-3 text-2xl font-semibold">
            UV-Stabilized Epoxy
          </h2>
          <p className="mt-2 text-sm text-[#57534E]">
            We use non-toxic, VOC-free, UV-inhibited European-grade art resin
            paired with 24k gold leaf and natural quartz crystals.
          </p>
        </div>
        <div className="rounded-2xl border border-[#E7E1D6] bg-white p-6">
          <ShieldCheck className="h-6 w-6 text-[#0F5E63]" />
          <h2 className="font-display mt-3 text-2xl font-semibold">
            Zero-Breakage Guarantee
          </h2>
          <p className="mt-2 text-sm text-[#57534E]">
            Double-boxed honeycomb foam corners ensure delicate wall clocks and
            trays arrive pristine from Tamil Nadu to anywhere in India.
          </p>
        </div>
      </div>

      <div className="mt-12 text-center">
        <Link
          href="/shop"
          className="inline-flex items-center gap-2 rounded-full bg-[#0F5E63] px-7 py-3.5 text-sm font-semibold text-white transition hover:bg-[#093E42]"
        >
          Explore the Collection <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </div>
  );
}
