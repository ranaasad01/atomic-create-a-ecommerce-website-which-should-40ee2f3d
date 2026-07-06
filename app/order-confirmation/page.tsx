"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { CheckCircle, Package, Truck, MapPin, CreditCard, ShoppingBag, ArrowRight, Star, Download } from 'lucide-react';
import { useTranslations } from "next-intl";
import { fadeInUp, fadeIn, staggerContainer, scaleIn } from "@/lib/motion";
import { type Variants } from "framer-motion";

const checkmarkVariants: Variants = {
  hidden: { opacity: 0, scale: 0.3 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: {
      type: "spring",
      stiffness: 200,
      damping: 18,
      delay: 0.1,
    },
  },
};

const ringVariants: Variants = {
  hidden: { opacity: 0, scale: 0.5 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: {
      duration: 0.5,
      ease: "easeOut",
      delay: 0.05,
    },
  },
};

const progressVariants: Variants = {
  hidden: { scaleX: 0 },
  visible: {
    scaleX: 1,
    transition: {
      duration: 0.8,
      ease: "easeOut",
      delay: 0.6,
    },
  },
};

interface OrderItem {
  id: string;
  name: string;
  brand: string;
  price: number;
  quantity: number;
  image: string;
  category: string;
  prime: boolean;
}

const ORDER_ITEMS: OrderItem[] = [
  {
    id: "p1",
    name: "Sony WH-1000XM5 Wireless Noise Cancelling Headphones",
    brand: "Sony",
    price: 279.99,
    quantity: 1,
    image: "https://graphics.secondipity.com/B2C/5409336_1.jpg",
    category: "Electronics",
    prime: true,
  },
  {
    id: "p2",
    name: "Apple AirPods Pro (2nd Generation)",
    brand: "Apple",
    price: 189.99,
    quantity: 2,
    image: "https://m.media-amazon.com/images/I/61sRKTAfrhL.jpg",
    category: "Electronics",
    prime: true,
  },
  {
    id: "p3",
    name: "Samsung 65-Inch QLED 4K Smart TV",
    brand: "Samsung",
    price: 897.99,
    quantity: 1,
    image: "https://images.samsung.com/is/image/samsung/p6pim/us/qn65qef1afxza/gallery/us-qled-qef1-548500-qn65qef1afxza-547033865?$product-details-jpg$",
    category: "Electronics",
    prime: false,
  },
];

const ORDER_NUMBER = "112-4857293-6748201";
const SHIPPING_ADDRESS = {
  name: "Alex Johnson",
  line1: "1234 Maple Street, Apt 5B",
  city: "Seattle",
  state: "WA",
  zip: "98101",
  country: "United States",
};
const PAYMENT_METHOD = {
  type: "Visa",
  last4: "4242",
};

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex items-center gap-0.5">
      {[1, 2, 3, 4, 5].map((i) => (
        <Star
          key={i}
          size={12}
          className={i <= Math.round(rating) ? "fill-[#FF9900] text-[#FF9900]" : "fill-gray-200 text-gray-200"}
        />
      ))}
    </div>
  );
}

