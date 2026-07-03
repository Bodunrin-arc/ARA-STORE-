import { Product, Review, DeliveryRegion, OrderStep } from "./types";

export const PRODUCTS: Product[] = [
  {
    id: "bag-1",
    name: "Classic Korean Canvas Tote",
    price: 5500,
    category: "Totes",
    description: "Our signature minimalist everyday Korean-style canvas tote bag. Crafted with premium, heavy-weight cotton canvas, double-reinforced stitching, and spacious interior pockets. Ideal for books, tablets, laptops, or grocery runs.",
    imageUrl: "https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&q=80&w=600",
    thumbnails: [
      "https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&q=80&w=600",
      "https://images.unsplash.com/photo-1622560480605-d83c853bc5c3?auto=format&fit=crop&q=80&w=600",
      "https://images.unsplash.com/photo-1591561954557-26941169b49e?auto=format&fit=crop&q=80&w=600"
    ],
    colors: [
      { name: "Cream White", hex: "#FAF5E6" },
      { name: "Olive Green", hex: "#556B2F" },
      { name: "Midnight Black", hex: "#1A1A1A" }
    ],
    isHot: true,
    isLowStock: false
  },
  {
    id: "bag-2",
    name: "Luxury Top-Handle Handbag",
    price: 9800,
    category: "Handbags",
    description: "An elegant structured handbag designed with premium textured synthetic leather. Features a spacious main chamber with a secure zipper, a firm top-handle, and an adjustable, detachable shoulder crossbody strap. Elevates any outfit.",
    imageUrl: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&q=80&w=600",
    thumbnails: [
      "https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&q=80&w=600",
      "https://images.unsplash.com/photo-1590874103328-eac38a683ce7?auto=format&fit=crop&q=80&w=600"
    ],
    colors: [
      { name: "Scarlet Red", hex: "#C0392B" },
      { name: "Classic Tan", hex: "#D2B48C" },
      { name: "Roast Mocha", hex: "#2C1810" }
    ],
    isHot: false,
    isLowStock: true,
    stockCount: 3
  },
  {
    id: "bag-3",
    name: "Smart Waterproof School Backpack",
    price: 8500,
    category: "School Bags",
    description: "Highly durable smart student backpack made with water-resistant polyester. Features heavy-duty metal zippers, custom padded laptop sleeve (up to 15.6 inches), side bottle holders, and ergonomic, breathable S-curve shoulder straps.",
    imageUrl: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&q=80&w=600",
    thumbnails: [
      "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&q=80&w=600"
    ],
    colors: [
      { name: "Space Grey", hex: "#7F8C8D" },
      { name: "Navy Blue", hex: "#1F3A52" },
      { name: "Crimson Red", hex: "#9E2A2B" }
    ],
    isHot: true,
    isLowStock: false
  },
  {
    id: "bag-4",
    name: "Classic Weekend Travel Duffel",
    price: 11500,
    category: "Travel",
    description: "An incredibly spacious travel and gym duffel. Features a wet/dry separation pocket, dedicated side shoe compartment, and high-density durable material. Complies perfectly with carry-on guidelines.",
    imageUrl: "https://images.unsplash.com/photo-1547949003-9792a18a2601?auto=format&fit=crop&q=80&w=600",
    thumbnails: [
      "https://images.unsplash.com/photo-1547949003-9792a18a2601?auto=format&fit=crop&q=80&w=600"
    ],
    colors: [
      { name: "Sleek Black", hex: "#111" },
      { name: "Pastel Pink", hex: "#FFD1DC" },
      { name: "Warm Amber", hex: "#E67E22" }
    ],
    isHot: false,
    isLowStock: false
  },
  {
    id: "bag-5",
    name: "Aesthetic Pleated Shoulder Bag",
    price: 7200,
    category: "Handbags",
    description: "Chic pleated cloud-style underarm bag. Perfect for lunch dates, evening gatherings, or adding a stylish accent to your casual wears. Fits smartphone, cards, gloss, and keys.",
    imageUrl: "https://images.unsplash.com/photo-1598532163257-ae3c6b2524b6?auto=format&fit=crop&q=80&w=600",
    thumbnails: [
      "https://images.unsplash.com/photo-1598532163257-ae3c6b2524b6?auto=format&fit=crop&q=80&w=600",
      "https://images.unsplash.com/photo-1590874103328-eac38a683ce7?auto=format&fit=crop&q=80&w=600"
    ],
    colors: [
      { name: "Soft Ivory", hex: "#FDFSF4" },
      { name: "Sweet Matcha", hex: "#A3C1AD" },
      { name: "Sunny Amber", hex: "#E67E22" }
    ],
    isHot: false,
    isLowStock: true,
    stockCount: 2
  },
  {
    id: "bag-6",
    name: "Aesthetic Korean Tote Bag",
    price: 6000,
    category: "Totes",
    description: "Beautiful cotton canvas tote bag with a custom aesthetic screen print. Made from light, natural raw fibers that breathe well and feel incredible. A huge favorite for LAUTECH students in Ogbomosho.",
    imageUrl: "https://images.unsplash.com/photo-1622560480605-d83c853bc5c3?auto=format&fit=crop&q=80&w=600",
    thumbnails: [
      "https://images.unsplash.com/photo-1622560480605-d83c853bc5c3?auto=format&fit=crop&q=80&w=600"
    ],
    colors: [
      { name: "Raw Ecru", hex: "#F5F2EB" },
      { name: "Sage Green", hex: "#8FBC8F" }
    ],
    isHot: true,
    isLowStock: false
  },
  {
    id: "bag-7",
    name: "Kids Dinosaur Adventure Pack",
    price: 5200,
    category: "Kids",
    description: "An adorable, water-repellent kids backpack featuring a playful 3D soft dinosaur scale detail. Light, soft to the touch, and designed with a chest harness to keep strap slip-offs from happening.",
    imageUrl: "https://images.unsplash.com/photo-1607344645866-009c320c5ab8?auto=format&fit=crop&q=80&w=600",
    thumbnails: [
      "https://images.unsplash.com/photo-1607344645866-009c320c5ab8?auto=format&fit=crop&q=80&w=600"
    ],
    colors: [
      { name: "Dino Green", hex: "#2E8B57" },
      { name: "Bright Amber", hex: "#E67E22" }
    ],
    isHot: false,
    isLowStock: false
  },
  {
    id: "bag-8",
    name: "Urban Explorer Travel Duffel",
    price: 12000,
    category: "Travel",
    description: "Our largest multi-compartment duffel. Built with ballistic nylon to withstand local transit, motorbike travels, and heavy loads. Fitted with thick padded handles and strong reinforced links.",
    imageUrl: "https://images.unsplash.com/photo-1590874103328-eac38a683ce7?auto=format&fit=crop&q=80&w=600",
    thumbnails: [
      "https://images.unsplash.com/photo-1590874103328-eac38a683ce7?auto=format&fit=crop&q=80&w=600",
      "https://images.unsplash.com/photo-1547949003-9792a18a2601?auto=format&fit=crop&q=80&w=600"
    ],
    colors: [
      { name: "Coffee Brown", hex: "#5C4033" },
      { name: "Coal Black", hex: "#1C1C1C" }
    ],
    isHot: true,
    isLowStock: false
  },
  {
    id: "bag-9",
    name: "Cute Teddy Bear Kids Purse",
    price: 4800,
    category: "Kids",
    description: "Cute fuzzy crossbody teddy shoulder pouch for toddlers and young kids. Ideal for carrying small pocket toys, sweets, or coins.",
    imageUrl: "https://images.unsplash.com/photo-1591561954557-26941169b49e?auto=format&fit=crop&q=80&w=600",
    thumbnails: [
      "https://images.unsplash.com/photo-1591561954557-26941169b49e?auto=format&fit=crop&q=80&w=600"
    ],
    colors: [
      { name: "Honey Brown", hex: "#D2691E" },
      { name: "Creamy Peach", hex: "#FFDAB9" }
    ],
    isHot: false,
    isLowStock: true,
    stockCount: 3
  }
];

