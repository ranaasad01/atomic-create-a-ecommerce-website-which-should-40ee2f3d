"use client";

import { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import { motion, AnimatePresence, type Variants } from "framer-motion";
import { Search, SlidersHorizontal, Star, ChevronDown, ChevronUp, X, Check, Heart, ShoppingCart, Zap, Filter, Grid, List, ArrowUpDown, ChevronRight } from 'lucide-react';
import { fadeInUp, fadeIn, staggerContainer, scaleIn } from "@/lib/motion";
import { useTranslations } from "next-intl";

// ─── Types ────────────────────────────────────────────────────────────────────

interface SearchProduct {
  id: string;
  name: string;
  brand: string;
  price: number;
  originalPrice?: number;
  rating: number;
  reviewCount: number;
  image: string;
  category: string;
  badge?: string;
  prime: boolean;
  inStock: boolean;
  deliveryDate: string;
  features: string[];
  discount?: number;
}

// ─── Mock Data ────────────────────────────────────────────────────────────────

const SEARCH_PRODUCTS: SearchProduct[] = [
  {
    id: "sp1",
    name: "Sony WH-1000XM5 Wireless Noise Cancelling Headphones",
    brand: "Sony",
    price: 279.99,
    originalPrice: 399.99,
    rating: 4.8,
    reviewCount: 12847,
    image: "https://graphics.secondipity.com/B2C/5409336_1.jpg",
    category: "Electronics",
    badge: "Best Seller",
    prime: true,
    inStock: true,
    deliveryDate: "Tomorrow",
    features: ["30-hour battery", "Industry-leading ANC", "Multipoint connection", "Speak-to-chat"],
    discount: 30,
  },
  {
    id: "sp2",
    name: "Apple AirPods Pro (2nd Generation) with MagSafe Case",
    brand: "Apple",
    price: 189.99,
    originalPrice: 249.0,
    rating: 4.7,
    reviewCount: 8923,
    image: "https://m.media-amazon.com/images/I/61sRKTAfrhL.jpg",
    category: "Electronics",
    badge: "Deal of the Day",
    prime: true,
    inStock: true,
    deliveryDate: "Tomorrow",
    features: ["Active Noise Cancellation", "Transparency mode", "Adaptive Audio", "H2 chip"],
    discount: 24,
  },
  {
    id: "sp3",
    name: "Samsung 65-Inch QLED 4K Smart TV QN65Q80C",
    brand: "Samsung",
    price: 897.99,
    originalPrice: 1299.99,
    rating: 4.6,
    reviewCount: 5412,
    image: "https://images.samsung.com/is/image/samsung/p6pim/us/qn65qef1afxza/gallery/us-qled-qef1-548500-qn65qef1afxza-547033865?$product-details-jpg$",
    category: "Electronics",
    badge: "Limited",
    prime: true,
    inStock: true,
    deliveryDate: "In 2 days",
    features: ["Quantum HDR", "Neo Quantum Processor", "Object Tracking Sound", "Gaming Hub"],
    discount: 31,
  },
  {
    id: "sp4",
    name: "Bose QuietComfort 45 Bluetooth Wireless Headphones",
    brand: "Bose",
    price: 229.0,
    originalPrice: 329.0,
    rating: 4.5,
    reviewCount: 7231,
    image: "/images/bose-quietcomfort-headphones.jpg",
    category: "Electronics",
    prime: true,
    inStock: true,
    deliveryDate: "Tomorrow",
    features: ["24-hour battery", "Quiet & Aware modes", "High-fidelity audio", "Comfortable fit"],
    discount: 30,
  },
  {
    id: "sp5",
    name: "Logitech MX Master 3S Wireless Performance Mouse",
    brand: "Logitech",
    price: 79.99,
    originalPrice: 99.99,
    rating: 4.9,
    reviewCount: 15632,
    image: "/images/logitech-mx-master-mouse.jpg",
    category: "Electronics",
    badge: "Best Seller",
    prime: true,
    inStock: true,
    deliveryDate: "Tomorrow",
    features: ["8K DPI sensor", "MagSpeed scroll", "Multi-device", "USB-C charging"],
    discount: 20,
  },
  {
    id: "sp6",
    name: "Apple iPad Air 5th Generation 10.9-inch Wi-Fi 256GB",
    brand: "Apple",
    price: 649.0,
    originalPrice: 749.0,
    rating: 4.8,
    reviewCount: 4521,
    image: "/images/apple-ipad-air.jpg",
    category: "Electronics",
    prime: true,
    inStock: true,
    deliveryDate: "In 2 days",
    features: ["M1 chip", "10.9-inch Liquid Retina", "5G capable", "USB-C connector"],
    discount: 13,
  },
  {
    id: "sp7",
    name: "Anker 65W USB-C Charger, 3-Port Compact Fast Charger",
    brand: "Anker",
    price: 35.99,
    originalPrice: 45.99,
    rating: 4.7,
    reviewCount: 22104,
    image: "/images/anker-usb-c-charger.jpg",
    category: "Electronics",
    badge: "Best Seller",
    prime: true,
    inStock: true,
    deliveryDate: "Tomorrow",
    features: ["65W total output", "3 ports", "Compact design", "GaN technology"],
    discount: 22,
  },
  {
    id: "sp8",
    name: "Kindle Paperwhite (16 GB) Signature Edition E-Reader",
    brand: "Amazon",
    price: 139.99,
    originalPrice: 189.99,
    rating: 4.7,
    reviewCount: 9876,
    image: "https://i.ebayimg.com/images/g/9ecAAOSwQZ1j9qSH/s-l1200.jpg",
    category: "Electronics",
    badge: "New",
    prime: true,
    inStock: true,
    deliveryDate: "Tomorrow",
    features: ["6.8-inch display", "Adjustable warm light", "Waterproof", "Weeks of battery"],
    discount: 26,
  },
  {
    id: "sp9",
    name: "Samsung Galaxy Tab S9 FE 10.9-inch 128GB Wi-Fi",
    brand: "Samsung",
    price: 349.99,
    originalPrice: 449.99,
    rating: 4.4,
    reviewCount: 3214,
    image: "/images/samsung-galaxy-tab.jpg",
    category: "Electronics",
    prime: true,
    inStock: true,
    deliveryDate: "In 3 days",
    features: ["Exynos 1380", "IP68 water resistant", "S Pen included", "45W fast charging"],
    discount: 22,
  },
  {
    id: "sp10",
    name: "JBL Charge 5 Portable Waterproof Bluetooth Speaker",
    brand: "JBL",
    price: 149.95,
    originalPrice: 179.95,
    rating: 4.8,
    reviewCount: 18432,
    image: "/images/jbl-portable-bluetooth-speaker.jpg",
    category: "Electronics",
    badge: "Best Seller",
    prime: true,
    inStock: true,
    deliveryDate: "Tomorrow",
    features: ["IP67 waterproof", "20-hour playtime", "PartyBoost", "Built-in power bank"],
    discount: 17,
  },
  {
    id: "sp11",
    name: "Razer DeathAdder V3 HyperSpeed Wireless Gaming Mouse",
    brand: "Razer",
    price: 89.99,
    originalPrice: 109.99,
    rating: 4.6,
    reviewCount: 6543,
    image: "/images/razer-gaming-mouse.jpg",
    category: "Electronics",
    prime: false,
    inStock: true,
    deliveryDate: "In 4 days",
    features: ["Focus Pro 30K sensor", "90-hour battery", "HyperSpeed wireless", "Ergonomic design"],
    discount: 18,
  },
  {
    id: "sp12",
    name: "Corsair K70 RGB PRO Mechanical Gaming Keyboard",
    brand: "Corsair",
    price: 109.99,
    originalPrice: 159.99,
    rating: 4.5,
    reviewCount: 4321,
    image: "/images/corsair-mechanical-keyboard.jpg",
    category: "Electronics",
    prime: true,
    inStock: false,
    deliveryDate: "Ships in 1-2 weeks",
    features: ["Cherry MX switches", "Per-key RGB", "Aluminum frame", "USB passthrough"],
    discount: 31,
  },
];

const BRANDS = ["Sony", "Apple", "Samsung", "Bose", "Logitech", "Anker", "Amazon", "JBL", "Razer", "Corsair"];
const CATEGORIES_FILTER = ["Electronics", "Computers", "Audio", "Tablets", "Accessories", "Gaming"];
const SORT_OPTIONS = [
  { value: "featured", label: "Featured" },
  { value: "price-asc", label: "Price: Low to High" },
  { value: "price-desc", label: "Price: High to Low" },
  { value: "rating", label: "Avg. Customer Review" },
  { value: "newest", label: "Newest Arrivals" },
  { value: "discount", label: "Best Discount" },
];

// ─── Star Rating Component ────────────────────────────────────────────────────

function StarRating({ rating, size = 14 }: { rating: number; size?: number }) {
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
              fill="none"
              strokeWidth={1.5}
            />
            {(filled || partial) && (
              <span
                className="absolute inset-0 overflow-hidden"
                style={{ width: partial ? `${(rating - (star - 1)) * 100}%` : "100%" }}
              >
                <Star size={size} className="text-[#FF9900]" fill="#FF9900" strokeWidth={0} />
              </span>
            )}
          </span>
        );
      })}
    </div>
  );
}

