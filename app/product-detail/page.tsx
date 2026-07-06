"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Star, ShoppingCart, Heart, Share2, Shield, Truck, RotateCcw, ChevronDown, ChevronRight, Check, Plus, Minus, AlertCircle } from 'lucide-react';
import { fadeInUp, fadeIn, staggerContainer, scaleIn, slideInLeft, slideInRight } from "@/lib/motion";
import { useTranslations } from "next-intl";

const PRODUCT = {
  id: "p1",
  name: "Sony WH-1000XM5 Wireless Noise Cancelling Headphones",
  brand: "Sony",
  price: 279.99,
  originalPrice: 399.99,
  rating: 4.8,
  reviewCount: 12847,
  badge: "Best Seller",
  prime: true,
  inStock: true,
  stockCount: 14,
  category: "Electronics",
  images: [
    "https://graphics.secondipity.com/B2C/5409336_1.jpg",
    "/images/sony-headphones-side-view.jpg",
    "/images/sony-headphones-folded.jpg",
    "/images/sony-headphones-case.jpg",
    "/images/sony-headphones-wearing.jpg",
  ],
  colors: ["Midnight Black", "Platinum Silver"],
  description:
    "Experience industry-leading noise cancellation with the Sony WH-1000XM5. Featuring 8 microphones and two processors, these headphones deliver unparalleled sound isolation. Enjoy up to 30 hours of battery life, crystal-clear hands-free calling, and multipoint connection to two devices simultaneously.",
  highlights: [
    "Industry-leading noise cancellation with 8 microphones and 2 processors",
    "30-hour battery life with quick charge (3 min charge = 3 hours playback)",
    "Crystal-clear hands-free calling with precise voice pickup",
    "Multipoint connection — connect to two Bluetooth devices simultaneously",
    "Speak-to-Chat automatically pauses music when you start talking",
    "Adaptive Sound Control adjusts ambient sound settings automatically",
    "Lightweight design at just 250g for all-day comfort",
  ],
  specs: [
    { label: "Brand", value: "Sony" },
    { label: "Model", value: "WH-1000XM5" },
    { label: "Connectivity", value: "Bluetooth 5.2, 3.5mm" },
    { label: "Battery Life", value: "30 hours (NC on)" },
    { label: "Charging Time", value: "3.5 hours (USB-C)" },
    { label: "Driver Size", value: "30mm" },
    { label: "Frequency Response", value: "4 Hz – 40,000 Hz" },
    { label: "Weight", value: "250g" },
    { label: "Noise Cancellation", value: "Active (ANC)" },
    { label: "Microphones", value: "8 built-in" },
    { label: "Codec Support", value: "SBC, AAC, LDAC" },
    { label: "Warranty", value: "1 Year Manufacturer" },
  ],
};

const REVIEWS = [
  {
    id: "r1",
    author: "TechEnthusiast_Mike",
    rating: 5,
    title: "Best headphones I've ever owned",
    date: "December 12, 2024",
    verified: true,
    helpful: 847,
    body: "I've tried many premium headphones over the years and these are simply in a league of their own. The noise cancellation is so effective that I can work in a busy coffee shop without hearing a single conversation. Sound quality is warm and detailed, and the 30-hour battery means I rarely need to charge them.",
  },
  {
    id: "r2",
    author: "FrequentFlyer_Sarah",
    rating: 5,
    title: "Perfect travel companion",
    date: "November 28, 2024",
    verified: true,
    helpful: 612,
    body: "I travel for work every week and these headphones have been a game changer. The noise cancellation on planes is incredible — I can finally sleep on long-haul flights. The comfort is excellent even after 6+ hours of wear. Highly recommend for anyone who travels frequently.",
  },
  {
    id: "r3",
    author: "AudiophileJohn",
    rating: 4,
    title: "Excellent but not perfect",
    date: "November 15, 2024",
    verified: true,
    helpful: 389,
    body: "Sound quality is superb and the ANC is the best I've tested. My only minor complaint is that the touch controls take some getting used to. Once you learn the gestures though, they become second nature. Build quality feels premium and the case is compact enough for travel.",
  },
  {
    id: "r4",
    author: "WorkFromHome_Lisa",
    rating: 5,
    title: "Worth every penny for remote workers",
    date: "October 30, 2024",
    verified: true,
    helpful: 274,
    body: "As someone who works from home with two kids, these headphones have been a lifesaver. The Speak-to-Chat feature is brilliant — I can talk to my family without taking them off. Call quality is exceptional and my colleagues always comment on how clear I sound.",
  },
];

