import type { CategoryInfo, CategorySlug, Product, ReviewItem } from "./types";

export const CATEGORIES: CategoryInfo[] = [
  {
    slug: "crochet-bags",
    name: "Crochet Bags",
    tagline: "Soft silhouettes for everyday wear",
    image: "/images/cat-crochet-bags.jpg",
    count: 2,
  },
  {
    slug: "tote-bags",
    name: "Tote Bags",
    tagline: "Roomy, charming & crafted to carry",
    image: "/images/cat-tote-bags.jpg",
    count: 2,
  },
  {
    slug: "flower-bags",
    name: "Flower Bags",
    tagline: "Hand-stitched blooms & pastel details",
    image: "/images/hero-crochet.jpg",
    count: 1,
  },
  {
    slug: "keychains",
    name: "Keychains",
    tagline: "Tiny keepsakes for bags & keys",
    image: "/images/cat-keychains.jpg",
    count: 3,
  },
  {
    slug: "crochet-accessories",
    name: "Crochet Accessories",
    tagline: "Scrunchies, bows, charger covers & coasters",
    image: "/images/cat-accessories.jpg",
    count: 5,
  },
  {
    slug: "custom-orders",
    name: "Custom Orders",
    tagline: "Your dream palette, made to order",
    image: "/images/cat-custom-orders.jpg",
    count: 1,
  },
];

export const CATEGORY_LABELS: Record<CategorySlug, string> = {
  "crochet-bags": "Crochet Bags",
  "tote-bags": "Tote Bags",
  "flower-bags": "Flower Bags",
  keychains: "Keychains",
  "crochet-accessories": "Crochet Accessories",
  "custom-orders": "Custom Orders",
};