// ─── Filter Accordion ─────────────────────────────────────────────────────────

function FilterSection({
  title,
  children,
  defaultOpen = true,
}: {
  title: string;
  children: React.ReactNode;
  defaultOpen?: boolean;
}) {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <div className="border-b border-gray-200 py-4">
      <button
        onClick={() => setOpen((v) => !v)}
        className="flex items-center justify-between w-full text-left"
      >
        <span className="font-bold text-sm text-gray-900">{title}</span>
        {open ? <ChevronUp size={16} className="text-gray-500" /> : <ChevronDown size={16} className="text-gray-500" />}
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            className="overflow-hidden"
          >
            <div className="pt-3">{children}</div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

// ─── Product Card (List View) ─────────────────────────────────────────────────

const cardVariant: Variants = {
  hidden: { opacity: 0, y: 16 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.4, ease: "easeOut" } },
};

function ProductCardList({ product, wishlist, onWishlist }: {
  product: SearchProduct;
  wishlist: Set<string>;
  onWishlist: (id: string) => void;
}) {
  const discount = product.originalPrice
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0;

  return (
    <motion.div
      variants={cardVariant}
      whileHover={{ y: -2 }}
      className="bg-white rounded-xl border border-gray-200 hover:border-[#FF9900]/40 hover:shadow-[0_4px_20px_rgba(0,0,0,0.1)] transition-all duration-300 overflow-hidden"
    >
      <div className="flex gap-4 p-4">
        {/* Image */}
        <Link href={`/products/${product.id}`} className="flex-shrink-0 relative group">
          <div className="w-40 h-40 sm:w-48 sm:h-48 rounded-lg overflow-hidden bg-gray-50 border border-gray-100">
            <img
              src={product.image}
              alt={product.name}
              className="w-full h-full object-contain p-2 group-hover:scale-105 transition-transform duration-300"
            />
          </div>
          {product.badge && (
            <span className="absolute top-2 left-2 bg-[#CC0C39] text-white text-[10px] font-bold px-2 py-0.5 rounded-sm">
              {product.badge}
            </span>
          )}
        </Link>

        {/* Info */}
        <div className="flex-1 min-w-0 flex flex-col gap-1.5">
          <Link href={`/products/${product.id}`}>
            <h3 className="text-[#0F1111] text-base font-medium leading-snug hover:text-[#C7511F] transition-colors line-clamp-2">
              {product.name}
            </h3>
          </Link>

          <p className="text-xs text-gray-500">by {product.brand}</p>

          <div className="flex items-center gap-2">
            <StarRating rating={product.rating} />
            <span className="text-[#007185] text-xs hover:text-[#C7511F] cursor-pointer">
              {(product.reviewCount ?? 0).toLocaleString("en-US")}
            </span>
          </div>

          {/* Price */}
          <div className="flex items-baseline gap-2 mt-1">
            <span className="text-2xl font-bold text-[#0F1111]">
              <span className="text-sm align-top font-medium">$</span>
              {Math.floor(product.price)}
              <span className="text-sm align-top font-medium">{(product.price % 1).toFixed(2).slice(1)}</span>
            </span>
            {product.originalPrice && (
              <span className="text-sm text-gray-500 line-through">
                ${product.originalPrice.toFixed(2)}
              </span>
            )}
            {discount > 0 && (
              <span className="text-sm text-[#CC0C39] font-medium">Save {discount}%</span>
            )}
          </div>

          {/* Prime */}
          {product.prime && (
            <div className="flex items-center gap-1">
              <span className="bg-[#00A8E1] text-white text-[10px] font-extrabold px-1.5 py-0.5 rounded-sm tracking-wide">
                prime
              </span>
              <span className="text-xs text-gray-600">
                FREE delivery <span className="font-bold text-[#0F1111]">{product.deliveryDate}</span>
              </span>
            </div>
          )}

          {/* Stock */}
          <p className={`text-sm font-medium ${product.inStock ? "text-[#007600]" : "text-[#CC0C39]"}`}>
            {product.inStock ? "In Stock" : "Currently unavailable"}
          </p>

          {/* Features */}
          <ul className="hidden sm:flex flex-col gap-0.5 mt-1">
            {(product.features ?? []).slice(0, 3).map((f, i) => (
              <li key={i} className="flex items-start gap-1.5 text-xs text-gray-600">
                <Check size={12} className="text-[#007600] mt-0.5 flex-shrink-0" />
                {f}
              </li>
            ))}
          </ul>

          {/* Actions */}
          <div className="flex items-center gap-2 mt-auto pt-2">
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.97 }}
              className="bg-[#FFD814] hover:bg-[#F7CA00] text-[#0F1111] text-sm font-medium px-4 py-1.5 rounded-full border border-[#FCD200] transition-colors duration-150 shadow-sm"
            >
              Add to Cart
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.97 }}
              className="bg-[#FFA41C] hover:bg-[#FA8900] text-[#0F1111] text-sm font-medium px-4 py-1.5 rounded-full border border-[#FF8F00] transition-colors duration-150 shadow-sm"
            >
              Buy Now
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={() => onWishlist(product.id)}
              className="p-1.5 rounded-full hover:bg-gray-100 transition-colors"
            >
              <Heart
                size={18}
                className={wishlist.has(product.id) ? "text-[#CC0C39] fill-[#CC0C39]" : "text-gray-400"}
              />
            </motion.button>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

