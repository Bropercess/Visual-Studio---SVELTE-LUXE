"use client";

import Link from "next/link";
import { useState } from "react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 bg-white border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2">
            <div className="text-2xl font-bold">SVELTE</div>
            <div className="text-xs font-light tracking-widest text-gray-600">
              LUXE
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            <Link
              href="/shop"
              className="text-sm font-medium hover:text-gray-600 transition"
            >
              Shop
            </Link>
            <div className="relative group">
              <button className="text-sm font-medium hover:text-gray-600 transition">
                Categories
              </button>
              <div className="absolute left-0 mt-0 w-48 bg-white border border-gray-100 rounded opacity-0 invisible group-hover:opacity-100 group-hover:visible transition shadow-lg">
                <Link
                  href="/shop?category=tops"
                  className="block px-4 py-2 text-sm hover:bg-gray-50 first:rounded-t last:rounded-b"
                >
                  Tops
                </Link>
                <Link
                  href="/shop?category=bottoms"
                  className="block px-4 py-2 text-sm hover:bg-gray-50"
                >
                  Bottoms
                </Link>
                <Link
                  href="/shop?category=outerwear"
                  className="block px-4 py-2 text-sm hover:bg-gray-50"
                >
                  Outerwear
                </Link>
                <Link
                  href="/shop?category=accessories"
                  className="block px-4 py-2 text-sm hover:bg-gray-50 last:rounded-b"
                >
                  Accessories
                </Link>
              </div>
            </div>
            <Link
              href="/about"
              className="text-sm font-medium hover:text-gray-600 transition"
            >
              About
            </Link>
            <Link
              href="/contact"
              className="text-sm font-medium hover:text-gray-600 transition"
            >
              Contact
            </Link>
          </div>

          {/* Right Icons */}
          <div className="flex items-center gap-4">
            <Link
              href="/cart"
              className="text-sm font-medium hover:text-gray-600 transition"
            >
              Cart
            </Link>

            {/* Mobile Menu Toggle */}
            <button
              className="md:hidden p-2"
              onClick={() => setIsOpen(!isOpen)}
            >
              <svg
                className="w-6 h-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16M4 18h16"
                />
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="md:hidden pb-4 border-t border-gray-100">
            <Link
              href="/shop"
              className="block px-4 py-2 text-sm hover:bg-gray-50"
            >
              Shop
            </Link>
            <Link
              href="/shop?category=tops"
              className="block px-4 py-2 text-sm text-gray-600 hover:bg-gray-50"
            >
              Tops
            </Link>
            <Link
              href="/shop?category=bottoms"
              className="block px-4 py-2 text-sm text-gray-600 hover:bg-gray-50"
            >
              Bottoms
            </Link>
            <Link
              href="/shop?category=outerwear"
              className="block px-4 py-2 text-sm text-gray-600 hover:bg-gray-50"
            >
              Outerwear
            </Link>
            <Link
              href="/shop?category=accessories"
              className="block px-4 py-2 text-sm text-gray-600 hover:bg-gray-50"
            >
              Accessories
            </Link>
            <Link
              href="/about"
              className="block px-4 py-2 text-sm hover:bg-gray-50"
            >
              About
            </Link>
            <Link
              href="/contact"
              className="block px-4 py-2 text-sm hover:bg-gray-50"
            >
              Contact
            </Link>
          </div>
        )}
      </div>
    </nav>
  );
}
