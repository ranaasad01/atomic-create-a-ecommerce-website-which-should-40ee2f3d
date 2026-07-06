"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence, type Variants } from "framer-motion";
import { Star, ChevronRight, ChevronDown, Truck, Shield, RotateCcw, Headphones, Zap, ArrowRight, Heart, ShoppingCart, Eye, Clock, Award, TrendingUp } from 'lucide-react';
import {
  fadeInUp,
  fadeIn,
  staggerContainer,
  scaleIn,
  slideInLeft,
  slideInRight,
} from "@/lib/motion";
import { APP_NAME, ACCENT_COLOR, CATEGORIES, MOCK_PRODUCTS } from "@/lib/data";
import { useTranslations } from "next-intl";

// ─── Inline mock data ────────────────────────────────────────────────────────

const HERO_SLIDES = [
  {
    id: "h1",
    title: "Massive Year-End Sale",
    subtitle: "Up to 70% off on top electronics, fashion, and home essentials.",
    cta: "Shop the Sale",
    href: "/products",
    bg: "from-[#131921] to-[#1a2a3a]",
    accent: "#FF9900",
    image: "https://www.shutterstock.com/image-vector/big-yearend-sale-banner-limited-260nw-2400839755.jpg",
  },
  {
    id: "h2",
    title: "New Arrivals in Fashion",
    subtitle: "Discover the latest trends from top brands.",
    cta: "Explore Fashion",
    href: "/products?category=fashion",
    bg: "from-[#1a1a2e] to-[#16213e]",
    accent: "#FF9900",
    image: "https://img.magnific.com/free-psd/new-arrival-post-template-psd-fashion-shopping_53876-129197.jpg?semt=ais_hybrid&w=740&q=80",
  },
  {
    id: "h3",
    title: "Smart Home, Smarter Life",
    subtitle: "Transform your living space with the best smart home devices.",
    cta: "Shop Smart Home",
    href: "/products?category=home",
    bg: "from-[#0d1b2a] to-[#1b2838]",
    accent: "#FF9900",
    image: "https://aarp.widen.net/content/j2zzcfnwk5/jpeg/bul_nov24_techdisruptor.jpg?crop=true&anchor=0,0&q=80&color=ffffffff&u=n1ks7w&w=1140&h=655",
  },
];