export const PRODUCTS: Product[] = [
  {
    id: "prod-14",
    slug: "scrunchie",
    name: "Scrunchie",
    category: "crochet-accessories",
    price: 120,
    originalPrice: null,
    rating: 4.9,
    reviewCount: 54,
    shortDescription:
      "Fluffy handmade ruffled crochet scrunchie in 6 shades — ₹120 to ₹150.",
    description:
      "Soft, bouncy, and super gentle on your hair! Each scrunchie is hand-crocheted around a durable elastic band with plump ruffled stitches that keep ponytails and messy buns looking effortlessly cute without creasing or pulling. Choose from 6 cozy shades — Pink Bow Belle 🎀, Blueberry Cloud, and Lavender Puff (₹150), or Peachy Bloom, Rosy Mist, and Cherry Cocoa (₹120).",
    dimensions: "Approx. 10–11 cm outer diameter · Standard elastic fit",
    material: "100% Soft Acrylic & Cotton Blend Yarn",
    careInstructions: "Gentle hand wash in cool water with mild soap. Lay flat to dry in shade.",
    makingTime: "1–2 business days",
    colors: [
      { name: "Pink Bow Belle 🎀", hex: "#F4EFE4", imageIndex: 0, price: 150 },
      { name: "Blueberry Cloud", hex: "#9CB7CA", imageIndex: 1, price: 150 },
      { name: "Lavender Puff", hex: "#B8A3D1", imageIndex: 2, price: 150 },
      { name: "Peachy Bloom", hex: "#F2A488", imageIndex: 3, price: 120 },
      { name: "Rosy Mist", hex: "#E7A3B2", imageIndex: 4, price: 120 },
      { name: "Cherry Cocoa", hex: "#5B1822", imageIndex: 5, price: 120 },
    ],
    images: [
      "/images/scrunchie-cream-bow.jpg",
      "/images/scrunchie-blue-cream.jpg",
      "/images/scrunchie-lavender-cream.jpg",
      "/images/scrunchie-peach-swirl.jpg",
      "/images/scrunchie-pink-grey.jpg",
      "/images/scrunchie-maroon-cream.jpg",
    ],
    isFeatured: false,
    isNew: true,
    inStock: true,
    stockCount: 30,
  },
  {
    id: "prod-13",
    slug: "floral-vine-charger-cover",
    name: "Blossom Vine Charger Cover",
    category: "crochet-accessories",
    price: 699,
    originalPrice: 899,
    rating: 5.0,
    reviewCount: 42,
    shortDescription:
      "Hand-crocheted leafy green vine cable protector with pink & white blossoms and matching pink adapter sleeve.",
    description:
      "Turn your everyday charger into the sweetest floral vine! Our special handmade Blossom Vine Charger Cover wraps snugly along your charging cable in bright leaf green yarn, adorned with delicate 3D pastel pink and cream flowers plus tiny leaves. Includes a cozy matching blush pink crochet adapter sleeve for standard phone chargers.",
    dimensions: "Fits standard 1m USB-C / Lightning cables & 20W adapters",
    material: "100% Soft Combed Cotton Yarn",
    careInstructions: "Disconnect before gently spot cleaning with cool water. Air dry fully before use.",
    makingTime: "2–4 business days",
    colors: [
      { name: "Pink & White Blossoms", hex: "#F2D5D8" },
      { name: "Cream Daisies", hex: "#FAF6F1" },
      { name: "Sage & Blush", hex: "#B7C4B1" },
    ],
    images: [
      "/images/special-floral-charger.jpg",
      "/images/cat-accessories.jpg",
    ],
    isFeatured: false,
    isNew: true,
    inStock: true,
    stockCount: 14,
  },
  {
    id: "prod-1",
    slug: "meadow-daisy-tote",
    name: "Meadow Daisy Tote Bag",
    category: "tote-bags",
    price: 1499,
    originalPrice: 1799,
    rating: 4.9,
    reviewCount: 48,
    shortDescription: "Handwoven cream cotton tote with blooming daisies and sage leaves.",
    description:
      "Crafted stitch by stitch from soft 100% combed cotton yarn, our Meadow Daisy Tote is roomy enough for books, your journal, a water bottle, and everyday essentials. Finished with sturdy braided handles and a soft unbleached cotton lining so it keeps its shape beautifully.",
    dimensions: "32 cm × 28 cm · Strap drop 26 cm",
    material: "100% Combed Cotton Yarn with Cotton Lining",
    careInstructions: "Gentle hand wash in cool water. Squeeze gently and lay flat to dry in shade.",
    makingTime: "4–6 business days",
    colors: [
      { name: "Cream & Sage", hex: "#FAF6F1" },
      { name: "Blush & Cream", hex: "#F2D5D8" },
      { name: "Oatmeal", hex: "#E2D5C4" },
    ],
    images: [
      "/images/cat-tote-bags.jpg",
      "/images/hero-crochet.jpg",
      "/images/prod-checker-bag.jpg",
    ],
    isFeatured: true,
    isNew: true,
    inStock: true,
    stockCount: 12,
  },
  {
    id: "prod-2",
    slug: "blush-petal-shoulder-bag",
    name: "Blush Petal Shoulder Bag",
    category: "crochet-bags",
    price: 1299,
    originalPrice: null,
    rating: 4.8,
    reviewCount: 36,
    shortDescription: "Soft pastel pink ribbed baguette bag designed for effortless daily charm.",
    description:
      "A dreamy everyday shoulder bag with delicate ribbed texture that holds its gentle rounded silhouette. Features a hidden magnetic snap closure and a comfortable wide crocheted strap that sits lightly on your shoulder from coffee dates to evening walks.",
    dimensions: "24 cm × 15 cm × 7 cm · Strap drop 22 cm",
    material: "Soft Mercerized Cotton Cord",
    careInstructions: "Spot clean with mild soap or gentle hand wash in cool water.",
    makingTime: "3–5 business days",
    colors: [
      { name: "Pastel Blush", hex: "#F2D5D8" },
      { name: "Warm Cream", hex: "#FAF6F1" },
      { name: "Sage Mist", hex: "#B7C4B1" },
    ],
    images: ["/images/cat-crochet-bags.jpg", "/images/cat-custom-orders.jpg"],
    isFeatured: true,
    isNew: false,
    inStock: true,
    stockCount: 8,
  },
  {
    id: "prod-3",
    slug: "rose-garden-flower-pouch",
    name: "Rose Garden Flower Pouch",
    category: "flower-bags",
    price: 1699,
    originalPrice: 1999,
    rating: 5.0,
    reviewCount: 29,
    shortDescription: "Dreamy off-white mini bag embellished with 3D pastel pink roses.",
    description:
      "Our signature keepsake piece. Each tiny rosebud and sage leaf is crocheted individually and hand-sewn onto an airy off-white mini pouch. Perfect for brunches, garden weddings, festive evenings, or thoughtful gifting.",
    dimensions: "20 cm × 16 cm · Braided shoulder strap",
    material: "Fine Combed Cotton & Satin Ribbon Tie",
    careInstructions: "Spot clean delicately to preserve the 3D floral petals.",
    makingTime: "5–7 business days",
    colors: [
      { name: "Ivory & Blush", hex: "#F5ECE6" },
      { name: "Sage & Cream", hex: "#C5D1BF" },
    ],
    images: ["/images/hero-crochet.jpg", "/images/cat-tote-bags.jpg"],
    isFeatured: true,
    isNew: true,
    inStock: true,
    stockCount: 6,
  },
  {
    id: "prod-4",
    slug: "sage-willow-bucket-bag",
    name: "Sage Willow Bucket Bag",
    category: "crochet-bags",
    price: 1599,
    originalPrice: null,
    rating: 4.9,
    reviewCount: 24,
    shortDescription: "Earth-toned sage green drawstring bucket bag with a tiny daisy charm.",
    description:
      "Inspired by quiet morning gardens, the Sage Willow Bucket Bag combines relaxed structure with intricate hand-crocheted stitches. Finished with a braided cream drawstring cord and a removable crochet daisy bag charm.",
    dimensions: "21 cm × 22 cm · Base diameter 16 cm",
    material: "100% Organic Cotton Yarn",
    careInstructions: "Gentle hand wash in cold water. Reshape and dry flat.",
    makingTime: "4–6 business days",
    colors: [
      { name: "Sage Green", hex: "#B7C4B1" },
      { name: "Sand Beige", hex: "#DED2C3" },
      { name: "Soft Cream", hex: "#FAF6F1" },
    ],
    images: ["/images/prod-sage-bucket.jpg", "/images/cat-custom-orders.jpg"],
    isFeatured: true,
    isNew: true,
    inStock: true,
    stockCount: 9,
  },
  {
    id: "prod-5",
    slug: "pastel-checker-mini-tote",
    name: "Pastel Checker Mini Tote",
    category: "tote-bags",
    price: 1349,
    originalPrice: 1549,
    rating: 4.8,
    reviewCount: 31,
    shortDescription: "Blush pink and cream granny-square checked tote for sweet outings.",
    description:
      "Playful yet timeless, this checkerboard tote pairs classic granny-square craftsmanship with a soft pastel palette. Lightweight, foldable, and surprisingly spacious for your phone, wallet, sunglasses, and lip balm.",
    dimensions: "25 cm × 22 cm · Strap drop 18 cm",
    material: "100% Combed Cotton Yarn",
    careInstructions: "Hand wash gently in cool water and dry flat in shade.",
    makingTime: "4–5 business days",
    colors: [
      { name: "Blush & Cream", hex: "#F2D5D8" },
      { name: "Sage & Cream", hex: "#B7C4B1" },
    ],
    images: ["/images/prod-checker-bag.jpg", "/images/cat-tote-bags.jpg"],
    isFeatured: true,
    isNew: false,
    inStock: true,
    stockCount: 10,
  },
  {
    id: "prod-6",
    slug: "sweet-tulip-keychain-duo",
    name: "Sweet Tulip Keychain Duo",
    category: "keychains",
    price: 449,
    originalPrice: 549,
    rating: 4.9,
    reviewCount: 62,
    shortDescription: "Pair of hand-crocheted pastel tulips with matte gold clasps.",
    description:
      "Clip a little handmade happiness onto your tote bag, keys, or backpack. This duo includes one blush pink tulip and one creamy ivory tulip, each finished with delicate sage leaves and tarnish-resistant matte gold hardware.",
    dimensions: "Approx. 10 cm tall (including clasp)",
    material: "Fine Cotton Yarn & Matte Gold Brass Clasp",
    careInstructions: "Wipe lightly with a damp cloth if needed.",
    makingTime: "1–2 business days",
    colors: [
      { name: "Blush & Ivory Duo", hex: "#F2D5D8" },
      { name: "Sage & Cream Duo", hex: "#B7C4B1" },
    ],
    images: ["/images/prod-tulip-keychain.jpg", "/images/cat-keychains.jpg"],
    isFeatured: true,
    isNew: false,
    inStock: true,
    stockCount: 25,
  },
  {
    id: "prod-7",
    slug: "berry-blossom-keychain",
    name: "Berry Blossom Keychain",
    category: "keychains",
    price: 299,
    originalPrice: null,
    rating: 4.8,
    reviewCount: 41,
    shortDescription: "Miniature crochet strawberry charm topped with a tiny white blossom.",
    description:
      "Softly stuffed and stitched with love, our Berry Blossom Keychain adds an adorable handmade touch to everyday keys, pouches, and zipper pulls. Packaged on a kraft card ready for gifting.",
    dimensions: "Approx. 7 cm tall (including clasp)",
    material: "100% Cotton Yarn & Hypoallergenic Polyfill",
    careInstructions: "Spot clean gently with cool water.",
    makingTime: "1–2 business days",
    colors: [
      { name: "Dusty Rose", hex: "#E59EA7" },
      { name: "Soft Blush", hex: "#F2D5D8" },
    ],
    images: ["/images/prod-strawberry.jpg", "/images/cat-keychains.jpg"],
    isFeatured: false,
    isNew: true,
    inStock: true,
    stockCount: 30,
  },
  {
    id: "prod-8",
    slug: "garden-charm-keychain-set",
    name: "Garden Charm Keychain Trio",
    category: "keychains",
    price: 599,
    originalPrice: 749,
    rating: 5.0,
    reviewCount: 19,
    shortDescription: "Curated gift trio featuring a tulip, daisy, and sage heart charm.",
    description:
      "Wrapped in cream tissue and tied with sage ribbon, this sweet trio makes an unforgettable birthday, friendship, or return gift. Keep one for yourself and share the rest with someone you love.",
    dimensions: "6 cm – 10 cm each",
    material: "Fine Cotton Yarn & Matte Gold Hardware",
    careInstructions: "Keep dry and spot clean when needed.",
    makingTime: "2–3 business days",
    colors: [{ name: "Pastel Mix", hex: "#F2D5D8" }],
    images: ["/images/cat-keychains.jpg", "/images/prod-tulip-keychain.jpg"],
    isFeatured: false,
    isNew: false,
    inStock: true,
    stockCount: 15,
  },
  {
    id: "prod-9",
    slug: "ruffled-cloud-scrunchie-set",
    name: "Ruffled Cloud Accessory Set",
    category: "crochet-accessories",
    price: 549,
    originalPrice: 649,
    rating: 4.9,
    reviewCount: 37,
    shortDescription: "Soft ruffled hair scrunchies, bow clip, and scalloped cup coaster.",
    description:
      "Gentle on hair and lovely on your desk. Each piece in the Ruffled Cloud set is crocheted with breathable cotton yarn in our signature cream, blush, and sage hues — a cozy treat for yourself or a thoughtful care package.",
    dimensions: "Standard scrunchie · 11 cm coaster",
    material: "Soft Mercerized Cotton Yarn",
    careInstructions: "Hand wash gently in cool water and lay flat to dry.",
    makingTime: "2–3 business days",
    colors: [{ name: "Cream, Blush & Sage", hex: "#EDE4D8" }],
    images: ["/images/cat-accessories.jpg", "/images/cat-custom-orders.jpg"],
    isFeatured: false,
    isNew: false,
    inStock: true,
    stockCount: 18,
  },
  {
    id: "prod-10",
    slug: "scalloped-tea-coaster-set",
    name: "Scalloped Tea Coaster Set (4)",
    category: "crochet-accessories",
    price: 499,
    originalPrice: null,
    rating: 4.9,
    reviewCount: 27,
    shortDescription: "Set of four absorbent, lace-edged coasters for cozy coffee mornings.",
    description:
      "Protect your table with understated handmade charm. This set of four washable cotton coasters brings softness and warmth to tea times, reading nooks, and housewarming gifts.",
    dimensions: "Diameter 11 cm each",
    material: "100% Absorbent Cotton Yarn",
    careInstructions: "Gentle hand wash or delicate cycle in a laundry bag.",
    makingTime: "2–3 business days",
    colors: [
      { name: "Neutral Palette", hex: "#E5D8C8" },
      { name: "Blush & Sage", hex: "#F2D5D8" },
    ],
    images: ["/images/cat-accessories.jpg", "/images/hero-crochet.jpg"],
    isFeatured: false,
    isNew: true,
    inStock: true,
    stockCount: 22,
  },
  {
    id: "prod-11",
    slug: "coquette-ribbon-bow-clips",
    name: "Coquette Ribbon Bow Clips (2)",
    category: "crochet-accessories",
    price: 349,
    originalPrice: null,
    rating: 4.8,
    reviewCount: 33,
    shortDescription: "Delicate hand-crocheted pastel pink and cream bow hair clips.",
    description:
      "Feather-light crochet ribbon bows attached securely to smooth alligator clips. Designed to frame soft waves, braids, or half-up styles without tugging.",
    dimensions: "10 cm × 8 cm each",
    material: "Fine Cotton Yarn & Smooth Alligator Clip",
    careInstructions: "Spot clean gently and air dry flat.",
    makingTime: "1–2 business days",
    colors: [
      { name: "Blush & Cream", hex: "#F2D5D8" },
      { name: "Sage & Cream", hex: "#B7C4B1" },
    ],
    images: ["/images/cat-accessories.jpg", "/images/cat-crochet-bags.jpg"],
    isFeatured: false,
    isNew: true,
    inStock: true,
    stockCount: 28,
  },
  {
    id: "prod-12",
    slug: "bespoke-custom-crochet-order",
    name: "Custom Made-to-Order Creation",
    category: "custom-orders",
    price: 1899,
    originalPrice: null,
    rating: 5.0,
    reviewCount: 21,
    shortDescription: "Pick your colors, motifs, and sizing — crocheted just for you.",
    description:
      "Have a dream bag, matching best-friend set, or special gift palette in mind? Reserve your custom crochet slot and our maker will reach out within 24 hours with yarn swatches and design notes. Final pricing adjusts transparently if extra materials are requested.",
    dimensions: "Made to your custom specifications",
    material: "Your choice of 100% Cotton Yarn shades",
    careInstructions: "Includes a handwritten yarn care card.",
    makingTime: "7–12 business days",
    colors: [
      { name: "Custom Palette", hex: "#B7C4B1" },
      { name: "Pastel Dream", hex: "#F2D5D8" },
      { name: "Warm Neutrals", hex: "#EDE4D8" },
    ],
    images: ["/images/cat-custom-orders.jpg", "/images/hero-crochet.jpg"],
    isFeatured: false,
    isNew: false,
    inStock: true,
    stockCount: 5,
  },
];

