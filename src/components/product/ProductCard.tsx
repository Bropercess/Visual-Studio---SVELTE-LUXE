import Link from "next/link";
import { Product } from "@/types";

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const discount = product.originalPrice
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0;

  return (
    <Link href={`/product/${product.id}`}>
      <div className="group cursor-pointer">
        {/* Image Container */}
        <div className="relative overflow-hidden bg-gray-100 rounded aspect-square mb-4">
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
          />
          {discount > 0 && (
            <div className="absolute top-4 right-4 bg-black text-white px-3 py-1 rounded text-sm font-medium">
              -{discount}%
            </div>
          )}
          {!product.inStock && (
            <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
              <span className="text-white font-medium">Out of Stock</span>
            </div>
          )}
        </div>

        {/* Content */}
        <div className="space-y-2">
          <h3 className="font-medium text-black group-hover:text-gray-600 transition">
            {product.name}
          </h3>

          {/* Rating */}
          <div className="flex items-center gap-2">
            <div className="flex gap-0.5">
              {[...Array(5)].map((_, i) => (
                <span
                  key={i}
                  className={`text-xs ${
                    i < Math.round(product.rating)
                      ? "text-black"
                      : "text-gray-300"
                  }`}
                >
                  ★
                </span>
              ))}
            </div>
            <span className="text-xs text-gray-600">
              {product.reviews} reviews
            </span>
          </div>

          {/* Price */}
          <div className="flex items-center gap-2">
            <span className="font-semibold text-black">${product.price}</span>
            {product.originalPrice && (
              <span className="text-sm text-gray-500 line-through">
                ${product.originalPrice}
              </span>
            )}
          </div>

          {/* Colors */}
          <div className="flex gap-2">
            {product.colors.slice(0, 3).map((color) => (
              <div
                key={color}
                className="w-4 h-4 rounded-full border border-gray-300"
                style={{
                  backgroundColor:
                    color === "Black"
                      ? "#000000"
                      : color === "White"
                      ? "#FFFFFF"
                      : color === "Navy"
                      ? "#001f3f"
                      : color === "Charcoal"
                      ? "#36454F"
                      : color === "Stone"
                      ? "#9AA0A3"
                      : color === "Sage"
                      ? "#87AE73"
                      : color === "Cream"
                      ? "#FFFDD0"
                      : color === "Rose"
                      ? "#FF9AC5"
                      : color === "Olive"
                      ? "#808000"
                      : color === "Burgundy"
                      ? "#800020"
                      : color === "Blush"
                      ? "#FFB6C1"
                      : color === "Rose Gold"
                      ? "#B76E79"
                      : "#CCCCCC",
                }}
                title={color}
              />
            ))}
            {product.colors.length > 3 && (
              <span className="text-xs text-gray-600 self-center">
                +{product.colors.length - 3}
              </span>
            )}
          </div>
        </div>
      </div>
    </Link>
  );
}
