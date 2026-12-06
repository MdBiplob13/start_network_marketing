
"use client";

import React, { useState } from "react";
import Link from "next/link";
import Navbar from "@/app/components/Navbar/Navbar";
import Footer from "@/app/components/Footer/Footer";

const initialCart = [
  {
    id: 1,
    name: "Premium Wellness Bundle",
    category: "Health & Wellness",
    variant: "Standard Pack",
    price: 1250,
    oldPrice: 1500,
    quantity: 1,
    image:
      "https://images.unsplash.com/photo-1544787219-7f47ccb76574?w=300&h=300&fit=crop",
  },
  {
    id: 2,
    name: "Natural Care Collection",
    category: "Personal Care",
    variant: "Complete Set",
    price: 850,
    oldPrice: 1000,
    quantity: 2,
    image:
      "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?w=300&h=300&fit=crop",
  },
  {
    id: 3,
    name: "Daily Nutrition Pack",
    category: "Nutrition",
    variant: "Family Pack",
    price: 650,
    oldPrice: 750,
    quantity: 1,
    image:
      "https://images.unsplash.com/photo-1540420773420-3366772f4999?w=300&h=300&fit=crop",
  },
];

// Demo affiliate codes and discount percentages
const affiliateCodes = {
  JON111: 5,
  JON222: 10,
  JON333: 20,
};

const formatPrice = (price) =>
  `৳${price.toLocaleString("en-BD")}`;

