export interface Product {
  id: string;
  name: string;
  price: number;
  category: string;
  description: string;
  imageUrl: string;
  fallbackUrl?: string;
  thumbnails: string[];
  colors: { name: string; hex: string }[];
  isHot?: boolean;
  isLowStock?: boolean;
  stockCount?: number;
}

export interface Review {
  id: string;
  rating: number;
  quote: string;
  customerName: string;
  location: string;
}

export interface DeliveryRegion {
  area: string;
  price: number | string;
  time: string;
}

export interface OrderStep {
  stepNumber: number;
  title: string;
  description: string;
  iconName: string;
}


