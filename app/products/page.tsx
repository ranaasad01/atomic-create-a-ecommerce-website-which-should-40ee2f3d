"use client";

import { useState, useMemo, useCallback } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Star, StarHalf, ShoppingCart, ChevronDown, ChevronUp, SlidersHorizontal, X, Check, Zap } from 'lucide-react';
import { MOCK_PRODUCTS, CATEGORIES, type Product } from "@/lib/data";
import { fadeInUp, fadeIn, staggerContainer, scaleIn } from "@/lib/motion";
import { useTranslations } from "next-intl";

// ─── Types ────────────────────────────────────────────────────────────────────

type SortOption = "best-match" | "price-low" | "price-high" | "avg-review" | "newest";

interface Filters {
  categories: string[];
  brands: string[];
  minPrice: number;
  maxPrice: number;
  minRating: number;
  prime: boolean;
  inStock: boolean;
}

// ─── Helpers ──────────────────────────────────────────────────────────────────

function StarRating({ rating, size = 14 }: { rating: number; size?: number }) {
  const stars = [];
  const full = Math.floor(rating);
  const half = rating % 1 >= 0.5;
  for (let i = 0; i < 5; i++) {
    if (i < full) {
      stars.push(
        <Star key={i} size={size} className="fill-[#FF9900] text-[#FF9900]" />
      );
    } else if (i === full && half) {
      stars.push(
        <StarHalf key={i} size={size} className="fill-[#FF9900] text-[#FF9900]" />
      );
    } else {
      stars.push(
        <Star key={i} size={size} className="fill-gray-200 text-gray-200" />
      );
    }
  }
  return <div className="flex items-center gap-0.5">{stars}</div>;
}

function formatPrice(n: number): string {
  return (n ?? 0).toLocaleString("en-US", { style: "currency", currency: "USD" });
}

function discountPct(original: number, current: number): number {
  if (!original || original <= current) return 0;
  return Math.round(((original - current) / original) * 100);
}

// ─── Product Card ─────────────────────────────────────────────────────────────

