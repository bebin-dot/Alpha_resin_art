import { Category, CategorySlug, Product } from "@/types/store";

export const CATEGORIES: Category[] = [
  {
    id: "cat-coasters",
    name: "Coasters",
    slug: "coasters",
    tagline: "Wave-laced & gilded table jewels",
    description:
      "Heat-resistant, food-safe epoxy coasters hand-poured in small batches with 24k gold-leaf edging and silicone grip pads.",
    image: "/images/prod-ocean-coasters.jpg",
    featuredCount: 2,
  },
  {
    id: "cat-clocks",
    name: "Clocks",
    slug: "clocks",
    tagline: "Silent sweep geode & tide timepieces",
    description:
      "Statement 12-inch and 14-inch resin wall clocks crafted on primed birchwood with whisper-quiet sweep mechanisms.",
    image: "/images/prod-amethyst-clock.jpg",
    featuredCount: 2,
  },
  {
    id: "cat-wall-art",
    name: "Wall Art",
    slug: "wall-art",
    tagline: "Mirror-gloss gallery statement panels",
    description:
      "Multi-layered ocean seascapes and abstract fluid triptychs cured to a glass-like depth for modern Indian homes.",
    image: "/images/prod-emerald-wall-art.jpg",
    featuredCount: 2,
  },
  {
    id: "cat-jewelry",
    name: "Jewelry",
    slug: "jewelry",
    tagline: "Pressed botanicals & featherlight drops",
    description:
      "Hypoallergenic brass-set pendants and statement earrings preserving real jasmine petals, jade swirls, and gold flakes.",
    image: "/images/prod-jasmine-pendant.jpg",
    featuredCount: 2,
  },
  {
    id: "cat-trays",
    name: "Trays",
    slug: "trays",
    tagline: "Brushed-brass serving & vanity pieces",
    description:
      "Luxury marble-swirl resin serving trays and vanity organizers designed for festive hosting and wedding gifting.",
    image: "/images/prod-kintsugi-tray.jpg",
    featuredCount: 2,
  },
  {
    id: "cat-custom",
    name: "Custom Gifts",
    slug: "custom-nameplates",
    tagline: "Varmala keepsakes & door nameplates",
    description:
      "Bespoke resin pieces preserving wedding flowers, couple names, dates, and family surname plaques made to order.",
    image: "/images/prod-housewarming-nameplate.jpg",
    featuredCount: 2,
  },
];

