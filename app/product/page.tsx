"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Star, StarHalf, Check, Truck, Shield, RotateCcw, ChevronRight, Heart, Share2, Minus, Plus } from 'lucide-react';
import { MOCK_PRODUCTS, CATEGORIES } from "@/lib/data";
import { fadeInUp, fadeIn, staggerContainer, scaleIn, slideInLeft, slideInRight } from "@/lib/motion";
import { useTranslations } from "next-intl";

const product = MOCK_PRODUCTS[0];

const thumbnails = [
  product.image,
  "/images/sony-headphones-side-view.jpg",
  "/images/sony-headphones-folded.jpg",
  "/images/sony-headphones-case.jpg",
  "/images/sony-headphones-controls.jpg",
];

const features = [
  "Industry-leading noise cancellation powered by two processors",
  "Crystal clear hands-free calling with 4 beamforming microphones",
  "Up to 30-hour battery life with quick charging (3 min = 3 hours)",
  "Multipoint connection — connect to two Bluetooth devices simultaneously",
  "Speak-to-Chat technology automatically reduces volume during conversations",
  "Lightweight folding design with premium soft-fit leather headband",
  "Adaptive Sound Control adjusts ambient sound settings automatically",
];

const mockReviews = [
  {
    id: "r1",
    name: "Marcus T.",
    rating: 5,
    date: "December 14, 2024",
    title: "Best headphones I have ever owned",
    body: "I have tried many noise-cancelling headphones over the years and these are by far the best. The noise cancellation is incredible — I can barely hear anything on a busy subway. Sound quality is rich and detailed. Battery life is outstanding. Worth every penny.",
    verified: true,
    helpful: 342,
  },
  {
    id: "r2",
    name: "Priya S.",
    rating: 5,
    date: "November 28, 2024",
    title: "Perfect for long flights and open offices",
    body: "I travel frequently for work and these headphones have been a game changer. The noise cancellation blocks out engine noise completely. Comfort is excellent even after 6+ hours of wear. The call quality is so good that my colleagues thought I was in a quiet room when I was actually at a busy airport.",
    verified: true,
    helpful: 218,
  },
  {
    id: "r3",
    name: "James R.",
    rating: 4,
    date: "November 10, 2024",
    title: "Excellent but slightly pricey",
    body: "Sound quality and noise cancellation are top notch. The app integration is seamless and the multipoint Bluetooth works flawlessly between my phone and laptop. My only minor gripe is the price, but given the quality you get, it is hard to complain. Highly recommended.",
    verified: true,
    helpful: 156,
  },
  {
    id: "r4",
    name: "Aisha K.",
    rating: 5,
    date: "October 22, 2024",
    title: "Transformed my work from home experience",
    body: "I work from home with two young kids and these headphones have been a lifesaver. The noise cancellation drowns out background noise during calls and the sound quality for music is phenomenal. The speak-to-chat feature is surprisingly useful. Build quality feels premium and durable.",
    verified: false,
    helpful: 89,
  },
  {
    id: "r5",
    name: "David L.",
    rating: 4,
    date: "October 5, 2024",
    title: "Great upgrade from my previous pair",
    body: "Coming from the XM4s, the improvements are noticeable. The new ear cup shape is more comfortable for extended sessions. Noise cancellation is noticeably better in high-frequency environments. The touch controls are responsive and intuitive. Battery life is as advertised. Very happy with this purchase.",
    verified: true,
    helpful: 74,
  },
];

const ratingBreakdown = [
  { stars: 5, percent: 72 },
  { stars: 4, percent: 18 },
  { stars: 3, percent: 6 },
  { stars: 2, percent: 2 },
  { stars: 1, percent: 2 },
];

