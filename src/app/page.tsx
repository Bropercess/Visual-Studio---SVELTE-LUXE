"use client";

import Link from "next/link";
import HeroSection from "@/components/common/HeroSection";
import ProductGrid from "@/components/product/ProductGrid";
import { products } from "@/lib/products";

export default function Home() {
  const featuredProducts = products.slice(0, 8);

  return (
    <div>
      {/* Hero Section */}
      <HeroSection />

      {/* Featured Products Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
        <ProductGrid products={featuredProducts} title="Featured Collection" />

        <div className="mt-16 text-center">
          <Link
            href="/shop"
            className="inline-block px-8 py-3 bg-black text-white font-semibold rounded hover:bg-gray-800 transition"
          >
            View All Products
          </Link>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="bg-gray-50 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div className="space-y-4">
              <div className="text-4xl">✓</div>
              <h3 className="text-xl font-semibold">Premium Quality</h3>
              <p className="text-gray-600">
                Crafted from the finest materials for durability and comfort
              </p>
            </div>
            <div className="space-y-4">
              <div className="text-4xl">⚡</div>
              <h3 className="text-xl font-semibold">Performance First</h3>
              <p className="text-gray-600">
                Designed to support your most intense workouts
              </p>
            </div>
            <div className="space-y-4">
              <div className="text-4xl">✨</div>
              <h3 className="text-xl font-semibold">Luxury Style</h3>
              <p className="text-gray-600">
                Minimalist aesthetics that work from gym to street
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
        <div className="bg-black text-white rounded-lg p-12 text-center space-y-6">
          <h2 className="text-4xl font-bold">Join the SVELTE LUXE Community</h2>
          <p className="text-gray-200 max-w-2xl mx-auto text-lg">
            Subscribe to our newsletter for exclusive drops, early access, and fitness tips
          </p>
          <div className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 px-4 py-3 bg-white text-black rounded focus:outline-none"
            />
            <button className="px-6 py-3 bg-white text-black font-semibold rounded hover:bg-gray-100 transition">
              Subscribe
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
