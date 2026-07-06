"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence, type Variants } from "framer-motion";
import { Trash2, Plus, Minus, ShoppingCart, ArrowRight, Shield, Truck, RotateCcw, Tag, ChevronRight, Star, Heart } from 'lucide-react';
import { fadeInUp, fadeIn, staggerContainer, scaleIn } from "@/lib/motion";
import { useTranslations } from "next-intl";

interface CartItem {
  id: string;
  name: string;
  brand: string;
  price: number;
  originalPrice: number;
  image: string;
  category: string;
  prime: boolean;
  inStock: boolean;
  quantity: number;
  rating: number;
  reviewCount: number;
  color?: string;
  size?: string;
}

const INITIAL_CART: CartItem[] = [
  {
    id: "p1",
    name: "Sony WH-1000XM5 Wireless Noise Cancelling Headphones",
    brand: "Sony",
    price: 279.99,
    originalPrice: 399.99,
    image: "https://graphics.secondipity.com/B2C/5409336_1.jpg",
    category: "Electronics",
    prime: true,
    inStock: true,
    quantity: 1,
    rating: 4.8,
    reviewCount: 12847,
    color: "Midnight Black",
  },
  {
    id: "p2",
    name: "Apple AirPods Pro (2nd Generation) with MagSafe Case",
    brand: "Apple",
    price: 189.99,
    originalPrice: 249.0,
    image: "https://m.media-amazon.com/images/I/61sRKTAfrhL.jpg",
    category: "Electronics",
    prime: true,
    inStock: true,
    quantity: 1,
    rating: 4.7,
    reviewCount: 8923,
    color: "White",
  },
  {
    id: "p3",
    name: "Kindle Paperwhite (16 GB) — Now with a 6.8\" display",
    brand: "Amazon",
    price: 139.99,
    originalPrice: 159.99,
    image: "https://i.ebayimg.com/images/g/9ecAAOSwQZ1j9qSH/s-l1200.jpg",
    category: "Electronics",
    prime: true,
    inStock: true,
    quantity: 2,
    rating: 4.6,
    reviewCount: 34201,
    color: "Denim",
  },
  {
    id: "p4",
    name: "Levi's Men's 511 Slim Fit Jeans",
    brand: "Levi's",
    price: 49.99,
    originalPrice: 69.99,
    image: "/images/levis-slim-fit-jeans.jpg",
    category: "Fashion",
    prime: false,
    inStock: true,
    quantity: 1,
    rating: 4.4,
    reviewCount: 5621,
    color: "Dark Wash",
    size: "32x32",
  },
];

const SUGGESTED_PRODUCTS = [
  {
    id: "s1",
    name: "Anker 65W USB-C Charger",
    price: 35.99,
    originalPrice: 45.99,
    image: "/images/anker-usb-c-charger.jpg",
    rating: 4.7,
    reviewCount: 9812,
    prime: true,
  },
  {
    id: "s2",
    name: "Samsung T7 Portable SSD 1TB",
    price: 89.99,
    originalPrice: 119.99,
    image: "/images/samsung-portable-ssd.jpg",
    rating: 4.8,
    reviewCount: 7234,
    prime: true,
  },
  {
    id: "s3",
    name: "Logitech MX Master 3S Mouse",
    price: 79.99,
    originalPrice: 99.99,
    image: "/images/logitech-mx-master-mouse.jpg",
    rating: 4.9,
    reviewCount: 15432,
    prime: true,
  },
  {
    id: "s4",
    name: "JBL Flip 6 Portable Bluetooth Speaker",
    price: 99.95,
    originalPrice: 129.95,
    image: "/images/jbl-flip-bluetooth-speaker.jpg",
    rating: 4.6,
    reviewCount: 6789,
    prime: false,
  },
];

const slideUp: Variants = {
  hidden: { opacity: 0, y: 16 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.35, ease: "easeOut" } },
};