function StarRating({ rating, size = 16 }: { rating: number; size?: number }) {
  const fullStars = Math.floor(rating);
  const hasHalf = rating % 1 >= 0.5;
  const emptyStars = 5 - fullStars - (hasHalf ? 1 : 0);
  return (
    <span className="flex items-center gap-0.5">
      {Array.from({ length: fullStars }).map((_, i) => (
        <Star key={`full-${i}`} size={size} className="fill-[#FF9900] text-[#FF9900]" />
      ))}
      {hasHalf && <StarHalf size={size} className="fill-[#FF9900] text-[#FF9900]" />}
      {Array.from({ length: emptyStars }).map((_, i) => (
        <Star key={`empty-${i}`} size={size} className="text-[#FF9900]" />
      ))}
    </span>
  );
}

export default function ProductPage() {
  const t = useTranslations();
  const [selectedImage, setSelectedImage] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState<"about" | "reviews">("about");
  const [wishlisted, setWishlisted] = useState(false);
  const [addedToCart, setAddedToCart] = useState(false);

  const savings = product.originalPrice ? product.originalPrice - product.price : 0;
  const savingsPercent = product.originalPrice
    ? Math.round((savings / product.originalPrice) * 100)
    : 0;

  function handleAddToCart() {
    setAddedToCart(true);
    setTimeout(() => setAddedToCart(false), 2000);
  }

  function handleQuantityChange(delta: number) {
    setQuantity((prev) => Math.max(1, Math.min(10, prev + delta)));
  }

  return (
    <main className="bg-white min-h-screen">
      {/* Breadcrumb */}
      <motion.nav
        variants={fadeIn}
        initial="hidden"
        animate="visible"
        className="bg-white border-b border-gray-100 px-4 py-2"
      >
        <div className="max-w-[1500px] mx-auto flex items-center gap-1 text-xs text-[#007185] flex-wrap">
          <Link href="/" className="hover:text-[#C7511F] hover:underline transition-colors">
            Home
          </Link>
          <ChevronRight size={12} className="text-gray-400" />
          <Link href="/products" className="hover:text-[#C7511F] hover:underline transition-colors">
            Electronics
          </Link>
          <ChevronRight size={12} className="text-gray-400" />
          <Link href="/products?category=electronics" className="hover:text-[#C7511F] hover:underline transition-colors">
            Headphones
          </Link>
          <ChevronRight size={12} className="text-gray-400" />
          <span className="text-gray-600 truncate max-w-[200px]">{product.name}</span>
        </div>
      </motion.nav>

      {/* Main Product Section */}
      <div className="max-w-[1500px] mx-auto px-4 py-6">
        <div className="grid grid-cols-1 md:grid-cols-[auto_1fr_auto] gap-8 lg:gap-10">

          {/* Left: Image Gallery */}
          <motion.div
            variants={slideInLeft}
            initial="hidden"
            animate="visible"
            className="flex flex-col items-center gap-3 md:w-[420px]"
          >
            {/* Main Image */}
            <motion.div
              key={selectedImage}
              variants={scaleIn}
              initial="hidden"
              animate="visible"
              className="w-full aspect-square rounded-xl overflow-hidden bg-[#F7F8F8] border border-gray-100 flex items-center justify-center relative group"
            >
              <img
                src={thumbnails[selectedImage] ?? product.image}
                alt={product.name}
                className="w-full h-full object-contain p-6 transition-transform duration-500 group-hover:scale-105"
              />
              {product.badge && (
                <span className="absolute top-3 left-3 bg-[#CC0C39] text-white text-xs font-bold px-2 py-1 rounded">
                  {product.badge}
                </span>
              )}
              {product.prime && (
                <span className="absolute top-3 right-3 bg-[#00A8E0] text-white text-[10px] font-extrabold px-2 py-1 rounded tracking-wide">
                  prime
                </span>
              )}
            </motion.div>

            {/* Thumbnails */}
            <motion.div
              variants={staggerContainer}
              initial="hidden"
              animate="visible"
              className="flex items-center gap-2 flex-wrap justify-center"
            >
              {thumbnails.map((thumb, i) => (
                <motion.button
                  key={i}
                  variants={fadeInUp}
                  onClick={() => setSelectedImage(i)}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.97 }}
                  className={`w-16 h-16 rounded-lg overflow-hidden border-2 transition-all duration-200 bg-[#F7F8F8] flex items-center justify-center ${
                    selectedImage === i
                      ? "border-[#FF9900] shadow-[0_0_0_2px_rgba(255,153,0,0.3)]"
                      : "border-gray-200 hover:border-[#FF9900]/60"
                  }`}
                >
                  <img
                    src={thumb}
                    alt={`View ${i + 1}`}
                    className="w-full h-full object-contain p-1"
                  />
                </motion.button>
              ))}
            </motion.div>

            {/* Action row */}
            <div className="flex items-center gap-3 mt-1">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setWishlisted((v) => !v)}
                className={`flex items-center gap-1.5 text-xs px-3 py-2 rounded-full border transition-all duration-200 ${
                  wishlisted
                    ? "border-red-300 bg-red-50 text-red-500"
                    : "border-gray-200 text-gray-500 hover:border-red-300 hover:text-red-400"
                }`}
              >
                <Heart size={14} className={wishlisted ? "fill-red-400 text-red-400" : ""} />
                {wishlisted ? "Saved" : "Save"}
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="flex items-center gap-1.5 text-xs px-3 py-2 rounded-full border border-gray-200 text-gray-500 hover:border-gray-400 transition-all duration-200"
              >
                <Share2 size={14} />
                Share
              </motion.button>
            </div>
          </motion.div>

          {/* Center: Product Info */}
          <motion.div
            variants={slideInLeft}
            initial="hidden"
            animate="visible"
            className="flex flex-col gap-4 min-w-0"
          >
            {/* Brand */}
            <p className="text-sm text-[#007185] hover:text-[#C7511F] cursor-pointer transition-colors">
              Visit the <span className="font-semibold">{product.brand}</span> Store
            </p>

            {/* Title */}
            <h1 className="text-xl md:text-2xl font-medium text-[#0F1111] leading-snug tracking-tight text-pretty">
              {product.name}
            </h1>

            {/* Rating Row */}
            <div className="flex items-center gap-3 flex-wrap">
              <StarRating rating={product.rating} size={18} />
              <a
                href="#reviews"
                onClick={() => setActiveTab("reviews")}
                className="text-sm text-[#007185] hover:text-[#C7511F] hover:underline transition-colors"
              >
                {(product.reviewCount ?? 0).toLocaleString("en-US")} ratings
              </a>
              <span className="text-gray-300">|</span>
              <span className="text-sm text-[#007185] hover:text-[#C7511F] cursor-pointer hover:underline transition-colors">
                1,200+ answered questions
              </span>
            </div>

            {/* Divider */}
            <div className="border-t border-gray-200" />

            {/* Price Block */}
            <div className="flex flex-col gap-1">
              <div className="flex items-baseline gap-2 flex-wrap">
                <span className="text-sm text-gray-500">Price:</span>
                <span className="text-3xl font-normal text-[#0F1111]">
                  <sup className="text-base align-super">$</sup>
                  {Math.floor(product.price)}
                  <sup className="text-base align-super">{String((product.price % 1).toFixed(2)).slice(1)}</sup>
                </span>
              </div>
              {product.originalPrice && (
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="text-sm text-gray-500">
                    List Price:{" "}
                    <span className="line-through">${(product.originalPrice ?? 0).toFixed(2)}</span>
                  </span>
                  <span className="bg-[#CC0C39] text-white text-xs font-bold px-2 py-0.5 rounded">
                    Save {savingsPercent}%
                  </span>
                </div>
              )}
              {savings > 0 && (
                <p className="text-sm text-[#CC0C39] font-medium">
                  You save: ${savings.toFixed(2)} ({savingsPercent}%)
                </p>
              )}
              {product.prime && (
                <div className="flex items-center gap-1.5 mt-1">
                  <span className="bg-[#00A8E0] text-white text-xs font-extrabold px-2 py-0.5 rounded tracking-wide">
                    prime
                  </span>
                  <span className="text-sm text-gray-600">
                    FREE delivery <span className="font-semibold text-[#0F1111]">Tomorrow, Jan 15</span>
                  </span>
                </div>
              )}
            </div>

            {/* Divider */}
            <div className="border-t border-gray-200" />

            {/* Color / Style Options */}
            <div className="flex flex-col gap-2">
              <p className="text-sm font-medium text-[#0F1111]">
                Color: <span className="font-normal text-gray-600">Midnight Black</span>
              </p>
              <div className="flex items-center gap-2">
                {["Midnight Black", "Platinum Silver", "Midnight Blue"].map((color, i) => (
                  <motion.button
                    key={color}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className={`px-3 py-1.5 text-xs rounded border-2 transition-all duration-200 ${
                      i === 0
                        ? "border-[#FF9900] bg-orange-50 text-[#0F1111] font-medium"
                        : "border-gray-200 text-gray-600 hover:border-gray-400"
                    }`}
                  >
                    {color}
                  </motion.button>
                ))}
              </div>
            </div>

            {/* Features */}
            <div className="flex flex-col gap-2">
              <p className="text-sm font-semibold text-[#0F1111]">About this item:</p>
              <motion.ul
                variants={staggerContainer}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-40px" }}
                className="flex flex-col gap-1.5"
              >
                {features.map((feat, i) => (
                  <motion.li
                    key={i}
                    variants={fadeInUp}
                    className="flex items-start gap-2 text-sm text-[#0F1111] leading-relaxed"
                  >
                    <span className="text-[#FF9900] mt-0.5 flex-shrink-0">•</span>
                    {feat}
                  </motion.li>
                ))}
              </motion.ul>
            </div>

            {/* Delivery Info */}
            <div className="flex flex-col gap-2 bg-[#F7F8F8] rounded-xl p-4 border border-gray-100">
              <div className="flex items-start gap-3">
                <Truck size={18} className="text-[#007185] mt-0.5 flex-shrink-0" />
                <div>
                  <p className="text-sm font-medium text-[#0F1111]">Free Delivery</p>
                  <p className="text-xs text-gray-500">Order within 4 hrs 22 mins for delivery tomorrow</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <RotateCcw size={18} className="text-[#007185] mt-0.5 flex-shrink-0" />
                <div>
                  <p className="text-sm font-medium text-[#0F1111]">Free Returns</p>
                  <p className="text-xs text-gray-500">Return this item for free within 30 days</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Shield size={18} className="text-[#007185] mt-0.5 flex-shrink-0" />
                <div>
                  <p className="text-sm font-medium text-[#0F1111]">2-Year Warranty</p>
                  <p className="text-xs text-gray-500">Covered by Sony manufacturer warranty</p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right: Buy Box */}
          <motion.div
            variants={slideInRight}
            initial="hidden"
            animate="visible"
            className="md:w-[260px] flex-shrink-0"
          >
            <div className="border border-gray-200 rounded-xl p-5 shadow-[0_1px_2px_rgba(0,0,0,0.04),0_8px_24px_-8px_rgba(0,0,0,0.10)] sticky top-24 flex flex-col gap-4">
              {/* Price */}
              <div>
                <p className="text-2xl font-normal text-[#0F1111]">
                  <sup className="text-sm align-super">$</sup>
                  {Math.floor(product.price)}
                  <sup className="text-sm align-super">{String((product.price % 1).toFixed(2)).slice(1)}</sup>
                </p>
                {product.prime && (
                  <div className="flex items-center gap-1.5 mt-1">
                    <span className="bg-[#00A8E0] text-white text-[10px] font-extrabold px-1.5 py-0.5 rounded tracking-wide">
                      prime
                    </span>
                    <span className="text-xs text-gray-600">FREE delivery tomorrow</span>
                  </div>
                )}
              </div>

              {/* Stock */}
              <p className="text-lg font-medium text-[#007600]">
                {product.inStock ? "In Stock" : "Out of Stock"}
              </p>

              {/* Quantity */}
              <div className="flex flex-col gap-1">
                <label className="text-xs font-medium text-gray-600">Quantity:</label>
                <div className="flex items-center gap-2">
                  <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    onClick={() => handleQuantityChange(-1)}
                    disabled={quantity <= 1}
                    className="w-8 h-8 rounded-full border border-gray-300 flex items-center justify-center text-gray-600 hover:border-[#FF9900] hover:text-[#FF9900] disabled:opacity-40 disabled:cursor-not-allowed transition-all duration-200"
                  >
                    <Minus size={14} />
                  </motion.button>
                  <span className="w-8 text-center text-sm font-semibold text-[#0F1111]">
                    {quantity}
                  </span>
                  <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    onClick={() => handleQuantityChange(1)}
                    disabled={quantity >= 10}
                    className="w-8 h-8 rounded-full border border-gray-300 flex items-center justify-center text-gray-600 hover:border-[#FF9900] hover:text-[#FF9900] disabled:opacity-40 disabled:cursor-not-allowed transition-all duration-200"
                  >
                    <Plus size={14} />
                  </motion.button>
                </div>
              </div>

              {/* Add to Cart */}
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={handleAddToCart}
                className={`w-full py-2.5 rounded-full text-sm font-semibold transition-all duration-300 ${
                  addedToCart
                    ? "bg-[#007600] text-white"
                    : "bg-[#FFD814] hover:bg-[#F7CA00] text-[#0F1111]"
                } shadow-[0_2px_5px_rgba(213,217,217,0.5)]`}
              >
                {addedToCart ? (
                  <span className="flex items-center justify-center gap-1.5">
                    <Check size={14} />
                    Added to Cart
                  </span>
                ) : (
                  "Add to Cart"
                )}
              </motion.button>

              {/* Buy Now */}
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-full py-2.5 rounded-full text-sm font-semibold bg-[#FF9900] hover:bg-[#FA8900] text-white transition-all duration-200 shadow-[0_2px_5px_rgba(213,217,217,0.5)]"
              >
                Buy Now
              </motion.button>

              {/* Secure transaction */}
              <div className="flex items-center gap-1.5 text-xs text-gray-500">
                <Shield size={12} />
                <span>Secure transaction</span>
              </div>

              {/* Sold by */}
              <div className="flex flex-col gap-1 text-xs text-gray-600 border-t border-gray-100 pt-3">
                <div className="flex justify-between">
                  <span>Ships from</span>
                  <span className="text-[#007185] font-medium">ShopNow</span>
                </div>
                <div className="flex justify-between">
                  <span>Sold by</span>
                  <span className="text-[#007185] font-medium">ShopNow</span>
                </div>
                <div className="flex justify-between">
                  <span>Returns</span>
                  <span className="text-[#007185] font-medium">Eligible</span>
                </div>
                <div className="flex justify-between">
                  <span>Payment</span>
                  <span className="text-[#007185] font-medium">Secure</span>
                </div>
              </div>

              {/* Add to list */}
              <button className="text-xs text-[#007185] hover:text-[#C7511F] hover:underline transition-colors text-center">
                Add to List
              </button>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Below the fold: Tabs */}
      <motion.div
        variants={fadeInUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-80px" }}
        id="reviews"
        className="max-w-[1500px] mx-auto px-4 pb-16"
      >
        {/* Tab Bar */}
        <div className="flex items-center gap-0 border-b border-gray-200 mb-8">
          {(["about", "reviews"] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-6 py-3 text-sm font-medium transition-all duration-200 border-b-2 -mb-px ${
                activeTab === tab
                  ? "border-[#FF9900] text-[#0F1111]"
                  : "border-transparent text-gray-500 hover:text-[#0F1111] hover:border-gray-300"
              }`}
            >
              {tab === "about" ? "About This Item" : "Customer Reviews"}
            </button>
          ))}
        </div>

        {/* About Tab */}
        {activeTab === "about" && (
          <motion.div
            variants={fadeIn}
            initial="hidden"
            animate="visible"
            className="grid grid-cols-1 md:grid-cols-2 gap-10"
          >
            <div className="flex flex-col gap-6">
              <div>
                <h2 className="text-lg font-semibold text-[#0F1111] mb-3">Product Description</h2>
                <p className="text-sm text-gray-700 leading-relaxed">
                  The Sony WH-1000XM5 redefines what noise-cancelling headphones can be. With eight microphones and two processors working in concert, the XM5 delivers Sony's most advanced noise cancellation yet. Whether you are commuting, working in a busy office, or simply seeking peace and quiet, these headphones create a personal sanctuary of sound.
                </p>
              </div>
              <div>
                <h3 className="text-base font-semibold text-[#0F1111] mb-3">Technical Specifications</h3>
                <div className="flex flex-col gap-0 border border-gray-200 rounded-xl overflow-hidden">
                  {[
                    ["Driver Unit", "30mm, dome type"],
                    ["Frequency Response", "4 Hz – 40,000 Hz"],
                    ["Noise Cancellation", "Dual processor, 8 microphones"],
                    ["Battery Life", "Up to 30 hours (NC on)"],
                    ["Charging Time", "3.5 hours (full), 3 min = 3 hrs"],
                    ["Bluetooth Version", "5.2"],
                    ["Codecs", "SBC, AAC, LDAC"],
                    ["Weight", "250 g (8.8 oz)"],
                    ["Foldable", "Yes"],
                    ["Multipoint", "Yes (2 devices)"],
                  ].map(([label, value], i) => (
                    <div
                      key={label}
                      className={`flex items-center text-sm ${
                        i % 2 === 0 ? "bg-[#F7F8F8]" : "bg-white"
                      }`}
                    >
                      <span className="w-1/2 px-4 py-2.5 font-medium text-[#0F1111] border-r border-gray-200">
                        {label}
                      </span>
                      <span className="w-1/2 px-4 py-2.5 text-gray-600">{value}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="flex flex-col gap-6">
              <div>
                <h3 className="text-base font-semibold text-[#0F1111] mb-3">In the Box</h3>
                <ul className="flex flex-col gap-2">
                  {[
                    "Sony WH-1000XM5 Headphones",
                    "Carrying case",
                    "USB-C charging cable (1.2m)",
                    "3.5mm audio cable",
                    "Airplane adapter",
                    "Quick start guide",
                  ].map((item) => (
                    <li key={item} className="flex items-center gap-2 text-sm text-gray-700">
                      <Check size={14} className="text-[#007600] flex-shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h3 className="text-base font-semibold text-[#0F1111] mb-3">Compatible With</h3>
                <div className="flex flex-wrap gap-2">
                  {["iOS", "Android", "Windows", "macOS", "Alexa", "Google Assistant"].map((platform) => (
                    <span
                      key={platform}
                      className="px-3 py-1 bg-[#F7F8F8] border border-gray-200 rounded-full text-xs text-gray-700 font-medium"
                    >
                      {platform}
                    </span>
                  ))}
                </div>
              </div>

              <div className="bg-[#FFF8EE] border border-[#FF9900]/30 rounded-xl p-4">
                <p className="text-sm font-semibold text-[#0F1111] mb-1">Frequently Bought Together</p>
                <p className="text-xs text-gray-600 mb-3">Customers who bought this also purchased:</p>
                <ul className="flex flex-col gap-2">
                  {[
                    { name: "Sony WH-1000XM5 Replacement Ear Pads", price: "$29.99" },
                    { name: "Anker USB-C to USB-C Cable (6ft)", price: "$12.99" },
                    { name: "Headphone Stand with USB Hub", price: "$34.99" },
                  ].map((item) => (
                    <li key={item.name} className="flex items-center justify-between text-xs">
                      <span className="text-[#007185] hover:underline cursor-pointer">{item.name}</span>
                      <span className="font-semibold text-[#0F1111] ml-2 flex-shrink-0">{item.price}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </motion.div>
        )}

        {/* Reviews Tab */}
        {activeTab === "reviews" && (
          <motion.div
            variants={fadeIn}
            initial="hidden"
            animate="visible"
            className="flex flex-col gap-8"
          >
            {/* Rating Summary */}
            <div className="grid grid-cols-1 md:grid-cols-[280px_1fr] gap-8 pb-8 border-b border-gray-200">
              <div className="flex flex-col items-center justify-center gap-2">
                <p className="text-6xl font-light text-[#0F1111]">{product.rating}</p>
                <StarRating rating={product.rating} size={22} />
                <p className="text-sm text-gray-500">
                  {(product.reviewCount ?? 0).toLocaleString("en-US")} global ratings
                </p>
              </div>
              <div className="flex flex-col gap-2 justify-center">
                {ratingBreakdown.map(({ stars, percent }) => (
                  <div key={stars} className="flex items-center gap-3">
                    <span className="text-xs text-[#007185] hover:text-[#C7511F] cursor-pointer w-10 flex-shrink-0 text-right">
                      {stars} star
                    </span>
                    <div className="flex-1 h-4 bg-gray-200 rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${percent}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8, ease: "easeOut", delay: (5 - stars) * 0.08 }}
                        className="h-full bg-[#FF9900] rounded-full"
                      />
                    </div>
                    <span className="text-xs text-[#007185] w-8 flex-shrink-0">{percent}%</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Individual Reviews */}
            <motion.div
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-60px" }}
              className="flex flex-col gap-8"
            >
              {mockReviews.map((review) => (
                <motion.div
                  key={review.id}
                  variants={fadeInUp}
                  className="flex flex-col gap-3 pb-8 border-b border-gray-100 last:border-0"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-full bg-[#FF9900]/20 flex items-center justify-center text-sm font-bold text-[#FF9900]">
                      {(review.name ?? "?").charAt(0)}
                    </div>
                    <span className="text-sm font-semibold text-[#0F1111]">{review.name}</span>
                  </div>
                  <div className="flex items-center gap-3 flex-wrap">
                    <StarRating rating={review.rating} size={15} />
                    <span className="text-sm font-semibold text-[#0F1111]">{review.title}</span>
                  </div>
                  <div className="flex items-center gap-2 text-xs text-gray-500">
                    <span>Reviewed on {review.date}</span>
                    {review.verified && (
                      <>
                        <span className="text-gray-300">|</span>
                        <span className="text-[#C7511F] font-medium">Verified Purchase</span>
                      </>
                    )}
                  </div>
                  <p className="text-sm text-gray-700 leading-relaxed">{review.body}</p>
                  <div className="flex items-center gap-2 text-xs text-gray-500">
                    <span>Helpful?</span>
                    <button className="px-3 py-1 border border-gray-300 rounded-full hover:border-gray-500 transition-colors duration-150">
                      Yes ({review.helpful})
                    </button>
                    <button className="px-3 py-1 border border-gray-300 rounded-full hover:border-gray-500 transition-colors duration-150">
                      No
                    </button>
                    <button className="ml-2 text-[#007185] hover:text-[#C7511F] hover:underline transition-colors">
                      Report
                    </button>
                  </div>
                </motion.div>
              ))}
            </motion.div>

            {/* See all reviews CTA */}
            <motion.div
              variants={fadeInUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="flex justify-center"
            >
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="px-8 py-3 border border-[#D5D9D9] rounded-full text-sm font-medium text-[#0F1111] hover:bg-[#F7F8F8] transition-all duration-200 shadow-[0_2px_5px_rgba(213,217,217,0.5)]"
              >
                See all {(product.reviewCount ?? 0).toLocaleString("en-US")} reviews
              </motion.button>
            </motion.div>
          </motion.div>
        )}
      </motion.div>
    </main>
  );
}