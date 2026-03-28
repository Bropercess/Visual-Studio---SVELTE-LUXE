import { Product } from "@/types";
import ProductCard from "./ProductCard";

interface ProductGridProps {
  products: Product[];
  title?: string;
}

export default function ProductGrid({ products, title }: ProductGridProps) {
  return (
    <section className="w-full py-16">
      {title && (
        <div className="mb-12 text-center">
          <h2 className="text-4xl font-bold">{title}</h2>
          <div className="w-12 h-1 bg-black mx-auto mt-4"></div>
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>

      {products.length === 0 && (
        <div className="text-center py-16">
          <p className="text-gray-500 text-lg">No products found</p>
        </div>
      )}
    </section>
  );
}