const RELATED_PRODUCTS = [
  {
    id: "rp1",
    name: "Apple AirPods Pro (2nd Gen)",
    price: 189.99,
    originalPrice: 249.0,
    rating: 4.7,
    reviewCount: 8923,
    image: "https://m.media-amazon.com/images/I/61sRKTAfrhL.jpg",
    badge: "Deal of the Day",
  },
  {
    id: "rp2",
    name: "Bose QuietComfort 45 Headphones",
    price: 229.99,
    originalPrice: 329.99,
    rating: 4.6,
    reviewCount: 6741,
    image: "/images/bose-quietcomfort-headphones.jpg",
    badge: "Best Seller",
  },
  {
    id: "rp3",
    name: "Jabra Evolve2 85 Wireless Headset",
    price: 319.99,
    originalPrice: 449.99,
    rating: 4.5,
    reviewCount: 3218,
    image: "/images/jabra-wireless-headset.jpg",
    badge: null,
  },
  {
    id: "rp4",
    name: "Sennheiser Momentum 4 Wireless",
    price: 249.99,
    originalPrice: 349.95,
    rating: 4.6,
    reviewCount: 4102,
    image: "/images/sennheiser-momentum-headphones.jpg",
    badge: "New",
  },
];

const RATING_BREAKDOWN = [
  { stars: 5, percent: 72 },
  { stars: 4, percent: 16 },
  { stars: 3, percent: 7 },
  { stars: 2, percent: 3 },
  { stars: 1, percent: 2 },
];

function StarRating({ rating, size = 16 }: { rating: number; size?: number }) {
  return (
    <div className="flex items-center gap-0.5">
      {[1, 2, 3, 4, 5].map((star) => {
        const filled = rating >= star;
        const partial = !filled && rating > star - 1;
        return (
          <span key={star} className="relative inline-block" style={{ width: size, height: size }}>
            <Star
              size={size}
              className="text-gray-300"
              fill="currentColor"
            />
            {(filled || partial) && (
              <span
                className="absolute inset-0 overflow-hidden"
                style={{ width: partial ? `${(rating - (star - 1)) * 100}%` : "100%" }}
              >
                <Star size={size} className="text-[#FF9900]" fill="currentColor" />
              </span>
            )}
          </span>
        );
      })}
    </div>
  );
}