export const PRODUCTS: Product[] = [
  {
    id: "prod-1",
    name: "Andaman Tide Ocean Coaster Set",
    slug: "andaman-tide-ocean-coaster-set",
    shortTagline: "Set of 4 wave-laced coasters with 24k gold-leaf edges",
    description:
      "Inspired by the turquoise shallows of Havelock Island, each coaster is poured in three distinct cures—deep Prussian ocean base, translucent turquoise tide, and crisp white seafoam lacing—finished with hand-gilded 24k gold rims.",
    category: "coasters",
    categoryName: "Coasters",
    price: 1899,
    salePrice: 1499,
    images: [
      "/images/prod-ocean-coasters.jpg",
      "/images/detail-wave-lacing.jpg",
      "/images/detail-studio-angle.jpg",
      "/images/detail-tray-gloss.jpg",
    ],
    videoLabel: "12s Gloss & Wave Lacing Reel",
    stock: 18,
    variants: {
      sizes: [
        { label: "Set of 4 (4.2 in)", value: "Set of 4", priceDelta: 0, inStock: true },
        { label: "Set of 6 (4.2 in)", value: "Set of 6", priceDelta: 650, inStock: true },
      ],
      colors: [
        { label: "Ocean Teal", value: "Ocean Teal", hex: "#0F5E63", inStock: true },
        { label: "Lagoon Aqua", value: "Lagoon Aqua", hex: "#389FA4", inStock: true },
        { label: "Deep Navy", value: "Deep Navy", hex: "#132E47", inStock: true },
      ],
      shapes: [
        { label: "Round", value: "Round", inStock: true },
        { label: "Geode Organic", value: "Geode Organic", inStock: true },
      ],
    },
    dimensions: "10.5 cm diameter × 0.8 cm thickness (each coaster)",
    materials: "UV-stabilized art-grade epoxy resin, mica pigments, 24k gold leaf, clear cork/silicone backing",
    careInstructions: [
      "Wipe clean with a damp microfiber cloth after spills.",
      "Heat resistant up to 75°C—safe for hot chai and coffee mugs.",
      "Avoid abrasive scrubbers or prolonged direct afternoon sunlight.",
    ],
    customizable: false,
    badges: ["Bestseller"],
    occasions: ["Housewarming", "Birthday", "Home Decor", "Wedding"],
    popularityScore: 98,
    createdAt: "2026-10-15",
    rating: 4.9,
    reviewCount: 42,
    reviews: [
      {
        id: "rev-1",
        author: "Meenakshi Sundaram",
        city: "Chennai",
        rating: 5,
        date: "18 Nov 2026",
        title: "Looks like liquid glass on our teak coffee table",
        comment:
          "Ordered two sets for a housewarming gift and kept one for ourselves. The seafoam cells and gold edges catch morning light beautifully.",
        verified: true,
        photos: ["/images/detail-wave-lacing.jpg"],
      },
      {
        id: "rev-2",
        author: "Rohan Deshmukh",
        city: "Pune",
        rating: 5,
        date: "04 Nov 2026",
        title: "Zero heat rings and gorgeous packaging",
        comment:
          "Arrived bubble-wrapped in a rigid gift box. Even piping hot filter coffee cups leave no marks.",
        verified: true,
      },
    ],
  },
  {
    id: "prod-2",
    name: "Amethyst & Gold Geode Wall Clock",
    slug: "amethyst-gold-geode-wall-clock",
    shortTagline: "14-inch crystal cluster timepiece with silent sweep hands",
    description:
      "Hand-poured on a heavy-duty 12mm birchwood disc, this geode clock blends deep royal amethyst, translucent plum swirls, genuine quartz chips, and crushed metallic gold veins. Fitted with a whisper-silent German sweep movement.",
    category: "clocks",
    categoryName: "Clocks",
    price: 4499,
    salePrice: 3899,
    images: [
      "/images/prod-amethyst-clock.jpg",
      "/images/detail-geode-gold.jpg",
      "/images/hero-resin-2.jpg",
      "/images/detail-studio-angle.jpg",
    ],
    videoLabel: "15s Crystal Shimmer & Sweep Test",
    stock: 4,
    variants: {
      sizes: [
        { label: "14 inch", value: "14 inch", priceDelta: 0, inStock: true },
        { label: "18 inch", value: "18 inch", priceDelta: 1200, inStock: true },
      ],
      colors: [
        { label: "Amethyst Plum", value: "Amethyst Plum", hex: "#4D2948", inStock: true },
        { label: "Royal Violet & Pearl", value: "Royal Violet & Pearl", hex: "#76447D", inStock: true },
      ],
      shapes: [
        { label: "Round", value: "Round", inStock: true },
        { label: "Live Geode Edge", value: "Live Geode Edge", inStock: true },
      ],
    },
    dimensions: "35.5 cm (14 in) diameter × 2.8 cm depth including silent mechanism",
    materials: "12mm seasoned birchwood base, amethyst quartz crystals, UV epoxy resin, brushed brass hands",
    careInstructions: [
      "Dust gently using a dry feather duster or soft microfiber cloth.",
      "Requires 1 AA carbon-zinc battery (included inside the box).",
      "Mount securely on a masonry wall hook rated for 3 kg.",
    ],
    customizable: false,
    badges: ["Limited", "Bestseller"],
    occasions: ["Housewarming", "Anniversary", "Home Decor"],
    popularityScore: 95,
    createdAt: "2026-11-02",
    rating: 4.9,
    reviewCount: 27,
    reviews: [
      {
        id: "rev-3",
        author: "Ananya Krishnan",
        city: "Bengaluru",
        rating: 5,
        date: "22 Nov 2026",
        title: "Showstopper in our living room",
        comment:
          "Completely silent—no ticking at all—and the crystal depth looks ten times richer in person than in photos.",
        verified: true,
        photos: ["/images/prod-amethyst-clock.jpg"],
      },
    ],
  },
  {
    id: "prod-3",
    name: "Emerald Bay Ocean Geode Wall Art",
    slug: "emerald-bay-ocean-geode-wall-art",
    shortTagline: "24×18 in framed mirror-gloss resin seascape panel",
    description:
      "A museum-style centerpiece layered over five pouring sessions to create authentic underwater depth. Emerald teal, Prussian ink, pearl foam, and 24k champagne gold veins flow across a cradled birch panel framed in brushed brass.",
    category: "wall-art",
    categoryName: "Wall Art",
    price: 7499,
    images: [
      "/images/prod-emerald-wall-art.jpg",
      "/images/detail-geode-gold.jpg",
      "/images/detail-wave-lacing.jpg",
      "/images/hero-resin.jpg",
    ],
    videoLabel: "18s Gallery Light Reflection Reel",
    stock: 3,
    variants: {
      sizes: [
        { label: "24 × 18 in", value: "24x18 in", priceDelta: 0, inStock: true },
        { label: "36 × 24 in", value: "36x24 in", priceDelta: 3500, inStock: true },
      ],
      colors: [
        { label: "Emerald Teal", value: "Emerald Teal", hex: "#0F5E63", inStock: true },
        { label: "Deep Ocean Gold", value: "Deep Ocean Gold", hex: "#0A3D42", inStock: true },
      ],
      shapes: [
        { label: "Landscape", value: "Landscape", inStock: true },
        { label: "Portrait", value: "Portrait", inStock: true },
      ],
    },
    dimensions: "61 cm × 46 cm × 3.2 cm (ready to hang with French cleat)",
    materials: "Museum-grade cradled birch panel, German UV-resistant art resin, champagne gold mica, brass frame",
    careInstructions: [
      "Clean with glass-safe non-ammonia mist and a lint-free cloth.",
      "Avoid hanging directly above active heat vents or outdoor rain exposure.",
    ],
    customizable: false,
    badges: ["New"],
    occasions: ["Home Decor", "Housewarming", "Anniversary"],
    popularityScore: 89,
    createdAt: "2026-11-24",
    rating: 5.0,
    reviewCount: 11,
    reviews: [
      {
        id: "rev-4",
        author: "Vikram Malhotra",
        city: "Mumbai",
        rating: 5,
        date: "26 Nov 2026",
        title: "Packed like fine art",
        comment:
          "Arrived in a custom foam-lined wooden crate. Anchors our dining wall effortlessly.",
        verified: true,
      },
    ],
  },
  {
    id: "prod-4",
    name: "Pressed Jasmine & Gold Leaf Pendant",
    slug: "pressed-jasmine-gold-leaf-pendant",
    shortTagline: "Real preserved mogra petals & 24k foil on 18k gold-plated chain",
    description:
      "Delicate hand-dried white jasmine blossoms and suspended 24k gold flakes captured inside optical-clear jewelers' resin. Featherlight for all-day wear and paired with an anti-tarnish 18k gold-plated stainless steel chain.",
    category: "jewelry",
    categoryName: "Jewelry",
    price: 1199,
    salePrice: 899,
    images: [
      "/images/prod-jasmine-pendant.jpg",
      "/images/detail-botanical-macro.jpg",
      "/images/detail-floral-preservation.jpg",
      "/images/prod-varmala-nameplate.jpg",
    ],
    videoLabel: "10s Macro Sunlight Clarity Reel",
    stock: 25,
    variants: {
      sizes: [
        { label: "18 in Chain", value: "18 in", priceDelta: 0, inStock: true },
        { label: "20 in Chain", value: "20 in", priceDelta: 150, inStock: true },
      ],
      colors: [
        { label: "Crystal & Gold", value: "Crystal & Gold", hex: "#EAE2D0", inStock: true },
        { label: "Blush Tint", value: "Blush Tint", hex: "#E5C2C0", inStock: true },
      ],
      shapes: [
        { label: "Oval", value: "Oval", inStock: true },
        { label: "Teardrop", value: "Teardrop", inStock: true },
      ],
    },
    dimensions: "2.8 cm × 1.9 cm pendant; 45 cm (18 in) adjustable chain",
    materials: "Crystal-clear jeweler's UV resin, ethically dried jasmine petals, 24k gold flakes, hypoallergenic brass bezel",
    careInstructions: [
      "Store inside the provided velvet pouch away from perfume sprays.",
      "Remove before swimming or showering to preserve brass plating.",
    ],
    customizable: true,
    badges: ["Bestseller"],
    occasions: ["Birthday", "Anniversary", "Everyday Luxury"],
    popularityScore: 94,
    createdAt: "2026-10-08",
    rating: 4.8,
    reviewCount: 56,
    reviews: [
      {
        id: "rev-5",
        author: "Divya Nair",
        city: "Kochi",
        rating: 5,
        date: "14 Nov 2026",
        title: "So dainty and crystal clear",
        comment:
          "Gifted this to my sister for her birthday. You can see every tiny petal vein inside without a single bubble.",
        verified: true,
        photos: ["/images/detail-botanical-macro.jpg"],
      },
    ],
  },
  {
    id: "prod-5",
    name: "Kintsugi Marble & Teal Serving Tray",
    slug: "kintsugi-marble-teal-serving-tray",
    shortTagline: "Oval resin tray with cream marble veins & brushed brass handles",
    description:
      "Inspired by Japanese golden joinery, our signature oval serving tray pairs warm alabaster marble swirls with deep ocean teal ribbons and gleaming kintsugi gold lines. Solid cast-brass handles make festive chai and hors d'oeuvres service effortless.",
    category: "trays",
    categoryName: "Trays",
    price: 2999,
    images: [
      "/images/prod-kintsugi-tray.jpg",
      "/images/detail-tray-gloss.jpg",
      "/images/hero-resin.jpg",
      "/images/detail-studio-angle.jpg",
    ],
    videoLabel: "14s Serving Tray Handle & Gloss Tour",
    stock: 9,
    variants: {
      sizes: [
        { label: "Standard (14 × 9 in)", value: "14x9 in", priceDelta: 0, inStock: true },
        { label: "Grand Host (17 × 11 in)", value: "17x11 in", priceDelta: 800, inStock: true },
      ],
      colors: [
        { label: "Teal & Cream", value: "Teal & Cream", hex: "#0F5E63", inStock: true },
        { label: "Ivory & Gold", value: "Ivory & Gold", hex: "#D6C5A3", inStock: true },
      ],
      shapes: [
        { label: "Oval", value: "Oval", inStock: true },
        { label: "Rectangle", value: "Rectangle", inStock: true },
      ],
    },
    dimensions: "35.5 cm × 23 cm × 1.4 cm rim height",
    materials: "Food-contact safe cured epoxy resin, solid brushed brass handles, protective felt feet",
    careInstructions: [
      "Wipe with mild dish soap and lukewarm water; pat dry immediately.",
      "Do not place inside a dishwasher or microwave.",
    ],
    customizable: true,
    badges: ["Bestseller"],
    occasions: ["Housewarming", "Wedding", "Home Decor"],
    popularityScore: 93,
    createdAt: "2026-10-28",
    rating: 4.9,
    reviewCount: 31,
    reviews: [
      {
        id: "rev-6",
        author: "Shruti Iyer",
        city: "Coimbatore",
        rating: 5,
        date: "19 Nov 2026",
        title: "Heirloom feel & sturdy handles",
        comment:
          "Used it for Diwali hosting and everyone asked where it came from. Heavy, solid, and mirror shiny.",
        verified: true,
        photos: ["/images/detail-tray-gloss.jpg"],
      },
    ],
  },
  {
    id: "prod-6",
    name: "Custom Wedding Varmala Preservation Block",
    slug: "custom-wedding-varmala-preservation-block",
    shortTagline: "Preserve real wedding garlands, names & dates in crystal resin",
    description:
      "Turn your cherished wedding jaimala/varmala blooms into a luminous keepsake block or wall plaque. After drying your petals in silica for 10 days, we hand-arrange them in crystal-clear UV resin with raised mirror-gold couple initials and wedding date.",
    category: "custom-nameplates",
    categoryName: "Custom Gifts",
    price: 4299,
    images: [
      "/images/prod-varmala-nameplate.jpg",
      "/images/detail-floral-preservation.jpg",
      "/images/detail-botanical-macro.jpg",
      "/images/prod-housewarming-nameplate.jpg",
    ],
    videoLabel: "20s Varmala Drying & Pouring Process",
    stock: 15,
    variants: {
      sizes: [
        { label: "8 × 6 in Keepsake", value: "8x6 in", priceDelta: 0, inStock: true },
        { label: "12 × 8 in Arch Frame", value: "12x8 in", priceDelta: 1500, inStock: true },
      ],
      colors: [
        { label: "Crystal & Gold", value: "Crystal & Gold", hex: "#EBDDC5", inStock: true },
        { label: "Pearl Shimmer Base", value: "Pearl Shimmer", hex: "#F4EFE6", inStock: true },
      ],
      shapes: [
        { label: "Rectangle", value: "Rectangle", inStock: true },
        { label: "Arch", value: "Arch", inStock: true },
      ],
    },
    dimensions: "20 cm × 15 cm × 4.2 cm deep cast crystal block",
    materials: "Deep-cast UV-inhibited preservation resin, silica-dried client florals, 24k foil lettering",
    careInstructions: [
      "Keep indoors away from harsh direct sunlight to preserve natural flower pigments.",
      "Polish gently with a dry spectacle-style microfiber cloth.",
    ],
    customizable: true,
    badges: ["Made to Order"],
    occasions: ["Wedding", "Anniversary"],
    popularityScore: 96,
    createdAt: "2026-10-01",
    rating: 5.0,
    reviewCount: 38,
    reviews: [
      {
        id: "rev-7",
        author: "Karthik & Priya",
        city: "Madurai",
        rating: 5,
        date: "27 Nov 2026",
        title: "Our wedding roses look frozen in time",
        comment:
          "Sending our flowers from Madurai was super easy with their packing guide, and they shared a layout preview before the final pour!",
        verified: true,
        photos: ["/images/detail-floral-preservation.jpg"],
      },
    ],
  },
  {
    id: "prod-7",
    name: "Midnight Nebula Quartz Coasters",
    slug: "midnight-nebula-quartz-coasters",
    shortTagline: "Set of 4 hexagonal indigo, violet & copper-shimmer coasters",
    description:
      "Moody nocturnal swirls of midnight indigo, amethyst plum, and burnished copper pigment infused with fine quartz sparkle and hand-painted raw gold bevels.",
    category: "coasters",
    categoryName: "Coasters",
    price: 1649,
    images: [
      "/images/prod-nebula-coasters.jpg",
      "/images/detail-geode-gold.jpg",
      "/images/prod-amethyst-clock.jpg",
      "/images/detail-studio-angle.jpg",
    ],
    videoLabel: "11s Copper Shimmer Tilt Reel",
    stock: 12,
    variants: {
      sizes: [
        { label: "Set of 4", value: "Set of 4", priceDelta: 0, inStock: true },
        { label: "Set of 6", value: "Set of 6", priceDelta: 550, inStock: true },
      ],
      colors: [
        { label: "Midnight Indigo", value: "Midnight Indigo", hex: "#232252", inStock: true },
        { label: "Amethyst Copper", value: "Amethyst Copper", hex: "#4D2948", inStock: true },
      ],
      shapes: [
        { label: "Hexagon", value: "Hexagon", inStock: true },
        { label: "Round", value: "Round", inStock: true },
      ],
    },
    dimensions: "11 cm point-to-point hexagon × 0.8 cm thickness",
    materials: "High-heat epoxy resin, metallic copper interference pigment, crushed quartz, non-slip pads",
    careInstructions: [
      "Wipe with a soft damp cloth after chilled drinks.",
      "Store stacked with thin felt separators if travelling.",
    ],
    customizable: false,
    badges: ["Limited"],
    occasions: ["Birthday", "Home Decor", "Housewarming"],
    popularityScore: 84,
    createdAt: "2026-11-12",
    rating: 4.8,
    reviewCount: 19,
    reviews: [],
  },
  {
    id: "prod-8",
    name: "Coastal Driftwood Seafoam Clock",
    slug: "coastal-driftwood-seafoam-clock",
    shortTagline: "12-inch beach sand & seafoam wave resin clock with teak rim",
    description:
      "Brings sunlit coastal serenity to study corners, bedrooms, and coastal apartments. Real fine beach sand meets layered turquoise waves and crisp white seafoam inside a warm teak-toned rim.",
    category: "clocks",
    categoryName: "Clocks",
    price: 3299,
    images: [
      "/images/prod-coastal-clock.jpg",
      "/images/detail-wave-lacing.jpg",
      "/images/prod-ocean-coasters.jpg",
      "/images/detail-studio-angle.jpg",
    ],
    videoLabel: "13s Wave Detail & Silent Mechanism",
    stock: 7,
    variants: {
      sizes: [
        { label: "12 inch", value: "12 inch", priceDelta: 0, inStock: true },
        { label: "15 inch", value: "15 inch", priceDelta: 900, inStock: true },
      ],
      colors: [
        { label: "Coastal Teal & Sand", value: "Coastal Teal & Sand", hex: "#14767E", inStock: true },
      ],
      shapes: [{ label: "Round", value: "Round", inStock: true }],
    },
    dimensions: "30.5 cm (12 in) diameter × 2.5 cm profile",
    materials: "Seasoned teak-rimmed MDF core, sterilized coastal sand, UV ocean resin, brass hands",
    careInstructions: [
      "Wipe clean with a dry microfiber cloth.",
      "Avoid damp bathroom walls with direct steam.",
    ],
    customizable: false,
    badges: ["New"],
    occasions: ["Home Decor", "Housewarming", "Birthday"],
    popularityScore: 86,
    createdAt: "2026-11-28",
    rating: 4.9,
    reviewCount: 14,
    reviews: [],
  },
  {
    id: "prod-9",
    name: "Monstera Gold & Jade Drop Earrings",
    slug: "monstera-gold-jade-drop-earrings",
    shortTagline: "Featherlight emerald-jade marbled drops with brass studs",
    description:
      "Hand-cast botanical resin drops swirling rich jade green, ivory cream, and fine 24k gold flecks. Weighs under 6 grams per ear for comfortable festive and brunch styling.",
    category: "jewelry",
    categoryName: "Jewelry",
    price: 749,
    images: [
      "/images/prod-monstera-earrings.jpg",
      "/images/detail-botanical-macro.jpg",
      "/images/prod-jasmine-pendant.jpg",
      "/images/detail-tray-gloss.jpg",
    ],
    videoLabel: "9s Earring Shimmer & Weight Check",
    stock: 20,
    variants: {
      sizes: [{ label: "Standard (4.8 cm drop)", value: "4.8 cm", priceDelta: 0, inStock: true }],
      colors: [
        { label: "Emerald Jade", value: "Emerald Jade", hex: "#18765C", inStock: true },
        { label: "Ocean Teal", value: "Ocean Teal", hex: "#0F5E63", inStock: true },
      ],
      shapes: [
        { label: "Teardrop", value: "Teardrop", inStock: true },
        { label: "Oval", value: "Oval", inStock: true },
      ],
    },
    dimensions: "4.8 cm drop length × 2.2 cm width; 5.5g per earring",
    materials: "Lightweight jeweler's resin, nickel-free surgical steel post with brushed brass cap",
    careInstructions: [
      "Keep dry and store flat in the provided suede jewelry card.",
    ],
    customizable: false,
    badges: ["New"],
    occasions: ["Birthday", "Everyday Luxury", "Anniversary"],
    popularityScore: 81,
    createdAt: "2026-11-29",
    rating: 4.7,
    reviewCount: 16,
    reviews: [],
  },
  {
    id: "prod-10",
    name: "Rose Quartz & Pearl Vanity Tray",
    slug: "rose-quartz-pearl-vanity-tray",
    shortTagline: "Blush pink & pearl shimmer dresser tray for perfumes & jewelry",
    description:
      "A serene dresser centerpiece combining soft rose-quartz blush, luminous pearl white resin wisps, and a champagne gold beveled border with slim brass handles.",
    category: "trays",
    categoryName: "Trays",
    price: 2699,
    salePrice: 2299,
    images: [
      "/images/prod-rose-tray.jpg",
      "/images/detail-tray-gloss.jpg",
      "/images/detail-floral-preservation.jpg",
      "/images/hero-resin-2.jpg",
    ],
    videoLabel: "12s Vanity Styling Walkthrough",
    stock: 6,
    variants: {
      sizes: [
        { label: "12 × 8 in", value: "12x8 in", priceDelta: 0, inStock: true },
        { label: "15 × 10 in", value: "15x10 in", priceDelta: 500, inStock: true },
      ],
      colors: [
        { label: "Rose Quartz", value: "Rose Quartz", hex: "#DFABB0", inStock: true },
        { label: "Pearl Ivory", value: "Pearl Ivory", hex: "#EDE6DC", inStock: true },
      ],
      shapes: [
        { label: "Rectangle", value: "Rectangle", inStock: true },
        { label: "Oval", value: "Oval", inStock: true },
      ],
    },
    dimensions: "30.5 cm × 20 cm × 1.2 cm",
    materials: "Pearl-infused UV epoxy resin, champagne gold trim, brushed brass handles, cork underside",
    careInstructions: [
      "Wipe perfume drips gently with a damp microfiber cloth.",
    ],
    customizable: false,
    badges: ["Limited"],
    occasions: ["Wedding", "Birthday", "Anniversary", "Home Decor"],
    popularityScore: 88,
    createdAt: "2026-11-15",
    rating: 4.9,
    reviewCount: 23,
    reviews: [],
  },
  {
    id: "prod-11",
    name: "Personalized Housewarming Door Nameplate",
    slug: "personalized-housewarming-door-nameplate",
    shortTagline: "Custom 16×8 in geode nameplate with mirror-gold acrylic lettering",
    description:
      "Make a memorable first impression at your entrance. Hand-poured in ocean teal, ivory marble, and genuine geode crystal borders, topped with precision laser-cut 3D mirror-gold acrylic family names and flat number.",
    category: "custom-nameplates",
    categoryName: "Custom Gifts",
    price: 2799,
    images: [
      "/images/prod-housewarming-nameplate.jpg",
      "/images/detail-geode-gold.jpg",
      "/images/detail-studio-angle.jpg",
      "/images/hero-resin-2.jpg",
    ],
    videoLabel: "15s Custom Nameplate Finishes",
    stock: 20,
    variants: {
      sizes: [
        { label: "16 × 8 in", value: "16x8 in", priceDelta: 0, inStock: true },
        { label: "20 × 10 in", value: "20x10 in", priceDelta: 900, inStock: true },
      ],
      colors: [
        { label: "Ocean Teal & Ivory", value: "Ocean Teal & Ivory", hex: "#0F5E63", inStock: true },
        { label: "Amethyst & Gold", value: "Amethyst & Gold", hex: "#4D2948", inStock: true },
        { label: "Charcoal & Champagne", value: "Charcoal & Champagne", hex: "#2A2B2E", inStock: true },
      ],
      shapes: [
        { label: "Rectangle", value: "Rectangle", inStock: true },
        { label: "Arch", value: "Arch", inStock: true },
      ],
    },
    dimensions: "40.5 cm × 20 cm × 1.5 cm (includes concealed brass wall studs)",
    materials: "Exterior-grade 12mm marine ply core, UV-coated epoxy resin, 3mm mirror-gold cast acrylic letters",
    careInstructions: [
      "Suitable for covered apartment foyers and shaded porch doors.",
      "Wipe with a soft damp cloth; avoid harsh chemical polishes on mirror acrylic.",
    ],
    customizable: true,
    badges: ["Made to Order", "Bestseller"],
    occasions: ["Housewarming", "Wedding", "Home Decor"],
    popularityScore: 97,
    createdAt: "2026-10-12",
    rating: 4.9,
    reviewCount: 49,
    reviews: [
      {
        id: "rev-8",
        author: "Arjun & Sneha Rao",
        city: "Chennai",
        rating: 5,
        date: "24 Nov 2026",
        title: "Our entrance looks like a boutique hotel",
        comment:
          "They sent two font mockups on WhatsApp within 24 hours and delivered in 6 days with concealed mounting screws included.",
        verified: true,
        photos: ["/images/prod-housewarming-nameplate.jpg"],
      },
    ],
  },
  {
    id: "prod-12",
    name: "Golden Horizon Abstract Triptych Set",
    slug: "golden-horizon-abstract-triptych-set",
    shortTagline: "3-panel warm ivory, terracotta gold & charcoal-teal fluid wall art",
    description:
      "Designed to command large living and dining walls, this three-panel triptych flows seamlessly across warm ivory, muted terracotta, brushed gold leaf, and deep charcoal-teal currents under a mirror-gloss finish.",
    category: "wall-art",
    categoryName: "Wall Art",
    price: 10499,
    salePrice: 8999,
    images: [
      "/images/prod-golden-triptych.jpg",
      "/images/detail-geode-gold.jpg",
      "/images/detail-tray-gloss.jpg",
      "/images/hero-resin.jpg",
    ],
    videoLabel: "16s Three-Panel Gallery Sweep",
    stock: 2,
    variants: {
      sizes: [
        { label: "3 Panels (12×24 in each)", value: "3x 12x24 in", priceDelta: 0, inStock: true },
        { label: "3 Panels (16×32 in each)", value: "3x 16x32 in", priceDelta: 3800, inStock: true },
      ],
      colors: [
        { label: "Terracotta & Gold", value: "Terracotta & Gold", hex: "#B07C58", inStock: true },
        { label: "Ocean & Champagne", value: "Ocean & Champagne", hex: "#0F5E63", inStock: true },
      ],
      shapes: [{ label: "3-Panel Triptych", value: "3-Panel Triptych", inStock: true }],
    },
    dimensions: "Three panels, each 30.5 cm × 61 cm × 2.5 cm (total span ~102 cm)",
    materials: "Primed gallery birch panels, fluid epoxy resin, metallic bronze & gold pigments, brass edge trim",
    careInstructions: [
      "Dust with a dry microfiber cloth; avoid direct outdoor monsoon exposure.",
    ],
    customizable: false,
    badges: ["Limited"],
    occasions: ["Home Decor", "Housewarming", "Anniversary"],
    popularityScore: 90,
    createdAt: "2026-11-18",
    rating: 5.0,
    reviewCount: 9,
    reviews: [],
  },
];