function StarRating({ rating, count }: { rating: number; count: number }) {
  return (
    <div className="flex items-center gap-1">
      <div className="flex items-center">
        {[1, 2, 3, 4, 5].map((star) => (
          <Star
            key={star}
            size={12}
            className={star <= Math.round(rating) ? "text-[#FF9900] fill-[#FF9900]" : "text-gray-300 fill-gray-300"}
          />
        ))}
      </div>
      <span className="text-xs text-[#007185] hover:text-[#C7511F] cursor-pointer">
        {count.toLocaleString("en-US")}
      </span>
    </div>
  );
}

export default function ShoppingCartPage() {
  const t = useTranslations();
  const [cartItems, setCartItems] = useState<CartItem[]>(INITIAL_CART);
  const [savedItems, setSavedItems] = useState<CartItem[]>([]);
  const [promoCode, setPromoCode] = useState("");
  const [promoApplied, setPromoApplied] = useState(false);
  const [promoError, setPromoError] = useState("");
  const [removingId, setRemovingId] = useState<string | null>(null);

  const updateQuantity = (id: string, delta: number) => {
    setCartItems((prev) =>
      prev.map((item) =>
        item.id === id
          ? { ...item, quantity: Math.max(1, Math.min(10, item.quantity + delta)) }
          : item
      )
    );
  };

  const removeItem = (id: string) => {
    setRemovingId(id);
    setTimeout(() => {
      setCartItems((prev) => prev.filter((item) => item.id !== id));
      setRemovingId(null);
    }, 300);
  };

  const saveForLater = (id: string) => {
    const item = cartItems.find((i) => i.id === id);
    if (item) {
      setSavedItems((prev) => [...prev, item]);
      removeItem(id);
    }
  };

  const moveToCart = (id: string) => {
    const item = savedItems.find((i) => i.id === id);
    if (item) {
      setCartItems((prev) => [...prev, { ...item, quantity: 1 }]);
      setSavedItems((prev) => prev.filter((i) => i.id !== id));
    }
  };

  const removeSaved = (id: string) => {
    setSavedItems((prev) => prev.filter((i) => i.id !== id));
  };

  const applyPromo = () => {
    if (promoCode.trim().toUpperCase() === "SAVE10") {
      setPromoApplied(true);
      setPromoError("");
    } else {
      setPromoError("Invalid promo code. Try SAVE10.");
      setPromoApplied(false);
    }
  };

  const subtotal = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const originalTotal = cartItems.reduce((sum, item) => sum + item.originalPrice * item.quantity, 0);
  const savings = originalTotal - subtotal;
  const promoDiscount = promoApplied ? subtotal * 0.1 : 0;
  const shipping = subtotal > 25 ? 0 : 5.99;
  const tax = (subtotal - promoDiscount) * 0.08;
  const total = subtotal - promoDiscount + shipping + tax;
  const totalItems = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <main className="min-h-screen bg-[#EAEDED]">
      <div className="max-w-[1500px] mx-auto px-3 sm:px-4 py-4 sm:py-6">
        {/* Page Header */}
        <motion.div
          variants={fadeInUp}
          initial="hidden"
          animate="visible"
          className="mb-4"
        >
          <h1 className="text-2xl sm:text-3xl font-normal text-[#0F1111] mb-1">Shopping Cart</h1>
          {cartItems.length > 0 && (
            <p className="text-sm text-[#565959]">
              {totalItems} {totalItems === 1 ? "item" : "items"} in your cart
            </p>
          )}
        </motion.div>

        {cartItems.length === 0 && savedItems.length === 0 ? (
          /* Empty Cart State */
          <motion.div
            variants={scaleIn}
            initial="hidden"
            animate="visible"
            className="bg-white rounded-lg p-8 sm:p-16 text-center shadow-[0_1px_2px_rgba(0,0,0,0.06),0_4px_16px_-4px_rgba(0,0,0,0.08)]"
          >
            <ShoppingCart size={64} className="mx-auto text-[#D5D9D9] mb-4" />
            <h2 className="text-xl font-medium text-[#0F1111] mb-2">Your ShopNow Cart is empty</h2>
            <p className="text-[#565959] mb-6 max-w-sm mx-auto">
              Your shopping cart is waiting. Give it purpose — fill it with groceries, clothing, household supplies, electronics, and more.
            </p>
            <Link
              href="/products"
              className="inline-flex items-center gap-2 bg-[#FF9900] hover:bg-[#FA8900] text-[#0F1111] font-medium px-6 py-2.5 rounded-full transition-colors duration-200"
            >
              Continue Shopping
              <ArrowRight size={16} />
            </Link>
          </motion.div>
        ) : (
          <div className="flex flex-col lg:flex-row gap-4 items-start">
            {/* Left Column — Cart Items */}
            <div className="flex-1 min-w-0 space-y-3">
              {/* Cart Items Card */}
              <motion.div
                variants={fadeIn}
                initial="hidden"
                animate="visible"
                className="bg-white rounded-lg shadow-[0_1px_2px_rgba(0,0,0,0.06),0_4px_16px_-4px_rgba(0,0,0,0.08)] overflow-hidden"
              >
                {/* Deselect all row */}
                {cartItems.length > 0 && (
                  <div className="flex items-center justify-between px-4 sm:px-6 py-3 border-b border-[#DDD]">
                    <div className="flex items-center gap-2">
                      <input
                        type="checkbox"
                        defaultChecked
                        className="w-4 h-4 accent-[#FF9900]"
                        onChange={() => {}}
                      />
                      <span className="text-sm text-[#565959]">Select all items</span>
                    </div>
                    <span className="text-sm text-[#565959] hidden sm:block">Price</span>
                  </div>
                )}

                {/* Items List */}
                <motion.ul
                  variants={staggerContainer}
                  initial="hidden"
                  animate="visible"
                  className="divide-y divide-[#F0F2F2]"
                >
                  <AnimatePresence>
                    {cartItems.map((item) => (
                      <motion.li
                        key={item.id}
                        variants={slideUp}
                        exit={{ opacity: 0, x: -20, transition: { duration: 0.25 } }}
                        animate={removingId === item.id ? { opacity: 0, x: -20 } : { opacity: 1, x: 0 }}
                        className="px-4 sm:px-6 py-4"
                      >
                        <div className="flex gap-3 sm:gap-4">
                          {/* Checkbox */}
                          <div className="flex-shrink-0 pt-1">
                            <input
                              type="checkbox"
                              defaultChecked
                              className="w-4 h-4 accent-[#FF9900]"
                              onChange={() => {}}
                            />
                          </div>

                          {/* Product Image */}
                          <Link href={`/products/${item.id}`} className="flex-shrink-0">
                            <div className="w-24 h-24 sm:w-32 sm:h-32 rounded-md overflow-hidden bg-[#F7F8F8] border border-[#DDD] hover:border-[#FF9900] transition-colors duration-200">
                              <img
                                src={item.image}
                                alt={item.name}
                                className="w-full h-full object-contain p-2"
                                onError={(e) => {
                                  (e.target as HTMLImageElement).src = "/images/product-placeholder.jpg";
                                }}
                              />
                            </div>
                          </Link>

                          {/* Product Details */}
                          <div className="flex-1 min-w-0 flex flex-col sm:flex-row gap-2">
                            <div className="flex-1 min-w-0">
                              {/* Prime Badge */}
                              {item.prime && (
                                <span className="inline-block text-[10px] font-bold text-[#00A8E1] border border-[#00A8E1] px-1.5 py-0.5 rounded-sm mb-1">
                                  prime
                                </span>
                              )}

                              {/* Name */}
                              <Link href={`/products/${item.id}`}>
                                <h3 className="text-sm sm:text-base text-[#007185] hover:text-[#C7511F] font-medium leading-snug line-clamp-2 cursor-pointer transition-colors duration-150">
                                  {item.name}
                                </h3>
                              </Link>

                              {/* Brand */}
                              <p className="text-xs text-[#565959] mt-0.5">by {item.brand}</p>

                              {/* Rating */}
                              <div className="mt-1">
                                <StarRating rating={item.rating} count={item.reviewCount} />
                              </div>

                              {/* Variants */}
                              {(item.color || item.size) && (
                                <div className="mt-1 flex flex-wrap gap-2">
                                  {item.color && (
                                    <span className="text-xs text-[#565959]">
                                      Color: <span className="font-medium text-[#0F1111]">{item.color}</span>
                                    </span>
                                  )}
                                  {item.size && (
                                    <span className="text-xs text-[#565959]">
                                      Size: <span className="font-medium text-[#0F1111]">{item.size}</span>
                                    </span>
                                  )}
                                </div>
                              )}

                              {/* Stock Status */}
                              <p className={`text-xs font-medium mt-1 ${item.inStock ? "text-[#007600]" : "text-[#CC0C39]"}`}>
                                {item.inStock ? "In Stock" : "Out of Stock"}
                              </p>

                              {/* Delivery */}
                              {item.prime && (
                                <div className="flex items-center gap-1 mt-1">
                                  <Truck size={12} className="text-[#007185]" />
                                  <span className="text-xs text-[#007185]">FREE delivery tomorrow</span>
                                </div>
                              )}

                              {/* Actions */}
                              <div className="flex flex-wrap items-center gap-2 mt-3">
                                {/* Quantity Selector */}
                                <div className="flex items-center border border-[#D5D9D9] rounded-full overflow-hidden bg-[#F0F2F2]">
                                  <motion.button
                                    whileTap={{ scale: 0.9 }}
                                    onClick={() => updateQuantity(item.id, -1)}
                                    disabled={item.quantity <= 1}
                                    className="w-8 h-8 flex items-center justify-center text-[#0F1111] hover:bg-[#E3E6E6] disabled:opacity-40 disabled:cursor-not-allowed transition-colors duration-150"
                                    aria-label="Decrease quantity"
                                  >
                                    <Minus size={14} />
                                  </motion.button>
                                  <span className="w-8 text-center text-sm font-medium text-[#0F1111]">
                                    {item.quantity}
                                  </span>
                                  <motion.button
                                    whileTap={{ scale: 0.9 }}
                                    onClick={() => updateQuantity(item.id, 1)}
                                    disabled={item.quantity >= 10}
                                    className="w-8 h-8 flex items-center justify-center text-[#0F1111] hover:bg-[#E3E6E6] disabled:opacity-40 disabled:cursor-not-allowed transition-colors duration-150"
                                    aria-label="Increase quantity"
                                  >
                                    <Plus size={14} />
                                  </motion.button>
                                </div>

                                <span className="text-[#D5D9D9] text-sm">|</span>

                                <motion.button
                                  whileHover={{ color: "#C7511F" }}
                                  onClick={() => removeItem(item.id)}
                                  className="text-xs text-[#007185] hover:text-[#C7511F] hover:underline transition-colors duration-150"
                                >
                                  Delete
                                </motion.button>

                                <span className="text-[#D5D9D9] text-sm">|</span>

                                <motion.button
                                  whileHover={{ color: "#C7511F" }}
                                  onClick={() => saveForLater(item.id)}
                                  className="text-xs text-[#007185] hover:text-[#C7511F] hover:underline transition-colors duration-150"
                                >
                                  Save for later
                                </motion.button>

                                <span className="text-[#D5D9D9] text-sm hidden sm:inline">|</span>

                                <motion.button
                                  whileHover={{ color: "#C7511F" }}
                                  className="hidden sm:inline text-xs text-[#007185] hover:text-[#C7511F] hover:underline transition-colors duration-150"
                                >
                                  Share
                                </motion.button>
                              </div>
                            </div>

                            {/* Price */}
                            <div className="flex-shrink-0 text-right">
                              <p className="text-base sm:text-lg font-bold text-[#0F1111]">
                                ${(item.price * item.quantity).toFixed(2)}
                              </p>
                              {item.originalPrice > item.price && (
                                <p className="text-xs text-[#565959] line-through">
                                  ${(item.originalPrice * item.quantity).toFixed(2)}
                                </p>
                              )}
                              {item.quantity > 1 && (
                                <p className="text-xs text-[#565959]">${item.price.toFixed(2)} each</p>
                              )}
                            </div>
                          </div>
                        </div>
                      </motion.li>
                    ))}
                  </AnimatePresence>
                </motion.ul>

                {/* Subtotal row at bottom of cart */}
                {cartItems.length > 0 && (
                  <div className="px-4 sm:px-6 py-4 border-t border-[#DDD] text-right">
                    <p className="text-base sm:text-lg text-[#0F1111]">
                      Subtotal ({totalItems} {totalItems === 1 ? "item" : "items"}):{" "}
                      <span className="font-bold">${subtotal.toFixed(2)}</span>
                    </p>
                    {savings > 0 && (
                      <p className="text-sm text-[#CC0C39] mt-0.5">
                        Your savings: <span className="font-medium">${savings.toFixed(2)}</span>
                      </p>
                    )}
                  </div>
                )}
              </motion.div>

              {/* Saved for Later */}
              {savedItems.length > 0 && (
                <motion.div
                  variants={fadeInUp}
                  initial="hidden"
                  animate="visible"
                  className="bg-white rounded-lg shadow-[0_1px_2px_rgba(0,0,0,0.06),0_4px_16px_-4px_rgba(0,0,0,0.08)] overflow-hidden"
                >
                  <div className="px-4 sm:px-6 py-4 border-b border-[#DDD]">
                    <h2 className="text-lg font-medium text-[#0F1111]">
                      Saved for later ({savedItems.length})
                    </h2>
                  </div>
                  <ul className="divide-y divide-[#F0F2F2]">
                    {savedItems.map((item) => (
                      <li key={item.id} className="px-4 sm:px-6 py-4">
                        <div className="flex gap-3 sm:gap-4">
                          <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-md overflow-hidden bg-[#F7F8F8] border border-[#DDD] flex-shrink-0">
                            <img
                              src={item.image}
                              alt={item.name}
                              className="w-full h-full object-contain p-2"
                              onError={(e) => {
                                (e.target as HTMLImageElement).src = "/images/product-placeholder.jpg";
                              }}
                            />
                          </div>
                          <div className="flex-1 min-w-0">
                            <h3 className="text-sm text-[#007185] font-medium line-clamp-2">{item.name}</h3>
                            <p className="text-base font-bold text-[#0F1111] mt-1">${item.price.toFixed(2)}</p>
                            <p className={`text-xs font-medium mt-0.5 ${item.inStock ? "text-[#007600]" : "text-[#CC0C39]"}`}>
                              {item.inStock ? "In Stock" : "Out of Stock"}
                            </p>
                            <div className="flex items-center gap-2 mt-2">
                              <motion.button
                                whileTap={{ scale: 0.97 }}
                                onClick={() => moveToCart(item.id)}
                                className="text-xs bg-[#FFD814] hover:bg-[#F7CA00] text-[#0F1111] font-medium px-3 py-1.5 rounded-full border border-[#FCD200] transition-colors duration-150"
                              >
                                Move to cart
                              </motion.button>
                              <motion.button
                                whileHover={{ color: "#C7511F" }}
                                onClick={() => removeSaved(item.id)}
                                className="text-xs text-[#007185] hover:text-[#C7511F] hover:underline transition-colors duration-150"
                              >
                                Delete
                              </motion.button>
                            </div>
                          </div>
                          <div className="flex-shrink-0 text-right">
                            <p className="text-base font-bold text-[#0F1111]">${item.price.toFixed(2)}</p>
                          </div>
                        </div>
                      </li>
                    ))}
                  </ul>
                </motion.div>
              )}

              {/* Suggested Products */}
              <motion.div
                variants={fadeInUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-60px" }}
                className="bg-white rounded-lg shadow-[0_1px_2px_rgba(0,0,0,0.06),0_4px_16px_-4px_rgba(0,0,0,0.08)] overflow-hidden"
              >
                <div className="px-4 sm:px-6 py-4 border-b border-[#DDD]">
                  <h2 className="text-lg font-medium text-[#0F1111]">Customers who bought items in your cart also bought</h2>
                </div>
                <motion.div
                  variants={staggerContainer}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, margin: "-40px" }}
                  className="grid grid-cols-2 sm:grid-cols-4 divide-x divide-[#F0F2F2]"
                >
                  {SUGGESTED_PRODUCTS.map((product) => (
                    <motion.div
                      key={product.id}
                      variants={scaleIn}
                      whileHover={{ backgroundColor: "#FAFAFA" }}
                      className="p-4 flex flex-col items-center text-center gap-2 cursor-pointer transition-colors duration-150"
                    >
                      <div className="w-24 h-24 rounded-md overflow-hidden bg-[#F7F8F8] border border-[#DDD]">
                        <img
                          src={product.image}
                          alt={product.name}
                          className="w-full h-full object-contain p-2"
                          onError={(e) => {
                            (e.target as HTMLImageElement).src = "/images/product-placeholder.jpg";
                          }}
                        />
                      </div>
                      <p className="text-xs text-[#007185] hover:text-[#C7511F] line-clamp-2 leading-snug transition-colors duration-150">
                        {product.name}
                      </p>
                      <StarRating rating={product.rating} count={product.reviewCount} />
                      <p className="text-sm font-bold text-[#0F1111]">${product.price.toFixed(2)}</p>
                      {product.prime && (
                        <span className="text-[10px] font-bold text-[#00A8E1] border border-[#00A8E1] px-1.5 py-0.5 rounded-sm">
                          prime
                        </span>
                      )}
                      <motion.button
                        whileTap={{ scale: 0.97 }}
                        className="w-full text-xs bg-[#FFD814] hover:bg-[#F7CA00] text-[#0F1111] font-medium py-1.5 rounded-full border border-[#FCD200] transition-colors duration-150"
                      >
                        Add to cart
                      </motion.button>
                    </motion.div>
                  ))}
                </motion.div>
              </motion.div>
            </div>

            {/* Right Column — Order Summary */}
            <div className="w-full lg:w-80 xl:w-96 flex-shrink-0 space-y-3">
              {/* Order Summary Card */}
              <motion.div
                variants={fadeInUp}
                initial="hidden"
                animate="visible"
                className="bg-white rounded-lg shadow-[0_1px_2px_rgba(0,0,0,0.06),0_4px_16px_-4px_rgba(0,0,0,0.08)] p-4 sm:p-5"
              >
                {/* Prime Banner */}
                {cartItems.some((i) => i.prime) && (
                  <div className="bg-[#F0F9FF] border border-[#00A8E1]/30 rounded-md p-3 mb-4 flex items-start gap-2">
                    <Truck size={16} className="text-[#00A8E1] flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="text-xs font-bold text-[#00A8E1]">FREE Prime Delivery</p>
                      <p className="text-xs text-[#565959]">Get it tomorrow with Prime. Join Prime for free delivery.</p>
                    </div>
                  </div>
                )}

                <h2 className="text-lg font-medium text-[#0F1111] mb-3">
                  Order Summary
                </h2>

                {/* Line Items */}
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between text-[#0F1111]">
                    <span>Items ({totalItems}):</span>
                    <span>${subtotal.toFixed(2)}</span>
                  </div>
                  {savings > 0 && (
                    <div className="flex justify-between text-[#CC0C39]">
                      <span>Savings:</span>
                      <span>-${savings.toFixed(2)}</span>
                    </div>
                  )}
                  {promoApplied && (
                    <div className="flex justify-between text-[#CC0C39]">
                      <span>Promo (SAVE10):</span>
                      <span>-${promoDiscount.toFixed(2)}</span>
                    </div>
                  )}
                  <div className="flex justify-between text-[#0F1111]">
                    <span>Shipping:</span>
                    <span className={shipping === 0 ? "text-[#007600]" : ""}>
                      {shipping === 0 ? "FREE" : `$${shipping.toFixed(2)}`}
                    </span>
                  </div>
                  <div className="flex justify-between text-[#0F1111]">
                    <span>Estimated tax:</span>
                    <span>${tax.toFixed(2)}</span>
                  </div>
                </div>

                <div className="border-t border-[#DDD] mt-3 pt-3">
                  <div className="flex justify-between text-base font-bold text-[#CC0C39]">
                    <span>Order total:</span>
                    <span>${total.toFixed(2)}</span>
                  </div>
                </div>

                {/* Promo Code */}
                <div className="mt-4">
                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={promoCode}
                      onChange={(e) => setPromoCode(e.target.value)}
                      placeholder="Enter promo code"
                      className="flex-1 min-w-0 text-sm border border-[#D5D9D9] rounded-md px-3 py-2 focus:outline-none focus:border-[#FF9900] focus:ring-1 focus:ring-[#FF9900] transition-colors duration-150"
                    />
                    <motion.button
                      whileTap={{ scale: 0.97 }}
                      onClick={applyPromo}
                      className="flex-shrink-0 text-sm bg-[#F0F2F2] hover:bg-[#E3E6E6] text-[#0F1111] font-medium px-3 py-2 rounded-md border border-[#D5D9D9] transition-colors duration-150"
                    >
                      Apply
                    </motion.button>
                  </div>
                  {promoError && <p className="text-xs text-[#CC0C39] mt-1">{promoError}</p>}
                  {promoApplied && (
                    <p className="text-xs text-[#007600] mt-1 flex items-center gap-1">
                      <Tag size={12} /> Promo code applied. 10% off!
                    </p>
                  )}
                </div>

                {/* Checkout Button */}
                <motion.div className="mt-4 space-y-2">
                  <motion.button
                    whileHover={{ scale: 1.01 }}
                    whileTap={{ scale: 0.98 }}
                    className="w-full bg-[#FFD814] hover:bg-[#F7CA00] text-[#0F1111] font-medium py-2.5 rounded-full border border-[#FCD200] transition-colors duration-150 text-sm"
                  >
                    Proceed to checkout ({totalItems} {totalItems === 1 ? "item" : "items"})
                  </motion.button>
                  <motion.button
                    whileHover={{ scale: 1.01 }}
                    whileTap={{ scale: 0.98 }}
                    className="w-full bg-[#FF9900] hover:bg-[#FA8900] text-white font-medium py-2.5 rounded-full transition-colors duration-150 text-sm"
                  >
                    Buy now with 1-Click
                  </motion.button>
                </motion.div>

                {/* Trust Badges */}
                <div className="mt-4 pt-4 border-t border-[#F0F2F2] space-y-2">
                  <div className="flex items-center gap-2 text-xs text-[#565959]">
                    <Shield size={14} className="text-[#007600] flex-shrink-0" />
                    <span>Safe and secure checkout</span>
                  </div>
                  <div className="flex items-center gap-2 text-xs text-[#565959]">
                    <RotateCcw size={14} className="text-[#007600] flex-shrink-0" />
                    <span>Free 30-day returns on eligible items</span>
                  </div>
                  <div className="flex items-center gap-2 text-xs text-[#565959]">
                    <Truck size={14} className="text-[#007600] flex-shrink-0" />
                    <span>Free shipping on orders over $25</span>
                  </div>
                </div>
              </motion.div>

              {/* Gift Options Card */}
              <motion.div
                variants={fadeInUp}
                initial="hidden"
                animate="visible"
                className="bg-white rounded-lg shadow-[0_1px_2px_rgba(0,0,0,0.06),0_4px_16px_-4px_rgba(0,0,0,0.08)] p-4 sm:p-5"
              >
                <div className="flex items-center gap-2 mb-3">
                  <Heart size={16} className="text-[#CC0C39]" />
                  <h3 className="text-sm font-medium text-[#0F1111]">Gift options</h3>
                </div>
                <label className="flex items-start gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    className="w-4 h-4 accent-[#FF9900] mt-0.5"
                    onChange={() => {}}
                  />
                  <span className="text-xs text-[#565959]">
                    This order contains a gift. Add a gift message and choose gift wrapping options at checkout.
                  </span>
                </label>
              </motion.div>

              {/* Continue Shopping */}
              <motion.div
                variants={fadeInUp}
                initial="hidden"
                animate="visible"
              >
                <Link
                  href="/products"
                  className="flex items-center justify-center gap-2 text-sm text-[#007185] hover:text-[#C7511F] hover:underline transition-colors duration-150 py-2"
                >
                  <ChevronRight size={14} />
                  Continue shopping
                </Link>
              </motion.div>
            </div>
          </div>
        )}
      </div>
    </main>
  );
}