export default function ProductDetailPage() {
  const t = useTranslations();
  const [selectedImage, setSelectedImage] = useState(0);
  const [selectedColor, setSelectedColor] = useState(PRODUCT.colors[0] ?? "");
  const [quantity, setQuantity] = useState(1);
  const [wishlisted, setWishlisted] = useState(false);
  const [specsOpen, setSpecsOpen] = useState(false);
  const [addedToCart, setAddedToCart] = useState(false);

  const discount = PRODUCT.originalPrice
    ? Math.round(((PRODUCT.originalPrice - PRODUCT.price) / PRODUCT.originalPrice) * 100)
    : 0;

  function handleAddToCart() {
    setAddedToCart(true);
    setTimeout(() => setAddedToCart(false), 2500);
  }

  return (
    <main className="bg-white min-h-screen">
      {/* Breadcrumb */}
      <motion.div
        variants={fadeIn}
        initial="hidden"
        animate="visible"
        className="bg-white border-b border-gray-100 px-4 py-2"
      >
        <div className="max-w-[1500px] mx-auto flex items-center gap-1 text-xs text-[#007185] flex-wrap">
          <Link href="/" className="hover:underline hover:text-[#C7511F]">Home</Link>
          <ChevronRight size={12} className="text-gray-400" />
          <Link href="/products" className="hover:underline hover:text-[#C7511F]">Electronics</Link>
          <ChevronRight size={12} className="text-gray-400" />
          <Link href="/products?category=electronics" className="hover:underline hover:text-[#C7511F]">Headphones</Link>
          <ChevronRight size={12} className="text-gray-400" />
          <span className="text-gray-600 truncate max-w-[200px]">{PRODUCT.name}</span>
        </div>
      </motion.div>

      <div className="max-w-[1500px] mx-auto px-4 py-6">
        {/* Main product grid */}
        <div className="grid grid-cols-1 lg:grid-cols-[auto_1fr_300px] gap-6 lg:gap-8">

          {/* Image Gallery */}
          <motion.div
            variants={slideInLeft}
            initial="hidden"
            animate="visible"
            className="flex flex-col sm:flex-row lg:flex-col gap-3 lg:w-[420px]"
          >
            {/* Thumbnails */}
            <div className="flex sm:flex-col lg:flex-col gap-2 order-2 sm:order-1">
              {PRODUCT.images.map((img, i) => (
                <button
                  key={i}
                  onClick={() => setSelectedImage(i)}
                  className={`w-14 h-14 rounded-md border-2 overflow-hidden flex-shrink-0 transition-all duration-200 ${
                    selectedImage === i
                      ? "border-[#FF9900] shadow-[0_0_0_1px_#FF9900]"
                      : "border-gray-200 hover:border-[#FF9900]/60"
                  }`}
                >
                  <img
                    src={img}
                    alt={`${PRODUCT.name} view ${i + 1}`}
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      (e.target as HTMLImageElement).src = "https://graphics.secondipity.com/B2C/5409336_1.jpg";
                    }}
                  />
                </button>
              ))}
            </div>

            {/* Main image */}
            <motion.div
              key={selectedImage}
              variants={scaleIn}
              initial="hidden"
              animate="visible"
              className="order-1 sm:order-2 flex-1 lg:flex-none rounded-xl overflow-hidden border border-gray-100 bg-gray-50 flex items-center justify-center"
              style={{ minHeight: 380 }}
            >
              <img
                src={PRODUCT.images[selectedImage] ?? PRODUCT.images[0]}
                alt={PRODUCT.name}
                className="w-full h-full object-contain max-h-[420px] p-4"
                onError={(e) => {
                  (e.target as HTMLImageElement).src = "https://graphics.secondipity.com/B2C/5409336_1.jpg";
                }}
              />
            </motion.div>
          </motion.div>

          {/* Product Info */}
          <motion.div
            variants={fadeInUp}
            initial="hidden"
            animate="visible"
            className="flex flex-col gap-4"
          >
            {/* Badge + Brand */}
            <div className="flex items-center gap-2 flex-wrap">
              {PRODUCT.badge && (
                <span className="bg-[#FF9900] text-white text-xs font-bold px-2 py-0.5 rounded-sm">
                  {PRODUCT.badge}
                </span>
              )}
              <Link
                href={`/products?brand=${PRODUCT.brand.toLowerCase()}`}
                className="text-[#007185] text-sm hover:underline hover:text-[#C7511F]"
              >
                Visit the {PRODUCT.brand} Store
              </Link>
            </div>

            {/* Title */}
            <h1 className="text-xl sm:text-2xl font-medium text-[#0F1111] leading-snug">
              {PRODUCT.name}
            </h1>

            {/* Rating row */}
            <div className="flex items-center gap-3 flex-wrap">
              <div className="flex items-center gap-1.5">
                <StarRating rating={PRODUCT.rating} size={18} />
                <span className="text-[#007185] text-sm hover:underline cursor-pointer">
                  {PRODUCT.rating.toFixed(1)}
                </span>
              </div>
              <span className="text-[#007185] text-sm hover:underline cursor-pointer">
                {(PRODUCT.reviewCount ?? 0).toLocaleString("en-US")} ratings
              </span>
              {PRODUCT.badge === "Best Seller" && (
                <span className="text-[#C7511F] text-sm font-medium">
                  #1 Best Seller in Headphones
                </span>
              )}
            </div>

            <div className="border-t border-gray-200" />

            {/* Price */}
            <div className="flex flex-col gap-1">
              <div className="flex items-baseline gap-2 flex-wrap">
                <span className="text-sm text-gray-500">Price:</span>
                <span className="text-3xl font-medium text-[#B12704]">
                  ${(PRODUCT.price ?? 0).toFixed(2)}
                </span>
                {PRODUCT.originalPrice && (
                  <div className="flex items-center gap-1.5">
                    <span className="text-sm text-gray-500 line-through">
                      ${PRODUCT.originalPrice.toFixed(2)}
                    </span>
                    <span className="text-sm text-[#CC0C39] font-medium">
                      Save {discount}%
                    </span>
                  </div>
                )}
              </div>
              {PRODUCT.prime && (
                <div className="flex items-center gap-1.5">
                  <span className="bg-[#00A8E0] text-white text-xs font-bold px-1.5 py-0.5 rounded-sm italic">
                    prime
                  </span>
                  <span className="text-sm text-gray-600">FREE delivery</span>
                  <span className="text-sm font-medium text-[#0F1111]">Tomorrow, Jan 15</span>
                </div>
              )}
            </div>

            <div className="border-t border-gray-200" />

            {/* Color selection */}
            <div className="flex flex-col gap-2">
              <div className="flex items-center gap-2">
                <span className="text-sm font-medium text-[#0F1111]">Color:</span>
                <span className="text-sm text-[#0F1111]">{selectedColor}</span>
              </div>
              <div className="flex gap-2">
                {PRODUCT.colors.map((color) => (
                  <button
                    key={color}
                    onClick={() => setSelectedColor(color)}
                    className={`px-3 py-1.5 text-sm rounded border-2 transition-all duration-200 ${
                      selectedColor === color
                        ? "border-[#FF9900] bg-[#FFF8EE] text-[#0F1111] font-medium"
                        : "border-gray-300 text-gray-600 hover:border-gray-400"
                    }`}
                  >
                    {color}
                  </button>
                ))}
              </div>
            </div>

            {/* Description */}
            <p className="text-sm text-gray-700 leading-relaxed max-w-2xl">
              {PRODUCT.description}
            </p>

            {/* Highlights */}
            <div className="flex flex-col gap-2">
              <span className="text-sm font-semibold text-[#0F1111]">About this item</span>
              <ul className="flex flex-col gap-1.5">
                {PRODUCT.highlights.map((h, i) => (
                  <li key={i} className="flex items-start gap-2 text-sm text-gray-700">
                    <Check size={14} className="text-[#007600] mt-0.5 flex-shrink-0" />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Specs accordion */}
            <div className="border border-gray-200 rounded-lg overflow-hidden">
              <button
                onClick={() => setSpecsOpen(!specsOpen)}
                className="w-full flex items-center justify-between px-4 py-3 bg-gray-50 hover:bg-gray-100 transition-colors duration-150"
              >
                <span className="text-sm font-semibold text-[#0F1111]">Technical Specifications</span>
                <ChevronDown
                  size={16}
                  className={`text-gray-500 transition-transform duration-300 ${specsOpen ? "rotate-180" : ""}`}
                />
              </button>
              {specsOpen && (
                <motion.div
                  variants={fadeInUp}
                  initial="hidden"
                  animate="visible"
                  className="divide-y divide-gray-100"
                >
                  {PRODUCT.specs.map((spec, i) => (
                    <div
                      key={spec.label}
                      className={`flex px-4 py-2.5 text-sm ${i % 2 === 0 ? "bg-white" : "bg-gray-50"}`}
                    >
                      <span className="w-40 font-medium text-[#0F1111] flex-shrink-0">{spec.label}</span>
                      <span className="text-gray-700">{spec.value}</span>
                    </div>
                  ))}
                </motion.div>
              )}
            </div>
          </motion.div>

          {/* Buy Box */}
          <motion.div
            variants={slideInRight}
            initial="hidden"
            animate="visible"
            className="lg:sticky lg:top-20 self-start"
          >
            <div className="border border-gray-200 rounded-xl p-5 shadow-[0_1px_2px_rgba(0,0,0,0.04),0_8px_24px_-8px_rgba(0,0,0,0.10)] flex flex-col gap-4">
              {/* Price */}
              <div>
                <span className="text-2xl font-medium text-[#B12704]">
                  ${(PRODUCT.price ?? 0).toFixed(2)}
                </span>
                {PRODUCT.originalPrice && (
                  <p className="text-xs text-gray-500 mt-0.5">
                    List: <span className="line-through">${PRODUCT.originalPrice.toFixed(2)}</span>{" "}
                    <span className="text-[#CC0C39]">({discount}% off)</span>
                  </p>
                )}
              </div>

              {/* Prime delivery */}
              {PRODUCT.prime && (
                <div className="flex flex-col gap-1 text-sm">
                  <div className="flex items-center gap-1.5">
                    <span className="bg-[#00A8E0] text-white text-xs font-bold px-1.5 py-0.5 rounded-sm italic">
                      prime
                    </span>
                    <span className="font-medium text-[#007600]">FREE Delivery</span>
                  </div>
                  <p className="text-gray-700">
                    <span className="font-medium">Tomorrow, Jan 15</span> if you order within{" "}
                    <span className="text-[#CC0C39] font-medium">5 hrs 23 mins</span>
                  </p>
                </div>
              )}

              {/* Delivery address */}
              <div className="flex items-start gap-1.5 text-sm text-[#007185]">
                <Truck size={14} className="mt-0.5 flex-shrink-0" />
                <span>
                  Deliver to <span className="font-medium text-[#0F1111]">New York 10001</span>
                </span>
              </div>

              {/* Stock */}
              <div>
                {PRODUCT.inStock ? (
                  <div className="flex items-center gap-1.5">
                    <span className="text-[#007600] font-medium text-base">In Stock</span>
                    {PRODUCT.stockCount <= 20 && (
                      <span className="text-[#CC0C39] text-xs">
                        Only {PRODUCT.stockCount} left
                      </span>
                    )}
                  </div>
                ) : (
                  <div className="flex items-center gap-1.5 text-[#CC0C39]">
                    <AlertCircle size={14} />
                    <span className="font-medium">Currently unavailable</span>
                  </div>
                )}
              </div>

              {/* Quantity */}
              <div className="flex items-center gap-3">
                <span className="text-sm font-medium text-[#0F1111]">Qty:</span>
                <div className="flex items-center border border-gray-300 rounded-lg overflow-hidden">
                  <button
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    className="px-3 py-1.5 bg-gray-50 hover:bg-gray-100 transition-colors duration-150 text-gray-700"
                  >
                    <Minus size={14} />
                  </button>
                  <span className="px-4 py-1.5 text-sm font-medium text-[#0F1111] min-w-[40px] text-center">
                    {quantity}
                  </span>
                  <button
                    onClick={() => setQuantity((q) => Math.min(10, q + 1))}
                    className="px-3 py-1.5 bg-gray-50 hover:bg-gray-100 transition-colors duration-150 text-gray-700"
                  >
                    <Plus size={14} />
                  </button>
                </div>
              </div>

              {/* Add to Cart */}
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={handleAddToCart}
                className={`w-full py-2.5 rounded-full text-sm font-medium transition-all duration-200 flex items-center justify-center gap-2 ${
                  addedToCart
                    ? "bg-[#007600] text-white"
                    : "bg-[#FFD814] hover:bg-[#F7CA00] text-[#0F1111]"
                }`}
              >
                {addedToCart ? (
                  <>
                    <Check size={16} />
                    Added to Cart
                  </>
                ) : (
                  <>
                    <ShoppingCart size={16} />
                    Add to Cart
                  </>
                )}
              </motion.button>

              {/* Buy Now */}
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-full py-2.5 rounded-full bg-[#FF9900] hover:bg-[#FA8900] text-white text-sm font-medium transition-all duration-200"
              >
                Buy Now
              </motion.button>

              {/* Wishlist */}
              <button
                onClick={() => setWishlisted((w) => !w)}
                className="flex items-center justify-center gap-2 text-sm text-[#007185] hover:text-[#C7511F] transition-colors duration-150"
              >
                <Heart
                  size={16}
                  className={wishlisted ? "fill-[#C7511F] text-[#C7511F]" : ""}
                />
                {wishlisted ? "Saved to Wishlist" : "Add to Wish List"}
              </button>

              <div className="border-t border-gray-100" />

              {/* Trust badges */}
              <div className="flex flex-col gap-2 text-xs text-gray-600">
                <div className="flex items-center gap-2">
                  <Shield size={14} className="text-[#007600] flex-shrink-0" />
                  <span>Secure transaction</span>
                </div>
                <div className="flex items-center gap-2">
                  <RotateCcw size={14} className="text-[#007600] flex-shrink-0" />
                  <span>Free 30-day returns</span>
                </div>
                <div className="flex items-center gap-2">
                  <Truck size={14} className="text-[#007600] flex-shrink-0" />
                  <span>Ships from ShopNow</span>
                </div>
              </div>

              {/* Share */}
              <button className="flex items-center justify-center gap-1.5 text-xs text-[#007185] hover:underline">
                <Share2 size={12} />
                Share
              </button>
            </div>
          </motion.div>
        </div>

        {/* Reviews Section */}
        <motion.section
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="mt-12 border-t border-gray-200 pt-10"
        >
          <h2 className="text-xl font-bold text-[#0F1111] mb-6">Customer Reviews</h2>

          <div className="grid grid-cols-1 lg:grid-cols-[280px_1fr] gap-8">
            {/* Rating summary */}
            <div className="flex flex-col gap-4">
              <div className="flex items-center gap-3">
                <span className="text-5xl font-bold text-[#0F1111]">{PRODUCT.rating.toFixed(1)}</span>
                <div className="flex flex-col gap-1">
                  <StarRating rating={PRODUCT.rating} size={20} />
                  <span className="text-sm text-gray-500">out of 5</span>
                </div>
              </div>
              <p className="text-sm text-gray-500">
                {(PRODUCT.reviewCount ?? 0).toLocaleString("en-US")} global ratings
              </p>

              {/* Breakdown bars */}
              <div className="flex flex-col gap-2">
                {RATING_BREAKDOWN.map((row) => (
                  <div key={row.stars} className="flex items-center gap-2 text-sm">
                    <span className="text-[#007185] hover:underline cursor-pointer w-10 flex-shrink-0">
                      {row.stars} star
                    </span>
                    <div className="flex-1 bg-gray-200 rounded-full h-3 overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${row.percent}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, ease: "easeOut", delay: 0.1 * (5 - row.stars) }}
                        className="h-full bg-[#FF9900] rounded-full"
                      />
                    </div>
                    <span className="text-[#007185] hover:underline cursor-pointer w-8 text-right flex-shrink-0">
                      {row.percent}%
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Review list */}
            <motion.div
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-60px" }}
              className="flex flex-col gap-6"
            >
              {REVIEWS.map((review) => (
                <motion.div
                  key={review.id}
                  variants={fadeInUp}
                  className="border-b border-gray-100 pb-6 last:border-0"
                >
                  <div className="flex items-center gap-2 mb-2">
                    <div className="w-8 h-8 rounded-full bg-[#FF9900]/20 flex items-center justify-center text-sm font-bold text-[#FF9900]">
                      {(review.author ?? "?").charAt(0)}
                    </div>
                    <span className="text-sm font-medium text-[#0F1111]">{review.author}</span>
                  </div>
                  <div className="flex items-center gap-2 mb-1">
                    <StarRating rating={review.rating} size={14} />
                    <span className="text-sm font-bold text-[#0F1111]">{review.title}</span>
                  </div>
                  <div className="flex items-center gap-2 mb-3 text-xs text-gray-500">
                    <span>Reviewed on {review.date}</span>
                    {review.verified && (
                      <span className="text-[#C7511F]">Verified Purchase</span>
                    )}
                  </div>
                  <p className="text-sm text-gray-700 leading-relaxed">{review.body}</p>
                  <div className="flex items-center gap-3 mt-3 text-xs text-gray-500">
                    <span>Helpful?</span>
                    <button className="text-[#007185] hover:underline">
                      Yes ({(review.helpful ?? 0).toLocaleString("en-US")})
                    </button>
                    <button className="text-[#007185] hover:underline">No</button>
                    <button className="text-[#007185] hover:underline ml-2">Report</button>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </motion.section>

        {/* Related Products */}
        <motion.section
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="mt-12 border-t border-gray-200 pt-10"
        >
          <h2 className="text-xl font-bold text-[#0F1111] mb-6">Customers also viewed</h2>
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-60px" }}
            className="grid grid-cols-2 sm:grid-cols-4 gap-4"
          >
            {RELATED_PRODUCTS.map((product) => (
              <motion.div
                key={product.id}
                variants={scaleIn}
                whileHover={{ y: -4, transition: { duration: 0.2 } }}
                className="border border-gray-200 rounded-xl overflow-hidden bg-white shadow-[0_1px_2px_rgba(0,0,0,0.04),0_4px_12px_-4px_rgba(0,0,0,0.08)] hover:shadow-[0_4px_16px_-4px_rgba(0,0,0,0.16)] transition-shadow duration-300 cursor-pointer"
              >
                <div className="bg-gray-50 p-3 flex items-center justify-center h-40">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="h-full w-full object-contain"
                    onError={(e) => {
                      (e.target as HTMLImageElement).src = "https://graphics.secondipity.com/B2C/5409336_1.jpg";
                    }}
                  />
                </div>
                <div className="p-3 flex flex-col gap-1">
                  {product.badge && (
                    <span className="text-[10px] font-bold text-[#C7511F] uppercase tracking-wide">
                      {product.badge}
                    </span>
                  )}
                  <p className="text-xs text-[#0F1111] font-medium line-clamp-2 leading-snug">
                    {product.name}
                  </p>
                  <div className="flex items-center gap-1">
                    <StarRating rating={product.rating} size={11} />
                    <span className="text-[10px] text-gray-500">
                      ({(product.reviewCount ?? 0).toLocaleString("en-US")})
                    </span>
                  </div>
                  <div className="flex items-baseline gap-1.5 flex-wrap">
                    <span className="text-sm font-bold text-[#B12704]">
                      ${(product.price ?? 0).toFixed(2)}
                    </span>
                    {product.originalPrice && (
                      <span className="text-xs text-gray-400 line-through">
                        ${product.originalPrice.toFixed(2)}
                      </span>
                    )}
                  </div>
                  <motion.button
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.97 }}
                    className="mt-1 w-full py-1.5 bg-[#FFD814] hover:bg-[#F7CA00] text-[#0F1111] text-xs font-medium rounded-full transition-colors duration-150"
                  >
                    Add to Cart
                  </motion.button>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </motion.section>
      </div>
    </main>
  );
}