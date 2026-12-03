import Link from "next/link";
import Image from "next/image";
import { Sparkles } from "lucide-react";
import { Product } from "@/types/store";
import { formatINR, getDiscountPercent } from "@/lib/format";
import { Badge } from "@/components/ui/Badge";
import { RatingStars } from "@/components/ui/RatingStars";

export function ProductCard({ product }: { product: Product }) {
  const effectivePrice = product.salePrice ?? product.price;
  const discount = getDiscountPercent(product.price, product.salePrice);

  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-[#E7E1D6] bg-white transition duration-300 hover:-translate-y-0.5 hover:border-[#C59B43]/60 hover:shadow-lg">
      <Link
        href={`/products/${product.slug}`}
        className="resin-gloss relative aspect-square w-full overflow-hidden bg-[#F3EFE8]"
      >
        <Image
          src={product.images[0]}
          alt={product.name}
          fill
          sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
          className="object-cover transition duration-700 group-hover:scale-105"
        />

        {/* Top-left badges */}
        <div className="absolute top-3 left-3 flex flex-wrap gap-1.5">
          {product.badges.slice(0, 2).map((badge) => (
            <Badge key={badge} label={badge} />
          ))}
        </div>

        {/* Discount tag */}
        {discount && (
          <span className="absolute top-3 right-3 rounded-full bg-white/95 px-2.5 py-0.5 text-[11px] font-bold text-[#0F5E63] shadow-xs">
            -{discount}%
          </span>
        )}

        {/* Customizable indicator */}
        {product.customizable && (
          <span className="absolute bottom-3 left-3 inline-flex items-center gap-1 rounded-full bg-[#1C1917]/80 px-2.5 py-1 text-[11px] font-medium text-[#FAF8F5] backdrop-blur-xs">
            <Sparkles className="h-3 w-3 text-[#C59B43]" />
            Customizable
          </span>
        )}
      </Link>

      <div className="flex flex-1 flex-col justify-between p-4">
        <div>
          <div className="flex items-center justify-between gap-2">
            <span className="text-[11px] font-semibold uppercase tracking-wider text-[#78716C]">
              {product.categoryName}
            </span>
            <RatingStars rating={product.rating} count={product.reviewCount} />
          </div>

          <Link href={`/products/${product.slug}`} className="mt-1.5 block">
            <h3 className="font-display text-xl font-semibold leading-snug text-[#1C1917] transition group-hover:text-[#0F5E63]">
              {product.name}
            </h3>
          </Link>

          <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-[#57534E]">
            {product.shortTagline}
          </p>
        </div>

        <div className="mt-3.5 flex items-center justify-between border-t border-[#F3EFE8] pt-3">
          <div className="flex items-baseline gap-2">
            <span className="text-base font-bold text-[#1C1917]">
              {formatINR(effectivePrice)}
            </span>
            {product.salePrice && (
              <span className="text-xs text-[#78716C] line-through">
                {formatINR(product.price)}
              </span>
            )}
          </div>

          {/* Color swatches preview */}
          <div className="flex items-center gap-1" aria-label="Available color tones">
            {product.variants.colors.slice(0, 3).map((c) => (
              <span
                key={c.value}
                title={c.label}
                className="h-3.5 w-3.5 rounded-full border border-[#E7E1D6]"
                style={{ backgroundColor: c.hex ?? "#0F5E63" }}
              />
            ))}
          </div>
        </div>
      </div>
    </article>
  );
}
