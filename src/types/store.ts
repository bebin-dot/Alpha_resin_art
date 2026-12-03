export type ProductBadge = "New" | "Bestseller" | "Limited" | "Made to Order";

export type CategorySlug =
  | "coasters"
  | "clocks"
  | "wall-art"
  | "jewelry"
  | "trays"
  | "custom-nameplates";

export interface Category {
  id: string;
  name: string;
  slug: CategorySlug;
  tagline: string;
  description: string;
  image: string;
  featuredCount: number;
}

export interface ProductVariantOption {
  label: string;
  value: string;
  hex?: string;
  priceDelta?: number;
  inStock?: boolean;
}

export interface ProductReview {
  id: string;
  author: string;
  city: string;
  rating: number;
  date: string;
  title: string;
  comment: string;
  verified: boolean;
  photos?: string[];
}

export interface Product {
  id: string;
  name: string;
  slug: string;
  shortTagline: string;
  description: string;
  category: CategorySlug;
  categoryName: string;
  price: number;
  salePrice?: number;
  images: string[];
  videoLabel?: string;
  stock: number;
  variants: {
    sizes: ProductVariantOption[];
    colors: ProductVariantOption[];
    shapes: ProductVariantOption[];
  };
  dimensions: string;
  materials: string;
  careInstructions: string[];
  customizable: boolean;
  badges: ProductBadge[];
  occasions: string[];
  popularityScore: number;
  createdAt: string;
  rating: number;
  reviewCount: number;
  reviews: ProductReview[];
}

export interface CartCustomization {
  customText?: string;
  customDate?: string;
  referencePhotoName?: string;
}

export interface CartItem {
  id: string;
  productId: string;
  slug: string;
  name: string;
  image: string;
  unitPrice: number;
  quantity: number;
  selectedSize: string;
  selectedColor: string;
  selectedShape: string;
  customization?: CartCustomization;
}