const DEAL_PRODUCTS = [
  {
    id: "d1",
    name: "Sony WH-1000XM5 Headphones",
    price: 279.99,
    originalPrice: 399.99,
    rating: 4.8,
    reviewCount: 12847,
    image: "https://graphics.secondipity.com/B2C/5409336_1.jpg",
    badge: "Best Seller",
    discount: 30,
    prime: true,
    category: "Electronics",
  },
  {
    id: "d2",
    name: "Apple AirPods Pro 2nd Gen",
    price: 189.99,
    originalPrice: 249.0,
    rating: 4.7,
    reviewCount: 8923,
    image: "https://m.media-amazon.com/images/I/61sRKTAfrhL.jpg",
    badge: "Deal of the Day",
    discount: 24,
    prime: true,
    category: "Electronics",
  },
  {
    id: "d3",
    name: "Samsung 65-Inch QLED 4K TV",
    price: 897.99,
    originalPrice: 1299.99,
    rating: 4.6,
    reviewCount: 5412,
    image: "https://images.samsung.com/is/image/samsung/p6pim/us/qn65qef1afxza/gallery/us-qled-qef1-548500-qn65qef1afxza-547033865?$product-details-jpg$",
    badge: "Deal of the Day",
    discount: 31,
    prime: true,
    category: "Electronics",
  },
  {
    id: "d4",
    name: "Kindle Paperwhite 11th Gen",
    price: 99.99,
    originalPrice: 139.99,
    rating: 4.9,
    reviewCount: 23541,
    image: "https://i.ebayimg.com/images/g/9ecAAOSwQZ1j9qSH/s-l1200.jpg",
    badge: "Best Seller",
    discount: 29,
    prime: true,
    category: "Electronics",
  },
  {
    id: "d5",
    name: "Instant Pot Duo 7-in-1",
    price: 59.99,
    originalPrice: 99.99,
    rating: 4.7,
    reviewCount: 31204,
    image: "https://m.media-amazon.com/images/I/71Z401LjFFL._AC_UF894,1000_QL80_.jpg",
    badge: "Best Seller",
    discount: 40,
    prime: true,
    category: "Home",
  },
  {
    id: "d6",
    name: "Nike Air Max 270 Sneakers",
    price: 89.99,
    originalPrice: 150.0,
    rating: 4.5,
    reviewCount: 7832,
    image: "https://static.nike.com/a/images/t_web_pdp_936_v2/f_auto,u_9ddf04c7-2a9a-4d76-add1-d15af8f0263d,c_scale,fl_relative,w_1.0,h_1.0,fl_layer_apply/awjogtdnqxniqqk0wpgf/AIR+MAX+270.png",
    badge: "New",
    discount: 40,
    prime: false,
    category: "Fashion",
  },
  {
    id: "d7",
    name: "LEGO Technic Bugatti Chiron",
    price: 299.99,
    originalPrice: 349.99,
    rating: 4.9,
    reviewCount: 4521,
    image: "https://www.lego.com/cdn/cs/set/assets/blt0a9009b95130ef89/42222_Prod_en-gb.png?fit=bounds&format=jpg&quality=80&width=1500&height=1500&dpr=1",
    badge: "Limited",
    discount: 14,
    prime: true,
    category: "Toys",
  },
  {
    id: "d8",
    name: "Dyson V15 Detect Vacuum",
    price: 549.99,
    originalPrice: 749.99,
    rating: 4.8,
    reviewCount: 6103,
    image: "https://i5.walmartimages.com/seo/Dyson-V15-Detect-Vacuum-Nickel-New_058596f2-0135-4cd7-8057-ba7b408b6428.468913471d15fd87f09456ad4686caf4.jpeg",
    badge: "Best Seller",
    discount: 27,
    prime: true,
    category: "Home",
  },
];

const VALUE_PROPS = [
  {
    icon: Truck,
    title: "Free & Fast Delivery",
    desc: "Free shipping on millions of items. Get it as soon as tomorrow with Prime.",
    color: "#FF9900",
  },
  {
    icon: Shield,
    title: "Buyer Protection",
    desc: "Shop with confidence. Every purchase is protected by our A-to-Z Guarantee.",
    color: "#FF9900",
  },
  {
    icon: RotateCcw,
    title: "Easy Returns",
    desc: "Not satisfied? Return most items within 30 days for a full refund, no questions asked.",
    color: "#FF9900",
  },
  {
    icon: Headphones,
    title: "24/7 Customer Support",
    desc: "Our team is always here to help. Reach us by chat, phone, or email anytime.",
    color: "#FF9900",
  },
];

const TESTIMONIALS = [
  {
    id: "t1",
    name: "Sarah M.",
    location: "New York, NY",
    rating: 5,
    text: "ShopNow has completely changed how I shop. The delivery is incredibly fast and the prices are unbeatable. I ordered a laptop on Monday and it arrived Tuesday morning.",
    product: "Electronics",
    avatar: "https://mormonartist.net/images/interviews/sarah-m-eden/sarah-m-eden-01.jpg",
  },
  {
    id: "t2",
    name: "James K.",
    location: "Austin, TX",
    rating: 5,
    text: "The return process is so smooth. I had a sizing issue with a jacket and the replacement arrived before I even sent the original back. Outstanding service.",
    product: "Fashion",
    avatar: "https://www.cultclassicmag.com/_next/image?url=https%3A%2F%2Fimages.prismic.io%2Fcultclassic%2FZtsdkxoQrfVKlzDS_0025_22.jpg%3Fauto%3Dformat%2Ccompress&w=3840&q=75",
  },
  {
    id: "t3",
    name: "Priya L.",
    location: "San Francisco, CA",
    rating: 5,
    text: "I've been a Prime member for two years and it pays for itself every month. The deals are real and the selection is massive. Best shopping platform out there.",
    product: "Prime Member",
    avatar: "https://media.licdn.com/dms/image/v2/C5103AQERrtj7Jl7_Ng/profile-displayphoto-shrink_200_200/profile-displayphoto-shrink_200_200/0/1516971376224?e=2147483647&v=beta&t=fR8TxIH8oaMAK1kQPRSQkRNLoNiqVUk0VGy7sgpRWBU",
  },
];