export const REVIEWS: Review[] = [
  {
    id: "rev-1",
    rating: 5,
    quote: "I ordered the Korean Canvas Tote and it is so beautiful! The material is very thick, exactly what I needed for LAUTECH classes. Fast delivery to Under G, Ogbomosho!",
    customerName: "Amaka",
    location: "Ogbomosho"
  },
  {
    id: "rev-2",
    rating: 5,
    quote: "Very reliable seller! My sister in Iseyin got her school bag within 24 hours. The price of ₦8,500 is extremely pocket friendly for this quality.",
    customerName: "Korede",
    location: "Iseyin"
  },
  {
    id: "rev-3",
    rating: 5,
    quote: "The luxury top-handle handbag is beautiful, looks so expensive. Everyone at my church in Ogbomosho was asking where I got it. I'll surely buy more!",
    customerName: "Oluwaseun",
    location: "Ogbomosho"
  },
  {
    id: "rev-4",
    rating: 5,
    quote: "Excellent customer care. I messaged them on WhatsApp and in 5 minutes they responded, sent me colors, and sorted my travel bag. Highly recommended!",
    customerName: "Fatima",
    location: "Iseyin"
  }
];

export const ORDER_STEPS: OrderStep[] = [
  {
    stepNumber: 1,
    title: "Browse our gorgeous collection",
    description: "Explore our beautiful handbags, Korean totes, school bags, and more. Find the perfect bag for your style.",
    iconName: "Search"
  },
  {
    stepNumber: 2,
    title: "Pick your favourite and note the name",
    description: "Click on any bag to check out colors, photos, and stock. Copy or remember the bag name and color.",
    iconName: "Heart"
  },
  {
    stepNumber: 3,
    title: "Send us a WhatsApp message to order",
    description: "Click 'Order on WhatsApp' to instantly open a pre-filled chat with us. We'll confirm and dispatch immediately!",
    iconName: "MessageCircle"
  }
];

export const DELIVERY_REGIONS: DeliveryRegion[] = [
  {
    area: "Ogbomosho (Under G, LAUTECH, General Area, Adenike, etc.)",
    price: "₦1,000 - ₦1,500",
    time: "1 - 2 Days (Same day available for in-stock items!)"
  },
  {
    area: "Iseyin Central & Surrounding Towns",
    price: "₦1,500 - ₦2,000",
    time: "1 - 2 Days"
  },
  {
    area: "Ogbomosho to Iseyin Inter-city delivery",
    price: "₦2,000",
    time: "1 - 2 Days"
  },
  {
    area: "Other Oyo State Towns (Oyo, Ibadan, etc.)",
    price: "₦2,000 - ₦3,000",
    time: "2 - 3 Days"
  }
];

export const WHATSAPP_NUMBER = "2347013350535";
export const WHATSAPP_LINK_BASE = `https://wa.me/${WHATSAPP_NUMBER}`;