export const REVIEWS: ReviewItem[] = [
  {
    id: "rev-1",
    author: "Ananya Sharma",
    location: "Jaipur",
    rating: 5,
    productName: "Meadow Daisy Tote Bag",
    quote:
      "The stitching is so neat and dainty! It arrived wrapped in soft tissue with a handwritten note and smelled fresh. I get compliments everywhere I carry it.",
    date: "November 2026",
  },
  {
    id: "rev-2",
    author: "Rhea Menon",
    location: "Bengaluru",
    rating: 5,
    productName: "Blush Petal Shoulder Bag",
    quote:
      "Even prettier in person than in the photos. The pastel pink shade is dreamy and soft, and it actually fits my phone, wallet, and lip gloss comfortably.",
    date: "November 2026",
  },
  {
    id: "rev-3",
    author: "Ishita Verma",
    location: "Mumbai",
    rating: 5,
    productName: "Sweet Tulip Keychain Duo",
    quote:
      "Ordered these for my best friend's birthday and kept one for myself! The little sage leaves and gold clasp feel super thoughtful and well-made.",
    date: "December 2026",
  },
  {
    id: "rev-4",
    author: "Meera Nair",
    location: "New Delhi",
    rating: 5,
    productName: "Rose Garden Flower Pouch",
    quote:
      "You can genuinely feel the patience and love poured into every petal. Truly my favourite small handmade brand in India right now.",
    date: "December 2026",
  },
];