function ProductCard({ product, onAddToCart }: { product: Product; onAddToCart: (id: string) => void }) {
  const [added, setAdded] = useState(false);

  function handleAdd() {
    setAdded(true);
    onAddToCart(product.id);
    setTimeout(() => setAdded(false), 1800);
  }

  const pct = discountPct(product.originalPrice ?? 0, product.price);

  return (
    <motion.div
      variants={fadeInUp}
      whileHover={{ y: -3, boxShadow: "0 8px 32px -8px rgba(0,0,0,0.18)" }}
      transition={{ duration: 0.25 }}
      className="bg-white rounded-xl border border-black/5 shadow-[0_1px_3px_rgba(0,0,0,0.06),0_4px_16px_-4px_rgba(0,0,0,0.08)] overflow-hidden flex flex-col group"
    >
      {/* Image */}
      <Link href={`/products/${product.id}`} className="relative block bg-[#F8F8F8] overflow-hidden">
        <div className="aspect-square relative">
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-contain p-4 group-hover:scale-105 transition-transform duration-400"
            onError={(e) => {
              (e.target as HTMLImageElement).src = "/images/product-placeholder.jpg";
            }}
          />
        </div>
        {/* Badges */}
        <div className="absolute top-2 left-2 flex flex-col gap-1">
          {product.badge && (
            <span
              className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                product.badge === "Best Seller"
                  ? "bg-[#FF9900] text-white"
                  : product.badge === "Deal of the Day"
                  ? "bg-red-500 text-white"
                  : product.badge === "New"
                  ? "bg-green-500 text-white"
                  : "bg-purple-500 text-white"
              }`}
            >
              {product.badge}
            </span>
          )}
          {pct > 0 && (
            <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-red-100 text-red-600">
              -{pct}%
            </span>
          )}
        </div>
        {!product.inStock && (
          <div className="absolute inset-0 bg-white/60 flex items-center justify-center">
            <span className="text-xs font-semibold text-gray-500 bg-white px-3 py-1 rounded-full border border-gray-200">
              Out of Stock
            </span>
          </div>
        )}
      </Link>

      {/* Info */}
      <div className="flex flex-col flex-1 p-3 gap-1.5">
        <p className="text-[11px] text-[#007185] font-medium">{product.brand}</p>
        <Link href={`/products/${product.id}`}>
          <h3 className="text-sm text-[#0F1111] font-medium leading-snug line-clamp-2 hover:text-[#C7511F] transition-colors">
            {product.name}
          </h3>
        </Link>

        {/* Stars */}
        <div className="flex items-center gap-1.5 mt-0.5">
          <StarRating rating={product.rating} size={13} />
          <span className="text-xs text-[#007185] hover:text-[#C7511F] cursor-pointer">
            {(product.reviewCount ?? 0).toLocaleString("en-US")}
          </span>
        </div>

        {/* Price */}
        <div className="mt-auto pt-1">
          <div className="flex items-baseline gap-1.5 flex-wrap">
            <span className="text-lg font-bold text-[#0F1111]">
              {formatPrice(product.price)}
            </span>
            {(product.originalPrice ?? 0) > product.price && (
              <span className="text-xs text-gray-400 line-through">
                {formatPrice(product.originalPrice ?? 0)}
              </span>
            )}
          </div>

          {/* Prime */}
          {product.prime && (
            <div className="flex items-center gap-1 mt-0.5">
              <Zap size={11} className="text-[#00A8E1] fill-[#00A8E1]" />
              <span className="text-[11px] font-bold text-[#00A8E1]">prime</span>
              <span className="text-[11px] text-gray-500">FREE Delivery</span>
            </div>
          )}
        </div>

        {/* Add to Cart */}
        <motion.button
          whileTap={{ scale: 0.97 }}
          onClick={handleAdd}
          disabled={!product.inStock}
          className={`mt-2 w-full py-1.5 rounded-full text-sm font-semibold transition-all duration-200 flex items-center justify-center gap-1.5 ${
            added
              ? "bg-green-500 text-white"
              : product.inStock
              ? "bg-[#FFD814] hover:bg-[#F7CA00] text-[#0F1111] shadow-[0_1px_3px_rgba(0,0,0,0.15)]"
              : "bg-gray-100 text-gray-400 cursor-not-allowed"
          }`}
        >
          {added ? (
            <>
              <Check size={14} />
              Added
            </>
          ) : (
            <>
              <ShoppingCart size={14} />
              Add to Cart
            </>
          )}
        </motion.button>
      </div>
    </motion.div>
  );
}

// ─── Filter Sidebar ───────────────────────────────────────────────────────────

interface SidebarProps {
  filters: Filters;
  onChange: (f: Filters) => void;
  allBrands: string[];
}

function FilterSection({ title, children, defaultOpen = true }: { title: string; children: React.ReactNode; defaultOpen?: boolean }) {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <div className="border-b border-gray-100 pb-4 mb-4 last:border-0 last:mb-0">
      <button
        onClick={() => setOpen((v) => !v)}
        className="flex items-center justify-between w-full text-sm font-bold text-[#0F1111] mb-2 hover:text-[#C7511F] transition-colors"
      >
        {title}
        {open ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
      </button>
      {open && <div>{children}</div>}
    </div>
  );
}

function FilterSidebar({ filters, onChange, allBrands }: SidebarProps) {
  function toggleCategory(cat: string) {
    const next = filters.categories.includes(cat)
      ? filters.categories.filter((c) => c !== cat)
      : [...filters.categories, cat];
    onChange({ ...filters, categories: next });
  }

  function toggleBrand(brand: string) {
    const next = filters.brands.includes(brand)
      ? filters.brands.filter((b) => b !== brand)
      : [...filters.brands, brand];
    onChange({ ...filters, brands: next });
  }

  const ratingOptions = [4, 3, 2, 1];

  return (
    <aside className="w-full">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-base font-bold text-[#0F1111]">Filters</h2>
        <button
          onClick={() =>
            onChange({
              categories: [],
              brands: [],
              minPrice: 0,
              maxPrice: 2000,
              minRating: 0,
              prime: false,
              inStock: false,
            })
          }
          className="text-xs text-[#007185] hover:text-[#C7511F] hover:underline transition-colors"
        >
          Clear all
        </button>
      </div>

      {/* Category */}
      <FilterSection title="Department">
        <ul className="space-y-1.5">
          {CATEGORIES.map((cat) => (
            <li key={cat.name}>
              <label className="flex items-center gap-2 cursor-pointer group">
                <input
                  type="checkbox"
                  checked={filters.categories.includes(cat.name.toLowerCase())}
                  onChange={() => toggleCategory(cat.name.toLowerCase())}
                  className="w-3.5 h-3.5 accent-[#FF9900] cursor-pointer"
                />
                <span className="text-sm text-[#0F1111] group-hover:text-[#C7511F] transition-colors">
                  {cat.icon} {cat.name}
                </span>
              </label>
            </li>
          ))}
        </ul>
      </FilterSection>

      {/* Price Range */}
      <FilterSection title="Price Range">
        <div className="space-y-3">
          <div className="flex items-center gap-2">
            <div className="flex-1">
              <label className="text-[10px] text-gray-500 mb-1 block">Min ($)</label>
              <input
                type="number"
                min={0}
                max={filters.maxPrice}
                value={filters.minPrice}
                onChange={(e) =>
                  onChange({ ...filters, minPrice: Math.max(0, Number(e.target.value) ?? 0) })
                }
                className="w-full border border-gray-200 rounded-md px-2 py-1 text-sm text-[#0F1111] focus:outline-none focus:ring-1 focus:ring-[#FF9900]"
              />
            </div>
            <span className="text-gray-400 mt-4">–</span>
            <div className="flex-1">
              <label className="text-[10px] text-gray-500 mb-1 block">Max ($)</label>
              <input
                type="number"
                min={filters.minPrice}
                max={5000}
                value={filters.maxPrice}
                onChange={(e) =>
                  onChange({ ...filters, maxPrice: Math.max(filters.minPrice, Number(e.target.value) ?? 2000) })
                }
                className="w-full border border-gray-200 rounded-md px-2 py-1 text-sm text-[#0F1111] focus:outline-none focus:ring-1 focus:ring-[#FF9900]"
              />
            </div>
          </div>
          <input
            type="range"
            min={0}
            max={2000}
            step={10}
            value={filters.maxPrice}
            onChange={(e) => onChange({ ...filters, maxPrice: Number(e.target.value) })}
            className="w-full accent-[#FF9900]"
          />
          <div className="flex justify-between text-xs text-gray-400">
            <span>$0</span>
            <span className="font-semibold text-[#0F1111]">Up to {formatPrice(filters.maxPrice)}</span>
          </div>
        </div>
      </FilterSection>

      {/* Star Rating */}
      <FilterSection title="Avg. Customer Review">
        <ul className="space-y-2">
          {ratingOptions.map((r) => (
            <li key={r}>
              <label className="flex items-center gap-2 cursor-pointer group">
                <input
                  type="radio"
                  name="minRating"
                  checked={filters.minRating === r}
                  onChange={() => onChange({ ...filters, minRating: r })}
                  className="w-3.5 h-3.5 accent-[#FF9900] cursor-pointer"
                />
                <div className="flex items-center gap-1">
                  <StarRating rating={r} size={12} />
                  <span className="text-xs text-[#007185] group-hover:text-[#C7511F] transition-colors">
                    & Up
                  </span>
                </div>
              </label>
            </li>
          ))}
          <li>
            <label className="flex items-center gap-2 cursor-pointer group">
              <input
                type="radio"
                name="minRating"
                checked={filters.minRating === 0}
                onChange={() => onChange({ ...filters, minRating: 0 })}
                className="w-3.5 h-3.5 accent-[#FF9900] cursor-pointer"
              />
              <span className="text-xs text-[#007185] group-hover:text-[#C7511F] transition-colors">
                All ratings
              </span>
            </label>
          </li>
        </ul>
      </FilterSection>

      {/* Brands */}
      <FilterSection title="Brand" defaultOpen={false}>
        <ul className="space-y-1.5 max-h-48 overflow-y-auto pr-1">
          {allBrands.map((brand) => (
            <li key={brand}>
              <label className="flex items-center gap-2 cursor-pointer group">
                <input
                  type="checkbox"
                  checked={filters.brands.includes(brand)}
                  onChange={() => toggleBrand(brand)}
                  className="w-3.5 h-3.5 accent-[#FF9900] cursor-pointer"
                />
                <span className="text-sm text-[#0F1111] group-hover:text-[#C7511F] transition-colors">
                  {brand}
                </span>
              </label>
            </li>
          ))}
        </ul>
      </FilterSection>

      {/* Prime & Stock */}
      <FilterSection title="Availability">
        <div className="space-y-2">
          <label className="flex items-center gap-2 cursor-pointer group">
            <input
              type="checkbox"
              checked={filters.prime}
              onChange={(e) => onChange({ ...filters, prime: e.target.checked })}
              className="w-3.5 h-3.5 accent-[#FF9900] cursor-pointer"
            />
            <div className="flex items-center gap-1">
              <Zap size={12} className="text-[#00A8E1] fill-[#00A8E1]" />
              <span className="text-sm font-bold text-[#00A8E1]">prime</span>
              <span className="text-sm text-[#0F1111]">eligible</span>
            </div>
          </label>
          <label className="flex items-center gap-2 cursor-pointer group">
            <input
              type="checkbox"
              checked={filters.inStock}
              onChange={(e) => onChange({ ...filters, inStock: e.target.checked })}
              className="w-3.5 h-3.5 accent-[#FF9900] cursor-pointer"
            />
            <span className="text-sm text-[#0F1111] group-hover:text-[#C7511F] transition-colors">
              In Stock Only
            </span>
          </label>
        </div>
      </FilterSection>
    </aside>
  );
}

// ─── Main Page ────────────────────────────────────────────────────────────────

export default function ProductsPage() {
  const t = useTranslations();

  const [sort, setSort] = useState<SortOption>("best-match");
  const [filters, setFilters] = useState<Filters>({
    categories: [],
    brands: [],
    minPrice: 0,
    maxPrice: 2000,
    minRating: 0,
    prime: false,
    inStock: false,
  });
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [cartCount, setCartCount] = useState(0);

  const allBrands = useMemo(
    () => Array.from(new Set((MOCK_PRODUCTS ?? []).map((p) => p.brand).filter(Boolean))).sort(),
    []
  );

  const filtered = useMemo(() => {
    let list = [...(MOCK_PRODUCTS ?? [])];

    if (filters.categories.length > 0) {
      list = list.filter((p) => filters.categories.includes((p.category ?? "").toLowerCase()));
    }
    if (filters.brands.length > 0) {
      list = list.filter((p) => filters.brands.includes(p.brand));
    }
    list = list.filter(
      (p) => (p.price ?? 0) >= filters.minPrice && (p.price ?? 0) <= filters.maxPrice
    );
    if (filters.minRating > 0) {
      list = list.filter((p) => (p.rating ?? 0) >= filters.minRating);
    }
    if (filters.prime) {
      list = list.filter((p) => p.prime);
    }
    if (filters.inStock) {
      list = list.filter((p) => p.inStock);
    }

    switch (sort) {
      case "price-low":
        list.sort((a, b) => (a.price ?? 0) - (b.price ?? 0));
        break;
      case "price-high":
        list.sort((a, b) => (b.price ?? 0) - (a.price ?? 0));
        break;
      case "avg-review":
        list.sort((a, b) => (b.rating ?? 0) - (a.rating ?? 0));
        break;
      case "newest":
        list.reverse();
        break;
      default:
        break;
    }

    return list;
  }, [filters, sort]);

  const handleAddToCart = useCallback((id: string) => {
    setCartCount((c) => c + 1);
  }, []);

  const sortOptions: { value: SortOption; label: string }[] = [
    { value: "best-match", label: "Best Match" },
    { value: "price-low", label: "Price: Low to High" },
    { value: "price-high", label: "Price: High to Low" },
    { value: "avg-review", label: "Avg. Customer Review" },
    { value: "newest", label: "Newest Arrivals" },
  ];

  const activeFilterCount =
    filters.categories.length +
    filters.brands.length +
    (filters.minRating > 0 ? 1 : 0) +
    (filters.prime ? 1 : 0) +
    (filters.inStock ? 1 : 0) +
    (filters.minPrice > 0 || filters.maxPrice < 2000 ? 1 : 0);

  return (
    <div className="min-h-screen bg-[#EAEDED]">
      {/* Breadcrumb */}
      <motion.div
        variants={fadeIn}
        initial="hidden"
        animate="visible"
        className="bg-white border-b border-gray-200"
      >
        <div className="max-w-[1500px] mx-auto px-4 py-2 flex items-center gap-1.5 text-xs text-[#007185]">
          <Link href="/" className="hover:text-[#C7511F] hover:underline transition-colors">
            Home
          </Link>
          <span className="text-gray-400">/</span>
          <span className="text-[#0F1111] font-medium">All Products</span>
        </div>
      </motion.div>

      <div className="max-w-[1500px] mx-auto px-4 py-4">
        {/* Page heading */}
        <motion.div
          variants={fadeInUp}
          initial="hidden"
          animate="visible"
          className="mb-4"
        >
          <h1 className="text-2xl font-bold text-[#0F1111] tracking-tight">
            All Products
          </h1>
          <p className="text-sm text-gray-500 mt-0.5">
            {filtered.length.toLocaleString("en-US")} results
            {filters.categories.length > 0 && (
              <span> in <span className="font-medium text-[#0F1111]">{filters.categories.join(", ")}</span></span>
            )}
          </p>
        </motion.div>

        {/* Sort bar (mobile + desktop) */}
        <motion.div
          variants={fadeIn}
          initial="hidden"
          animate="visible"
          className="bg-[#F0F2F2] border border-gray-200 rounded-lg px-4 py-2.5 flex flex-wrap items-center justify-between gap-3 mb-4"
        >
          <div className="flex items-center gap-3 flex-wrap">
            <span className="text-sm font-semibold text-[#0F1111]">Sort by:</span>
            <div className="flex flex-wrap gap-1.5">
              {sortOptions.map((opt) => (
                <button
                  key={opt.value}
                  onClick={() => setSort(opt.value)}
                  className={`text-xs px-3 py-1.5 rounded-full border transition-all duration-200 font-medium ${
                    sort === opt.value
                      ? "bg-[#FF9900] border-[#FF9900] text-white shadow-sm"
                      : "bg-white border-gray-200 text-[#0F1111] hover:border-[#FF9900] hover:text-[#C7511F]"
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          {/* Mobile filter toggle */}
          <button
            onClick={() => setSidebarOpen((v) => !v)}
            className="lg:hidden flex items-center gap-2 text-sm font-semibold text-[#0F1111] bg-white border border-gray-200 px-3 py-1.5 rounded-full hover:border-[#FF9900] transition-colors"
          >
            <SlidersHorizontal size={14} />
            Filters
            {activeFilterCount > 0 && (
              <span className="bg-[#FF9900] text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
                {activeFilterCount}
              </span>
            )}
          </button>
        </motion.div>

        {/* Active filter chips */}
        {activeFilterCount > 0 && (
          <motion.div
            variants={fadeIn}
            initial="hidden"
            animate="visible"
            className="flex flex-wrap gap-2 mb-4"
          >
            {filters.categories.map((cat) => (
              <span
                key={cat}
                className="flex items-center gap-1 text-xs bg-white border border-[#FF9900] text-[#C7511F] px-2.5 py-1 rounded-full font-medium"
              >
                {cat}
                <button
                  onClick={() =>
                    setFilters((f) => ({ ...f, categories: f.categories.filter((c) => c !== cat) }))
                  }
                  className="hover:text-red-500 transition-colors"
                >
                  <X size={11} />
                </button>
              </span>
            ))}
            {filters.brands.map((brand) => (
              <span
                key={brand}
                className="flex items-center gap-1 text-xs bg-white border border-[#FF9900] text-[#C7511F] px-2.5 py-1 rounded-full font-medium"
              >
                {brand}
                <button
                  onClick={() =>
                    setFilters((f) => ({ ...f, brands: f.brands.filter((b) => b !== brand) }))
                  }
                  className="hover:text-red-500 transition-colors"
                >
                  <X size={11} />
                </button>
              </span>
            ))}
            {filters.minRating > 0 && (
              <span className="flex items-center gap-1 text-xs bg-white border border-[#FF9900] text-[#C7511F] px-2.5 py-1 rounded-full font-medium">
                {filters.minRating}+ Stars
                <button
                  onClick={() => setFilters((f) => ({ ...f, minRating: 0 }))}
                  className="hover:text-red-500 transition-colors"
                >
                  <X size={11} />
                </button>
              </span>
            )}
            {filters.prime && (
              <span className="flex items-center gap-1 text-xs bg-white border border-[#00A8E1] text-[#00A8E1] px-2.5 py-1 rounded-full font-medium">
                Prime
                <button
                  onClick={() => setFilters((f) => ({ ...f, prime: false }))}
                  className="hover:text-red-500 transition-colors"
                >
                  <X size={11} />
                </button>
              </span>
            )}
            {filters.inStock && (
              <span className="flex items-center gap-1 text-xs bg-white border border-green-400 text-green-600 px-2.5 py-1 rounded-full font-medium">
                In Stock
                <button
                  onClick={() => setFilters((f) => ({ ...f, inStock: false }))}
                  className="hover:text-red-500 transition-colors"
                >
                  <X size={11} />
                </button>
              </span>
            )}
          </motion.div>
        )}

        {/* Layout: sidebar + grid */}
        <div className="flex gap-6 items-start">
          {/* Sidebar — desktop sticky */}
          <motion.div
            variants={fadeIn}
            initial="hidden"
            animate="visible"
            className="hidden lg:block w-60 flex-shrink-0 sticky top-[72px] bg-white rounded-xl border border-black/5 shadow-[0_1px_3px_rgba(0,0,0,0.06)] p-4 max-h-[calc(100vh-90px)] overflow-y-auto"
          >
            <FilterSidebar filters={filters} onChange={setFilters} allBrands={allBrands} />
          </motion.div>

          {/* Mobile sidebar overlay */}
          {sidebarOpen && (
            <div className="lg:hidden fixed inset-0 z-50 flex">
              <div
                className="absolute inset-0 bg-black/40"
                onClick={() => setSidebarOpen(false)}
              />
              <motion.div
                initial={{ x: -320 }}
                animate={{ x: 0 }}
                exit={{ x: -320 }}
                transition={{ duration: 0.3, ease: "easeOut" }}
                className="relative w-72 bg-white h-full overflow-y-auto p-4 shadow-2xl"
              >
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-base font-bold text-[#0F1111]">Filters</h2>
                  <button
                    onClick={() => setSidebarOpen(false)}
                    className="p-1 rounded-full hover:bg-gray-100 transition-colors"
                  >
                    <X size={18} />
                  </button>
                </div>
                <FilterSidebar filters={filters} onChange={setFilters} allBrands={allBrands} />
              </motion.div>
            </div>
          )}

          {/* Product Grid */}
          <div className="flex-1 min-w-0">
            {filtered.length === 0 ? (
              <motion.div
                variants={scaleIn}
                initial="hidden"
                animate="visible"
                className="bg-white rounded-xl border border-black/5 p-12 text-center"
              >
                <div className="text-5xl mb-4">🔍</div>
                <h2 className="text-xl font-bold text-[#0F1111] mb-2">No results found</h2>
                <p className="text-gray-500 text-sm mb-4">
                  Try adjusting your filters or search terms to find what you are looking for.
                </p>
                <button
                  onClick={() =>
                    setFilters({
                      categories: [],
                      brands: [],
                      minPrice: 0,
                      maxPrice: 2000,
                      minRating: 0,
                      prime: false,
                      inStock: false,
                    })
                  }
                  className="bg-[#FFD814] hover:bg-[#F7CA00] text-[#0F1111] font-semibold px-6 py-2 rounded-full text-sm transition-colors shadow-sm"
                >
                  Clear all filters
                </button>
              </motion.div>
            ) : (
              <motion.div
                variants={staggerContainer}
                initial="hidden"
                animate="visible"
                className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-3"
              >
                {filtered.map((product) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    onAddToCart={handleAddToCart}
                  />
                ))}
              </motion.div>
            )}

            {/* Results footer */}
            {filtered.length > 0 && (
              <motion.div
                variants={fadeIn}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                className="mt-8 text-center text-sm text-gray-500"
              >
                Showing all {filtered.length.toLocaleString("en-US")} results
              </motion.div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}