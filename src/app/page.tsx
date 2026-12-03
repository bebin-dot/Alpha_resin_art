import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  Award,
  Camera,
  Heart,
  PackageCheck,
  ShieldCheck,
  Sparkles,
  Star,
  Truck,
} from "lucide-react";
import {
  CATEGORIES,
  INSTAGRAM_POSTS,
  PRODUCTS,
  TESTIMONIALS,
} from "@/data/catalog";
import { ProductCard } from "@/components/product/ProductCard";
import { VipSignup } from "@/components/home/VipSignup";

const TRUST_ITEMS = [
  {
    icon: Award,
    title: "100% Handmade",
    subtitle: "Small-batch poured & cured in Chennai",
  },
  {
    icon: ShieldCheck,
    title: "Secure Payment",
    subtitle: "UPI, Cards, Net Banking & GST Invoices",
  },
  {
    icon: PackageCheck,
    title: "Safe Packaging",
    subtitle: "Honeycomb foam & shatterproof boxing",
  },
  {
    icon: Truck,
    title: "Delivery Across India",
    subtitle: "Express Tamil Nadu & insured Pan-India",
  },
];

export default function HomePage() {
  const bestSellers = PRODUCTS.filter((p) =>
    p.badges.includes("Bestseller")
  ).slice(0, 4);
  const newArrivals = PRODUCTS.filter(
    (p) => p.badges.includes("New") || p.badges.includes("Limited")
  ).slice(0, 4);

  return (
    <div className="pb-16">
      {/* 1. Hero Banner over Alpha Resin Art Background */}
      <section className="relative overflow-hidden border-b border-white/15">
        <div className="mx-auto grid max-w-7xl items-center gap-8 px-4 py-12 sm:px-6 md:py-16 lg:grid-cols-12 lg:gap-12 lg:px-8 lg:py-20">
          <div className="rounded-3xl border border-white/15 bg-black/45 p-6 backdrop-blur-md sm:p-8 lg:col-span-6">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#C59B43]/50 bg-black/50 px-3.5 py-1 text-xs font-semibold uppercase tracking-widest text-[#F4EBD4]">
              <Sparkles className="h-3.5 w-3.5 text-[#C59B43]" />
              Gallery-Grade Handmade Resin Art
            </span>
            <h1 className="font-display mt-4 text-4xl leading-[1.08] font-semibold tracking-tight text-[#FAF8F5] sm:text-5xl lg:text-6xl">
              Liquid Gloss, Ocean Depth &amp; Heirloom Keepsakes.
            </h1>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-[#E7E1D6] sm:text-lg">
              Hand-poured coasters, silent geode wall clocks, serving trays, and
              bespoke wedding varmala preservations—ordered effortlessly online
              without waiting in DMs.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3.5">
              <Link
                href="/shop"
                className="inline-flex items-center gap-2 rounded-full bg-[#C59B43] px-7 py-3.5 text-sm font-semibold text-[#1C1917] shadow-md transition hover:bg-[#D5AF5C]"
              >
                Shop Now <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/collections/custom-nameplates"
                className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-6 py-3.5 text-sm font-semibold text-[#FAF8F5] backdrop-blur-xs transition hover:bg-white/20"
              >
                Explore Custom Gifts
              </Link>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-6 border-t border-white/15 pt-6 text-xs text-[#D6CFC3] sm:text-sm">
              <div>
                <span className="block font-display text-2xl font-bold text-[#F4EBD4]">
                  4.9★
                </span>
                300+ Verified Buyers
              </div>
              <div className="h-8 w-px bg-white/20" />
              <div>
                <span className="block font-display text-2xl font-bold text-[#F4EBD4]">
                  72 Hr
                </span>
                Multi-Layer Cure
              </div>
              <div className="h-8 w-px bg-white/20" />
              <div>
                <span className="block font-display text-2xl font-bold text-[#F4EBD4]">
                  Zero
                </span>
                DM Ordering Hassle
              </div>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="resin-gloss relative aspect-[4/3] overflow-hidden rounded-3xl border border-white/25 bg-black/30 shadow-2xl sm:aspect-[16/11]">
              <Image
                src="/images/hero-resin.jpg"
                alt="Handcrafted ocean teal resin serving tray, wave coasters, and amethyst geode art in studio morning light"
                fill
                preload={true}
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
              <div className="absolute right-4 bottom-4 left-4 flex items-center justify-between rounded-2xl bg-[#1C1917]/80 px-4 py-3 text-white backdrop-blur-md">
                <div>
                  <p className="text-[11px] uppercase tracking-wider text-[#F4EBD4]">
                    Featured Studio Pour
                  </p>
                  <p className="font-display text-lg font-medium">
                    Andaman Ocean &amp; 24k Gold Leaf Series
                  </p>
                </div>
                <Link
                  href="/products/andaman-tide-ocean-coaster-set"
                  className="shrink-0 rounded-full bg-[#C59B43] px-4 py-1.5 text-xs font-semibold text-[#1C1917] transition hover:bg-[#D5AF5C]"
                >
                  View Piece
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Trust Badges */}
      <section className="border-b border-[#E7E1D6] bg-[#FAF8F5]/92 backdrop-blur-md">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-4 px-4 py-6 sm:px-6 lg:grid-cols-4 lg:gap-6 lg:px-8">
          {TRUST_ITEMS.map((item) => {
            const Icon = item.icon;
            return (
              <div key={item.title} className="flex items-start gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#F3EFE8] text-[#0F5E63]">
                  <Icon className="h-5 w-5" />
                </div>
                <div>
                  <h2 className="font-sans text-sm font-semibold text-[#1C1917]">
                    {item.title}
                  </h2>
                  <p className="mt-0.5 text-xs text-[#78716C]">
                    {item.subtitle}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* 3. Featured Collections */}
      <section className="mx-auto mt-10 max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl border border-white/25 bg-[#FAF8F5]/92 p-6 shadow-2xl backdrop-blur-md sm:p-8">
          <div className="flex items-end justify-between gap-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#0F5E63]">
                Curated Categories
              </p>
              <h2 className="font-display mt-1 text-3xl font-semibold text-[#1C1917] sm:text-4xl">
                Shop by Collection
              </h2>
            </div>
            <Link
              href="/shop"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0F5E63] hover:text-[#093E42]"
            >
              View All 12 Pieces <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-7 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
            {CATEGORIES.map((category) => (
              <Link
                key={category.id}
                href={`/collections/${category.slug}`}
                className="group overflow-hidden rounded-2xl border border-[#E7E1D6] bg-white transition hover:-translate-y-0.5 hover:border-[#0F5E63]/50 hover:shadow-md"
              >
                <div className="resin-gloss relative aspect-square overflow-hidden bg-[#F3EFE8]">
                  <Image
                    src={category.image}
                    alt={category.name}
                    fill
                    sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 16vw"
                    className="object-cover transition duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="p-3 text-center">
                  <h3 className="font-display text-lg font-semibold text-[#1C1917] group-hover:text-[#0F5E63]">
                    {category.name}
                  </h3>
                  <p className="mt-0.5 line-clamp-1 text-[11px] text-[#78716C]">
                    {category.tagline}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Best Sellers */}
      <section className="mx-auto mt-10 max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl border border-white/25 bg-[#FAF8F5]/92 p-6 shadow-2xl backdrop-blur-md sm:p-8">
          <div className="flex items-end justify-between gap-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C59B43]">
                Collector Favorites
              </p>
              <h2 className="font-display mt-1 text-3xl font-semibold text-[#1C1917] sm:text-4xl">
                Best Sellers
              </h2>
            </div>
            <Link
              href="/shop?sort=popularity"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0F5E63] hover:text-[#093E42]"
            >
              See All <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-7 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {bestSellers.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* 5. Custom Keepsake Spotlight */}
      <section className="mx-auto mt-10 max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-8 overflow-hidden rounded-3xl border border-white/25 bg-[#F3EFE8]/95 p-6 shadow-2xl backdrop-blur-md sm:p-10 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <span className="inline-block rounded-full bg-[#4D2948] px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-white">
              Custom &amp; Made to Order
            </span>
            <h2 className="font-display mt-3 text-3xl font-semibold text-[#1C1917] sm:text-4xl">
              Preserve Wedding Garlands &amp; Craft Custom Door Nameplates
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#57534E] sm:text-base">
              Skip weeks of Instagram DM back-and-forth. Customize names, dates,
              palette tones, and upload your reference photo directly on the
              product page—we share a layout mockup before your final pour.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                href="/products/custom-wedding-varmala-preservation-block"
                className="rounded-full bg-[#1C1917] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#0F5E63]"
              >
                Customize Varmala Block
              </Link>
              <Link
                href="/products/personalized-housewarming-door-nameplate"
                className="rounded-full border border-[#1C1917]/20 bg-white px-6 py-3 text-sm font-semibold text-[#1C1917] transition hover:border-[#0F5E63]"
              >
                Design Door Nameplate
              </Link>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3.5 lg:col-span-6">
            <div className="relative aspect-square overflow-hidden rounded-2xl shadow-md">
              <Image
                src="/images/prod-varmala-nameplate.jpg"
                alt="Custom wedding varmala flower preservation resin block"
                fill
                sizes="(max-width: 1024px) 50vw, 25vw"
                className="object-cover"
              />
            </div>
            <div className="relative aspect-square overflow-hidden rounded-2xl shadow-md">
              <Image
                src="/images/prod-housewarming-nameplate.jpg"
                alt="Personalized ocean teal and gold resin housewarming nameplate"
                fill
                sizes="(max-width: 1024px) 50vw, 25vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 6. New Arrivals */}
      <section className="mx-auto mt-10 max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl border border-white/25 bg-[#FAF8F5]/92 p-6 shadow-2xl backdrop-blur-md sm:p-8">
          <div className="flex items-end justify-between gap-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#0F5E63]">
                Fresh From The Studio
              </p>
              <h2 className="font-display mt-1 text-3xl font-semibold text-[#1C1917] sm:text-4xl">
                New Arrivals &amp; Limited Pours
              </h2>
            </div>
            <Link
              href="/shop?sort=newest"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0F5E63] hover:text-[#093E42]"
            >
              Explore New <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-7 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {newArrivals.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* 7. Customer Reviews & Testimonials */}
      <section className="mx-auto mt-10 max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl border border-white/25 bg-[#FAF8F5]/92 p-6 shadow-2xl backdrop-blur-md sm:p-8">
          <div className="text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C59B43]">
              Collector Love
            </p>
            <h2 className="font-display mt-1 text-3xl font-semibold text-[#1C1917] sm:text-4xl">
              Trusted Across Indian Homes
            </h2>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-3">
            {TESTIMONIALS.map((t) => (
              <blockquote
                key={t.id}
                className="flex flex-col justify-between rounded-2xl border border-[#E7E1D6] bg-white p-6"
              >
                <div>
                  <div className="flex items-center gap-1 text-[#C59B43]">
                    {[1, 2, 3, 4, 5].map((i) => (
                      <Star key={i} className="h-4 w-4 fill-[#C59B43]" />
                    ))}
                  </div>
                  <p className="mt-4 text-sm leading-relaxed text-[#1C1917]">
                    &ldquo;{t.quote}&rdquo;
                  </p>
                </div>
                <footer className="mt-5 border-t border-[#F3EFE8] pt-3">
                  <p className="text-sm font-semibold text-[#1C1917]">
                    {t.name}{" "}
                    <span className="font-normal text-[#78716C]">· {t.city}</span>
                  </p>
                  <p className="text-xs text-[#0F5E63]">{t.item}</p>
                </footer>
              </blockquote>
            ))}
          </div>
        </div>
      </section>

      {/* 8. Instagram Feed Section */}
      <section className="mx-auto mt-10 max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl border border-white/25 bg-[#FAF8F5]/92 p-6 shadow-2xl backdrop-blur-md sm:p-8">
          <div className="flex flex-col items-start justify-between gap-3 sm:flex-row sm:items-end">
            <div>
              <p className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-[#0F5E63]">
                <Camera className="h-3.5 w-3.5" /> @alpharesinstudio
              </p>
              <h2 className="font-display mt-1 text-3xl font-semibold text-[#1C1917] sm:text-4xl">
                From Our Pouring Table
              </h2>
            </div>
            <Link
              href="/about"
              className="text-sm font-semibold text-[#57534E] hover:text-[#0F5E63]"
            >
              Behind the scenes →
            </Link>
          </div>

          <div className="mt-6 grid grid-cols-2 gap-4 lg:grid-cols-4">
            {INSTAGRAM_POSTS.map((post) => (
              <Link
                key={post.id}
                href="/shop"
                className="group relative aspect-square overflow-hidden rounded-2xl bg-[#F3EFE8]"
              >
                <Image
                  src={post.image}
                  alt={post.caption}
                  fill
                  sizes="(max-width: 640px) 50vw, 25vw"
                  className="object-cover transition duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-black/70 via-black/15 to-transparent p-4 opacity-95 transition group-hover:opacity-100">
                  <span className="inline-flex items-center gap-1 text-xs font-medium text-[#F4EBD4]">
                    <Heart className="h-3.5 w-3.5 fill-[#F4EBD4]" /> {post.likes}
                  </span>
                  <p className="mt-1 line-clamp-2 text-xs text-white">
                    {post.caption}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 9. Newsletter / WhatsApp VIP Signup */}
      <section className="mx-auto mt-10 max-w-7xl px-4 sm:px-6 lg:px-8">
        <VipSignup />
      </section>
    </div>
  );
}