const STATS = [
  { value: "300M+", label: "Products Available", icon: TrendingUp },
  { value: "200M+", label: "Prime Members", icon: Award },
  { value: "185+", label: "Countries Served", icon: Zap },
  { value: "4.8★", label: "Average Rating", icon: Star },
];

// ─── Sub-components ──────────────────────────────────────────────────────────

function StarRating({ rating, count }: { rating: number; count: number }) {
  const full = Math.floor(rating);
  const half = rating % 1 >= 0.5;
  return (
    <div className="flex items-center gap-1">
      <div className="flex items-center">
        {Array.from({ length: 5 }).map((_, i) => (
          <Star
            key={i}
            size={12}
            className={
              i < full
                ? "fill-[#FF9900] text-[#FF9900]"
                : i === full && half
                ? "fill-[#FF9900]/50 text-[#FF9900]"
                : "fill-gray-200 text-gray-200"
            }
          />
        ))}
      </div>
      <span className="text-xs text-[#007185] hover:text-[#C7511F] cursor-pointer">
        {(count ?? 0).toLocaleString()}
      </span>
    </div>
  );
}

function BadgePill({ badge }: { badge: string }) {
  const colors: Record<string, string> = {
    "Best Seller": "bg-[#FF9900] text-[#131921]",
    "Deal of the Day": "bg-red-600 text-white",
    New: "bg-green-600 text-white",
    Limited: "bg-purple-600 text-white",
  };
  return (
    <span
      className={`text-[10px] font-bold px-1.5 py-0.5 rounded-sm ${colors[badge] ?? "bg-gray-500 text-white"}`}
    >
      {badge}
    </span>
  );
}

