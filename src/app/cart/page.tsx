"use client";

import Link from "next/link";
import { useState } from "react";

export default function CartPage() {
  const [cartItems] = useState([]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <h1 className="text-4xl font-bold mb-12">Shopping Cart</h1>

      {cartItems.length === 0 ? (
        <div className="text-center py-24">
          <div className="mb-6">
            <div className="text-6xl mb-4">🛒</div>
            <h2 className="text-2xl font-semibold mb-2">Your cart is empty</h2>
            <p className="text-gray-600 mb-8">
              Start shopping to add items to your cart
            </p>
          </div>
          <Link
            href="/shop"
            className="inline-block px-8 py-3 bg-black text-white font-semibold rounded hover:bg-gray-800 transition"
          >
            Continue Shopping
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Cart Items */}
          <div className="lg:col-span-2">
            {cartItems.map((item: any) => (
              <div key={item.id} className="flex gap-6 pb-6 border-b">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-24 h-24 object-cover rounded"
                />
                <div className="flex-1">
                  <h3 className="font-semibold">{item.name}</h3>
                  <p className="text-gray-600 text-sm">Size: {item.size}</p>
                  <div className="mt-2 flex justify-between">
                    <span>${item.price}</span>
                    <button className="text-red-600 hover:text-red-800 text-sm">
                      Remove
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <div className="bg-gray-50 p-6 rounded sticky top-24">
              <h2 className="font-semibold mb-6 text-lg">Order Summary</h2>

              <div className="space-y-4 pb-6 border-b">
                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span>$0.00</span>
                </div>
                <div className="flex justify-between">
                  <span>Shipping</span>
                  <span className="text-green-600">Free</span>
                </div>
                <div className="flex justify-between">
                  <span>Tax</span>
                  <span>$0.00</span>
                </div>
              </div>

              <div className="flex justify-between font-semibold text-lg pt-6 mb-6">
                <span>Total</span>
                <span>$0.00</span>
              </div>

              <button className="w-full py-3 bg-black text-white font-semibold rounded hover:bg-gray-800 transition mb-3">
                Proceed to Checkout
              </button>

              <button className="w-full py-3 border border-gray-300 rounded hover:bg-gray-50 transition">
                Continue Shopping
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
