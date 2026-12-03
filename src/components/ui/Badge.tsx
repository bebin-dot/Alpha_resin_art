import { ProductBadge } from "@/types/store";

const BADGE_STYLES: Record<ProductBadge, string> = {
  New: "bg-[#0F5E63] text-white",
  Bestseller: "bg-[#C59B43] text-[#1C1917]",
  Limited: "bg-[#4D2948] text-white",
  "Made to Order": "bg-[#1C1917] text-[#FAF8F5]",
};

export function Badge({
  label,
  className = "",
}: {
  label: ProductBadge;
  className?: string;
}) {
  return (
    <span
      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-semibold tracking-wider uppercase shadow-sm ${BADGE_STYLES[label]} ${className}`}
    >
      {label}
    </span>
  );
}
