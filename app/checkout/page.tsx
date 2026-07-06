"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence, type Variants } from "framer-motion";
import { ChevronRight, Check, CreditCard, Smartphone, Package, Shield, Truck, Lock, Star, ChevronDown } from 'lucide-react';
import { fadeInUp, fadeIn, staggerContainer, scaleIn } from "@/lib/motion";
import { useTranslations } from "next-intl";

// ─── Mock cart items ──────────────────────────────────────────────────────────
const CART_ITEMS = [
  {
    id: "p1",
    name: "Sony WH-1000XM5 Wireless Noise Cancelling Headphones",
    brand: "Sony",
    price: 279.99,
    originalPrice: 399.99,
    qty: 1,
    image: "https://graphics.secondipity.com/B2C/5409336_1.jpg",
    prime: true,
    color: "Black",
  },
  {
    id: "p2",
    name: "Apple AirPods Pro (2nd Generation)",
    brand: "Apple",
    price: 189.99,
    originalPrice: 249.0,
    qty: 2,
    image: "https://m.media-amazon.com/images/I/61sRKTAfrhL.jpg",
    prime: true,
    color: "White",
  },
  {
    id: "p3",
    name: "Samsung 65-Inch QLED 4K Smart TV",
    brand: "Samsung",
    price: 897.99,
    originalPrice: 1299.99,
    qty: 1,
    image: "https://images.samsung.com/is/image/samsung/p6pim/us/qn65qef1afxza/gallery/us-qled-qef1-548500-qn65qef1afxza-547033865?$product-details-jpg$",
    prime: false,
    color: "Black",
  },
];

// ─── Types ────────────────────────────────────────────────────────────────────
interface ShippingForm {
  fullName: string;
  addressLine1: string;
  addressLine2: string;
  city: string;
  state: string;
  zip: string;
  country: string;
  phone: string;
}

interface PaymentForm {
  method: "card" | "upi" | "cod";
  cardNumber: string;
  cardName: string;
  expiry: string;
  cvv: string;
  upiId: string;
}

// ─── Step indicator ───────────────────────────────────────────────────────────
const STEPS = ["Shipping Address", "Payment Method", "Review Order"];

const stepVariants: Variants = {
  hidden: { opacity: 0, x: 40 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.45, ease: "easeOut" },
  },
  exit: { opacity: 0, x: -40, transition: { duration: 0.3, ease: "easeIn" } },
};

// ─── Helpers ──────────────────────────────────────────────────────────────────
function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex items-center gap-0.5">
      {[1, 2, 3, 4, 5].map((s) => (
        <Star
          key={s}
          size={10}
          className={
            s <= Math.round(rating)
              ? "fill-[#FF9900] text-[#FF9900]"
              : "fill-gray-200 text-gray-200"
          }
        />
      ))}
    </div>
  );
}

function formatPrice(n: number) {
  return (n ?? 0).toLocaleString("en-US", {
    style: "currency",
    currency: "USD",
  });
}