export default function CartPage() {
  const [cart, setCart] = useState(initialCart);

  // Affiliate code states
  const [affiliateCode, setAffiliateCode] = useState("");
  const [appliedAffiliateCode, setAppliedAffiliateCode] =
    useState("");
  const [affiliateMessage, setAffiliateMessage] = useState("");

  // Delivery method
  const [shippingMethod, setShippingMethod] = useState("standard");

  // Calculate total cart quantity
  const totalItems = cart.reduce(
    (total, item) => total + item.quantity,
    0
  );

  // Calculate subtotal
  const subtotal = cart.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  // Calculate original product price
  const originalTotal = cart.reduce(
    (total, item) => total + item.oldPrice * item.quantity,
    0
  );

  // Product savings
  const productSavings = originalTotal - subtotal;

  // Shipping calculation
  const shippingCost =
    subtotal === 0
      ? 0
      : shippingMethod === "express"
        ? 180
        : subtotal >= 2000
          ? 0
          : 100;

  // Affiliate discount calculation
  const affiliateDiscount = appliedAffiliateCode
    ? Math.round(
        subtotal *
          (affiliateCodes[appliedAffiliateCode] / 100)
      )
    : 0;

  // Final order total
  const grandTotal = Math.max(
    0,
    subtotal + shippingCost - affiliateDiscount
  );

  // Total customer savings
  const totalSavings =
    productSavings + affiliateDiscount;

  // Increase or decrease quantity
  const updateQuantity = (id, amount) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.id === id
            ? {
                ...item,
                quantity: item.quantity + amount,
              }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  // Remove individual product
  const removeItem = (id) => {
    setCart((prev) => prev.filter((item) => item.id !== id));
  };

  // Clear entire cart
  const clearCart = () => {
    setCart([]);

    setAppliedAffiliateCode("");
    setAffiliateCode("");
    setAffiliateMessage("");
  };

  // Apply affiliate code
  const applyAffiliateCode = () => {
    const code = affiliateCode.trim().toUpperCase();

    if (!code) {
      setAffiliateMessage("Please enter an affiliate code.");
      return;
    }

    if (subtotal === 0) {
      setAffiliateMessage("Your cart is empty.");
      return;
    }

    if (affiliateCodes[code]) {
      setAppliedAffiliateCode(code);
      setAffiliateCode(code);

      setAffiliateMessage(
        `Success! ${affiliateCodes[code]}% affiliate discount applied.`
      );
    } else {
      setAppliedAffiliateCode("");
      setAffiliateMessage("Invalid affiliate code. Please try again.");
    }
  };

  // Remove affiliate code
  const removeAffiliateCode = () => {
    setAppliedAffiliateCode("");
    setAffiliateCode("");
    setAffiliateMessage("Affiliate code removed.");
  };

  return (
    <>
      <Navbar />

      <main className="bg-[#FAF9F2] min-h-screen pb-20">

        {/* Page Header */}
        <section className="bg-[#14583C] text-white relative overflow-hidden">
          <div className="absolute -top-32 -right-20 w-96 h-96 rounded-full border-[55px] border-white/5" />

          <div className="max-w-7xl mx-auto px-5 sm:px-8 py-12 sm:py-16 relative z-10">
            <div className="flex items-center gap-2 text-sm text-white/60 mb-5">
              <Link href="/" className="hover:text-[#F5C542]">
                Home
              </Link>
              <span>/</span>
              <span className="text-[#F5C542]">Shopping Cart</span>
            </div>

            <p className="text-[#F5C542] font-bold text-sm tracking-widest uppercase">
              YOUR SHOPPING BAG
            </p>

            <div className="flex flex-wrap items-end justify-between gap-4 mt-3">
              <div>
                <h1 className="text-4xl sm:text-5xl font-bold">
                  Shopping Cart
                </h1>

                <p className="text-white/70 mt-3">
                  Review your items and get ready to checkout.
                </p>
              </div>

              <div className="bg-white/10 border border-white/15 rounded-xl px-5 py-3">
                <p className="text-white/60 text-xs">Total Items</p>

                <p className="text-2xl font-bold text-[#F5C542]">
                  {totalItems}
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Cart Content */}
        <div className="max-w-7xl mx-auto px-5 sm:px-8 mt-10">

          {cart.length === 0 ? (
            /* Empty Cart */
            <div className="bg-white rounded-3xl border border-gray-100 shadow-sm py-20 px-6 text-center">
              <div className="w-24 h-24 bg-[#FAF9F2] rounded-full flex items-center justify-center mx-auto text-5xl">
                🛒
              </div>

              <h2 className="text-2xl sm:text-3xl font-bold text-[#173B2B] mt-7">
                Your Cart is Empty
              </h2>

              <p className="text-gray-500 mt-3 max-w-md mx-auto leading-7">
                Looks like you haven't added anything to your cart yet.
                Explore our collection and find something you love.
              </p>

              <Link
                href="/pages/shop"
                className="inline-flex mt-8 bg-[#14583C] hover:bg-[#278453] text-white px-8 py-4 rounded-xl font-bold transition"
              >
                Start Shopping →
              </Link>
            </div>
          ) : (
            <div className="grid lg:grid-cols-[1fr_370px] gap-8 items-start">

              {/* Left: Cart Items */}
              <div className="space-y-6">

                <div className="flex items-center justify-between">
                  <h2 className="text-xl font-bold text-[#173B2B]">
                    Your Items ({totalItems})
                  </h2>

                  <button
                    type="button"
                    onClick={clearCart}
                    className="text-sm text-red-500 hover:text-red-700 font-semibold transition"
                  >
                    Clear Cart
                  </button>
                </div>

                {/* Product List */}
                <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">

                  {cart.map((item, index) => (
                    <div
                      key={item.id}
                      className={`p-5 sm:p-6 ${
                        index !== cart.length - 1
                          ? "border-b border-gray-100"
                          : ""
                      }`}
                    >
                      <div className="flex flex-col sm:flex-row gap-5">

                        {/* Product Image */}
                        <div className="w-full sm:w-32 h-32 shrink-0 rounded-xl overflow-hidden bg-[#FAF9F2]">
                          <img
                            src={item.image}
                            alt={item.name}
                            className="w-full h-full object-cover"
                          />
                        </div>

                        {/* Product Details */}
                        <div className="flex-1 min-w-0">

                          <div className="flex flex-wrap items-start justify-between gap-3">
                            <div>
                              <p className="text-xs font-bold text-[#278453] uppercase tracking-wide">
                                {item.category}
                              </p>

                              <h3 className="text-lg font-bold text-[#173B2B] mt-1">
                                {item.name}
                              </h3>

                              <p className="text-xs text-gray-400 mt-2">
                                {item.variant}
                              </p>
                            </div>

                            <div className="text-right">
                              <p className="text-lg font-bold text-[#173B2B]">
                                {formatPrice(item.price * item.quantity)}
                              </p>

                              <p className="text-xs text-gray-400 line-through mt-1">
                                {formatPrice(item.oldPrice * item.quantity)}
                              </p>
                            </div>
                          </div>

                          <div className="flex flex-wrap items-center justify-between gap-4 mt-6">

                            {/* Quantity Controls */}
                            <div className="flex items-center border border-gray-200 rounded-lg overflow-hidden">
                              <button
                                type="button"
                                onClick={() => updateQuantity(item.id, -1)}
                                className="w-10 h-10 text-[#173B2B] hover:bg-[#FAF9F2] font-bold transition"
                                aria-label={`Decrease ${item.name} quantity`}
                              >
                                −
                              </button>

                              <span className="w-10 text-center text-sm font-bold text-[#173B2B]">
                                {item.quantity}
                              </span>

                              <button
                                type="button"
                                onClick={() => updateQuantity(item.id, 1)}
                                className="w-10 h-10 text-[#173B2B] hover:bg-[#FAF9F2] font-bold transition"
                                aria-label={`Increase ${item.name} quantity`}
                              >
                                +
                              </button>
                            </div>

                            <button
                              type="button"
                              onClick={() => removeItem(item.id)}
                              className="text-sm text-gray-400 hover:text-red-500 flex items-center gap-2 transition"
                            >
                              <span>✕</span>
                              Remove
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Continue Shopping */}
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <Link
                    href="/pages/shop"
                    className="inline-flex items-center gap-2 text-[#278453] font-bold text-sm hover:text-[#14583C] transition"
                  >
                    <span>←</span> Continue Shopping
                  </Link>

                  <p className="text-xs text-gray-400">
                    Prices are displayed in Bangladeshi Taka (BDT).
                  </p>
                </div>

                {/* Shipping Information */}
                <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
                  <h3 className="text-lg font-bold text-[#173B2B]">
                    <span className="mr-2">🚚</span>
                    Delivery Options
                  </h3>

                  <p className="text-sm text-gray-500 mt-2 mb-5">
                    Choose your preferred delivery method.
                  </p>

                  <div className="grid sm:grid-cols-2 gap-3">

                    <button
                      type="button"
                      onClick={() => setShippingMethod("standard")}
                      className={`p-4 rounded-xl border-2 text-left transition ${
                        shippingMethod === "standard"
                          ? "border-[#278453] bg-[#278453]/5"
                          : "border-gray-100 hover:border-gray-300"
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-bold text-sm text-[#173B2B]">
                          Standard Delivery
                        </span>

                        <span className="text-[#278453] font-bold text-sm">
                          {subtotal >= 2000 ? "FREE" : "৳100"}
                        </span>
                      </div>

                      <p className="text-xs text-gray-400 mt-2">
                        Estimated 3–5 business days
                      </p>
                    </button>

                    <button
                      type="button"
                      onClick={() => setShippingMethod("express")}
                      className={`p-4 rounded-xl border-2 text-left transition ${
                        shippingMethod === "express"
                          ? "border-[#278453] bg-[#278453]/5"
                          : "border-gray-100 hover:border-gray-300"
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-bold text-sm text-[#173B2B]">
                          Express Delivery
                        </span>

                        <span className="text-[#278453] font-bold text-sm">
                          ৳180
                        </span>
                      </div>

                      <p className="text-xs text-gray-400 mt-2">
                        Estimated 1–2 business days
                      </p>
                    </button>

                  </div>
                </div>
              </div>

              {/* Right: Order Summary */}
              <aside className="lg:sticky lg:top-8 space-y-5">

                <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">

                  <h2 className="text-xl font-bold text-[#173B2B]">
                    Order Summary
                  </h2>

                  <p className="text-xs text-gray-400 mt-1">
                    Review your order details.
                  </p>

                  {/* Price Details */}
                  <div className="space-y-4 mt-7 pb-6 border-b border-gray-100">

                    <div className="flex justify-between text-sm">
                      <span className="text-gray-500">
                        Original Price
                      </span>

                      <span className="font-semibold text-[#173B2B]">
                        {formatPrice(originalTotal)}
                      </span>
                    </div>

                    <div className="flex justify-between text-sm">
                      <span className="text-gray-500">
                        Product Savings
                      </span>

                      <span className="font-semibold text-[#278453]">
                        -{formatPrice(productSavings)}
                      </span>
                    </div>

                    <div className="flex justify-between text-sm">
                      <span className="text-gray-500">
                        Subtotal
                      </span>

                      <span className="font-semibold text-[#173B2B]">
                        {formatPrice(subtotal)}
                      </span>
                    </div>

                    <div className="flex justify-between text-sm">
                      <span className="text-gray-500">
                        Delivery Fee
                      </span>

                      <span className="font-semibold text-[#173B2B]">
                        {shippingCost === 0
                          ? "FREE"
                          : formatPrice(shippingCost)}
                      </span>
                    </div>

                    {/* Affiliate Discount */}
                    {affiliateDiscount > 0 && (
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-500">
                          Affiliate Discount ({affiliateCodes[appliedAffiliateCode]}%)
                        </span>

                        <span className="font-semibold text-[#278453]">
                          -{formatPrice(affiliateDiscount)}
                        </span>
                      </div>
                    )}
                  </div>

                  {/* Affiliate Code */}
                  <div className="py-6 border-b border-gray-100">

                    <label className="block text-sm font-bold text-[#173B2B] mb-3">
                      Have an Affiliate Code?
                    </label>

                    {appliedAffiliateCode ? (
                      <div className="flex items-center justify-between gap-3 bg-[#278453]/5 border border-[#278453]/20 rounded-xl p-3">

                        <div>
                          <p className="text-sm font-bold text-[#278453]">
                            {appliedAffiliateCode}
                          </p>

                          <p className="text-xs text-gray-500 mt-1">
                            {affiliateCodes[appliedAffiliateCode]}% affiliate discount applied
                          </p>
                        </div>

                        <button
                          type="button"
                          onClick={removeAffiliateCode}
                          className="text-xs font-bold text-red-500 hover:text-red-700"
                        >
                          Remove
                        </button>
                      </div>
                    ) : (
                      <>
                        <div className="flex gap-2">
                          <input
                            type="text"
                            value={affiliateCode}
                            onChange={(e) => setAffiliateCode(e.target.value)}
                            placeholder="Enter affiliate code"
                            className="min-w-0 flex-1 w-full px-3 py-3 text-sm text-[#173B2B] placeholder:text-gray-400 rounded-lg border border-gray-200 bg-[#FAF9F2]/50 outline-none focus:border-[#278453]"
                          />

                          <button
                            type="button"
                            onClick={applyAffiliateCode}
                            className="bg-[#14583C] hover:bg-[#278453] text-white px-4 rounded-lg text-sm font-bold transition"
                          >
                            Apply
                          </button>
                        </div>

                        {affiliateMessage && (
                          <p
                            className={`text-xs mt-3 ${
                              affiliateMessage.startsWith("Success")
                                ? "text-[#278453]"
                                : "text-red-500"
                            }`}
                          >
                            {affiliateMessage}
                          </p>
                        )}
                      </>
                    )}

                    <p className="text-xs text-gray-400 mt-3">
                      Demo codes: JON111 (5%), JON222 (10%), JON333 (20%)
                    </p>
                  </div>

                  {/* Total */}
                  <div className="pt-6">

                    <div className="flex justify-between items-center">
                      <span className="text-base font-bold text-[#173B2B]">
                        Total Amount
                      </span>

                      <span className="text-2xl font-extrabold text-[#14583C]">
                        {formatPrice(grandTotal)}
                      </span>
                    </div>

                    {totalSavings > 0 && (
                      <p className="text-xs text-[#278453] text-right mt-2 font-semibold">
                        You save {formatPrice(totalSavings)}
                      </p>
                    )}

                    <Link
                      href="/pages/checkout"
                      className="flex items-center justify-center gap-2 w-full bg-[#14583C] hover:bg-[#278453] text-white font-bold py-4 rounded-xl mt-7 transition shadow-lg shadow-[#14583C]/15"
                    >
                      Proceed to Checkout
                      <span>→</span>
                    </Link>

                    <div className="flex items-center justify-center gap-2 text-xs text-gray-400 mt-5">
                      <span>🔒</span>
                      Secure checkout experience
                    </div>
                  </div>
                </div>

                {/* Free Shipping Notice */}
                <div className="bg-[#14583C] rounded-2xl p-5 text-white">

                  <div className="flex gap-3 items-center">
                    <span className="text-2xl">🎁</span>

                    <div>
                      <h3 className="font-bold text-sm">
                        Free Standard Delivery
                      </h3>

                      <p className="text-xs text-white/65 mt-1">
                        On orders of ৳2,000 or more.
                      </p>
                    </div>
                  </div>

                  {subtotal < 2000 && (
                    <div className="mt-4">

                      <div className="h-2 bg-white/15 rounded-full overflow-hidden">
                        <div
                          className="h-full bg-[#F5C542] rounded-full transition-all"
                          style={{
                            width: `${Math.min(
                              (subtotal / 2000) * 100,
                              100
                            )}%`,
                          }}
                        />
                      </div>

                      <p className="text-xs text-white/70 mt-2">
                        Add {formatPrice(2000 - subtotal)} more to unlock
                        free delivery.
                      </p>
                    </div>
                  )}

                  {subtotal >= 2000 && (
                    <p className="text-xs text-[#F5C542] mt-4 font-semibold">
                      You've unlocked free standard delivery!
                    </p>
                  )}
                </div>

              </aside>
            </div>
          )}
        </div>
      </main>

      <Footer />
    </>
  );
}