export const INSTAGRAM_GALLERY = [
  {
    id: "ig-1",
    image: "/images/cat-tote-bags.jpg",
    caption: "Golden hour walks with the Meadow Daisy Tote ♡",
    likes: "1.2k",
  },
  {
    id: "ig-2",
    image: "/images/prod-sage-bucket.jpg",
    caption: "Freshly finished Sage Willow Bucket Bags leaving the studio",
    likes: "948",
  },
  {
    id: "ig-3",
    image: "/images/cat-accessories.jpg",
    caption: "Slow Sunday mornings & soft cotton hair accessories",
    likes: "782",
  },
  {
    id: "ig-4",
    image: "/images/prod-tulip-keychain.jpg",
    caption: "Tiny tulip charms that make every bag smile",
    likes: "1.4k",
  },
  {
    id: "ig-5",
    image: "/images/cat-custom-orders.jpg",
    caption: "Behind every loop: calm mornings & pastel cotton yarn",
    likes: "1.1k",
  },
  {
    id: "ig-6",
    image: "/images/prod-strawberry.jpg",
    caption: "Sweet little berry blooms stitched by hand",
    likes: "865",
  },
];

export const PROMO_CODES: Record<string, { percent: number; label: string }> = {
  LOVE10: { percent: 10, label: "10% off your handmade order" },
  HAPPY15: { percent: 15, label: "15% off welcome offer" },
};

export function getProductColorPrice(product: Product, colorName: string): number {
  const matched = product.colors.find((c) => c.name === colorName);
  return matched?.price ?? product.price;
}

export function getProductPriceRange(product: Product): { min: number; max: number } {
  const prices = product.colors
    .map((c) => c.price)
    .filter((p): p is number => typeof p === "number");
  if (prices.length === 0) return { min: product.price, max: product.price };
  return { min: Math.min(...prices), max: Math.max(...prices) };
}

export function getProductBySlug(slug: string): Product | undefined {
  return PRODUCTS.find((p) => p.slug === slug);
}

export function getFeaturedProducts(): Product[] {
  return PRODUCTS.filter((p) => p.isFeatured);
}

export function getRelatedProducts(slug: string, category: CategorySlug, limit = 4): Product[] {
  const sameCategory = PRODUCTS.filter((p) => p.slug !== slug && p.category === category);
  const others = PRODUCTS.filter((p) => p.slug !== slug && p.category !== category);
  return [...sameCategory, ...others].slice(0, limit);
}
