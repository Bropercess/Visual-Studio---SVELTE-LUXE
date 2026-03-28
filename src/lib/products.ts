import { Product } from "@/types";

export const products: Product[] = [
  {
    id: "1",
    name: "HyperFlow Sports Bra",
    price: 165,
    originalPrice: 195,
    description: "Premium support sports bra with moisture-wicking technology",
    image: "https://images.unsplash.com/photo-1506215316506-1a05e2aa759d?w=500&h=500&fit=crop",
    category: "tops",
    sizes: ["XS", "S", "M", "L", "XL"],
    colors: ["Black", "White", "Navy"],
    rating: 4.8,
    reviews: 324,
    inStock: true,
    features: ["Breathable mesh", "Adjustable straps", "High support", "UPF 50+"],
  },
  {
    id: "2",
    name: "Velocity High-Waist Legging",
    price: 185,
    description: "Luxury high-waist leggings with seamless construction",
    image: "https://images.unsplash.com/photo-1506215316506-1a05e2aa759d?w=500&h=500&fit=crop",
    category: "bottoms",
    sizes: ["XS", "S", "M", "L", "XL"],
    colors: ["Black", "Charcoal", "Stone"],
    rating: 4.9,
    reviews: 582,
    inStock: true,
    features: ["Seamless design", "Squat-proof", "Moisture-wicking", "Pockets"],
  },
  {
    id: "3",
    name: "Luxe Performance Tank",
    price: 89,
    description: "Minimalist tank top with premium fabric blend",
    image: "https://images.unsplash.com/photo-1506215316506-1a05e2aa759d?w=500&h=500&fit=crop",
    category: "tops",
    sizes: ["XS", "S", "M", "L", "XL"],
    colors: ["Black", "White", "Sage"],
    rating: 4.7,
    reviews: 215,
    inStock: true,
    features: ["Lightweight", "Breathable", "Versatile", "Premium fabric"],
  },
  {
    id: "4",
    name: "Elite Compression Shorts",
    price: 125,
    description: "Compression shorts for maximum support and comfort",
    image: "https://images.unsplash.com/photo-1506215316506-1a05e2aa759d?w=500&h=500&fit=crop",
    category: "bottoms",
    sizes: ["XS", "S", "M", "L", "XL"],
    colors: ["Black", "Navy", "Burgundy"],
    rating: 4.8,
    reviews: 198,
    inStock: true,
    features: ["High compression", "Seamless", "Quick-dry", "Wide waistband"],
  },
  {
    id: "5",
    name: "Motion Oversized Hoodie",
    price: 225,
    description: "Luxe oversized hoodie for post-workout comfort",
    image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=500&h=500&fit=crop",
    category: "outerwear",
    sizes: ["XS", "S", "M", "L", "XL"],
    colors: ["Black", "Cream", "Charcoal"],
    rating: 4.9,
    reviews: 421,
    inStock: true,
    features: ["Soft fabric", "Oversized fit", "Kangaroo pockets", "Drawstring hood"],
  },
  {
    id: "6",
    name: "Minimalist Crop Top",
    price: 75,
    description: "Clean and simple crop top for gym or casual wear",
    image: "https://images.unsplash.com/photo-1506215316506-1a05e2aa759d?w=500&h=500&fit=crop",
    category: "tops",
    sizes: ["XS", "S", "M", "L", "XL"],
    colors: ["Black", "White", "Grey"],
    rating: 4.6,
    reviews: 289,
    inStock: true,
    features: ["Minimal design", "Breathable", "Versatile", "Flattering cut"],
  },
  {
    id: "7",
    name: "Luxe Sweatpants",
    price: 195,
    description: "Premium sweatpants with tapered fit",
    image: "https://images.unsplash.com/photo-1506215316506-1a05e2aa759d?w=500&h=500&fit=crop",
    category: "bottoms",
    sizes: ["XS", "S", "M", "L", "XL"],
    colors: ["Black", "Cream", "Sage"],
    rating: 4.8,
    reviews: 356,
    inStock: true,
    features: ["Tapered fit", "Elastic cuffs", "Side pockets", "Premium fabric"],
  },
  {
    id: "8",
    name: "Athleisure Cross-Back Top",
    price: 145,
    description: "Versatile cross-back top for workout and everyday",
    image: "https://images.unsplash.com/photo-1506215316506-1a05e2aa759d?w=500&h=500&fit=crop",
    category: "tops",
    sizes: ["XS", "S", "M", "L", "XL"],
    colors: ["Black", "White", "Rose"],
    rating: 4.7,
    reviews: 267,
    inStock: true,
    features: ["Cross-back design", "Supportive", "Versatile", "Premium blend"],
  },
  {
    id: "9",
    name: "Performance Legging - 7/8",
    price: 155,
    description: "7/8 length legging for ultimate functionality",
    image: "https://images.unsplash.com/photo-1506215316506-1a05e2aa759d?w=500&h=500&fit=crop",
    category: "bottoms",
    sizes: ["XS", "S", "M", "L", "XL"],
    colors: ["Black", "Navy", "Olive"],
    rating: 4.8,
    reviews: 412,
    inStock: true,
    features: ["7/8 length", "Flattering fit", "Pockets", "Breathable"],
  },
  {
    id: "10",
    name: "Silk Sleep Scrunchie",
    price: 28,
    description: "Premium silk scrunchie to protect hair",
    image: "https://images.unsplash.com/photo-1599599810766-5b8f8c7b9a8a?w=500&h=500&fit=crop",
    category: "accessories",
    sizes: ["One Size"],
    colors: ["Black", "Cream", "Blush"],
    rating: 4.5,
    reviews: 124,
    inStock: true,
    features: ["Silk material", "Hair-safe", "Premium quality"],
  },
  {
    id: "11",
    name: "Gym Backpack - Premium",
    price: 289,
    description: "Luxury gym backpack with multiple compartments",
    image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=500&h=500&fit=crop",
    category: "accessories",
    sizes: ["One Size"],
    colors: ["Black", "Charcoal"],
    rating: 4.7,
    reviews: 178,
    inStock: true,
    features: ["Multiple compartments", "Laptop pocket", "Premium materials", "Waterproof"],
  },
  {
    id: "12",
    name: "Essential Water Bottle",
    price: 65,
    description: "Insulated stainless steel water bottle",
    image: "https://images.unsplash.com/photo-1602143407151-7e36dd5f5a38?w=500&h=500&fit=crop",
    category: "accessories",
    sizes: ["500ml", "750ml"],
    colors: ["Black", "White", "Rose Gold"],
    rating: 4.6,
    reviews: 341,
    inStock: true,
    features: ["Insulated", "Leak-proof", "Lightweight", "Stylish design"],
  },
];

export function getProductById(id: string): Product | undefined {
  return products.find((product) => product.id === id);
}

export function getProductsByCategory(
  category: string
): Product[] {
  return products.filter((product) => product.category === category);
}

export function filterProducts(filters: {
  category?: string;
  priceMax?: number;
  priceMin?: number;
  search?: string;
}): Product[] {
  return products.filter((product) => {
    if (
      filters.category &&
      product.category !== filters.category
    ) {
      return false;
    }
    if (filters.priceMax && product.price > filters.priceMax) {
      return false;
    }
    if (filters.priceMin && product.price < filters.priceMin) {
      return false;
    }
    if (
      filters.search &&
      !product.name
        .toLowerCase()
        .includes(filters.search.toLowerCase())
    ) {
      return false;
    }
    return true;
  });
}