// ─── Product Card (Grid View) ─────────────────────────────────────────────────

function ProductCardGrid({ product, wishlist, onWishlist }: {
  product: SearchProduct;
  wishlist: Set<string>;
  onWishlist: (id: string) => void;
}) {
  const discount = product.originalPrice
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0;

  return (
    <motion.div
      variants={cardVariant}
      whileHover={{ y: -3 }}
      className="bg-white rounded-xl border border-gray-200 hover:border-[#FF9900]/40 hover:shadow-[0_4px_20px_rgba(0,0,0,0.1)] transition-all duration-300 overflow-hidden flex flex-col"
    >
      {/* Image */}
      <Link href={`/products/${product.id}`} className="relative group block">
        <div className="aspect-square bg-gray-50 overflow-hidden">
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-contain p-4 group-hover:scale-105 transition-transform duration-300"
          />
        </div>
        {product.badge && (
          <span className="absolute top-2 left-2 bg-[#CC0C39] text-white text-[10px] font-bold px-2 py-0.5 rounded-sm">
            {product.badge}
          </span>
        )}
        {discount > 0 && (
          <span className="absolute top-2 right-2 bg-[#CC0C39] text-white text-xs font-bold px-1.5 py-0.5 rounded-sm">
            -{discount}%
          </span>
        )}
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={(e) => { e.preventDefault(); onWishlist(product.id); }}
          className="absolute bottom-2 right-2 p-1.5 bg-white rounded-full shadow-md hover:shadow-lg transition-shadow"
        >
          <Heart
            size={16}
            className={wishlist.has(product.id) ? "text-[#CC0C39] fill-[#CC0C39]" : "text-gray-400"}
          />
        </motion.button>
      </Link>

      {/* Info */}
      <div className="p-3 flex flex-col gap-1.5 flex-1">
        <Link href={`/products/${product.id}`}>
          <h3 className="text-[#0F1111] text-sm font-medium leading-snug hover:text-[#C7511F] transition-colors line-clamp-2">
            {product.name}
          </h3>
        </Link>

        <div className="flex items-center gap-1.5">
          <StarRating rating={product.rating} size={12} />
          <span className="text-[#007185] text-xs">
            {(product.reviewCount ?? 0).toLocaleString("en-US")}
          </span>
        </div>

        <div className="flex items-baseline gap-1.5 mt-auto">
          <span className="text-lg font-bold text-[#0F1111]">
            <span className="text-xs align-top font-medium">$</span>
            {Math.floor(product.price)}
            <span className="text-xs align-top font-medium">{(product.price % 1).toFixed(2).slice(1)}</span>
          </span>
          {product.originalPrice && (
            <span className="text-xs text-gray-500 line-through">
              ${product.originalPrice.toFixed(2)}
            </span>
          )}
        </div>

        {product.prime && (
          <div className="flex items-center gap-1">
            <span className="bg-[#00A8E1] text-white text-[9px] font-extrabold px-1 py-0.5 rounded-sm tracking-wide">
              prime
            </span>
            <span className="text-[10px] text-gray-500">FREE delivery</span>
          </div>
        )}

        <p className={`text-xs font-medium ${product.inStock ? "text-[#007600]" : "text-[#CC0C39]"}`}>
          {product.inStock ? "In Stock" : "Unavailable"}
        </p>

        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.97 }}
          className="w-full mt-1 bg-[#FFD814] hover:bg-[#F7CA00] text-[#0F1111] text-xs font-medium py-1.5 rounded-full border border-[#FCD200] transition-colors duration-150"
        >
          Add to Cart
        </motion.button>
      </div>
    </motion.div>
  );
}

