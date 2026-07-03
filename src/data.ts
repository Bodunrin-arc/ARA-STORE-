import { Product, Review, DeliveryRegion, OrderStep } from "./types";

// Import locally downloaded high-fidelity product images from Google Photos
import bag1Img from "./assets/images/google_bag_1.jpg";
import bag2Img from "./assets/images/google_bag_2.jpg";
import bag3Img from "./assets/images/google_bag_3.jpg";
import bag4Img from "./assets/images/google_bag_4.jpg";
import bag5Img from "./assets/images/google_bag_5.jpg";
import bag6Img from "./assets/images/google_bag_6.jpg";
import bag7Img from "./assets/images/google_bag_7.jpg";
import bag8Img from "./assets/images/google_bag_8.jpg";
import bag9Img from "./assets/images/google_bag_9.jpg";
import bag10Img from "./assets/images/google_bag_10.jpg";
import bag11Img from "./assets/images/google_bag_11.jpg";

export const PRODUCTS: Product[] = [
  {
    id: "bag-1",
    name: "Bunny-Ear Gray Canvas Shoulder Bag",
    price: 5000,
    category: "Totes",
    description: "A cute, solid-colored grayish-blue canvas shoulder bag featuring a playful bunny-ear style with a buckled front pocket. Extremely stylish and spacious, perfect for daily outings, school, books, and tablets.",
    imageUrl: bag1Img,
    fallbackUrl: "https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&q=80&w=600",
    thumbnails: [bag1Img],
    colors: [
      { name: "Gray Blue", hex: "#708090" }
    ],
    isHot: true,
    isLowStock: false
  },
  {
    id: "bag-2",
    name: "F-Monogram Dome Handbag",
    price: 10000,
    category: "Handbags",
    description: "An elegant structured dome handbag featuring a classic brown and beige F-monogram fabric pattern, complemented by premium tan faux-leather handles and an adjustable, detachable shoulder strap.",
    imageUrl: bag2Img,
    fallbackUrl: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&q=80&w=600",
    thumbnails: [bag2Img],
    colors: [
      { name: "Monogram Beige", hex: "#D2B48C" }
    ],
    isHot: false,
    isLowStock: true,
    stockCount: 3
  },
  {
    id: "bag-3",
    name: "Luxury Monogram Dome Satchel",
    price: 10000,
    category: "Handbags",
    description: "A premium structured brown faux leather dome handbag designed with a repeating luxury monogram pattern. Features dual comfortable top handles, secure gold-tone zippers, and a matching shoulder strap.",
    imageUrl: bag3Img,
    fallbackUrl: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&q=80&w=600",
    thumbnails: [bag3Img],
    colors: [
      { name: "Luxury Brown", hex: "#5C4033" }
    ],
    isHot: true,
    isLowStock: false
  },
  {
    id: "bag-4",
    name: "Cream Ribbed Clasp Shoulder Bag",
    price: 7000,
    category: "Handbags",
    description: "An elegant cream faux leather shoulder bag featuring a textured vertical ribbed and mesh pattern, crowned with a secure and premium gold buckle clasp.",
    imageUrl: bag4Img,
    fallbackUrl: "https://images.unsplash.com/photo-1590874103328-eac38a683ce7?auto=format&fit=crop&q=80&w=600",
    thumbnails: [bag4Img],
    colors: [
      { name: "Ivory Cream", hex: "#FFFDD0" }
    ],
    isHot: false,
    isLowStock: false
  },
  {
    id: "bag-5",
    name: "Multi-Pocket Yellow Utility Bag",
    price: 5000,
    category: "Shoulder Bags",
    description: "A casual, solid light-yellow nylon shoulder bag designed with multiple functional front pockets. Highly practical for everyday utility, school, and carrying all your active essentials.",
    imageUrl: bag5Img,
    fallbackUrl: "https://images.unsplash.com/photo-1598532163257-ae3c6b2524b6?auto=format&fit=crop&q=80&w=600",
    thumbnails: [bag5Img],
    colors: [
      { name: "Pastel Yellow", hex: "#FDFD96" }
    ],
    isHot: false,
    isLowStock: true,
    stockCount: 2
  },
  {
    id: "bag-6",
    name: "Rabbit-Themed Lavender Nylon Bag",
    price: 5000,
    category: "Shoulder Bags",
    description: "A cute, solid lavender nylon shoulder bag featuring a playful rabbit-themed style, complete with decorative rabbit ears and front buckle details.",
    imageUrl: bag6Img,
    fallbackUrl: "https://images.unsplash.com/photo-1591561954557-26941169b49e?auto=format&fit=crop&q=80&w=600",
    thumbnails: [bag6Img],
    colors: [
      { name: "Lavender", hex: "#E6E6FA" }
    ],
    isHot: false,
    isLowStock: false
  },
  {
    id: "bag-7",
    name: "Rabbit-Girl Pink Character Tote",
    price: 5000,
    category: "Totes",
    description: "A cute, casual pink nylon and clear plastic kid's character tote bag featuring a beautiful cartoon rabbit-girl graphic paired with inspirational motivational text.",
    imageUrl: bag7Img,
    fallbackUrl: "https://images.unsplash.com/photo-1622560480605-d83c853bc5c3?auto=format&fit=crop&q=80&w=600",
    thumbnails: [bag7Img],
    colors: [
      { name: "Pastel Pink", hex: "#FFB6C1" }
    ],
    isHot: true,
    isLowStock: false
  },
  {
    id: "bag-8",
    name: "Pastel Color-Blocked Pins Shoulder Bag",
    price: 5000,
    category: "Shoulder Bags",
    description: "A casual canvas shoulder bag featuring a stylish color-blocked design in pastel pink, cream, and grey. Accented with trendy buckle straps and cute decorative pins for a personalized aesthetic.",
    imageUrl: bag8Img,
    fallbackUrl: "https://images.unsplash.com/photo-1590874103328-eac38a683ce7?auto=format&fit=crop&q=80&w=600",
    thumbnails: [bag8Img],
    colors: [
      { name: "Pastel Block", hex: "#FFD1DC" }
    ],
    isHot: true,
    isLowStock: false
  },
  {
    id: "bag-9",
    name: "Sporty Light Blue & Cream Bag",
    price: 5000,
    category: "Shoulder Bags",
    description: "A casual, color-blocked nylon shoulder bag showcasing a fresh light blue and cream design. Accented by eye-catching metallic silver straps and sporty front buckle straps.",
    imageUrl: bag9Img,
    fallbackUrl: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&q=80&w=600",
    thumbnails: [bag9Img],
    colors: [
      { name: "Sky Blue", hex: "#87CEEB" }
    ],
    isHot: false,
    isLowStock: false
  },
  {
    id: "bag-10",
    name: "Black & Cream Multi-Pocket Utility Bag",
    price: 5000,
    category: "Shoulder Bags",
    description: "A casual canvas shoulder bag featuring a color-blocked black and cream design with modern multi-pocket utility styling. Offers supreme utility and comfort for hands-free carrying.",
    imageUrl: bag10Img,
    fallbackUrl: "https://images.unsplash.com/photo-1607344645866-009c320c5ab8?auto=format&fit=crop&q=80&w=600",
    thumbnails: [bag10Img],
    colors: [
      { name: "Black Cream", hex: "#2B2B2B" }
    ],
    isHot: false,
    isLowStock: false
  },
  {
    id: "bag-11",
    name: "Grey & Yellow Buckle Canvas Tote",
    price: 5000,
    category: "Totes",
    description: "A sporty and casual grey and yellow canvas tote bag featuring a solid pattern, accented by decorative front buckles and beautiful printed typography text.",
    imageUrl: bag11Img,
    fallbackUrl: "https://images.unsplash.com/photo-1591561954557-26941169b49e?auto=format&fit=crop&q=80&w=600",
    thumbnails: [bag11Img],
    colors: [
      { name: "Grey Yellow", hex: "#D3D3D3" }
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
    quote: "Very reliable seller! My sister in Iseyin got her school bag within 24 hours. The price of ₦5,000 is extremely pocket friendly for this quality.",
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