export default function OrderConfirmationPage() {
  const t = useTranslations();

  const [mounted, setMounted] = useState(false);
  const [deliveryDate, setDeliveryDate] = useState("");
  const [orderDate, setOrderDate] = useState("");

  useEffect(() => {
    setMounted(true);
    const now = new Date();
    const delivery = new Date(now);
    delivery.setDate(delivery.getDate() + 3);
    const opts: Intl.DateTimeFormatOptions = { weekday: "long", month: "long", day: "numeric" };
    setDeliveryDate(delivery.toLocaleDateString("en-US", opts));
    setOrderDate(now.toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" }));
  }, []);

  const subtotal = ORDER_ITEMS.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const shipping = 0;
  const tax = subtotal * 0.0875;
  const grandTotal = subtotal + shipping + tax;

  return (
    <main className="min-h-screen bg-[#EAEDED]">
      {/* Success Banner */}
      <motion.section
        variants={fadeIn}
        initial="hidden"
        animate="visible"
        className="bg-white border-b border-gray-200"
      >
        <div className="max-w-5xl mx-auto px-4 py-10 flex flex-col items-center text-center">
          {/* Animated checkmark */}
          <div className="relative mb-6">
            <motion.div
              variants={ringVariants}
              initial="hidden"
              animate="visible"
              className="w-24 h-24 rounded-full bg-green-50 border-4 border-green-200 flex items-center justify-center"
            />
            <motion.div
              variants={checkmarkVariants}
              initial="hidden"
              animate="visible"
              className="absolute inset-0 flex items-center justify-center"
            >
              <CheckCircle size={56} className="text-green-500" strokeWidth={1.8} />
            </motion.div>
          </div>

          <motion.h1
            variants={fadeInUp}
            initial="hidden"
            animate="visible"
            className="text-2xl md:text-3xl font-bold text-[#0F1111] mb-2 tracking-tight"
          >
            Order Placed Successfully!
          </motion.h1>

          <motion.p
            variants={fadeInUp}
            initial="hidden"
            animate="visible"
            className="text-gray-600 text-base mb-4 max-w-md leading-relaxed"
          >
            Thank you for your purchase. We have received your order and will begin processing it right away.
          </motion.p>

          <motion.div
            variants={scaleIn}
            initial="hidden"
            animate="visible"
            className="inline-flex items-center gap-2 bg-[#FFF8EE] border border-[#FF9900]/30 rounded-lg px-5 py-3"
          >
            <Package size={16} className="text-[#FF9900]" />
            <span className="text-sm text-[#0F1111]">
              Order <span className="font-bold text-[#0F1111]">{ORDER_NUMBER}</span>
            </span>
          </motion.div>
        </div>
      </motion.section>

      {/* Delivery Progress */}
      <motion.section
        variants={fadeInUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-60px" }}
        className="max-w-5xl mx-auto px-4 mt-6"
      >
        <div className="bg-white rounded-xl border border-gray-200 shadow-[0_1px_3px_rgba(0,0,0,0.06)] p-6">
          <div className="flex items-center justify-between mb-2">
            <h2 className="text-base font-bold text-[#0F1111]">Delivery Status</h2>
            {mounted && (
              <span className="text-sm text-gray-500">Ordered on {orderDate}</span>
            )}
          </div>

          {/* Progress bar */}
          <div className="relative mt-4 mb-6">
            <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
              <motion.div
                variants={progressVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                className="h-full bg-[#FF9900] rounded-full origin-left"
                style={{ width: "33%" }}
              />
            </div>
            <div className="flex justify-between mt-3">
              {[
                { label: "Order Placed", icon: CheckCircle, active: true },
                { label: "Processing", icon: Package, active: false },
                { label: "Shipped", icon: Truck, active: false },
                { label: "Delivered", icon: MapPin, active: false },
              ].map((step, idx) => (
                <div key={step.label} className="flex flex-col items-center gap-1 flex-1">
                  <div
                    className={`w-8 h-8 rounded-full flex items-center justify-center border-2 transition-colors ${
                      step.active
                        ? "bg-[#FF9900] border-[#FF9900] text-white"
                        : idx === 1
                        ? "bg-white border-[#FF9900] text-[#FF9900]"
                        : "bg-white border-gray-200 text-gray-300"
                    }`}
                  >
                    <step.icon size={14} />
                  </div>
                  <span
                    className={`text-xs font-medium text-center leading-tight ${
                      step.active ? "text-[#FF9900]" : idx === 1 ? "text-[#0F1111]" : "text-gray-400"
                    }`}
                  >
                    {step.label}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {mounted && deliveryDate && (
            <div className="flex items-center gap-3 bg-green-50 border border-green-100 rounded-lg px-4 py-3">
              <Truck size={18} className="text-green-600 flex-shrink-0" />
              <div>
                <p className="text-sm font-semibold text-green-800">
                  Estimated Delivery: {deliveryDate}
                </p>
                <p className="text-xs text-green-600 mt-0.5">
                  FREE delivery with Prime. Tracking number will be emailed to you.
                </p>
              </div>
            </div>
          )}
        </div>
      </motion.section>

      {/* Main Content Grid */}
      <div className="max-w-5xl mx-auto px-4 mt-6 pb-16 grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left: Order Items Table */}
        <motion.div
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
          className="lg:col-span-2 space-y-4"
        >
          {/* Items */}
          <div className="bg-white rounded-xl border border-gray-200 shadow-[0_1px_3px_rgba(0,0,0,0.06)] overflow-hidden">
            <div className="px-6 py-4 border-b border-gray-100 flex items-center justify-between">
              <h2 className="text-base font-bold text-[#0F1111]">
                Items in Your Order ({ORDER_ITEMS.reduce((s, i) => s + i.quantity, 0)})
              </h2>
              <button className="flex items-center gap-1.5 text-xs text-[#007185] hover:text-[#C7511F] hover:underline transition-colors">
                <Download size={12} />
                Invoice
              </button>
            </div>

            <motion.ul
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="divide-y divide-gray-50"
            >
              {ORDER_ITEMS.map((item) => (
                <motion.li
                  key={item.id}
                  variants={fadeInUp}
                  className="flex gap-4 px-6 py-5 hover:bg-gray-50/60 transition-colors duration-150"
                >
                  {/* Image */}
                  <div className="flex-shrink-0 w-20 h-20 rounded-lg border border-gray-100 overflow-hidden bg-gray-50">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-full h-full object-contain p-1"
                      onError={(e) => {
                        (e.currentTarget as HTMLImageElement).src =
                          "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='80' height='80' viewBox='0 0 80 80'%3E%3Crect width='80' height='80' fill='%23f3f4f6'/%3E%3Ctext x='50%25' y='50%25' dominant-baseline='middle' text-anchor='middle' font-size='28' fill='%23d1d5db'%3E📦%3C/text%3E%3C/svg%3E";
                      }}
                    />
                  </div>

                  {/* Details */}
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-[#0F1111] leading-snug line-clamp-2 mb-1">
                      {item.name}
                    </p>
                    <p className="text-xs text-gray-500 mb-1">by {item.brand}</p>
                    <div className="flex items-center gap-2 mb-2">
                      <StarRating rating={4.7} />
                      <span className="text-xs text-gray-400">{item.category}</span>
                    </div>
                    <div className="flex items-center gap-3">
                      {item.prime && (
                        <span className="inline-flex items-center gap-0.5 text-[10px] font-bold text-[#00A8E1] border border-[#00A8E1] rounded px-1 py-0.5 leading-none">
                          prime
                        </span>
                      )}
                      <span className="text-xs text-gray-500">Qty: {item.quantity}</span>
                    </div>
                  </div>

                  {/* Price */}
                  <div className="flex-shrink-0 text-right">
                    <p className="text-sm font-bold text-[#0F1111]">
                      ${(item.price * item.quantity).toFixed(2)}
                    </p>
                    {item.quantity > 1 && (
                      <p className="text-xs text-gray-400 mt-0.5">${item.price.toFixed(2)} each</p>
                    )}
                  </div>
                </motion.li>
              ))}
            </motion.ul>
          </div>

          {/* Shipping & Payment Info */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Shipping Address */}
            <motion.div
              variants={fadeInUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-40px" }}
              className="bg-white rounded-xl border border-gray-200 shadow-[0_1px_3px_rgba(0,0,0,0.06)] p-5"
            >
              <div className="flex items-center gap-2 mb-3">
                <div className="w-7 h-7 rounded-full bg-[#FFF8EE] flex items-center justify-center">
                  <MapPin size={14} className="text-[#FF9900]" />
                </div>
                <h3 className="text-sm font-bold text-[#0F1111]">Shipping Address</h3>
              </div>
              <div className="text-sm text-gray-600 space-y-0.5 leading-relaxed">
                <p className="font-semibold text-[#0F1111]">{SHIPPING_ADDRESS.name}</p>
                <p>{SHIPPING_ADDRESS.line1}</p>
                <p>
                  {SHIPPING_ADDRESS.city}, {SHIPPING_ADDRESS.state} {SHIPPING_ADDRESS.zip}
                </p>
                <p>{SHIPPING_ADDRESS.country}</p>
              </div>
            </motion.div>

            {/* Payment Method */}
            <motion.div
              variants={fadeInUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-40px" }}
              className="bg-white rounded-xl border border-gray-200 shadow-[0_1px_3px_rgba(0,0,0,0.06)] p-5"
            >
              <div className="flex items-center gap-2 mb-3">
                <div className="w-7 h-7 rounded-full bg-[#FFF8EE] flex items-center justify-center">
                  <CreditCard size={14} className="text-[#FF9900]" />
                </div>
                <h3 className="text-sm font-bold text-[#0F1111]">Payment Method</h3>
              </div>
              <div className="text-sm text-gray-600 space-y-1">
                <div className="flex items-center gap-2">
                  <div className="w-10 h-6 bg-[#1A1F71] rounded flex items-center justify-center">
                    <span className="text-white text-[8px] font-bold tracking-tight">VISA</span>
                  </div>
                  <span className="text-[#0F1111] font-medium">
                    {PAYMENT_METHOD.type} ending in {PAYMENT_METHOD.last4}
                  </span>
                </div>
                <p className="text-xs text-green-600 font-medium mt-2">Payment confirmed</p>
                <p className="text-xs text-gray-400">Billing address matches shipping address</p>
              </div>
            </motion.div>
          </div>

          {/* CTA */}
          <motion.div
            variants={fadeInUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-40px" }}
            className="flex flex-col sm:flex-row gap-3"
          >
            <Link
              href="/products"
              className="flex-1 flex items-center justify-center gap-2 bg-[#FF9900] hover:bg-[#e68a00] text-[#0F1111] font-bold text-sm py-3 px-6 rounded-lg transition-all duration-200 shadow-[0_2px_8px_rgba(255,153,0,0.3)] hover:shadow-[0_4px_16px_rgba(255,153,0,0.4)]"
            >
              <ShoppingBag size={16} />
              Continue Shopping
              <ArrowRight size={14} />
            </Link>
            <Link
              href="/orders"
              className="flex-1 flex items-center justify-center gap-2 bg-white hover:bg-gray-50 text-[#0F1111] font-semibold text-sm py-3 px-6 rounded-lg border border-gray-300 transition-all duration-200"
            >
              <Package size={16} />
              View All Orders
            </Link>
          </motion.div>
        </motion.div>

        {/* Right: Order Summary */}
        <motion.div
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
          className="lg:col-span-1"
        >
          <div className="bg-white rounded-xl border border-gray-200 shadow-[0_1px_3px_rgba(0,0,0,0.06)] p-5 sticky top-24">
            <h2 className="text-base font-bold text-[#0F1111] mb-4 pb-3 border-b border-gray-100">
              Order Summary
            </h2>

            {/* Line items */}
            <div className="space-y-2.5 text-sm mb-4">
              <div className="flex justify-between text-gray-600">
                <span>
                  Items ({ORDER_ITEMS.reduce((s, i) => s + i.quantity, 0)}):
                </span>
                <span className="font-medium text-[#0F1111]">${subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-gray-600">
                <span>Shipping &amp; handling:</span>
                <span className="font-medium text-green-600">FREE</span>
              </div>
              <div className="flex justify-between text-gray-600">
                <span>Estimated tax:</span>
                <span className="font-medium text-[#0F1111]">${tax.toFixed(2)}</span>
              </div>
            </div>

            <div className="border-t border-gray-100 pt-3 mb-4">
              <div className="flex justify-between items-center">
                <span className="text-base font-bold text-[#B12704]">Order Total:</span>
                <span className="text-lg font-bold text-[#B12704]">${grandTotal.toFixed(2)}</span>
              </div>
            </div>

            {/* Savings callout */}
            <div className="bg-green-50 border border-green-100 rounded-lg px-3 py-2.5 mb-4">
              <p className="text-xs text-green-700 font-semibold">
                You saved ${((ORDER_ITEMS.reduce((s, i) => {
                  const orig = i.price * 1.25;
                  return s + (orig - i.price) * i.quantity;
                }, 0))).toFixed(2)} on this order
              </p>
            </div>

            {/* Item thumbnails */}
            <div className="space-y-2">
              <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2">
                Items Ordered
              </p>
              {ORDER_ITEMS.map((item) => (
                <div key={item.id} className="flex items-center gap-2.5">
                  <div className="w-10 h-10 rounded-md border border-gray-100 bg-gray-50 flex-shrink-0 overflow-hidden">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-full h-full object-contain p-0.5"
                      onError={(e) => {
                        (e.currentTarget as HTMLImageElement).src =
                          "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='40' height='40' viewBox='0 0 40 40'%3E%3Crect width='40' height='40' fill='%23f3f4f6'/%3E%3Ctext x='50%25' y='50%25' dominant-baseline='middle' text-anchor='middle' font-size='16' fill='%23d1d5db'%3E📦%3C/text%3E%3C/svg%3E";
                      }}
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs text-[#0F1111] font-medium leading-tight line-clamp-1">
                      {item.name}
                    </p>
                    <p className="text-xs text-gray-400">
                      Qty {item.quantity} &times; ${item.price.toFixed(2)}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Help link */}
            <div className="mt-5 pt-4 border-t border-gray-100 text-center">
              <Link
                href="/help"
                className="text-xs text-[#007185] hover:text-[#C7511F] hover:underline transition-colors"
              >
                Need help with your order?
              </Link>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Recommendations Banner */}
      <motion.section
        variants={fadeInUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-60px" }}
        className="bg-white border-t border-gray-200 py-10"
      >
        <div className="max-w-5xl mx-auto px-4">
          <h2 className="text-lg font-bold text-[#0F1111] mb-6">
            Customers who bought these items also bought
          </h2>
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-2 sm:grid-cols-4 gap-4"
          >
            {[
              {
                id: "r1",
                name: "Anker USB-C Charging Cable (6ft)",
                price: 14.99,
                rating: 4.8,
                image: "/images/anker-usb-c-cable.jpg",
              },
              {
                id: "r2",
                name: "JBL Flip 6 Portable Bluetooth Speaker",
                price: 99.95,
                rating: 4.7,
                image: "/images/jbl-flip-bluetooth-speaker.jpg",
              },
              {
                id: "r3",
                name: "Logitech MX Master 3S Wireless Mouse",
                price: 89.99,
                rating: 4.9,
                image: "/images/logitech-mx-master-mouse.jpg",
              },
              {
                id: "r4",
                name: "Belkin 3-in-1 MagSafe Wireless Charger",
                price: 59.99,
                rating: 4.6,
                image: "/images/belkin-magsafe-wireless-charger.jpg",
              },
            ].map((rec) => (
              <motion.div
                key={rec.id}
                variants={scaleIn}
                whileHover={{ y: -3, transition: { duration: 0.2 } }}
                className="bg-white border border-gray-200 rounded-xl p-3 cursor-pointer hover:shadow-[0_4px_16px_rgba(0,0,0,0.1)] transition-shadow duration-200"
              >
                <div className="w-full aspect-square rounded-lg bg-gray-50 overflow-hidden mb-3">
                  <img
                    src={rec.image}
                    alt={rec.name}
                    className="w-full h-full object-contain p-2"
                    onError={(e) => {
                      (e.currentTarget as HTMLImageElement).src =
                        "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='120' height='120' viewBox='0 0 120 120'%3E%3Crect width='120' height='120' fill='%23f3f4f6'/%3E%3Ctext x='50%25' y='50%25' dominant-baseline='middle' text-anchor='middle' font-size='40' fill='%23d1d5db'%3E📦%3C/text%3E%3C/svg%3E";
                    }}
                  />
                </div>
                <p className="text-xs font-medium text-[#0F1111] leading-snug line-clamp-2 mb-1">
                  {rec.name}
                </p>
                <StarRating rating={rec.rating} />
                <p className="text-sm font-bold text-[#0F1111] mt-1">${rec.price.toFixed(2)}</p>
                <button className="mt-2 w-full text-xs bg-[#FF9900] hover:bg-[#e68a00] text-[#0F1111] font-semibold py-1.5 rounded-md transition-colors duration-150">
                  Add to Cart
                </button>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </motion.section>
    </main>
  );
}