function ProductCard({ product, index }: { product: (typeof DEAL_PRODUCTS)[0]; index: number }) {
  const [wishlisted, setWishlisted] = useState(false);
  const [addedToCart, setAddedToCart] = useState(false);

  function handleAddToCart() {
    setAddedToCart(true);
    setTimeout(() => setAddedToCart(false), 1500);
  }

  return (
    <motion.div
      variants={scaleIn}
      whileHover={{ y: -4, transition: { duration: 0.2 } }}
      className="bg-white rounded-xl border border-black/5 shadow-[0_1px_2px_rgba(0,0,0,0.04),0_8px_24px_-8px_rgba(0,0,0,0.10)] overflow-hidden group flex flex-col"
    >
      {/* Image */}
      <div className="relative overflow-hidden bg-gray-50 aspect-square">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          onError={(e) => {
            (e.target as HTMLImageElement).src =
              "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='200' height='200'%3E%3Crect width='200' height='200' fill='%23f3f4f6'/%3E%3Ctext x='50%25' y='50%25' dominant-baseline='middle' text-anchor='middle' fill='%239ca3af' font-size='14'%3ENo Image%3C/text%3E%3C/svg%3E";
          }}
        />
        {/* Discount badge */}
        {product.discount > 0 && (
          <div className="absolute top-2 left-2 bg-red-600 text-white text-[10px] font-bold px-1.5 py-0.5 rounded-sm">
            -{product.discount}%
          </div>
        )}
        {/* Wishlist */}
        <button
          onClick={() => setWishlisted((w) => !w)}
          className="absolute top-2 right-2 w-7 h-7 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center shadow-sm opacity-0 group-hover:opacity-100 transition-all duration-200 hover:scale-110"
          aria-label="Add to wishlist"
        >
          <Heart
            size={14}
            className={wishlisted ? "fill-red-500 text-red-500" : "text-gray-500"}
          />
        </button>
        {/* Badge */}
        {product.badge && (
          <div className="absolute bottom-2 left-2">
            <BadgePill badge={product.badge} />
          </div>
        )}
      </div>

      {/* Info */}
      <div className="p-3 flex flex-col flex-1 gap-1.5">
        <p className="text-[10px] text-gray-400 uppercase tracking-wide font-medium">
          {product.category}
        </p>
        <h3 className="text-sm font-medium text-[#0F1111] leading-snug line-clamp-2 group-hover:text-[#C7511F] transition-colors duration-150">
          {product.name}
        </h3>
        <StarRating rating={product.rating} count={product.reviewCount} />

        {/* Price */}
        <div className="flex items-baseline gap-2 mt-auto pt-1">
          <span className="text-lg font-bold text-[#0F1111]">
            ${(product.price ?? 0).toFixed(2)}
          </span>
          {product.originalPrice && (
            <span className="text-xs text-gray-400 line-through">
              ${(product.originalPrice ?? 0).toFixed(2)}
            </span>
          )}
        </div>

        {/* Prime */}
        {product.prime && (
          <div className="flex items-center gap-1">
            <span className="text-[10px] font-bold text-white bg-[#00A8E0] px-1.5 py-0.5 rounded-sm">
              prime
            </span>
            <span className="text-[10px] text-gray-500">FREE delivery</span>
          </div>
        )}

        {/* Add to cart */}
        <motion.button
          whileTap={{ scale: 0.97 }}
          onClick={handleAddToCart}
          className={`mt-2 w-full py-2 rounded-full text-sm font-semibold transition-all duration-200 ${
            addedToCart
              ? "bg-green-500 text-white"
              : "bg-[#FF9900] hover:bg-[#e88a00] text-[#131921]"
          }`}
        >
          {addedToCart ? "Added!" : "Add to Cart"}
        </motion.button>
      </div>
    </motion.div>
  );
}

// ─── Main Page ───────────────────────────────────────────────────────────────

