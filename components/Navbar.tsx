"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Search, ShoppingCart, User, Menu, X, ChevronDown, MapPin } from 'lucide-react';
import { APP_NAME } from "@/lib/data";
import { useTranslations } from "next-intl";

const departments = [
  "All Departments",
  "Electronics",
  "Fashion",
  "Home & Garden",
  "Books",
  "Sports",
  "Toys",
  "Beauty",
  "Automotive",
];

export default function Navbar() {
  const t = useTranslations();
  const pathname = usePathname();
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedDept, setSelectedDept] = useState("All Departments");
  const [deptOpen, setDeptOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [cartCount, setCartCount] = useState(0);
  const [accountOpen, setAccountOpen] = useState(false);
  const deptRef = useRef<HTMLDivElement>(null);
  const accountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (deptRef.current && !deptRef.current.contains(e.target as Node)) {
        setDeptOpen(false);
      }
      if (accountRef.current && !accountRef.current.contains(e.target as Node)) {
        setAccountOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const secondaryLinks = [
    { label: t("nav.allLabel"), href: "/products" },
    { label: t("nav.todaysDeals"), href: "/products?filter=deals" },
    { label: t("nav.customerService"), href: "/help" },
    { label: t("nav.registry"), href: "/registry" },
    { label: t("nav.giftCards"), href: "/gift-cards" },
    { label: t("nav.sell"), href: "/sell" },
  ];

  return (
    <>
      {/* Primary Nav */}
      <header className="bg-[#131921] text-white sticky top-0 z-50 shadow-[0_2px_8px_rgba(0,0,0,0.3)]">
        <div className="flex items-center gap-2 px-3 py-2 max-w-[1500px] mx-auto">
          {/* Logo */}
          <Link
            href="/"
            className="flex-shrink-0 flex items-center gap-1 px-2 py-1 rounded border border-transparent hover:border-white transition-colors duration-200 mr-1"
          >
            <span className="text-white font-extrabold text-xl tracking-tight leading-none">
              shop
            </span>
            <span className="text-[#FF9900] font-extrabold text-xl tracking-tight leading-none">
              now
            </span>
            <span className="text-[#FF9900] text-xs font-bold leading-none mt-auto mb-0.5">.com</span>
          </Link>

          {/* Deliver to */}
          <div className="hidden lg:flex flex-col items-start px-2 py-1 rounded border border-transparent hover:border-white cursor-pointer transition-colors duration-200 flex-shrink-0">
            <span className="text-[#CCCCCC] text-[10px] leading-tight">Deliver to</span>
            <div className="flex items-center gap-1">
              <MapPin size={14} className="text-white" />
              <span className="text-white text-xs font-bold leading-tight">United States</span>
            </div>
          </div>

          {/* Search Bar */}
          <div className="flex-1 flex items-stretch h-10 rounded-md overflow-hidden min-w-0">
            {/* Department Selector */}
            <div className="relative flex-shrink-0" ref={deptRef}>
              <button
                onClick={() => setDeptOpen(!deptOpen)}
                className="h-full bg-[#F3F3F3] text-[#131921] text-xs font-medium px-2 flex items-center gap-1 hover:bg-[#e8e8e8] transition-colors duration-150 whitespace-nowrap"
              >
                <span className="hidden sm:inline max-w-[80px] truncate">{selectedDept === "All Departments" ? "All" : selectedDept}</span>
                <ChevronDown size={12} />
              </button>
              <AnimatePresence>
                {deptOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: -4 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -4 }}
                    transition={{ duration: 0.15 }}
                    className="absolute top-full left-0 mt-1 bg-white text-[#131921] rounded shadow-xl border border-black/10 z-50 min-w-[180px] py-1"
                  >
                    {departments.map((dept) => (
                      <button
                        key={dept}
                        onClick={() => { setSelectedDept(dept); setDeptOpen(false); }}
                        className={`w-full text-left px-4 py-2 text-sm hover:bg-[#F3F3F3] transition-colors ${selectedDept === dept ? "font-bold" : ""}`}
                      >
                        {dept}
                      </button>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Input */}
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter" && searchQuery.trim()) {
                  window.location.href = `/products?q=${encodeURIComponent(searchQuery.trim())}`;
                }
              }}
              placeholder={t("nav.searchPlaceholder")}
              className="flex-1 bg-white text-[#131921] text-sm px-3 outline-none min-w-0"
            />

            {/* Search Button */}
            <button
              onClick={() => {
                if (searchQuery.trim()) {
                  window.location.href = `/products?q=${encodeURIComponent(searchQuery.trim())}`;
                }
              }}
              className="bg-[#FF9900] hover:bg-[#e88a00] text-[#131921] px-4 flex items-center justify-center transition-colors duration-150 flex-shrink-0"
              aria-label="Search"
            >
              <Search size={18} />
            </button>
          </div>

          {/* Account */}
          <div className="relative flex-shrink-0" ref={accountRef}>
            <button
              onClick={() => setAccountOpen(!accountOpen)}
              className="flex flex-col items-start px-2 py-1 rounded border border-transparent hover:border-white transition-colors duration-200"
            >
              <span className="text-[#CCCCCC] text-[10px] leading-tight hidden sm:block">Hello, sign in</span>
              <div className="flex items-center gap-1">
                <User size={14} className="sm:hidden" />
                <span className="text-white text-xs font-bold leading-tight hidden sm:block">Account &amp; Lists</span>
                <ChevronDown size={12} className="hidden sm:block" />
              </div>
            </button>
            <AnimatePresence>
              {accountOpen && (
                <motion.div
                  initial={{ opacity: 0, y: -4 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                  transition={{ duration: 0.15 }}
                  className="absolute top-full right-0 mt-1 bg-white text-[#131921] rounded shadow-xl border border-black/10 z-50 w-64 p-4"
                >
                  <div className="flex gap-2 mb-4">
                    <Link
                      href="/sign-in"
                      onClick={() => setAccountOpen(false)}
                      className="flex-1 bg-[#FF9900] hover:bg-[#e88a00] text-[#131921] text-sm font-bold py-1.5 rounded text-center transition-colors"
                    >
                      Sign In
                    </Link>
                    <Link
                      href="/sign-in?mode=register"
                      onClick={() => setAccountOpen(false)}
                      className="flex-1 border border-[#D5D9D9] hover:bg-[#F7F8F8] text-[#131921] text-sm font-medium py-1.5 rounded text-center transition-colors"
                    >
                      Register
                    </Link>
                  </div>
                  <div className="border-t border-[#E7E7E7] pt-3 space-y-1">
                    {[
                      { label: "Your Account", href: "/account" },
                      { label: "Your Orders", href: "/orders" },
                      { label: "Your Wishlist", href: "/wishlist" },
                      { label: "Your Recommendations", href: "/recommendations" },
                    ].map((item) => (
                      <Link
                        key={item.href}
                        href={item.href}
                        onClick={() => setAccountOpen(false)}
                        className="block text-sm text-[#131921] hover:text-[#C7511F] hover:underline py-0.5"
                      >
                        {item.label}
                      </Link>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Returns */}
          <div className="hidden md:flex flex-col items-start px-2 py-1 rounded border border-transparent hover:border-white cursor-pointer transition-colors duration-200 flex-shrink-0">
            <span className="text-[#CCCCCC] text-[10px] leading-tight">Returns</span>
            <span className="text-white text-xs font-bold leading-tight">&amp; Orders</span>
          </div>

          {/* Cart */}
          <Link
            href="/cart"
            className="flex items-end gap-1 px-2 py-1 rounded border border-transparent hover:border-white transition-colors duration-200 flex-shrink-0 relative"
          >
            <div className="relative">
              <ShoppingCart size={28} className="text-white" />
              <span className="absolute -top-1.5 left-1/2 -translate-x-1/2 bg-[#FF9900] text-[#131921] text-[10px] font-extrabold rounded-full min-w-[18px] h-[18px] flex items-center justify-center px-0.5">
                {cartCount}
              </span>
            </div>
            <span className="text-white text-xs font-bold leading-tight hidden sm:block mb-0.5">Cart</span>
          </Link>

          {/* Mobile menu toggle */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden flex items-center justify-center p-2 rounded border border-transparent hover:border-white transition-colors"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>

        {/* Secondary Nav */}
        <nav className="bg-[#232F3E] hidden lg:block">
          <div className="flex items-center gap-0 px-3 max-w-[1500px] mx-auto overflow-x-auto">
            <button className="flex items-center gap-1.5 text-white text-sm font-medium px-3 py-2 hover:bg-white/10 rounded transition-colors whitespace-nowrap flex-shrink-0">
              <Menu size={16} />
              All
            </button>
            {secondaryLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-white text-sm px-3 py-2 hover:bg-white/10 rounded transition-colors whitespace-nowrap flex-shrink-0"
              >
                {link.label}
              </Link>
            ))}
          </div>
        </nav>
      </header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            className="bg-[#232F3E] text-white lg:hidden overflow-hidden sticky top-[56px] z-40"
          >
            <div className="px-4 py-3 space-y-1">
              {secondaryLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="block text-sm py-2 px-3 rounded hover:bg-white/10 transition-colors"
                >
                  {link.label}
                </Link>
              ))}
              <div className="border-t border-white/10 pt-2 mt-2 space-y-1">
                <Link
                  href="/sign-in"
                  onClick={() => setMobileMenuOpen(false)}
                  className="block text-sm py-2 px-3 rounded hover:bg-white/10 transition-colors"
                >
                  Sign In / Register
                </Link>
                <Link
                  href="/cart"
                  onClick={() => setMobileMenuOpen(false)}
                  className="block text-sm py-2 px-3 rounded hover:bg-white/10 transition-colors"
                >
                  Cart ({cartCount})
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}