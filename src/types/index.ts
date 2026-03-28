export interface Product {
  id: string;
  name: string;
  price: number;
  originalPrice?: number;
  description: string;
  image: string;
  category: "tops" | "bottoms" | "outerwear" | "accessories";
  sizes: string[];
  colors: string[];
  rating: number;
  reviews: number;
  inStock: boolean;
  features: string[];
}

export interface CartItem extends Product {
  quantity: number;
  selectedSize: string;
  selectedColor: string;
}

export interface FilterOptions {
  category?: string;
  priceRange?: {
    min: number;
    max: number;
  };
  color?: string;
  size?: string;
}