export default function HomePage() {
  const t = useTranslations();
  const [activeSlide, setActiveSlide] = useState(0);
  const [searchQuery, setSearchQuery] = useState("");

  // Auto-advance hero slides
  useEffect(() => {
    const timer = setInterval(() => {
      setActiveSlide((s) => (s + 1) % HERO_SLIDES.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const slide = HERO_SLIDES[activeSlide];

  return (
    <main className="bg-[#EAEDED] min-h-screen">
      {/* ── HERO ─────────────────────────────────────────────────────────── */}
      <section id="hero" className="relative overflow-hidden">
        <AnimatePresence mode="wait">
          <motion.div
            key={slide.id}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.6 }}
            className={`relative bg-gradient-to-r ${slide.bg} min-h-[420px] md:min-h-[500px] flex items-center`}
          >
            {/* Background image */}
            <div className="absolute inset-0">
              <img
                src={slide.image}
                alt={slide.title}
                className="w-full h-full object-cover opacity-20"
                onError={(e) => {
                  (e.target as HTMLImageElement).style.display = "none";
                }}
              />
              <div className="absolute inset-0 bg-gradient-to-r from-[#131921]/90 via-[#131921]/60 to-transparent" />
            </div>

            <div className="relative z-10 max-w-[1500px] mx-auto px-6 md:px-10 py-16 md:py-24 w-full">
              <motion.div
                initial={{ opacity: 0, y: 32 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.1 }}
                className="max-w-xl"
              >
                <span className="inline-block text-[#FF9900] text-xs font-bold uppercase tracking-widest mb-3 bg-[#FF9900]/10 border border-[#FF9900]/30 px-3 py-1 rounded-full">
                  Limited Time Offer
                </span>
                <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-white leading-tight tracking-tight text-balance mb-4">
                  {slide.title}
                </h1>
                <p className="text-gray-300 text-lg leading-relaxed mb-8 text-pretty">
                  {slide.subtitle}
                </p>
                <div className="flex flex-wrap gap-3">
                  <Link
                    href={slide.href}
                    className="inline-flex items-center gap-2 bg-[#FF9900] hover:bg-[#e88a00] text-[#131921] font-bold px-7 py-3.5 rounded-full transition-all duration-200 shadow-[0_4px_16px_rgba(255,153,0,0.35)] hover:shadow-[0_6px_24px_rgba(255,153,0,0.5)] hover:-translate-y-0.5"
                  >
                    {slide.cta}
                    <ArrowRight size={16} />
                  </Link>
                  <Link
                    href="/products"
                    className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 text-white font-semibold px-7 py-3.5 rounded-full border border-white/20 transition-all duration-200 backdrop-blur-sm"
                  >
                    Browse All
                  </Link>
                </div>
              </motion.div>
            </div>

            {/* Slide indicators */}
            <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2 z-10">
              {HERO_SLIDES.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setActiveSlide(i)}
                  className={`h-1.5 rounded-full transition-all duration-300 ${
                    i === activeSlide ? "w-8 bg-[#FF9900]" : "w-2 bg-white/40"
                  }`}
                  aria-label={`Slide ${i + 1}`}
                />
              ))}
            </div>
          </motion.div>
        </AnimatePresence>
      </section>

      {/* ── CATEGORIES ───────────────────────────────────────────────────── */}
      <section id="categories" className="max-w-[1500px] mx-auto px-4 md:px-6 py-10">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
        >
          <motion.div variants={fadeInUp} className="flex items-center justify-between mb-6">
            <h2 className="text-xl md:text-2xl font-bold text-[#0F1111]">
              Shop by Category
            </h2>
            <Link
              href="/products"
              className="text-sm text-[#007185] hover:text-[#C7511F] hover:underline flex items-center gap-1 transition-colors"
            >
              See all <ChevronRight size={14} />
            </Link>
          </motion.div>

          <div className="grid grid-cols-4 sm:grid-cols-4 md:grid-cols-8 gap-3">
            {CATEGORIES.map((cat) => (
              <motion.div key={cat.name} variants={scaleIn}>
                <Link
                  href={cat.href}
                  className="flex flex-col items-center gap-2 group"
                >
                  <div className="w-full aspect-square rounded-xl overflow-hidden bg-white border border-black/5 shadow-[0_1px_2px_rgba(0,0,0,0.04),0_4px_12px_-4px_rgba(0,0,0,0.08)] group-hover:shadow-[0_4px_20px_-4px_rgba(0,0,0,0.15)] transition-all duration-300 group-hover:-translate-y-1">
                    <img
                      src={cat.image}
                      alt={cat.name}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                      onError={(e) => {
                        const el = e.target as HTMLImageElement;
                        el.style.display = "none";
                        const parent = el.parentElement;
                        if (parent) {
                          parent.innerHTML = `<div class="w-full h-full flex items-center justify-center text-3xl bg-gray-50">${cat.icon}</div>`;
                        }
                      }}
                    />
                  </div>
                  <span className="text-xs font-semibold text-[#0F1111] text-center leading-tight group-hover:text-[#C7511F] transition-colors duration-150">
                    {cat.name}
                  </span>
                </Link>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </section>

      {/* ── DEALS OF THE DAY ─────────────────────────────────────────────── */}
      <section id="deals" className="bg-white py-10">
        <div className="max-w-[1500px] mx-auto px-4 md:px-6">
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-60px" }}
          >
            {/* Header */}
            <motion.div
              variants={fadeInUp}
              className="flex items-center justify-between mb-6"
            >
              <div className="flex items-center gap-3">
                <h2 className="text-xl md:text-2xl font-bold text-[#0F1111]">
                  Today's Deals
                </h2>
                <div className="flex items-center gap-1.5 bg-red-50 border border-red-200 rounded-full px-3 py-1">
                  <Clock size={12} className="text-red-600" />
                  <span className="text-xs font-bold text-red-600">Ends in 12:34:56</span>
                </div>
              </div>
              <Link
                href="/products"
                className="text-sm text-[#007185] hover:text-[#C7511F] hover:underline flex items-center gap-1 transition-colors"
              >
                See all deals <ChevronRight size={14} />
              </Link>
            </motion.div>

            {/* Product grid */}
            <motion.div
              variants={staggerContainer}
              className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-4 gap-4"
            >
              {DEAL_PRODUCTS.map((product, i) => (
                <ProductCard key={product.id} product={product} index={i} />
              ))}
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* ── PRIME BANNER ─────────────────────────────────────────────────── */}
      <section className="bg-gradient-to-r from-[#00A8E0] to-[#0077B6] py-12 md:py-16">
        <div className="max-w-[1500px] mx-auto px-6 md:px-10">
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-60px" }}
            className="flex flex-col md:flex-row items-center justify-between gap-8"
          >
            <motion.div variants={slideInLeft} className="text-center md:text-left">
              <div className="flex items-center gap-2 justify-center md:justify-start mb-2">
                <span className="text-white font-extrabold text-2xl tracking-tight">
                  shop
                </span>
                <span className="bg-white text-[#00A8E0] font-extrabold text-sm px-2 py-0.5 rounded">
                  prime
                </span>
              </div>
              <h2 className="text-3xl md:text-4xl font-extrabold text-white leading-tight tracking-tight mb-3">
                Unlimited Free Delivery
              </h2>
              <p className="text-white/80 text-lg leading-relaxed max-w-lg">
                Join over 200 million Prime members. Get free same-day delivery, exclusive deals, and access to streaming — all for one low price.
              </p>
            </motion.div>

            <motion.div variants={slideInRight} className="flex flex-col items-center gap-4">
              <div className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl p-6 text-center min-w-[220px]">
                <p className="text-white/70 text-sm mb-1">Starting at just</p>
                <p className="text-white font-extrabold text-4xl">$14.99</p>
                <p className="text-white/70 text-sm">/month</p>
              </div>
              <Link
                href="/products"
                className="bg-[#FF9900] hover:bg-[#e88a00] text-[#131921] font-bold px-8 py-3.5 rounded-full transition-all duration-200 shadow-[0_4px_16px_rgba(0,0,0,0.2)] hover:-translate-y-0.5 text-sm"
              >
                Try Prime Free for 30 Days
              </Link>
              <p className="text-white/60 text-xs">Cancel anytime. No commitment.</p>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* ── VALUE PROPS ──────────────────────────────────────────────────── */}
      <section id="features" className="bg-[#EAEDED] py-12 md:py-16">
        <div className="max-w-[1500px] mx-auto px-4 md:px-6">
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-60px" }}
          >
            <motion.div variants={fadeInUp} className="text-center mb-10">
              <h2 className="text-2xl md:text-3xl font-extrabold text-[#0F1111] tracking-tight mb-3">
                Why Millions Choose ShopNow
              </h2>
              <p className="text-gray-500 text-base max-w-xl mx-auto leading-relaxed">
                We've built every part of the shopping experience around you — from the moment you browse to the day your package arrives.
              </p>
            </motion.div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {VALUE_PROPS.map((vp) => {
                const Icon = vp.icon;
                return (
                  <motion.div
                    key={vp.title}
                    variants={fadeInUp}
                    whileHover={{ y: -4, transition: { duration: 0.2 } }}
                    className="bg-white rounded-2xl p-6 border border-black/5 shadow-[0_1px_2px_rgba(0,0,0,0.04),0_8px_24px_-8px_rgba(0,0,0,0.10)] flex flex-col gap-4"
                  >
                    <div className="w-12 h-12 rounded-xl bg-[#FF9900]/10 flex items-center justify-center">
                      <Icon size={22} className="text-[#FF9900]" />
                    </div>
                    <div>
                      <h3 className="font-bold text-[#0F1111] text-base mb-1.5">
                        {vp.title}
                      </h3>
                      <p className="text-gray-500 text-sm leading-relaxed">{vp.desc}</p>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── STATS BAND ───────────────────────────────────────────────────── */}
      <section className="bg-[#131921] py-12">
        <div className="max-w-[1500px] mx-auto px-6">
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-60px" }}
            className="grid grid-cols-2 md:grid-cols-4 gap-8"
          >
            {STATS.map((stat) => {
              const Icon = stat.icon;
              return (
                <motion.div
                  key={stat.label}
                  variants={scaleIn}
                  className="flex flex-col items-center text-center gap-2"
                >
                  <Icon size={24} className="text-[#FF9900]" />
                  <span className="text-3xl md:text-4xl font-extrabold text-white tracking-tight">
                    {stat.value}
                  </span>
                  <span className="text-gray-400 text-sm">{stat.label}</span>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </section>

      {/* ── TESTIMONIALS ─────────────────────────────────────────────────── */}
      <section id="about" className="bg-white py-12 md:py-16">
        <div className="max-w-[1500px] mx-auto px-4 md:px-6">
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-60px" }}
          >
            <motion.div variants={fadeInUp} className="text-center mb-10">
              <h2 className="text-2xl md:text-3xl font-extrabold text-[#0F1111] tracking-tight mb-3">
                Loved by Shoppers Everywhere
              </h2>
              <p className="text-gray-500 text-base max-w-xl mx-auto leading-relaxed">
                Real reviews from real customers. See why ShopNow is the most trusted online marketplace.
              </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {TESTIMONIALS.map((review) => (
                <motion.div
                  key={review.id}
                  variants={fadeInUp}
                  whileHover={{ y: -4, transition: { duration: 0.2 } }}
                  className="bg-[#FAFAFA] rounded-2xl p-6 border border-black/5 shadow-[0_1px_2px_rgba(0,0,0,0.04),0_8px_24px_-8px_rgba(0,0,0,0.08)] flex flex-col gap-4"
                >
                  {/* Stars */}
                  <div className="flex gap-0.5">
                    {Array.from({ length: review.rating }).map((_, i) => (
                      <Star key={i} size={14} className="fill-[#FF9900] text-[#FF9900]" />"ShopNow has completely changed how I shop. The delivery is incredibly fast and the prices are unbeatable.</div>
                  {/* Text */}
                  <p className="text-[#0F1111] text-sm leading-relaxed flex-1">
                    "{review.text}"
                  </p>
                  {/* Author */}
                  <div className="flex items-center gap-3 pt-2 border-t border-black/5">
                    <div className="w-9 h-9 rounded-full overflow-hidden bg-gray-200 flex-shrink-0">
                      <img
                        src={review.avatar}
                        alt={review.name}
                        className="w-full h-full object-cover"
                        onError={(e) => {
                          const el = e.target as HTMLImageElement;
                          el.style.display = "none";
                          const parent = el.parentElement;
                          if (parent) {
                            parent.innerHTML = `<div class="w-full h-full flex items-center justify-center text-sm font-bold text-gray-500 bg-gray-200">${review.name.charAt(0)}</div>`;
                          }
                        }}
                      />
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-[#0F1111]">{review.name}</p>
                      <p className="text-xs text-gray-400">{review.location}</p>
                    </div>
                    <span className="ml-auto text-[10px] font-medium text-[#007185] bg-[#007185]/10 px-2 py-0.5 rounded-full">
                      {review.product}
                    </span>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── NEWSLETTER / CTA ─────────────────────────────────────────────── */}
      <section id="contact" className="bg-[#EAEDED] py-12 md:py-16">
        <div className="max-w-[1500px] mx-auto px-4 md:px-6">
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-60px" }}
            className="bg-gradient-to-br from-[#131921] to-[#1a2a3a] rounded-3xl p-8 md:p-14 flex flex-col md:flex-row items-center gap-10 shadow-[0_8px_40px_-8px_rgba(0,0,0,0.3)]"
          >
            <motion.div variants={slideInLeft} className="flex-1 text-center md:text-left">
              <span className="inline-block text-[#FF9900] text-xs font-bold uppercase tracking-widest mb-3 bg-[#FF9900]/10 border border-[#FF9900]/30 px-3 py-1 rounded-full">
                Stay in the Loop
              </span>
              <h2 className="text-2xl md:text-3xl font-extrabold text-white tracking-tight mb-3">
                Get Exclusive Deals First
              </h2>
              <p className="text-gray-400 text-base leading-relaxed max-w-md">
                Subscribe to our newsletter and be the first to know about flash sales, new arrivals, and member-only discounts.
              </p>
            </motion.div>

            <motion.div variants={slideInRight} className="w-full md:w-auto md:min-w-[380px]">
              <NewsletterForm />
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* ── RECENTLY VIEWED / TRENDING ───────────────────────────────────── */}
      <section className="bg-white py-10">
        <div className="max-w-[1500px] mx-auto px-4 md:px-6">
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-60px" }}
          >
            <motion.div variants={fadeInUp} className="flex items-center justify-between mb-6">
              <h2 className="text-xl md:text-2xl font-bold text-[#0F1111]">
                Trending Right Now
              </h2>
              <Link
                href="/products"
                className="text-sm text-[#007185] hover:text-[#C7511F] hover:underline flex items-center gap-1 transition-colors"
              >
                View all <ChevronRight size={14} />
              </Link>
            </motion.div>

            <motion.div
              variants={staggerContainer}
              className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-4 gap-4"
            >
              {DEAL_PRODUCTS.slice(0, 4).map((product, i) => (
                <ProductCard key={`trending-${product.id}`} product={product} index={i} />
              ))}
            </motion.div>
          </motion.div>
        </div>
      </section>
    </main>
  );
}

// ─── Newsletter form (isolated to keep state clean) ──────────────────────────

function NewsletterForm() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!email.includes("@")) {
      setError("Please enter a valid email address.");
      return;
    }
    setError("");
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="bg-white/10 border border-white/20 rounded-2xl p-6 text-center"
      >
        <div className="w-12 h-12 bg-green-500/20 rounded-full flex items-center justify-center mx-auto mb-3">
          <Star size={20} className="text-green-400" />
        </div>
        <p className="text-white font-bold text-lg mb-1">You're on the list!</p>
        <p className="text-gray-400 text-sm">
          Watch your inbox for exclusive deals and early access.
        </p>
      </motion.div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-3">
      <div className="flex gap-2">
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Enter your email address"
          className="flex-1 bg-white/10 border border-white/20 text-white placeholder-gray-400 rounded-full px-4 py-3 text-sm focus:outline-none focus:border-[#FF9900] focus:ring-1 focus:ring-[#FF9900] transition-all duration-200"
          required
        />
        <button
          type="submit"
          className="bg-[#FF9900] hover:bg-[#e88a00] text-[#131921] font-bold px-6 py-3 rounded-full text-sm transition-all duration-200 hover:-translate-y-0.5 shadow-[0_4px_16px_rgba(255,153,0,0.3)] flex-shrink-0"
        >
          Subscribe
        </button>
      </div>
      {error && <p className="text-red-400 text-xs px-2">{error}</p>}
      <p className="text-gray-500 text-xs px-2">
        No spam, ever. Unsubscribe with one click.
      </p>
    </form>
  );
}