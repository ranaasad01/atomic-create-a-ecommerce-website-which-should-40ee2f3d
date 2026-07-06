"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence, type Variants } from "framer-motion";
import { Trash2, Heart, ShoppingCart, ChevronRight, Shield, Truck, RotateCcw } from 'lucide-react';
import { MOCK_PRODUCTS, type Product } from "@/lib/data";
import { fadeInUp, fadeIn, staggerContainer, scaleIn } from "@/lib/motion";
import { useTranslations } from "next-intl";

interface CartItem {
  product: Product;
  quantity: number;
}

const initialCartItems: CartItem[] = [
  { product: MOCK_PRODUCTS[0], quantity: 1 },
  { product: MOCK_PRODUCTS[1], quantity: 2 },
  { product: MOCK_PRODUCTS[2], quantity: 1 },
];

const slideOut: Variants = {
  hidden: { opacity: 0, x: -20, height: 0, marginBottom: 0 },
  visible: { opacity: 1, x: 0, height: "auto", marginBottom: 16 },
};

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex items-center gap-0.5">
      {[1, 2, 3, 4, 5].map((star) => (
        <svg
          key={star}
          className="w-3 h-3"
          viewBox="0 0 20 20"
          fill={star <= Math.round(rating) ? "#FF9900" : "#D1D5DB"}
        >
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
      <span className="text-xs text-[#007185] ml-1">{rating.toFixed(1)}</span>
    </div>
  );
}

export default function CartPage() {
  const t = useTranslations();
  const [cartItems, setCartItems] = useState<CartItem[]>(initialCartItems);
  const [savedItems, setSavedItems] = useState<CartItem[]>([]);
  const [removingId, setRemovingId] = useState<string | null>(null);

  function updateQuantity(productId: string, newQty: number) {
    if (newQty < 1) return;
    if (newQty > 99) return;
    setCartItems((prev) =>
      prev.map((item) =>
        item.product.id === productId ? { ...item, quantity: newQty } : item
      )
    );
  }

  function handleQuantityInput(productId: string, value: string) {
    const parsed = parseInt(value, 10);
    if (!isNaN(parsed) && parsed >= 1 && parsed <= 99) {
      updateQuantity(productId, parsed);
    }
  }

  function removeItem(productId: string) {
    setRemovingId(productId);
    setTimeout(() => {
      setCartItems((prev) => prev.filter((item) => item.product.id !== productId));
      setRemovingId(null);
    }, 300);
  }

  function saveForLater(productId: string) {
    const item = cartItems.find((i) => i.product.id === productId);
    if (item) {
      setSavedItems((prev) => [...prev, item]);
      removeItem(productId);
    }
  }

  function moveToCart(productId: string) {
    const item = savedItems.find((i) => i.product.id === productId);
    if (item) {
      setCartItems((prev) => [...prev, item]);
      setSavedItems((prev) => prev.filter((i) => i.product.id !== productId));
    }
  }

  function removeSaved(productId: string) {
    setSavedItems((prev) => prev.filter((i) => i.product.id !== productId));
  }

  const subtotal = cartItems.reduce(
    (sum, item) => sum + (item.product.price ?? 0) * item.quantity,
    0
  );
  const estimatedTax = subtotal * 0.08;
  const total = subtotal + estimatedTax;
  const totalItems = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  const isEmpty = cartItems.length === 0;

  return (
    <main className="min-h-screen bg-[#EAEDED]">
      <div className="max-w-[1500px] mx-auto px-3 sm:px-4 py-6">
        {isEmpty ? (
          /* ── Empty Cart State ── */
          <motion.div
            variants={scaleIn}
            initial="hidden"
            animate="visible"
            className="bg-white rounded-lg shadow-[0_1px_3px_rgba(0,0,0,0.1)] p-10 flex flex-col items-center text-center max-w-lg mx-auto mt-12"
          >
            <motion.div
              initial={{ scale: 0.7, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.5, ease: "easeOut" }}
              className="w-28 h-28 bg-[#F3F3F3] rounded-full flex items-center justify-center mb-6"
            >
              <ShoppingCart size={52} className="text-[#AAAAAA]" />
            </motion.div>
            <h1 className="text-2xl font-bold text-[#0F1111] mb-2">Your cart is empty</h1>
            <p className="text-[#565959] text-sm mb-6 leading-relaxed">
              Looks like you have not added anything to your cart yet. Browse our wide selection of products and find something you love.
            </p>
            <Link
              href="/products"
              className="inline-flex items-center gap-2 bg-[#FF9900] hover:bg-[#e68a00] text-[#0F1111] font-semibold text-sm px-8 py-3 rounded-full transition-all duration-200 shadow-[0_2px_5px_rgba(0,0,0,0.15)] hover:shadow-[0_4px_12px_rgba(255,153,0,0.4)]"
            >
              Continue Shopping
              <ChevronRight size={16} />
            </Link>
          </motion.div>
        ) : (
          <div className="flex flex-col lg:flex-row gap-4 items-start">
            {/* ── Left Column: Cart Items ── */}
            <div className="flex-1 min-w-0">
              {/* Cart Header */}
              <motion.div
                variants={fadeInUp}
                initial="hidden"
                animate="visible"
                className="bg-white rounded-lg shadow-[0_1px_3px_rgba(0,0,0,0.1)] px-6 py-5 mb-3"
              >
                <div className="flex items-baseline justify-between">
                  <h1 className="text-2xl font-normal text-[#0F1111]">Shopping Cart</h1>
                  <span className="text-sm text-[#565959]">Price</span>
                </div>
                <div className="border-b border-[#DDD] mt-3" />
              </motion.div>

              {/* Cart Items List */}
              <motion.div
                variants={staggerContainer}
                initial="hidden"
                animate="visible"
                className="space-y-3"
              >
                <AnimatePresence>
                  {cartItems.map((item) => (
                    <motion.div
                      key={item.product.id}
                      variants={fadeInUp}
                      exit={{ opacity: 0, x: -30, height: 0, marginBottom: 0, transition: { duration: 0.25 } }}
                      layout
                      className="bg-white rounded-lg shadow-[0_1px_3px_rgba(0,0,0,0.1)] px-6 py-5"
                    >
                      <div className="flex gap-4">
                        {/* Product Image */}
                        <Link href={`/products/${item.product.id}`} className="flex-shrink-0">
                          <div className="w-28 h-28 sm:w-36 sm:h-36 rounded-md overflow-hidden border border-[#DDD] bg-[#F7F7F7] flex items-center justify-center">
                            <img
                              src={item.product.image}
                              alt={item.product.name}
                              className="w-full h-full object-contain p-2 hover:scale-105 transition-transform duration-200"
                              onError={(e) => {
                                (e.target as HTMLImageElement).src = "/images/product-placeholder.jpg";
                              }}
                            />
                          </div>
                        </Link>

                        {/* Product Details */}
                        <div className="flex-1 min-w-0 flex flex-col sm:flex-row gap-2">
                          <div className="flex-1 min-w-0">
                            {/* Badge */}
                            {item.product.badge && (
                              <span className="inline-block text-[10px] font-semibold text-white bg-[#CC0C39] px-1.5 py-0.5 rounded mb-1">
                                {item.product.badge}
                              </span>
                            )}

                            {/* Title */}
                            <Link href={`/products/${item.product.id}`}>
                              <h2 className="text-sm sm:text-base font-medium text-[#0F1111] hover:text-[#C7511F] leading-snug line-clamp-2 transition-colors duration-150">
                                {item.product.name}
                              </h2>
                            </Link>

                            {/* Brand */}
                            <p className="text-xs text-[#565959] mt-0.5">
                              by <span className="text-[#007185]">{item.product.brand}</span>
                            </p>

                            {/* Rating */}
                            <div className="mt-1">
                              <StarRating rating={item.product.rating} />
                            </div>

                            {/* In Stock / Prime */}
                            <div className="flex items-center gap-2 mt-1.5 flex-wrap">
                              {item.product.inStock ? (
                                <span className="text-xs font-medium text-[#007600]">In Stock</span>
                              ) : (
                                <span className="text-xs font-medium text-[#CC0C39]">Out of Stock</span>
                              )}
                              {item.product.prime && (
                                <span className="text-[10px] font-bold text-white bg-[#00A8E0] px-1.5 py-0.5 rounded">
                                  prime
                                </span>
                              )}
                            </div>

                            {/* Seller */}
                            <p className="text-xs text-[#565959] mt-1">
                              Sold by{" "}
                              <span className="text-[#007185] hover:underline cursor-pointer">
                                {item.product.brand} Official Store
                              </span>
                            </p>

                            {/* Quantity + Actions */}
                            <div className="flex items-center gap-3 mt-3 flex-wrap">
                              {/* Quantity Stepper */}
                              <div className="flex items-center border border-[#D5D9D9] rounded-md overflow-hidden shadow-[0_1px_2px_rgba(0,0,0,0.08)]">
                                <button
                                  onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
                                  disabled={item.quantity <= 1}
                                  className="w-8 h-8 flex items-center justify-center bg-[#F0F2F2] hover:bg-[#E3E6E6] text-[#0F1111] font-bold text-lg disabled:opacity-40 disabled:cursor-not-allowed transition-colors duration-150"
                                  aria-label="Decrease quantity"
                                >
                                  −
                                </button>
                                <input
                                  type="number"
                                  min={1}
                                  max={99}
                                  value={item.quantity}
                                  onChange={(e) => handleQuantityInput(item.product.id, e.target.value)}
                                  className="w-10 h-8 text-center text-sm font-semibold text-[#0F1111] border-x border-[#D5D9D9] bg-white focus:outline-none focus:ring-1 focus:ring-[#FF9900]"
                                  aria-label="Quantity"
                                />
                                <button
                                  onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                                  disabled={item.quantity >= 99}
                                  className="w-8 h-8 flex items-center justify-center bg-[#F0F2F2] hover:bg-[#E3E6E6] text-[#0F1111] font-bold text-lg disabled:opacity-40 disabled:cursor-not-allowed transition-colors duration-150"
                                  aria-label="Increase quantity"
                                >
                                  +
                                </button>
                              </div>

                              <span className="text-[#D5D9D9]">|</span>

                              <button
                                onClick={() => removeItem(item.product.id)}
                                className="flex items-center gap-1 text-xs text-[#007185] hover:text-[#C7511F] hover:underline transition-colors duration-150"
                              >
                                <Trash2 size={12} />
                                Delete
                              </button>

                              <span className="text-[#D5D9D9]">|</span>

                              <button
                                onClick={() => saveForLater(item.product.id)}
                                className="flex items-center gap-1 text-xs text-[#007185] hover:text-[#C7511F] hover:underline transition-colors duration-150"
                              >
                                <Heart size={12} />
                                Save for later
                              </button>
                            </div>

                            {/* Subtotal per item (mobile) */}
                            <p className="sm:hidden text-base font-bold text-[#0F1111] mt-2">
                              ${((item.product.price ?? 0) * item.quantity).toFixed(2)}
                            </p>
                          </div>

                          {/* Price (desktop) */}
                          <div className="hidden sm:flex flex-col items-end flex-shrink-0 min-w-[100px]">
                            <p className="text-lg font-bold text-[#0F1111]">
                              ${((item.product.price ?? 0) * item.quantity).toFixed(2)}
                            </p>
                            {item.quantity > 1 && (
                              <p className="text-xs text-[#565959]">
                                ${(item.product.price ?? 0).toFixed(2)} each
                              </p>
                            )}
                            {item.product.originalPrice && (
                              <p className="text-xs text-[#565959] line-through">
                                ${((item.product.originalPrice ?? 0) * item.quantity).toFixed(2)}
                              </p>
                            )}
                            {item.product.originalPrice && (
                              <p className="text-xs text-[#CC0C39] font-medium">
                                Save ${(((item.product.originalPrice ?? 0) - (item.product.price ?? 0)) * item.quantity).toFixed(2)}
                              </p>
                            )}
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </AnimatePresence>
              </motion.div>

              {/* Cart Subtotal (bottom of left col) */}
              <motion.div
                variants={fadeInUp}
                initial="hidden"
                animate="visible"
                className="bg-white rounded-lg shadow-[0_1px_3px_rgba(0,0,0,0.1)] px-6 py-4 mt-3 text-right"
              >
                <p className="text-lg text-[#0F1111]">
                  Subtotal ({totalItems} {totalItems === 1 ? "item" : "items"}):{" "}
                  <span className="font-bold">${subtotal.toFixed(2)}</span>
                </p>
              </motion.div>

              {/* Saved for Later */}
              {savedItems.length > 0 && (
                <motion.div
                  variants={fadeInUp}
                  initial="hidden"
                  animate="visible"
                  className="bg-white rounded-lg shadow-[0_1px_3px_rgba(0,0,0,0.1)] px-6 py-5 mt-4"
                >
                  <h2 className="text-xl font-normal text-[#0F1111] mb-4 border-b border-[#DDD] pb-3">
                    Saved for later ({savedItems.length} {savedItems.length === 1 ? "item" : "items"})
                  </h2>
                  <div className="space-y-4">
                    {savedItems.map((item) => (
                      <div key={item.product.id} className="flex gap-4 pb-4 border-b border-[#F0F0F0] last:border-0 last:pb-0">
                        <div className="w-20 h-20 rounded-md overflow-hidden border border-[#DDD] bg-[#F7F7F7] flex-shrink-0">
                          <img
                            src={item.product.image}
                            alt={item.product.name}
                            className="w-full h-full object-contain p-1"
                            onError={(e) => {
                              (e.target as HTMLImageElement).src = "/images/product-placeholder.jpg";
                            }}
                          />
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-medium text-[#0F1111] line-clamp-2">{item.product.name}</p>
                          <p className="text-base font-bold text-[#0F1111] mt-1">${(item.product.price ?? 0).toFixed(2)}</p>
                          <div className="flex items-center gap-3 mt-2">
                            <button
                              onClick={() => moveToCart(item.product.id)}
                              className="text-xs text-[#007185] hover:text-[#C7511F] hover:underline transition-colors duration-150"
                            >
                              Move to cart
                            </button>
                            <span className="text-[#D5D9D9]">|</span>
                            <button
                              onClick={() => removeSaved(item.product.id)}
                              className="flex items-center gap-1 text-xs text-[#007185] hover:text-[#C7511F] hover:underline transition-colors duration-150"
                            >
                              <Trash2 size={11} />
                              Delete
                            </button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </motion.div>
              )}
            </div>

            {/* ── Right Column: Order Summary ── */}
            <motion.div
              variants={scaleIn}
              initial="hidden"
              animate="visible"
              className="w-full lg:w-80 xl:w-96 flex-shrink-0"
            >
              <div className="bg-white rounded-lg shadow-[0_1px_3px_rgba(0,0,0,0.1)] p-5 sticky top-24">
                {/* Prime Free Delivery Banner */}
                <div className="bg-[#F0F9FF] border border-[#B0D8F0] rounded-md px-3 py-2 mb-4 flex items-start gap-2">
                  <Truck size={16} className="text-[#007185] flex-shrink-0 mt-0.5" />
                  <p className="text-xs text-[#0F1111] leading-snug">
                    Your order qualifies for{" "}
                    <span className="font-bold text-[#007185]">FREE Delivery</span>. Choose this option at checkout.
                  </p>
                </div>

                {/* Subtotal */}
                <p className="text-lg text-[#0F1111] mb-1">
                  Subtotal ({totalItems} {totalItems === 1 ? "item" : "items"}):{" "}
                  <span className="font-bold">${subtotal.toFixed(2)}</span>
                </p>

                {/* Gift option */}
                <label className="flex items-center gap-2 mb-4 cursor-pointer group">
                  <input
                    type="checkbox"
                    className="w-4 h-4 accent-[#FF9900] cursor-pointer"
                    defaultChecked={false}
                    onChange={() => {}}
                  />
                  <span className="text-sm text-[#0F1111] group-hover:text-[#C7511F] transition-colors duration-150">
                    This order contains a gift
                  </span>
                </label>

                {/* Checkout Button */}
                <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                  <Link
                    href="/checkout"
                    className="block w-full text-center bg-[#FF9900] hover:bg-[#e68a00] text-[#0F1111] font-semibold text-sm py-2.5 rounded-full transition-all duration-200 shadow-[0_2px_5px_rgba(0,0,0,0.15)] hover:shadow-[0_4px_12px_rgba(255,153,0,0.35)]"
                  >
                    Proceed to Checkout
                  </Link>
                </motion.div>

                {/* Divider */}
                <div className="border-t border-[#DDD] my-4" />

                {/* Price Breakdown */}
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between text-[#0F1111]">
                    <span>Items ({totalItems}):</span>
                    <span>${subtotal.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-[#0F1111]">
                    <span>Shipping &amp; handling:</span>
                    <span className="text-[#007600] font-medium">FREE</span>
                  </div>
                  <div className="flex justify-between text-[#0F1111]">
                    <span>Estimated tax (8%):</span>
                    <span>${estimatedTax.toFixed(2)}</span>
                  </div>
                  {cartItems.some((i) => i.product.originalPrice) && (
                    <div className="flex justify-between text-[#CC0C39]">
                      <span>Savings:</span>
                      <span>
                        -$
                        {cartItems
                          .reduce(
                            (sum, item) =>
                              sum +
                              ((item.product.originalPrice ?? item.product.price) - item.product.price) *
                                item.quantity,
                            0
                          )
                          .toFixed(2)}
                      </span>
                    </div>
                  )}
                  <div className="border-t border-[#DDD] pt-2 mt-2 flex justify-between font-bold text-lg text-[#0F1111]">
                    <span>Order total:</span>
                    <span>${total.toFixed(2)}</span>
                  </div>
                </div>

                {/* Divider */}
                <div className="border-t border-[#DDD] my-4" />

                {/* Trust Badges */}
                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-xs text-[#565959]">
                    <Shield size={14} className="text-[#007600] flex-shrink-0" />
                    <span>Secure transaction guaranteed</span>
                  </div>
                  <div className="flex items-center gap-2 text-xs text-[#565959]">
                    <Truck size={14} className="text-[#007600] flex-shrink-0" />
                    <span>Free returns within 30 days</span>
                  </div>
                  <div className="flex items-center gap-2 text-xs text-[#565959]">
                    <RotateCcw size={14} className="text-[#007600] flex-shrink-0" />
                    <span>Easy exchanges and replacements</span>
                  </div>
                </div>

                {/* Divider */}
                <div className="border-t border-[#DDD] my-4" />

                {/* Continue Shopping */}
                <Link
                  href="/products"
                  className="flex items-center justify-center gap-1 text-sm text-[#007185] hover:text-[#C7511F] hover:underline transition-colors duration-150"
                >
                  Continue Shopping
                  <ChevronRight size={14} />
                </Link>
              </div>
            </motion.div>
          </div>
        )}
      </div>
    </main>
  );
}