"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import {
  Camera,
  Check,
  ChevronDown,
  MapPin,
  MessageCircle,
  Pause,
  Play,
  ShieldCheck,
  Sparkles,
  Truck,
  Upload,
  ZoomIn,
  ZoomOut,
} from "lucide-react";
import { Product } from "@/types/store";
import {
  estimateDeliveryByPin,
  formatINR,
  getDiscountPercent,
} from "@/lib/format";
import { useCart } from "@/components/layout/CartProvider";
import { Badge } from "@/components/ui/Badge";
import { RatingStars } from "@/components/ui/RatingStars";
import { ProductCard } from "@/components/product/ProductCard";

function GlossVideoReel({
  images,
  label,
}: {
  images: string[];
  label: string;
}) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const progressRef = useRef(0);
  const [playing, setPlaying] = useState(true);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let rafId = 0;
    let cancelled = false;
    const loaded: HTMLImageElement[] = [];

    images.forEach((src) => {
      const img = new window.Image();
      img.src = src;
      loaded.push(img);
    });

    const duration = 9000;
    const start = performance.now() - progressRef.current * duration;

    const render = (now: number) => {
      if (cancelled) return;
      const elapsed = playing
        ? (now - start) % duration
        : progressRef.current * duration;
      const t = elapsed / duration;
      if (playing) {
        progressRef.current = t;
        setProgress(t);
      }

      const w = canvas.width;
      const h = canvas.height;
      ctx.clearRect(0, 0, w, h);

      const idx = Math.floor(t * loaded.length) % loaded.length;
      const localT = (t * loaded.length) % 1;
      const img = loaded[idx];

      if (img && img.complete && img.naturalWidth > 0) {
        const scale = 1.0 + 0.08 * Math.sin(localT * Math.PI);
        const dw = w * scale;
        const dh = h * scale;
        const dx = (w - dw) / 2;
        const dy = (h - dh) / 2;
        ctx.drawImage(img, dx, dy, dw, dh);

        // Moving glossy studio light sweep across resin surface
        const sweepX = -w * 0.4 + localT * w * 1.8;
        const grad = ctx.createLinearGradient(sweepX - 120, 0, sweepX + 120, h);
        grad.addColorStop(0, "rgba(255,255,255,0)");
        grad.addColorStop(0.5, "rgba(255,255,255,0.26)");
        grad.addColorStop(1, "rgba(255,255,255,0)");
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, w, h);
      }

      if (playing) {
        rafId = requestAnimationFrame(render);
      }
    };

    rafId = requestAnimationFrame(render);
    return () => {
      cancelled = true;
      cancelAnimationFrame(rafId);
    };
  }, [images, playing]);

  return (
    <div className="relative h-full w-full bg-[#1C1917]">
      <canvas
        ref={canvasRef}
        width={800}
        height={800}
        className="h-full w-full object-cover"
      />
      <div className="absolute top-3 left-3 rounded-full bg-black/70 px-3 py-1 text-[11px] font-medium text-[#F4EBD4] backdrop-blur-xs">
        Studio Video Preview · {label}
      </div>
      <div className="absolute right-3 bottom-3 left-3 flex items-center gap-3 rounded-2xl bg-black/65 px-3.5 py-2.5 text-white backdrop-blur-md">
        <button
          type="button"
          onClick={() => setPlaying((p) => !p)}
          className="flex h-8 w-8 items-center justify-center rounded-full bg-[#C59B43] text-[#1C1917]"
          aria-label={playing ? "Pause product reel" : "Play product reel"}
        >
          {playing ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
        </button>
        <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-white/25">
          <div
            className="h-full bg-[#C59B43] transition-[width] duration-75"
            style={{ width: `${Math.round(progress * 100)}%` }}
          />
        </div>
        <span className="text-[11px] font-medium text-[#FAF8F5]">0:12</span>
      </div>
    </div>
  );
}