export const TESTIMONIALS = [
  {
    id: "t1",
    name: "Priya Natarajan",
    city: "Chennai",
    item: "Custom Varmala Preservation Block",
    quote:
      "I used to worry about mailing my wedding garland, but Alpha Resin Studio made it effortless without endless Instagram back-and-forth. Our rose petals look luminous.",
  },
  {
    id: "t2",
    name: "Siddharth Verma",
    city: "Bengaluru",
    item: "Amethyst & Gold Geode Wall Clock",
    quote:
      "Bought as a first anniversary gift for my wife. The honeycomb foam packaging was bulletproof and the silent sweep movement is genuinely zero-noise.",
  },
  {
    id: "t3",
    name: "Neha Kapoor",
    city: "Mumbai",
    item: "Andaman Tide Coasters + Kintsugi Tray",
    quote:
      "Guests always touch the coasters thinking they are polished stone or glass. Worth every rupee for the glossy finish and sturdy brass handles.",
  },
];

export const INSTAGRAM_POSTS = [
  {
    id: "ig-1",
    image: "/images/prod-ocean-coasters.jpg",
    caption: "Fresh out of the curing tent — Andaman Tide batch #48",
    likes: "418",
  },
  {
    id: "ig-2",
    image: "/images/prod-housewarming-nameplate.jpg",
    caption: "24k mirror-gold acrylic on ocean geode for The Rao Residence",
    likes: "612",
  },
  {
    id: "ig-3",
    image: "/images/prod-jasmine-pendant.jpg",
    caption: "Real mogra blooms suspended in optical-clear jeweler's resin",
    likes: "529",
  },
  {
    id: "ig-4",
    image: "/images/prod-varmala-nameplate.jpg",
    caption: "Turning wedding varmala garlands into lifelong keepsakes",
    likes: "784",
  },
];

export function getCategoryBySlug(slug: string): Category | undefined {
  return CATEGORIES.find((cat) => cat.slug === (slug as CategorySlug));
}

export function getProductBySlug(slug: string): Product | undefined {
  return PRODUCTS.find((prod) => prod.slug === slug);
}

export function getRelatedProducts(product: Product, limit = 4): Product[] {
  const sameCategory = PRODUCTS.filter(
    (p) => p.category === product.category && p.id !== product.id
  );
  const others = PRODUCTS.filter(
    (p) => p.category !== product.category && p.id !== product.id
  );
  return [...sameCategory, ...others].slice(0, limit);
}