// ─── Main Page ────────────────────────────────────────────────────────────────

export default function ProductListingSearchResultsPage() {
  const t = useTranslations();

  const [searchQuery, setSearchQuery] = useState("wireless headphones");
  const [sortBy, setSortBy] = useState("featured");
  const [viewMode, setViewMode] = useState<"list" | "grid">("list");
  const [selectedBrands, setSelectedBrands] = useState<Set<string>>(new Set());
  const [selectedCategories, setSelectedCategories] = useState<Set<string>>(new Set());
  const [priceMin, setPriceMin] = useState("");
  const [priceMax, setPriceMax] = useState("");
  const [minRating, setMinRating] = useState(0);
  const [primeOnly, setPrimeOnly] = useState(false);
  const [inStockOnly, setInStockOnly] = useState(false);
  const [wishlist, setWishlist] = useState<Set<string>>(new Set());
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [page, setPage] = useState(1);
  const ITEMS_PER_PAGE = 8;

  const toggleBrand = useCallback((brand: string) => {
    setSelectedBrands((prev) => {
      const next = new Set(prev);
      if (next.has(brand)) next.delete(brand);
      else next.add(brand);
      return next;
    });
    setPage(1);
  }, []);

  const toggleCategory = useCallback((cat: string) => {
    setSelectedCategories((prev) => {
      const next = new Set(prev);
      if (next.has(cat)) next.delete(cat);
      else next.add(cat);
      return next;
    });
    setPage(1);
  }, []);

  const toggleWishlist = useCallback((id: string) => {
    setWishlist((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }, []);

  const clearFilters = useCallback(() => {
    setSelectedBrands(new Set());
    setSelectedCategories(new Set());
    setPriceMin("");
    setPriceMax("");
    setMinRating(0);
    setPrimeOnly(false);
    setInStockOnly(false);
    setPage(1);
  }, []);

  const filteredProducts = SEARCH_PRODUCTS.filter((p) => {
    if (selectedBrands.size > 0 && !selectedBrands.has(p.brand)) return false;
    if (selectedCategories.size > 0 && !selectedCategories.has(p.category)) return false;
    if (priceMin !== "" && p.price < parseFloat(priceMin)) return false;
    if (priceMax !== "" && p.price > parseFloat(priceMax)) return false;
    if (minRating > 0 && p.rating < minRating) return false;
    if (primeOnly && !p.prime) return false;
    if (inStockOnly && !p.inStock) return false;
    return true;
  });

  const sortedProducts = [...filteredProducts].sort((a, b) => {
    switch (sortBy) {
      case "price-asc": return a.price - b.price;
      case "price-desc": return b.price - a.price;
      case "rating": return b.rating - a.rating;
      case "discount":
        return ((b.originalPrice ?? b.price) - b.price) / (b.originalPrice ?? b.price) -
               ((a.originalPrice ?? a.price) - a.price) / (a.originalPrice ?? a.price);
      case "newest": return parseInt(b.id.slice(2)) - parseInt(a.id.slice(2));
      default: return 0;
    }
  });

  const totalPages = Math.ceil(sortedProducts.length / ITEMS_PER_PAGE);
  const paginatedProducts = sortedProducts.slice((page - 1) * ITEMS_PER_PAGE, page * ITEMS_PER_PAGE);

  const activeFilterCount =
    selectedBrands.size +
    selectedCategories.size +
    (priceMin !== "" || priceMax !== "" ? 1 : 0) +
    (minRating > 0 ? 1 : 0) +
    (primeOnly ? 1 : 0) +
    (inStockOnly ? 1 : 0);

  // ─── Sidebar ───────────────────────────────────────────────────────────────

  const SidebarContent = () => (
    <div className="space-y-0">
      {/* Price Range */}
      <FilterSection title="Price">
        <div className="flex items-center gap-2">
          <input
            type="number"
            placeholder="Min"
            value={priceMin}
            onChange={(e) => { setPriceMin(e.target.value); setPage(1); }}
            className="w-full border border-gray-300 rounded px-2 py-1.5 text-sm focus:outline-none focus:border-[#FF9900] focus:ring-1 focus:ring-[#FF9900]"
          />
          <span className="text-gray-400 text-sm">to</span>
          <input
            type="number"
            placeholder="Max"
            value={priceMax}
            onChange={(e) => { setPriceMax(e.target.value); setPage(1); }}
            className="w-full border border-gray-300 rounded px-2 py-1.5 text-sm focus:outline-none focus:border-[#FF9900] focus:ring-1 focus:ring-[#FF9900]"
          />
        </div>
        <div className="flex flex-wrap gap-1.5 mt-2">
          {[["Under $50", "", "50"], ["$50-$100", "50", "100"], ["$100-$300", "100", "300"], ["Over $300", "300", ""]].map(([label, min, max]) => (
            <button
              key={label}
              onClick={() => { setPriceMin(min); setPriceMax(max); setPage(1); }}
              className="text-xs px-2 py-1 rounded border border-gray-300 hover:border-[#FF9900] hover:text-[#C7511F] transition-colors"
            >
              {label}
            </button>
          ))}
        </div>
      </FilterSection>

      {/* Avg. Customer Review */}
      <FilterSection title="Avg. Customer Review">
        <div className="space-y-1.5">
          {[4, 3, 2, 1].map((stars) => (
            <button
              key={stars}
              onClick={() => { setMinRating(minRating === stars ? 0 : stars); setPage(1); }}
              className={`flex items-center gap-2 w-full px-2 py-1 rounded transition-colors ${minRating === stars ? "bg-[#FFF3E0]" : "hover:bg-gray-50"}`}
            >
              <StarRating rating={stars} size={13} />
              <span className="text-xs text-[#007185] hover:text-[#C7511F]">& Up</span>
              {minRating === stars && <Check size={12} className="ml-auto text-[#FF9900]" />}
            </button>
          ))}
        </div>
      </FilterSection>

      {/* Brand */}
      <FilterSection title="Brand">
        <div className="space-y-1.5 max-h-48 overflow-y-auto pr-1">
          {BRANDS.map((brand) => (
            <label key={brand} className="flex items-center gap-2 cursor-pointer group">
              <div
                onClick={() => toggleBrand(brand)}
                className={`w-4 h-4 rounded border flex items-center justify-center flex-shrink-0 transition-colors ${
                  selectedBrands.has(brand)
                    ? "bg-[#FF9900] border-[#FF9900]"
                    : "border-gray-400 group-hover:border-[#FF9900]"
                }`}
              >
                {selectedBrands.has(brand) && <Check size={10} className="text-white" strokeWidth={3} />}
              </div>
              <span
                onClick={() => toggleBrand(brand)}
                className="text-sm text-[#007185] hover:text-[#C7511F] cursor-pointer"
              >
                {brand}
              </span>
            </label>
          ))}
        </div>
      </FilterSection>

      {/* Category */}
      <FilterSection title="Category">
        <div className="space-y-1.5">
          {CATEGORIES_FILTER.map((cat) => (
            <label key={cat} className="flex items-center gap-2 cursor-pointer group">
              <div
                onClick={() => toggleCategory(cat)}
                className={`w-4 h-4 rounded border flex items-center justify-center flex-shrink-0 transition-colors ${
                  selectedCategories.has(cat)
                    ? "bg-[#FF9900] border-[#FF9900]"
                    : "border-gray-400 group-hover:border-[#FF9900]"
                }`}
              >
                {selectedCategories.has(cat) && <Check size={10} className="text-white" strokeWidth={3} />}
              </div>
              <span
                onClick={() => toggleCategory(cat)}
                className="text-sm text-[#007185] hover:text-[#C7511F] cursor-pointer"
              >
                {cat}
              </span>
            </label>
          ))}
        </div>
      </FilterSection>

      {/* Prime & Stock */}
      <FilterSection title="Availability">
        <div className="space-y-2">
          <label className="flex items-center gap-2 cursor-pointer group">
            <div
              onClick={() => { setPrimeOnly(!primeOnly); setPage(1); }}
              className={`w-4 h-4 rounded border flex items-center justify-center flex-shrink-0 transition-colors ${
                primeOnly ? "bg-[#FF9900] border-[#FF9900]" : "border-gray-400 group-hover:border-[#FF9900]"
              }`}
            >
              {primeOnly && <Check size={10} className="text-white" strokeWidth={3} />}
            </div>
            <span onClick={() => { setPrimeOnly(!primeOnly); setPage(1); }} className="text-sm text-[#007185] hover:text-[#C7511F] cursor-pointer flex items-center gap-1">
              <span className="bg-[#00A8E1] text-white text-[9px] font-extrabold px-1 py-0.5 rounded-sm">prime</span>
              Eligible
            </span>
          </label>
          <label className="flex items-center gap-2 cursor-pointer group">
            <div
              onClick={() => { setInStockOnly(!inStockOnly); setPage(1); }}
              className={`w-4 h-4 rounded border flex items-center justify-center flex-shrink-0 transition-colors ${
                inStockOnly ? "bg-[#FF9900] border-[#FF9900]" : "border-gray-400 group-hover:border-[#FF9900]"
              }`}
            >
              {inStockOnly && <Check size={10} className="text-white" strokeWidth={3} />}
            </div>
            <span onClick={() => { setInStockOnly(!inStockOnly); setPage(1); }} className="text-sm text-[#007185] hover:text-[#C7511F] cursor-pointer">
              In Stock Only
            </span>
          </label>
        </div>
      </FilterSection>
    </div>
  );

  return (
    <div className="min-h-screen bg-[#EAEDED]">
      {/* Search Header */}
      <motion.div
        variants={fadeIn}
        initial="hidden"
        animate="visible"
        className="bg-white border-b border-gray-200 px-4 py-3"
      >
        <div className="max-w-[1500px] mx-auto">
          {/* Breadcrumb */}
          <nav className="flex items-center gap-1 text-xs text-gray-500 mb-2">
            <Link href="/" className="hover:text-[#C7511F] hover:underline">Home</Link>
            <ChevronRight size={12} />
            <Link href="/products" className="hover:text-[#C7511F] hover:underline">Electronics</Link>
            <ChevronRight size={12} />
            <span className="text-gray-700">Search Results</span>
          </nav>

          {/* Search bar */}
          <div className="flex gap-2 max-w-2xl">
            <div className="flex-1 relative">
              <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-9 pr-4 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:border-[#FF9900] focus:ring-2 focus:ring-[#FF9900]/20"
                placeholder="Search products..."
              />
            </div>
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.97 }}
              className="bg-[#FF9900] hover:bg-[#FA8900] text-[#0F1111] font-medium px-5 py-2 rounded-lg text-sm transition-colors"
            >
              Search
            </motion.button>
          </div>
        </div>
      </motion.div>

      <div className="max-w-[1500px] mx-auto px-4 py-4">
        {/* Results header */}
        <motion.div
          variants={fadeInUp}
          initial="hidden"
          animate="visible"
          className="mb-4"
        >
          <h1 className="text-xl font-medium text-[#0F1111]">
            {sortedProducts.length > 0 ? (
              <>
                <span className="text-gray-500 text-base">1-{Math.min(ITEMS_PER_PAGE, paginatedProducts.length)} of </span>
                <span className="font-bold">{sortedProducts.length.toLocaleString("en-US")}</span>
                <span className="text-gray-500 text-base"> results for </span>
                <span className="text-[#C7511F]">&ldquo;{searchQuery}&rdquo;</span>
              </>
            ) : (
              <>No results for <span className="text-[#C7511F]">&ldquo;{searchQuery}&rdquo;</span></>
            )}
          </h1>
        </motion.div>

        <div className="flex gap-4">
          {/* Sidebar — Desktop */}
          <motion.aside
            variants={slideInLeft}
            initial="hidden"
            animate="visible"
            className="hidden lg:block w-60 flex-shrink-0"
          >
            <div className="bg-white rounded-xl border border-gray-200 p-4 sticky top-20">
              <div className="flex items-center justify-between mb-2">
                <h2 className="font-bold text-base text-[#0F1111]">Filters</h2>
                {activeFilterCount > 0 && (
                  <button
                    onClick={clearFilters}
                    className="text-xs text-[#007185] hover:text-[#C7511F] hover:underline flex items-center gap-1"
                  >
                    <X size={12} /> Clear all ({activeFilterCount})
                  </button>
                )}
              </div>
              <SidebarContent />
            </div>
          </motion.aside>

          {/* Main Content */}
          <div className="flex-1 min-w-0">
            {/* Toolbar */}
            <motion.div
              variants={fadeIn}
              initial="hidden"
              animate="visible"
              className="bg-white rounded-xl border border-gray-200 px-4 py-2.5 mb-4 flex items-center justify-between gap-3 flex-wrap"
            >
              <div className="flex items-center gap-2">
                {/* Mobile filter toggle */}
                <button
                  onClick={() => setSidebarOpen(true)}
                  className="lg:hidden flex items-center gap-1.5 text-sm font-medium text-[#0F1111] border border-gray-300 rounded-lg px-3 py-1.5 hover:border-[#FF9900] transition-colors"
                >
                  <Filter size={14} />
                  Filters
                  {activeFilterCount > 0 && (
                    <span className="bg-[#FF9900] text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
                      {activeFilterCount}
                    </span>
                  )}
                </button>

                {/* Active filter chips */}
                <div className="flex flex-wrap gap-1.5">
                  {Array.from(selectedBrands).map((b) => (
                    <span key={b} className="flex items-center gap-1 bg-[#FFF3E0] border border-[#FF9900]/30 text-[#C7511F] text-xs px-2 py-0.5 rounded-full">
                      {b}
                      <button onClick={() => toggleBrand(b)}><X size={10} /></button>
                    </span>
                  ))}
                  {Array.from(selectedCategories).map((c) => (
                    <span key={c} className="flex items-center gap-1 bg-[#FFF3E0] border border-[#FF9900]/30 text-[#C7511F] text-xs px-2 py-0.5 rounded-full">
                      {c}
                      <button onClick={() => toggleCategory(c)}><X size={10} /></button>
                    </span>
                  ))}
                  {primeOnly && (
                    <span className="flex items-center gap-1 bg-[#E8F4FD] border border-[#00A8E1]/30 text-[#007185] text-xs px-2 py-0.5 rounded-full">
                      Prime
                      <button onClick={() => setPrimeOnly(false)}><X size={10} /></button>
                    </span>
                  )}
                </div>
              </div>

              <div className="flex items-center gap-3 ml-auto">
                {/* Sort */}
                <div className="flex items-center gap-1.5">
                  <ArrowUpDown size={14} className="text-gray-500" />
                  <select
                    value={sortBy}
                    onChange={(e) => { setSortBy(e.target.value); setPage(1); }}
                    className="text-sm border border-gray-300 rounded-lg px-2 py-1.5 focus:outline-none focus:border-[#FF9900] bg-white"
                  >
                    {SORT_OPTIONS.map((opt) => (
                      <option key={opt.value} value={opt.value}>{opt.label}</option>
                    ))}
                  </select>
                </div>

                {/* View toggle */}
                <div className="flex items-center border border-gray-300 rounded-lg overflow-hidden">
                  <button
                    onClick={() => setViewMode("list")}
                    className={`p-1.5 transition-colors ${viewMode === "list" ? "bg-[#FF9900] text-white" : "hover:bg-gray-100 text-gray-500"}`}
                  >
                    <List size={16} />
                  </button>
                  <button
                    onClick={() => setViewMode("grid")}
                    className={`p-1.5 transition-colors ${viewMode === "grid" ? "bg-[#FF9900] text-white" : "hover:bg-gray-100 text-gray-500"}`}
                  >
                    <Grid size={16} />
                  </button>
                </div>
              </div>
            </motion.div>

            {/* Sponsored / Deal Banner */}
            <motion.div
              variants={fadeInUp}
              initial="hidden"
              animate="visible"
              className="bg-gradient-to-r from-[#232F3E] to-[#37475A] rounded-xl p-4 mb-4 flex items-center justify-between gap-4"
            >
              <div className="flex items-center gap-3">
                <div className="bg-[#FF9900] rounded-lg p-2">
                  <Zap size={20} className="text-white" />
                </div>
                <div>
                  <p className="text-white font-bold text-sm">Lightning Deals on Electronics</p>
                  <p className="text-gray-300 text-xs">Up to 40% off on top brands. Limited time offer.</p>
                </div>
              </div>
              <Link
                href="/products"
                className="flex-shrink-0 bg-[#FF9900] hover:bg-[#FA8900] text-[#0F1111] text-xs font-bold px-4 py-2 rounded-full transition-colors"
              >
                Shop Now
              </Link>
            </motion.div>

            {/* Product List */}
            {paginatedProducts.length === 0 ? (
              <motion.div
                variants={scaleIn}
                initial="hidden"
                animate="visible"
                className="bg-white rounded-xl border border-gray-200 p-12 text-center"
              >
                <Search size={48} className="text-gray-300 mx-auto mb-4" />
                <h2 className="text-xl font-bold text-[#0F1111] mb-2">No results found</h2>
                <p className="text-gray-500 text-sm mb-4">
                  Try adjusting your filters or search for something different.
                </p>
                <button
                  onClick={clearFilters}
                  className="bg-[#FFD814] hover:bg-[#F7CA00] text-[#0F1111] font-medium px-6 py-2 rounded-full border border-[#FCD200] transition-colors"
                >
                  Clear All Filters
                </button>
              </motion.div>
            ) : (
              <motion.div
                key={`${viewMode}-${page}-${sortBy}`}
                variants={staggerContainer}
                initial="hidden"
                animate="visible"
                className={
                  viewMode === "grid"
                    ? "grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-4 gap-3"
                    : "flex flex-col gap-3"
                }
              >
                {paginatedProducts.map((product) =>
                  viewMode === "list" ? (
                    <ProductCardList
                      key={product.id}
                      product={product}
                      wishlist={wishlist}
                      onWishlist={toggleWishlist}
                    />
                  ) : (
                    <ProductCardGrid
                      key={product.id}
                      product={product}
                      wishlist={wishlist}
                      onWishlist={toggleWishlist}
                    />
                  )
                )}
              </motion.div>
            )}

            {/* Pagination */}
            {totalPages > 1 && (
              <motion.div
                variants={fadeInUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                className="mt-6 flex items-center justify-center gap-1"
              >
                <button
                  onClick={() => setPage((p) => Math.max(1, p - 1))}
                  disabled={page === 1}
                  className="px-3 py-1.5 rounded border border-gray-300 text-sm hover:border-[#FF9900] disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
                >
                  Previous
                </button>
                {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
                  <button
                    key={p}
                    onClick={() => setPage(p)}
                    className={`w-9 h-9 rounded border text-sm font-medium transition-colors ${
                      page === p
                        ? "bg-[#FF9900] border-[#FF9900] text-[#0F1111]"
                        : "border-gray-300 hover:border-[#FF9900] text-[#0F1111]"
                    }`}
                  >
                    {p}
                  </button>
                ))}
                <button
                  onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                  disabled={page === totalPages}
                  className="px-3 py-1.5 rounded border border-gray-300 text-sm hover:border-[#FF9900] disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
                >
                  Next
                </button>
              </motion.div>
            )}
          </div>
        </div>
      </div>

      {/* Mobile Sidebar Drawer */}
      <AnimatePresence>
        {sidebarOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSidebarOpen(false)}
              className="fixed inset-0 bg-black/50 z-40 lg:hidden"
            />
            <motion.div
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ type: "spring", damping: 30, stiffness: 300 }}
              className="fixed left-0 top-0 bottom-0 w-72 bg-white z-50 overflow-y-auto lg:hidden shadow-2xl"
            >
              <div className="flex items-center justify-between p-4 border-b border-gray-200">
                <h2 className="font-bold text-base text-[#0F1111]">Filters</h2>
                <div className="flex items-center gap-2">
                  {activeFilterCount > 0 && (
                    <button
                      onClick={clearFilters}
                      className="text-xs text-[#007185] hover:text-[#C7511F] hover:underline"
                    >
                      Clear all
                    </button>
                  )}
                  <button
                    onClick={() => setSidebarOpen(false)}
                    className="p-1 rounded hover:bg-gray-100 transition-colors"
                  >
                    <X size={18} className="text-gray-600" />
                  </button>
                </div>
              </div>
              <div className="p-4">
                <SidebarContent />
              </div>
              <div className="p-4 border-t border-gray-200">
                <button
                  onClick={() => setSidebarOpen(false)}
                  className="w-full bg-[#FFD814] hover:bg-[#F7CA00] text-[#0F1111] font-medium py-2.5 rounded-full border border-[#FCD200] transition-colors"
                >
                  See {sortedProducts.length} Results
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}

// ─── Missing import fix ───────────────────────────────────────────────────────

const slideInLeft: Variants = {
  hidden: { opacity: 0, x: -24 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.5, ease: "easeOut" } },
};