// ─── Order Summary Panel ──────────────────────────────────────────────────────
function OrderSummaryPanel({
  items,
  step,
  onPlaceOrder,
  placing,
}: {
  items: typeof CART_ITEMS;
  step: number;
  onPlaceOrder: () => void;
  placing: boolean;
}) {
  const subtotal = items.reduce((acc, i) => acc + i.price * i.qty, 0);
  const shipping = subtotal > 500 ? 0 : 9.99;
  const tax = subtotal * 0.08;
  const total = subtotal + shipping + tax;

  return (
    <motion.aside
      variants={fadeIn}
      initial="hidden"
      animate="visible"
      className="bg-white rounded-2xl border border-black/5 shadow-[0_1px_2px_rgba(0,0,0,0.04),0_8px_24px_-8px_rgba(0,0,0,0.12)] p-6 sticky top-24 h-fit"
    >
      <h2 className="text-lg font-bold text-[#131921] mb-4">Order Summary</h2>

      {/* Items */}
      <div className="space-y-3 mb-5">
        {items.map((item) => (
          <div key={item.id} className="flex gap-3 items-start">
            <div className="relative flex-shrink-0">
              <img
                src={item.image}
                alt={item.name}
                className="w-14 h-14 object-cover rounded-lg border border-black/5"
                onError={(e) => {
                  (e.target as HTMLImageElement).src =
                    "https://via.placeholder.com/56x56/f3f3f3/999?text=img";
                }}
              />
              <span className="absolute -top-1.5 -right-1.5 bg-[#131921] text-white text-[10px] font-bold rounded-full w-4 h-4 flex items-center justify-center">
                {item.qty}
              </span>
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-xs font-medium text-[#131921] leading-tight line-clamp-2">
                {item.name}
              </p>
              <p className="text-xs text-gray-500 mt-0.5">{item.color}</p>
              {item.prime && (
                <span className="inline-flex items-center gap-0.5 mt-0.5">
                  <span className="text-[#00A8E1] font-extrabold text-[9px] tracking-wide">
                    prime
                  </span>
                </span>
              )}
            </div>
            <p className="text-sm font-semibold text-[#131921] flex-shrink-0">
              {formatPrice(item.price * item.qty)}
            </p>
          </div>
        ))}
      </div>

      <div className="border-t border-black/5 pt-4 space-y-2">
        <div className="flex justify-between text-sm text-gray-600">
          <span>
            Subtotal ({items.reduce((a, i) => a + i.qty, 0)} items)
          </span>
          <span>{formatPrice(subtotal)}</span>
        </div>
        <div className="flex justify-between text-sm text-gray-600">
          <span>Shipping</span>
          <span className={shipping === 0 ? "text-green-600 font-medium" : ""}>
            {shipping === 0 ? "FREE" : formatPrice(shipping)}
          </span>
        </div>
        <div className="flex justify-between text-sm text-gray-600">
          <span>Estimated Tax</span>
          <span>{formatPrice(tax)}</span>
        </div>
        <div className="border-t border-black/5 pt-2 flex justify-between text-base font-bold text-[#131921]">
          <span>Order Total</span>
          <span className="text-[#B12704]">{formatPrice(total)}</span>
        </div>
      </div>

      {step === 2 && (
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={onPlaceOrder}
          disabled={placing}
          className="mt-5 w-full bg-[#FF9900] hover:bg-[#e88a00] text-[#131921] font-bold py-3 rounded-full text-sm transition-all duration-200 flex items-center justify-center gap-2 disabled:opacity-70"
        >
          {placing ? (
            <>
              <span className="w-4 h-4 border-2 border-[#131921]/30 border-t-[#131921] rounded-full animate-spin" />
              Placing Order...
            </>
          ) : (
            <>
              <Lock size={14} />
              Place Your Order
            </>
          )}
        </motion.button>
      )}

      <div className="mt-4 flex items-center gap-2 text-xs text-gray-500">
        <Shield size={12} className="text-green-600 flex-shrink-0" />
        <span>Secure checkout. Your data is protected.</span>
      </div>

      {shipping === 0 && (
        <div className="mt-2 flex items-center gap-2 text-xs text-green-600">
          <Truck size={12} className="flex-shrink-0" />
          <span>Your order qualifies for FREE shipping.</span>
        </div>
      )}
    </motion.aside>
  );
}

// ─── Step 1: Shipping ─────────────────────────────────────────────────────────
function ShippingStep({
  form,
  onChange,
  onNext,
}: {
  form: ShippingForm;
  onChange: (f: ShippingForm) => void;
  onNext: () => void;
}) {
  const [errors, setErrors] = useState<Partial<ShippingForm>>({});

  function validate() {
    const e: Partial<ShippingForm> = {};
    if (!form.fullName.trim()) e.fullName = "Full name is required";
    if (!form.addressLine1.trim()) e.addressLine1 = "Address is required";
    if (!form.city.trim()) e.city = "City is required";
    if (!form.state.trim()) e.state = "State is required";
    if (!form.zip.trim()) e.zip = "ZIP code is required";
    if (!form.phone.trim()) e.phone = "Phone number is required";
    setErrors(e);
    return Object.keys(e).length === 0;
  }

  function handleNext() {
    if (validate()) onNext();
  }

  const inputClass =
    "w-full border border-gray-300 rounded-lg px-3 py-2.5 text-sm text-[#131921] focus:outline-none focus:ring-2 focus:ring-[#FF9900] focus:border-transparent transition-all duration-200 placeholder:text-gray-400";
  const errorClass = "text-red-500 text-xs mt-1";
  const labelClass = "block text-xs font-semibold text-gray-700 mb-1";

  return (
    <motion.div
      key="shipping"
      variants={stepVariants}
      initial="hidden"
      animate="visible"
      exit="exit"
      className="space-y-5"
    >
      <div>
        <h2 className="text-xl font-bold text-[#131921] mb-1">
          Shipping Address
        </h2>
        <p className="text-sm text-gray-500">
          Enter the address where you want your order delivered.
        </p>
      </div>

      {/* Saved addresses */}
      <div className="bg-[#FFF8EE] border border-[#FF9900]/30 rounded-xl p-4">
        <p className="text-xs font-semibold text-[#131921] mb-2">
          Saved Addresses
        </p>
        <div className="flex items-start gap-3 cursor-pointer group">
          <div className="w-4 h-4 rounded-full border-2 border-[#FF9900] flex items-center justify-center mt-0.5 flex-shrink-0">
            <div className="w-2 h-2 rounded-full bg-[#FF9900]" />
          </div>
          <div>
            <p className="text-sm font-medium text-[#131921]">
              John Doe — 123 Main St, New York, NY 10001
            </p>
            <p className="text-xs text-gray-500">United States</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="sm:col-span-2">
          <label className={labelClass}>Full Name</label>
          <input
            type="text"
            className={inputClass}
            placeholder="John Doe"
            value={form.fullName}
            onChange={(e) => onChange({ ...form, fullName: e.target.value })}
          />
          {errors.fullName && <p className={errorClass}>{errors.fullName}</p>}
        </div>

        <div className="sm:col-span-2">
          <label className={labelClass}>Address Line 1</label>
          <input
            type="text"
            className={inputClass}
            placeholder="123 Main Street"
            value={form.addressLine1}
            onChange={(e) =>
              onChange({ ...form, addressLine1: e.target.value })
            }
          />
          {errors.addressLine1 && (
            <p className={errorClass}>{errors.addressLine1}</p>
          )}
        </div>

        <div className="sm:col-span-2">
          <label className={labelClass}>
            Address Line 2{" "}
            <span className="text-gray-400 font-normal">(Optional)</span>
          </label>
          <input
            type="text"
            className={inputClass}
            placeholder="Apt, Suite, Floor"
            value={form.addressLine2}
            onChange={(e) =>
              onChange({ ...form, addressLine2: e.target.value })
            }
          />
        </div>

        <div>
          <label className={labelClass}>City</label>
          <input
            type="text"
            className={inputClass}
            placeholder="New York"
            value={form.city}
            onChange={(e) => onChange({ ...form, city: e.target.value })}
          />
          {errors.city && <p className={errorClass}>{errors.city}</p>}
        </div>

        <div>
          <label className={labelClass}>State / Province</label>
          <input
            type="text"
            className={inputClass}
            placeholder="NY"
            value={form.state}
            onChange={(e) => onChange({ ...form, state: e.target.value })}
          />
          {errors.state && <p className={errorClass}>{errors.state}</p>}
        </div>

        <div>
          <label className={labelClass}>ZIP / Postal Code</label>
          <input
            type="text"
            className={inputClass}
            placeholder="10001"
            value={form.zip}
            onChange={(e) => onChange({ ...form, zip: e.target.value })}
          />
          {errors.zip && <p className={errorClass}>{errors.zip}</p>}
        </div>

        <div>
          <label className={labelClass}>Country</label>
          <select
            className={inputClass}
            value={form.country}
            onChange={(e) => onChange({ ...form, country: e.target.value })}
          >
            <option value="US">United States</option>
            <option value="CA">Canada</option>
            <option value="GB">United Kingdom</option>
            <option value="AU">Australia</option>
            <option value="IN">India</option>
          </select>
        </div>

        <div className="sm:col-span-2">
          <label className={labelClass}>Phone Number</label>
          <input
            type="tel"
            className={inputClass}
            placeholder="+1 (555) 000-0000"
            value={form.phone}
            onChange={(e) => onChange({ ...form, phone: e.target.value })}
          />
          {errors.phone && <p className={errorClass}>{errors.phone}</p>}
        </div>
      </div>

      <motion.button
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        onClick={handleNext}
        className="w-full bg-[#FF9900] hover:bg-[#e88a00] text-[#131921] font-bold py-3 rounded-full text-sm transition-all duration-200 flex items-center justify-center gap-2"
      >
        Continue to Payment
        <ChevronRight size={16} />
      </motion.button>
    </motion.div>
  );
}

// ─── Step 2: Payment ──────────────────────────────────────────────────────────
function PaymentStep({
  form,
  onChange,
  onNext,
  onBack,
}: {
  form: PaymentForm;
  onChange: (f: PaymentForm) => void;
  onNext: () => void;
  onBack: () => void;
}) {
  const inputClass =
    "w-full border border-gray-300 rounded-lg px-3 py-2.5 text-sm text-[#131921] focus:outline-none focus:ring-2 focus:ring-[#FF9900] focus:border-transparent transition-all duration-200 placeholder:text-gray-400";
  const labelClass = "block text-xs font-semibold text-gray-700 mb-1";

  const methods = [
    {
      id: "card" as const,
      label: "Credit / Debit Card",
      icon: <CreditCard size={18} />,
      desc: "Visa, Mastercard, Amex, Discover",
    },
    {
      id: "upi" as const,
      label: "UPI / Digital Wallet",
      icon: <Smartphone size={18} />,
      desc: "Google Pay, PhonePe, Paytm",
    },
    {
      id: "cod" as const,
      label: "Cash on Delivery",
      icon: <Package size={18} />,
      desc: "Pay when your order arrives",
    },
  ];

  return (
    <motion.div
      key="payment"
      variants={stepVariants}
      initial="hidden"
      animate="visible"
      exit="exit"
      className="space-y-5"
    >
      <div>
        <h2 className="text-xl font-bold text-[#131921] mb-1">
          Payment Method
        </h2>
        <p className="text-sm text-gray-500">
          Choose how you would like to pay for your order.
        </p>
      </div>

      {/* Method selector */}
      <div className="space-y-3">
        {methods.map((m) => (
          <motion.div
            key={m.id}
            whileHover={{ scale: 1.01 }}
            onClick={() => onChange({ ...form, method: m.id })}
            className={`flex items-center gap-4 p-4 rounded-xl border-2 cursor-pointer transition-all duration-200 ${
              form.method === m.id
                ? "border-[#FF9900] bg-[#FFF8EE]"
                : "border-gray-200 bg-white hover:border-gray-300"
            }`}
          >
            <div
              className={`w-5 h-5 rounded-full border-2 flex items-center justify-center flex-shrink-0 ${
                form.method === m.id
                  ? "border-[#FF9900]"
                  : "border-gray-300"
              }`}
            >
              {form.method === m.id && (
                <div className="w-2.5 h-2.5 rounded-full bg-[#FF9900]" />
              )}
            </div>
            <div
              className={`${
                form.method === m.id ? "text-[#FF9900]" : "text-gray-400"
              }`}
            >
              {m.icon}
            </div>
            <div>
              <p className="text-sm font-semibold text-[#131921]">{m.label}</p>
              <p className="text-xs text-gray-500">{m.desc}</p>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Card fields */}
      <AnimatePresence mode="wait">
        {form.method === "card" && (
          <motion.div
            key="card-fields"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="overflow-hidden"
          >
            <div className="bg-gray-50 rounded-xl p-4 space-y-4 border border-gray-100">
              <div>
                <label className={labelClass}>Card Number</label>
                <input
                  type="text"
                  className={inputClass}
                  placeholder="1234 5678 9012 3456"
                  maxLength={19}
                  value={form.cardNumber}
                  onChange={(e) => {
                    const raw = e.target.value.replace(/\D/g, "").slice(0, 16);
                    const formatted = raw.replace(/(.{4})/g, "$1 ").trim();
                    onChange({ ...form, cardNumber: formatted });
                  }}
                />
              </div>
              <div>
                <label className={labelClass}>Name on Card</label>
                <input
                  type="text"
                  className={inputClass}
                  placeholder="John Doe"
                  value={form.cardName}
                  onChange={(e) =>
                    onChange({ ...form, cardName: e.target.value })
                  }
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className={labelClass}>Expiry Date</label>
                  <input
                    type="text"
                    className={inputClass}
                    placeholder="MM / YY"
                    maxLength={7}
                    value={form.expiry}
                    onChange={(e) => {
                      const raw = e.target.value.replace(/\D/g, "").slice(0, 4);
                      const formatted =
                        raw.length > 2
                          ? raw.slice(0, 2) + " / " + raw.slice(2)
                          : raw;
                      onChange({ ...form, expiry: formatted });
                    }}
                  />
                </div>
                <div>
                  <label className={labelClass}>CVV</label>
                  <input
                    type="password"
                    className={inputClass}
                    placeholder="•••"
                    maxLength={4}
                    value={form.cvv}
                    onChange={(e) =>
                      onChange({
                        ...form,
                        cvv: e.target.value.replace(/\D/g, "").slice(0, 4),
                      })
                    }
                  />
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {form.method === "upi" && (
          <motion.div
            key="upi-fields"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="overflow-hidden"
          >
            <div className="bg-gray-50 rounded-xl p-4 border border-gray-100">
              <label className={labelClass}>UPI ID</label>
              <input
                type="text"
                className={inputClass}
                placeholder="yourname@upi"
                value={form.upiId}
                onChange={(e) =>
                  onChange({ ...form, upiId: e.target.value })
                }
              />
              <p className="text-xs text-gray-400 mt-2">
                Enter your UPI ID linked to Google Pay, PhonePe, or any UPI app.
              </p>
            </div>
          </motion.div>
        )}

        {form.method === "cod" && (
          <motion.div
            key="cod-info"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="overflow-hidden"
          >
            <div className="bg-green-50 rounded-xl p-4 border border-green-100 flex items-start gap-3">
              <Check size={16} className="text-green-600 mt-0.5 flex-shrink-0" />
              <div>
                <p className="text-sm font-semibold text-green-800">
                  Cash on Delivery selected
                </p>
                <p className="text-xs text-green-700 mt-1">
                  Pay in cash when your order is delivered to your doorstep. No
                  advance payment required.
                </p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="flex gap-3">
        <button
          onClick={onBack}
          className="flex-1 border border-gray-300 text-gray-700 font-semibold py-3 rounded-full text-sm hover:bg-gray-50 transition-all duration-200"
        >
          Back
        </button>
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={onNext}
          className="flex-[2] bg-[#FF9900] hover:bg-[#e88a00] text-[#131921] font-bold py-3 rounded-full text-sm transition-all duration-200 flex items-center justify-center gap-2"
        >
          Review Order
          <ChevronRight size={16} />
        </motion.button>
      </div>
    </motion.div>
  );
}

// ─── Step 3: Review ───────────────────────────────────────────────────────────
function ReviewStep({
  shipping,
  payment,
  onBack,
  onPlaceOrder,
  placing,
}: {
  shipping: ShippingForm;
  payment: PaymentForm;
  onBack: () => void;
  onPlaceOrder: () => void;
  placing: boolean;
}) {
  const subtotal = CART_ITEMS.reduce((acc, i) => acc + i.price * i.qty, 0);
  const shippingCost = subtotal > 500 ? 0 : 9.99;
  const tax = subtotal * 0.08;
  const total = subtotal + shippingCost + tax;

  const paymentLabel =
    payment.method === "card"
      ? `Card ending in ${(payment.cardNumber ?? "").replace(/\s/g, "").slice(-4) || "••••"}`
      : payment.method === "upi"
      ? `UPI: ${payment.upiId || "—"}`
      : "Cash on Delivery";

  return (
    <motion.div
      key="review"
      variants={stepVariants}
      initial="hidden"
      animate="visible"
      exit="exit"
      className="space-y-5"
    >
      <div>
        <h2 className="text-xl font-bold text-[#131921] mb-1">Review Order</h2>
        <p className="text-sm text-gray-500">
          Please review your order details before placing it.
        </p>
      </div>

      {/* Shipping summary */}
      <div className="bg-gray-50 rounded-xl p-4 border border-gray-100">
        <div className="flex items-center justify-between mb-2">
          <p className="text-xs font-bold text-gray-500 uppercase tracking-wide">
            Shipping To
          </p>
          <button
            onClick={onBack}
            className="text-xs text-[#007185] hover:text-[#c45500] hover:underline transition-colors"
          >
            Edit
          </button>
        </div>
        <p className="text-sm font-semibold text-[#131921]">
          {shipping.fullName || "—"}
        </p>
        <p className="text-sm text-gray-600">
          {[shipping.addressLine1, shipping.addressLine2]
            .filter(Boolean)
            .join(", ")}
        </p>
        <p className="text-sm text-gray-600">
          {[shipping.city, shipping.state, shipping.zip]
            .filter(Boolean)
            .join(", ")}
        </p>
        <p className="text-sm text-gray-600">{shipping.country}</p>
        <p className="text-sm text-gray-600 mt-1">{shipping.phone}</p>
      </div>

      {/* Payment summary */}
      <div className="bg-gray-50 rounded-xl p-4 border border-gray-100">
        <div className="flex items-center justify-between mb-2">
          <p className="text-xs font-bold text-gray-500 uppercase tracking-wide">
            Payment
          </p>
        </div>
        <div className="flex items-center gap-2">
          {payment.method === "card" && (
            <CreditCard size={16} className="text-gray-500" />
          )}
          {payment.method === "upi" && (
            <Smartphone size={16} className="text-gray-500" />
          )}
          {payment.method === "cod" && (
            <Package size={16} className="text-gray-500" />
          )}
          <p className="text-sm font-semibold text-[#131921]">{paymentLabel}</p>
        </div>
      </div>

      {/* Items */}
      <div className="space-y-3">
        <p className="text-xs font-bold text-gray-500 uppercase tracking-wide">
          Items ({CART_ITEMS.reduce((a, i) => a + i.qty, 0)})
        </p>
        {CART_ITEMS.map((item) => (
          <div
            key={item.id}
            className="flex gap-3 items-start bg-white rounded-xl p-3 border border-gray-100"
          >
            <img
              src={item.image}
              alt={item.name}
              className="w-16 h-16 object-cover rounded-lg border border-black/5 flex-shrink-0"
              onError={(e) => {
                (e.target as HTMLImageElement).src =
                  "https://via.placeholder.com/64x64/f3f3f3/999?text=img";
              }}
            />
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-[#131921] leading-tight line-clamp-2">
                {item.name}
              </p>
              <p className="text-xs text-gray-500 mt-0.5">
                {item.brand} · {item.color}
              </p>
              <p className="text-xs text-gray-500">Qty: {item.qty}</p>
              {item.prime && (
                <span className="text-[#00A8E1] font-extrabold text-[9px] tracking-wide">
                  prime
                </span>
              )}
            </div>
            <div className="text-right flex-shrink-0">
              <p className="text-sm font-bold text-[#131921]">
                {formatPrice(item.price * item.qty)}
              </p>
              {item.originalPrice && (
                <p className="text-xs text-gray-400 line-through">
                  {formatPrice(item.originalPrice * item.qty)}
                </p>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Totals */}
      <div className="bg-gray-50 rounded-xl p-4 border border-gray-100 space-y-2">
        <div className="flex justify-between text-sm text-gray-600">
          <span>Subtotal</span>
          <span>{formatPrice(subtotal)}</span>
        </div>
        <div className="flex justify-between text-sm text-gray-600">
          <span>Shipping</span>
          <span className={shippingCost === 0 ? "text-green-600 font-medium" : ""}>
            {shippingCost === 0 ? "FREE" : formatPrice(shippingCost)}
          </span>
        </div>
        <div className="flex justify-between text-sm text-gray-600">
          <span>Tax (8%)</span>
          <span>{formatPrice(tax)}</span>
        </div>
        <div className="border-t border-gray-200 pt-2 flex justify-between text-base font-bold text-[#131921]">
          <span>Order Total</span>
          <span className="text-[#B12704]">{formatPrice(total)}</span>
        </div>
      </div>

      <div className="flex gap-3">
        <button
          onClick={onBack}
          className="flex-1 border border-gray-300 text-gray-700 font-semibold py-3 rounded-full text-sm hover:bg-gray-50 transition-all duration-200"
        >
          Back
        </button>
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={onPlaceOrder}
          disabled={placing}
          className="flex-[2] bg-[#FF9900] hover:bg-[#e88a00] text-[#131921] font-bold py-3 rounded-full text-sm transition-all duration-200 flex items-center justify-center gap-2 disabled:opacity-70"
        >
          {placing ? (
            <>
              <span className="w-4 h-4 border-2 border-[#131921]/30 border-t-[#131921] rounded-full animate-spin" />
              Placing Order...
            </>
          ) : (
            <>
              <Lock size={14} />
              Place Your Order
            </>
          )}
        </motion.button>
      </div>

      <p className="text-xs text-gray-400 text-center leading-relaxed">
        By placing your order, you agree to ShopNow's{" "}
        <Link href="/conditions" className="text-[#007185] hover:underline">
          Conditions of Use
        </Link>{" "}
        and{" "}
        <Link href="/privacy" className="text-[#007185] hover:underline">
          Privacy Notice
        </Link>
        .
      </p>
    </motion.div>
  );
}

// ─── Main Checkout Page ───────────────────────────────────────────────────────
export default function CheckoutPage() {
  const [step, setStep] = useState(0);
  const [placing, setPlacing] = useState(false);

  const [shipping, setShipping] = useState<ShippingForm>({
    fullName: "",
    addressLine1: "",
    addressLine2: "",
    city: "",
    state: "",
    zip: "",
    country: "US",
    phone: "",
  });

  const [payment, setPayment] = useState<PaymentForm>({
    method: "card",
    cardNumber: "",
    cardName: "",
    expiry: "",
    cvv: "",
    upiId: "",
  });

  function handlePlaceOrder() {
    setPlacing(true);
    setTimeout(() => {
      window.location.href = "/order-confirmation";
    }, 1800);
  }

  return (
    <div className="min-h-screen bg-[#EAEDED]">
      {/* Page header */}
      <div className="bg-[#131921] py-4 px-4">
        <div className="max-w-[1200px] mx-auto flex items-center justify-between">
          <Link href="/" className="flex items-center gap-1">
            <span className="text-white font-extrabold text-xl tracking-tight">
              shop
            </span>
            <span className="text-[#FF9900] font-extrabold text-xl tracking-tight">
              now
            </span>
            <span className="text-[#FF9900] text-xs font-bold">.com</span>
          </Link>
          <div className="flex items-center gap-2 text-white text-xs">
            <Lock size={12} />
            <span>Secure Checkout</span>
          </div>
        </div>
      </div>

      <div className="max-w-[1200px] mx-auto px-4 py-8">
        <h1 className="text-2xl font-bold text-[#131921] mb-6">Checkout</h1>

        {/* Stepper */}
        <div className="flex items-center mb-8">
          {STEPS.map((label, i) => (
            <div key={label} className="flex items-center flex-1 last:flex-none">
              <div className="flex items-center gap-2">
                <div
                  className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold transition-all duration-300 ${
                    i < step
                      ? "bg-green-500 text-white"
                      : i === step
                      ? "bg-[#FF9900] text-[#131921]"
                      : "bg-gray-200 text-gray-400"
                  }`}
                >
                  {i < step ? <Check size={14} /> : i + 1}
                </div>
                <span
                  className={`text-xs font-semibold hidden sm:block transition-colors duration-300 ${
                    i === step
                      ? "text-[#131921]"
                      : i < step
                      ? "text-green-600"
                      : "text-gray-400"
                  }`}
                >
                  {label}
                </span>
              </div>
              {i < STEPS.length - 1 && (
                <div
                  className={`flex-1 h-0.5 mx-3 transition-all duration-500 ${
                    i < step ? "bg-green-400" : "bg-gray-200"
                  }`}
                />
              )}
            </div>
          ))}
        </div>

        {/* Main layout */}
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_360px] gap-6">
          {/* Step content */}
          <div className="bg-white rounded-2xl border border-black/5 shadow-[0_1px_2px_rgba(0,0,0,0.04),0_8px_24px_-8px_rgba(0,0,0,0.12)] p-6 md:p-8">
            <AnimatePresence mode="wait">
              {step === 0 && (
                <ShippingStep
                  form={shipping}
                  onChange={setShipping}
                  onNext={() => setStep(1)}
                />
              )}
              {step === 1 && (
                <PaymentStep
                  form={payment}
                  onChange={setPayment}
                  onNext={() => setStep(2)}
                  onBack={() => setStep(0)}
                />
              )}
              {step === 2 && (
                <ReviewStep
                  shipping={shipping}
                  payment={payment}
                  onBack={() => setStep(1)}
                  onPlaceOrder={handlePlaceOrder}
                  placing={placing}
                />
              )}
            </AnimatePresence>
          </div>

          {/* Order summary */}
          <OrderSummaryPanel
            items={CART_ITEMS}
            step={step}
            onPlaceOrder={handlePlaceOrder}
            placing={placing}
          />
        </div>
      </div>
    </div>
  );
}