export function ProductDetailClient({
  product,
  relatedProducts,
}: {
  product: Product;
  relatedProducts: Product[];
}) {
  const { addItem } = useCart();
  const router = useRouter();

  // Media gallery state
  const [activeMediaIndex, setActiveMediaIndex] = useState<number>(0);
  const [isVideoMode, setIsVideoMode] = useState<boolean>(false);
  const [isZoomed, setIsZoomed] = useState<boolean>(false);
  const [zoomOrigin, setZoomOrigin] = useState<{ x: number; y: number }>({
    x: 50,
    y: 50,
  });

  // Variant state
  const [selectedSize, setSelectedSize] = useState(
    product.variants.sizes[0]?.value ?? "Standard"
  );
  const [selectedColor, setSelectedColor] = useState(
    product.variants.colors[0]?.label ?? "Default"
  );
  const [selectedShape, setSelectedShape] = useState(
    product.variants.shapes[0]?.value ?? "Standard"
  );

  // Customization state
  const [customText, setCustomText] = useState("");
  const [customDate, setCustomDate] = useState("");
  const [referencePhotoName, setReferencePhotoName] = useState("");
  const [referencePreviewUrl, setReferencePreviewUrl] = useState<string | null>(
    null
  );

  // Delivery PIN estimator state
  const [pinInput, setPinInput] = useState("600001");
  const [checkedPin, setCheckedPin] = useState("600001");

  // Accordion state
  const [openSection, setOpenSection] = useState<
    "description" | "materials" | "care"
  >("description");

  // Share state
  const [copiedLink, setCopiedLink] = useState(false);

  const activeSizeObj = product.variants.sizes.find(
    (s) => s.value === selectedSize
  );
  const sizeDelta = activeSizeObj?.priceDelta ?? 0;
  const basePrice = product.salePrice ?? product.price;
  const finalUnitPrice = basePrice + sizeDelta;
  const compareAtPrice = product.salePrice ? product.price + sizeDelta : null;
  const discount = compareAtPrice
    ? getDiscountPercent(compareAtPrice, finalUnitPrice)
    : null;

  const isMadeToOrder = product.badges.includes("Made to Order");
  const pinEstimate = useMemo(
    () => estimateDeliveryByPin(checkedPin, finalUnitPrice, isMadeToOrder),
    [checkedPin, finalUnitPrice, isMadeToOrder]
  );

  const handleMouseMoveZoom = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!isZoomed) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setZoomOrigin({ x, y });
  };

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setReferencePhotoName(file.name);
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") {
        setReferencePreviewUrl(reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  const buildSelectedCartItem = () => ({
    productId: product.id,
    slug: product.slug,
    name: product.name,
    image: product.images[0],
    unitPrice: finalUnitPrice,
    quantity: 1,
    selectedSize,
    selectedColor,
    selectedShape,
    customization: product.customizable
      ? {
          customText: customText.trim() || undefined,
          customDate: customDate.trim() || undefined,
          referencePhotoName: referencePhotoName || undefined,
        }
      : undefined,
  });

  const handleAddToBag = () => {
    addItem(buildSelectedCartItem(), true);
  };

  const handleBuyNow = () => {
    addItem(buildSelectedCartItem(), false);
    router.push("/checkout");
  };

  const handleCopyShareLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 2000);
    } catch {
      setCopiedLink(true);
    }
  };

  const whatsappShareUrl = `https://wa.me/?text=${encodeURIComponent(
    `Check out ${product.name} (${formatINR(finalUnitPrice)}) from Alpha Resin Studio!`
  )}`;
  const studioWhatsappUrl = `https://wa.me/919384291622?text=${encodeURIComponent(
    `Hi Alpha Resin Studio, I have a question about "${product.name}" (${selectedSize}, ${selectedColor}).`
  )}`;

  return (
    <div className="mx-auto my-6 max-w-7xl rounded-3xl border border-white/25 bg-[#FAF8F5]/92 px-4 pt-6 pb-28 shadow-2xl backdrop-blur-md sm:px-6 lg:px-8 lg:pt-10 lg:pb-16">
      {/* Breadcrumbs */}
      <nav className="mb-6 flex flex-wrap items-center gap-2 text-xs text-[#78716C]">
        <Link href="/" className="hover:text-[#0F5E63]">
          Home
        </Link>
        <span>/</span>
        <Link
          href={`/collections/${product.category}`}
          className="hover:text-[#0F5E63]"
        >
          {product.categoryName}
        </Link>
        <span>/</span>
        <span className="font-medium text-[#1C1917]">{product.name}</span>
      </nav>

      {/* Main 2-column PDP grid */}
      <div className="grid gap-8 lg:grid-cols-12 lg:gap-12">
        {/* Left: 4+ Image Gallery with Zoom & Video Reel */}
        <div className="lg:col-span-6">
          <div className="lg:sticky lg:top-24">
            <div
              onMouseMove={handleMouseMoveZoom}
              onClick={() => !isVideoMode && setIsZoomed((z) => !z)}
              className={`relative aspect-square overflow-hidden rounded-3xl border border-[#E7E1D6] bg-[#F3EFE8] shadow-sm ${
                !isVideoMode ? "cursor-zoom-in" : ""
              }`}
            >
              {isVideoMode ? (
                <GlossVideoReel
                  images={product.images}
                  label={product.videoLabel ?? "Studio Gloss Preview"}
                />
              ) : (
                <>
                  <Image
                    src={product.images[activeMediaIndex]}
                    alt={`${product.name} view ${activeMediaIndex + 1}`}
                    fill
                    preload={true}
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover transition-transform duration-200"
                    style={{
                      transform: isZoomed ? "scale(2)" : "scale(1)",
                      transformOrigin: `${zoomOrigin.x}% ${zoomOrigin.y}%`,
                    }}
                  />
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      setIsZoomed((z) => !z);
                    }}
                    className="absolute right-3.5 bottom-3.5 inline-flex items-center gap-1.5 rounded-full bg-white/90 px-3 py-1.5 text-xs font-semibold text-[#1C1917] shadow-sm backdrop-blur-xs"
                  >
                    {isZoomed ? (
                      <>
                        <ZoomOut className="h-3.5 w-3.5 text-[#0F5E63]" /> Reset Zoom
                      </>
                    ) : (
                      <>
                        <ZoomIn className="h-3.5 w-3.5 text-[#0F5E63]" /> Tap to Zoom
                      </>
                    )}
                  </button>
                </>
              )}

              <div className="absolute top-3.5 left-3.5 flex flex-wrap gap-1.5">
                {product.badges.map((b) => (
                  <Badge key={b} label={b} />
                ))}
              </div>
            </div>

            {/* Thumbnails strip (4+ photos + video toggle) */}
            <div className="mt-3.5 grid grid-cols-5 gap-2.5">
              {product.images.map((img, idx) => (
                <button
                  key={`${img}-${idx}`}
                  type="button"
                  onClick={() => {
                    setIsVideoMode(false);
                    setIsZoomed(false);
                    setActiveMediaIndex(idx);
                  }}
                  className={`relative aspect-square overflow-hidden rounded-xl border-2 bg-[#F3EFE8] transition ${
                    !isVideoMode && activeMediaIndex === idx
                      ? "border-[#0F5E63] ring-2 ring-[#0F5E63]/20"
                      : "border-transparent opacity-80 hover:opacity-100"
                  }`}
                  aria-label={`View image ${idx + 1}`}
                >
                  <Image
                    src={img}
                    alt={`${product.name} thumbnail ${idx + 1}`}
                    fill
                    sizes="96px"
                    className="object-cover"
                  />
                </button>
              ))}

              <button
                type="button"
                onClick={() => {
                  setIsZoomed(false);
                  setIsVideoMode(true);
                }}
                className={`relative flex aspect-square flex-col items-center justify-center gap-1 overflow-hidden rounded-xl border-2 bg-[#1C1917] text-white transition ${
                  isVideoMode
                    ? "border-[#C59B43] ring-2 ring-[#C59B43]/30"
                    : "border-transparent opacity-90 hover:opacity-100"
                }`}
                aria-label="Play short product video reel"
              >
                <Play className="h-5 w-5 fill-[#C59B43] text-[#C59B43]" />
                <span className="text-[10px] font-semibold uppercase tracking-wider">
                  Video
                </span>
              </button>
            </div>
          </div>
        </div>

        {/* Right: Info, Variants, Customization, PIN Estimator, CTAs */}
        <div className="lg:col-span-6">
          <div className="flex items-center justify-between gap-3">
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#0F5E63]">
              {product.categoryName}
            </span>
            <RatingStars
              rating={product.rating}
              count={product.reviewCount}
              size="md"
            />
          </div>

          <h1 className="font-display mt-2 text-3xl font-semibold leading-tight text-[#1C1917] sm:text-4xl">
            {product.name}
          </h1>
          <p className="mt-2 text-sm text-[#57534E] sm:text-base">
            {product.shortTagline}
          </p>

          {/* Price & Stock */}
          <div className="mt-5 flex flex-wrap items-baseline gap-3 border-y border-[#E7E1D6] py-4">
            <span className="text-3xl font-bold text-[#1C1917]">
              {formatINR(finalUnitPrice)}
            </span>
            {compareAtPrice && (
              <span className="text-base text-[#78716C] line-through">
                {formatINR(compareAtPrice)}
              </span>
            )}
            {discount && (
              <span className="rounded-full bg-[#0F5E63]/10 px-3 py-0.5 text-xs font-bold text-[#0F5E63]">
                Save {discount}%
              </span>
            )}
            <span className="ml-auto text-xs font-semibold">
              {product.stock <= 4 ? (
                <span className="text-[#9A3412]">
                  Only {product.stock} left in batch
                </span>
              ) : isMadeToOrder ? (
                <span className="text-[#0F5E63]">
                  Made to Order · {product.stock} slots open
                </span>
              ) : (
                <span className="text-[#0F5E63]">
                  In Stock ({product.stock} ready)
                </span>
              )}
            </span>
          </div>

          {/* Variants */}
          <div className="mt-6 space-y-5">
            {/* Size */}
            <div>
              <div className="flex items-center justify-between text-xs">
                <span className="font-semibold uppercase tracking-wider text-[#57534E]">
                  Size
                </span>
                <span className="font-medium text-[#1C1917]">{selectedSize}</span>
              </div>
              <div className="mt-2 flex flex-wrap gap-2">
                {product.variants.sizes.map((size) => (
                  <button
                    key={size.value}
                    type="button"
                    onClick={() => setSelectedSize(size.value)}
                    className={`rounded-xl border px-3.5 py-2 text-xs font-semibold transition ${
                      selectedSize === size.value
                        ? "border-[#0F5E63] bg-[#0F5E63] text-white"
                        : "border-[#E7E1D6] bg-white text-[#1C1917] hover:border-[#0F5E63]"
                    }`}
                  >
                    {size.label}
                    {size.priceDelta ? ` (+${formatINR(size.priceDelta)})` : ""}
                  </button>
                ))}
              </div>
            </div>

            {/* Color */}
            <div>
              <div className="flex items-center justify-between text-xs">
                <span className="font-semibold uppercase tracking-wider text-[#57534E]">
                  Color Palette
                </span>
                <span className="font-medium text-[#1C1917]">{selectedColor}</span>
              </div>
              <div className="mt-2 flex flex-wrap gap-2.5">
                {product.variants.colors.map((col) => (
                  <button
                    key={col.label}
                    type="button"
                    onClick={() => setSelectedColor(col.label)}
                    className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-xs font-medium transition ${
                      selectedColor === col.label
                        ? "border-[#0F5E63] bg-[#0F5E63]/10 text-[#0F5E63]"
                        : "border-[#E7E1D6] bg-white text-[#1C1917] hover:border-[#0F5E63]"
                    }`}
                  >
                    <span
                      className="h-3.5 w-3.5 rounded-full border border-black/15"
                      style={{ backgroundColor: col.hex ?? "#0F5E63" }}
                    />
                    {col.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Shape */}
            <div>
              <div className="flex items-center justify-between text-xs">
                <span className="font-semibold uppercase tracking-wider text-[#57534E]">
                  Shape / Profile
                </span>
                <span className="font-medium text-[#1C1917]">{selectedShape}</span>
              </div>
              <div className="mt-2 flex flex-wrap gap-2">
                {product.variants.shapes.map((shape) => (
                  <button
                    key={shape.value}
                    type="button"
                    onClick={() => setSelectedShape(shape.value)}
                    className={`rounded-xl border px-3.5 py-2 text-xs font-semibold transition ${
                      selectedShape === shape.value
                        ? "border-[#1C1917] bg-[#1C1917] text-white"
                        : "border-[#E7E1D6] bg-white text-[#1C1917] hover:border-[#1C1917]"
                    }`}
                  >
                    {shape.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Customization Fields */}
          {product.customizable && (
            <div className="mt-6 rounded-2xl border border-[#C59B43]/50 bg-[#F4EBD4]/35 p-4 sm:p-5">
              <div className="flex items-center gap-2">
                <Sparkles className="h-4 w-4 text-[#C59B43]" />
                <h2 className="font-display text-xl font-semibold text-[#1C1917]">
                  Personalize This Piece
                </h2>
              </div>
              <p className="mt-1 text-xs text-[#57534E]">
                We share a layout &amp; font preview before pouring your final
                layer.
              </p>

              <div className="mt-3.5 grid gap-3 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="custom-name-input"
                    className="block text-xs font-semibold text-[#1C1917]"
                  >
                    Name / Engraving Text
                  </label>
                  <input
                    id="custom-name-input"
                    type="text"
                    maxLength={40}
                    value={customText}
                    onChange={(e) => setCustomText(e.target.value)}
                    placeholder="e.g. Aarav & Meera / Rao Residence"
                    className="mt-1 w-full rounded-xl border border-[#E7E1D6] bg-white px-3.5 py-2 text-xs text-[#1C1917] focus:border-[#0F5E63] focus:outline-none"
                  />
                </div>
                <div>
                  <label
                    htmlFor="custom-date-input"
                    className="block text-xs font-semibold text-[#1C1917]"
                  >
                    Special Date (Optional)
                  </label>
                  <input
                    id="custom-date-input"
                    type="text"
                    value={customDate}
                    onChange={(e) => setCustomDate(e.target.value)}
                    placeholder="e.g. 14 Feb 2026"
                    className="mt-1 w-full rounded-xl border border-[#E7E1D6] bg-white px-3.5 py-2 text-xs text-[#1C1917] focus:border-[#0F5E63] focus:outline-none"
                  />
                </div>
              </div>

              <div className="mt-3">
                <label className="block text-xs font-semibold text-[#1C1917]">
                  Reference Photo / Wedding Flower Pic (Optional)
                </label>
                <div className="mt-1.5 flex items-center gap-3">
                  <label className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-dashed border-[#0F5E63] bg-white px-3.5 py-2 text-xs font-semibold text-[#0F5E63] hover:bg-[#FAF8F5]">
                    <Upload className="h-3.5 w-3.5" />
                    {referencePhotoName ? "Change Photo" : "Upload Photo"}
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handlePhotoUpload}
                      className="hidden"
                    />
                  </label>
                  {referencePreviewUrl && (
                    <div className="flex items-center gap-2">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={referencePreviewUrl}
                        alt="Uploaded reference preview"
                        className="h-9 w-9 rounded-lg border border-[#E7E1D6] object-cover"
                      />
                      <span className="max-w-[160px] truncate text-xs text-[#57534E]">
                        {referencePhotoName}
                      </span>
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* Primary CTAs */}
          <div className="mt-6 hidden grid-cols-2 gap-3 lg:grid">
            <button
              type="button"
              onClick={handleAddToBag}
              className="rounded-full border-2 border-[#0F5E63] bg-white py-3.5 text-sm font-semibold text-[#0F5E63] transition hover:bg-[#0F5E63]/5"
            >
              Add to Bag
            </button>
            <button
              type="button"
              onClick={handleBuyNow}
              className="rounded-full bg-[#0F5E63] py-3.5 text-sm font-semibold text-white shadow-md transition hover:bg-[#093E42]"
            >
              Buy Now · {formatINR(finalUnitPrice)}
            </button>
          </div>

          {/* Delivery Estimator by PIN code */}
          <div className="mt-6 rounded-2xl border border-[#E7E1D6] bg-white p-4">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#1C1917]">
              <MapPin className="h-4 w-4 text-[#0F5E63]" />
              Check Delivery Estimate by PIN Code
            </div>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                setCheckedPin(pinInput);
              }}
              className="mt-2.5 flex gap-2"
            >
              <input
                type="text"
                maxLength={6}
                inputMode="numeric"
                value={pinInput}
                onChange={(e) => setPinInput(e.target.value)}
                placeholder="Enter 6-digit PIN (e.g. 600001)"
                className="flex-1 rounded-xl border border-[#E7E1D6] bg-[#FAF8F5] px-3.5 py-2 text-xs text-[#1C1917] focus:border-[#0F5E63] focus:outline-none"
              />
              <button
                type="submit"
                className="rounded-xl bg-[#1C1917] px-4 py-2 text-xs font-semibold text-white hover:bg-[#0F5E63]"
              >
                Check
              </button>
            </form>

            {pinEstimate.valid ? (
              <div className="mt-3 space-y-1 text-xs">
                <p className="flex items-center gap-1.5 font-semibold text-[#0F5E63]">
                  <Truck className="h-3.5 w-3.5" />
                  {pinEstimate.regionLabel}: Arrives in {pinEstimate.estimatedDays}
                </p>
                <p className="text-[#57534E]">{pinEstimate.dispatchNote}</p>
                <p className="text-[#57534E]">
                  Shipping:{" "}
                  <strong className="text-[#1C1917]">
                    {pinEstimate.shippingFee === 0
                      ? "FREE Insured Delivery"
                      : formatINR(pinEstimate.shippingFee)}
                  </strong>{" "}
                  · {pinEstimate.codAvailable ? "COD Eligible" : "Prepaid Only"}
                </p>
              </div>
            ) : (
              <p className="mt-2 text-xs text-red-600">{pinEstimate.dispatchNote}</p>
            )}
          </div>

          {/* Share buttons */}
          <div className="mt-4 flex flex-wrap items-center gap-3 text-xs">
            <span className="font-medium text-[#78716C]">Share piece:</span>
            <a
              href={whatsappShareUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border border-[#E7E1D6] bg-white px-3.5 py-1.5 font-medium text-[#1C1917] hover:border-[#0F5E63]"
            >
              <MessageCircle className="h-3.5 w-3.5 text-[#0F5E63]" />
              Share on WhatsApp
            </a>
            <a
              href={studioWhatsappUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border border-[#0F5E63]/30 bg-[#0F5E63]/10 px-3.5 py-1.5 font-semibold text-[#0F5E63] hover:bg-[#0F5E63]/15"
            >
              <MessageCircle className="h-3.5 w-3.5" />
              Ask Studio (+91 93842 91622)
            </a>
            <button
              type="button"
              onClick={handleCopyShareLink}
              className="inline-flex items-center gap-1.5 rounded-full border border-[#E7E1D6] bg-white px-3.5 py-1.5 font-medium text-[#1C1917] hover:border-[#0F5E63]"
            >
              {copiedLink ? (
                <>
                  <Check className="h-3.5 w-3.5 text-[#0F5E63]" /> Copied for Instagram
                </>
              ) : (
                <>
                  <Camera className="h-3.5 w-3.5 text-[#4D2948]" /> Copy IG Link
                </>
              )}
            </button>
          </div>

          {/* Description, Materials, Dimensions, Care Accordions */}
          <div className="mt-7 divide-y divide-[#E7E1D6] rounded-2xl border border-[#E7E1D6] bg-white">
            {[
              {
                key: "description" as const,
                title: "Artwork Story & Dimensions",
                content: (
                  <div className="space-y-2 text-sm leading-relaxed text-[#57534E]">
                    <p>{product.description}</p>
                    <p className="text-xs font-medium text-[#1C1917]">
                      Dimensions: {product.dimensions}
                    </p>
                  </div>
                ),
              },
              {
                key: "materials" as const,
                title: "Materials & Craftsmanship",
                content: (
                  <p className="text-sm leading-relaxed text-[#57534E]">
                    {product.materials}
                  </p>
                ),
              },
              {
                key: "care" as const,
                title: "Care Instructions",
                content: (
                  <ul className="list-disc space-y-1.5 pl-4 text-sm text-[#57534E]">
                    {product.careInstructions.map((tip) => (
                      <li key={tip}>{tip}</li>
                    ))}
                  </ul>
                ),
              },
            ].map((sec) => {
              const isOpen = openSection === sec.key;
              return (
                <div key={sec.key} className="px-5 py-4">
                  <button
                    type="button"
                    onClick={() => setOpenSection(sec.key)}
                    className="flex w-full items-center justify-between text-left"
                  >
                    <span className="font-display text-xl font-semibold text-[#1C1917]">
                      {sec.title}
                    </span>
                    <ChevronDown
                      className={`h-4 w-4 text-[#78716C] transition ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                  {isOpen && <div className="mt-3">{sec.content}</div>}
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Reviews with Photos */}
      <section className="mt-16 border-t border-[#E7E1D6] pt-12">
        <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C59B43]">
              Verified Customer Photos &amp; Notes
            </p>
            <h2 className="font-display mt-1 text-3xl font-semibold text-[#1C1917]">
              Reviews ({product.reviewCount})
            </h2>
          </div>
          <div className="flex items-center gap-2 rounded-full border border-[#E7E1D6] bg-white px-4 py-2 text-xs">
            <ShieldCheck className="h-4 w-4 text-[#0F5E63]" />
            Average Rating: <strong>{product.rating.toFixed(1)} / 5.0</strong>
          </div>
        </div>

        {product.reviews.length > 0 ? (
          <div className="mt-6 grid gap-5 md:grid-cols-2">
            {product.reviews.map((rev) => (
              <div
                key={rev.id}
                className="rounded-2xl border border-[#E7E1D6] bg-white p-5"
              >
                <div className="flex items-center justify-between">
                  <RatingStars rating={rev.rating} />
                  <span className="text-xs text-[#78716C]">{rev.date}</span>
                </div>
                <h3 className="mt-2.5 text-sm font-semibold text-[#1C1917]">
                  {rev.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[#57534E]">
                  {rev.comment}
                </p>
                {rev.photos && rev.photos.length > 0 && (
                  <div className="mt-3 flex gap-2">
                    {rev.photos.map((photo, idx) => (
                      <div
                        key={idx}
                        className="relative h-16 w-16 overflow-hidden rounded-xl border border-[#E7E1D6]"
                      >
                        <Image
                          src={photo}
                          alt={`Customer review photo by ${rev.author}`}
                          fill
                          sizes="64px"
                          className="object-cover"
                        />
                      </div>
                    ))}
                  </div>
                )}
                <p className="mt-3 text-xs font-medium text-[#78716C]">
                  {rev.author} · {rev.city}{" "}
                  {rev.verified && (
                    <span className="text-[#0F5E63]">· Verified Buyer</span>
                  )}
                </p>
              </div>
            ))}
          </div>
        ) : (
          <p className="mt-4 rounded-2xl border border-[#E7E1D6] bg-white p-6 text-sm text-[#57534E]">
            Freshly poured batch! Be the first collector to share a photo review
            after receiving this piece.
          </p>
        )}
      </section>

      {/* Related Products */}
      <section className="mt-16 border-t border-[#E7E1D6] pt-12">
        <h2 className="font-display text-3xl font-semibold text-[#1C1917]">
          Pair With These Studio Pieces
        </h2>
        <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {relatedProducts.map((item) => (
            <ProductCard key={item.id} product={item} />
          ))}
        </div>
      </section>

      {/* Mobile Sticky Add to Cart Bar */}
      <div className="fixed right-0 bottom-0 left-0 z-30 border-t border-[#E7E1D6] bg-[#FAF8F5]/95 px-4 py-3 backdrop-blur-md lg:hidden">
        <div className="mx-auto flex max-w-lg items-center justify-between gap-3">
          <div className="min-w-0">
            <p className="truncate text-xs font-medium text-[#57534E]">
              {selectedSize} · {selectedColor}
            </p>
            <p className="text-base font-bold text-[#1C1917]">
              {formatINR(finalUnitPrice)}
            </p>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleAddToBag}
              className="rounded-full border border-[#0F5E63] bg-white px-4 py-2.5 text-xs font-semibold text-[#0F5E63]"
            >
              Add to Bag
            </button>
            <button
              type="button"
              onClick={handleBuyNow}
              className="rounded-full bg-[#0F5E63] px-5 py-2.5 text-xs font-semibold text-white shadow-sm"
            >
              Buy Now
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
