"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  fadeInUp,
  fadeIn,
  staggerContainer,
  scaleIn,
  slideInLeft,
  slideInRight,
} from "@/lib/motion";
import { CheckCircle, TrendingUp, Package, DollarSign, Star, ArrowRight, ShieldCheck, Globe, BarChart2, Truck, Users, ChevronDown, ChevronUp, Sparkles, Clock, Award } from 'lucide-react';
import { APP_NAME } from "@/lib/data";
import { useTranslations } from "next-intl";

const STEPS = [
  {
    number: "01",
    title: "Create your seller account",
    description:
      "Register with your business details, tax information, and bank account. Setup takes less than 30 minutes.",
    icon: Users,
  },
  {
    number: "02",
    title: "List your products",
    description:
      "Add products individually or upload a bulk spreadsheet. Our tools make listing fast and accurate.",
    icon: Package,
  },
  {
    number: "03",
    title: "Customers discover and buy",
    description:
      "Your listings appear across ShopNow search results, category pages, and personalized recommendations.",
    icon: Globe,
  },
  {
    number: "04",
    title: "Get paid reliably",
    description:
      "Funds are deposited directly to your bank account every 14 days, with full transparency on every transaction.",
    icon: DollarSign,
  },
];

const BENEFITS = [
  {
    icon: TrendingUp,
    title: "Reach 300M+ customers",
    description:
      "Tap into ShopNow's massive, loyal customer base across 180+ countries. Your products, in front of buyers who are ready to purchase.",
  },
  {
    icon: ShieldCheck,
    title: "Seller protection built in",
    description:
      "Our A-to-Z Guarantee and fraud detection tools protect you from bad actors, chargebacks, and false claims.",
  },
  {
    icon: BarChart2,
    title: "Powerful analytics dashboard",
    description:
      "Track sales, conversion rates, inventory levels, and customer feedback in real time from a single dashboard.",
  },
  {
    icon: Truck,
    title: "Fulfillment by ShopNow (FBS)",
    description:
      "Send inventory to our warehouses and we handle storage, packing, shipping, and returns on your behalf.",
  },
  {
    icon: Sparkles,
    title: "Advertising tools",
    description:
      "Boost visibility with Sponsored Products, Sponsored Brands, and display ads. Set your own budget and bids.",
  },
  {
    icon: Award,
    title: "Brand Registry",
    description:
      "Enroll your brand to unlock enhanced content, brand stores, and proactive IP protection across the marketplace.",
  },
];

const PLANS = [
  {
    name: "Individual",
    price: "$0",
    period: "per month",
    perSale: "+ $0.99 per item sold",
    highlight: false,
    description: "Best for sellers listing fewer than 40 items per month.",
    features: [
      "No monthly subscription fee",
      "Pay $0.99 per item sold",
      "Access to all product categories",
      "Basic seller tools",
      "Standard customer support",
    ],
    cta: "Start for free",
  },
  {
    name: "Professional",
    price: "$39.99",
    period: "per month",
    perSale: "No per-item fee",
    highlight: true,
    description: "Best for growing businesses and high-volume sellers.",
    features: [
      "Unlimited listings",
      "No per-item selling fee",
      "Advanced reporting and analytics",
      "Advertising and promotional tools",
      "Bulk listing and inventory tools",
      "Priority seller support",
      "Eligibility for top placement",
    ],
    cta: "Start selling professionally",
  },
];

const FAQS = [
  {
    question: "How much does it cost to sell on ShopNow?",
    answer:
      "Individual sellers pay $0.99 per item sold with no monthly fee. Professional sellers pay $39.99 per month with no per-item fee. Both plans include referral fees that vary by category, typically between 6% and 15% of the sale price.",
  },
  {
    question: "How do I get paid?",
    answer:
      "ShopNow deposits your earnings directly to your bank account every 14 days. You can view a full breakdown of each disbursement, including fees, refunds, and adjustments, in your Seller Central dashboard.",
  },
  {
    question: "Can I sell internationally?",
    answer:
      "Yes. ShopNow operates marketplaces in over 20 countries. Once you have an active seller account, you can expand to additional marketplaces through the Global Selling program with a single unified account.",
  },
  {
    question: "What is Fulfillment by ShopNow (FBS)?",
    answer:
      "FBS lets you send your inventory to ShopNow fulfillment centers. We store your products, then pick, pack, and ship orders to customers. FBS products are also eligible for Prime two-day delivery, which can significantly boost conversion.",
  },
  {
    question: "How do I handle returns?",
    answer:
      "ShopNow provides a standardized returns process. Customers initiate returns through their account, and you can set your own return policies within ShopNow guidelines. FBS sellers have returns handled automatically by ShopNow.",
  },
  {
    question: "What categories can I sell in?",
    answer:
      "Most categories are open to all sellers. Some categories (such as fine jewelry, medical devices, and collectibles) require prior approval. You can check category requirements in Seller Central before listing.",
  },
];

const TESTIMONIALS = [
  {
    name: "Maria Chen",
    business: "Artisan Home Goods",
    avatar: "/images/seller-maria-chen.jpg",
    quote:
      "Within six months of joining ShopNow, my revenue tripled. The FBS program completely changed how I run my business. I focus on sourcing great products and ShopNow handles the rest.",
    rating: 5,
    revenue: "$240K",
    period: "annual revenue",
  },
  {
    name: "James Okafor",
    business: "TechGadgets Pro",
    avatar: "/images/seller-james-okafor.jpg",
    quote:
      "The analytics tools are genuinely excellent. I can see exactly which products are trending, where I'm losing customers in the funnel, and how my ads are performing. It's a real competitive edge.",
    rating: 5,
    revenue: "$1.2M",
    period: "annual revenue",
  },
  {
    name: "Sofia Ramirez",
    business: "Bloom Beauty Co.",
    avatar: "/images/seller-sofia-ramirez.jpg",
    quote:
      "Brand Registry gave us control over our product pages that we never had before. Fake listings dropped to zero and our conversion rate went up 40% after we added A+ content.",
    rating: 5,
    revenue: "$580K",
    period: "annual revenue",
  },
];

const STATS = [
  { value: "300M+", label: "Active customers worldwide" },
  { value: "2M+", label: "Active third-party sellers" },
  { value: "60%", label: "Of sales from third-party sellers" },
  { value: "$1B+", label: "Paid to sellers last year" },
];

export default function SellPage() {
  const t = useTranslations();
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [formData, setFormData] = useState({
    businessName: "",
    email: "",
    phone: "",
    category: "",
    monthlyVolume: "",
  });
  const [submitted, setSubmitted] = useState(false);

  function handleFormChange(
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  }

  function handleFormSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitted(true);
  }

  function toggleFaq(index: number) {
    setOpenFaq((prev) => (prev === index ? null : index));
  }

  return (
    <main className="bg-white min-h-screen">
      {/* Hero */}
      <section className="bg-[#131921] text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-[#1a2535] via-[#131921] to-[#0d1117] pointer-events-none" />
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-[#FF9900]/5 rounded-full blur-3xl pointer-events-none" />
        <div className="relative max-w-[1200px] mx-auto px-6 py-20 md:py-28 grid md:grid-cols-2 gap-12 items-center">
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
          >
            <motion.div variants={fadeInUp} className="mb-4">
              <span className="inline-flex items-center gap-2 bg-[#FF9900]/10 border border-[#FF9900]/30 text-[#FF9900] text-xs font-semibold px-3 py-1.5 rounded-full">
                <Sparkles size={12} />
                Start selling in minutes
              </span>
            </motion.div>
            <motion.h1
              variants={fadeInUp}
              className="text-4xl md:text-5xl font-extrabold leading-tight tracking-tight text-balance mb-5"
            >
              Sell on{" "}
              <span className="text-[#FF9900]">{APP_NAME}</span> and reach
              millions of customers
            </motion.h1>
            <motion.p
              variants={fadeInUp}
              className="text-[#CCCCCC] text-lg leading-relaxed mb-8 text-pretty"
            >
              Join over 2 million sellers who trust ShopNow to grow their
              business. List your products, set your prices, and start earning
              today.
            </motion.p>
            <motion.div
              variants={fadeInUp}
              className="flex flex-col sm:flex-row gap-3"
            >
              <Link
                href="#get-started"
                className="inline-flex items-center justify-center gap-2 bg-[#FF9900] hover:bg-[#e68900] text-[#131921] font-bold px-7 py-3.5 rounded-lg transition-all duration-200 text-sm shadow-[0_4px_16px_rgba(255,153,0,0.35)] hover:shadow-[0_6px_24px_rgba(255,153,0,0.45)] hover:-translate-y-0.5"
              >
                Start selling today
                <ArrowRight size={16} />
              </Link>
              <Link
                href="#how-it-works"
                className="inline-flex items-center justify-center gap-2 border border-white/20 hover:border-white/50 text-white px-7 py-3.5 rounded-lg transition-all duration-200 text-sm hover:bg-white/5"
              >
                See how it works
              </Link>
            </motion.div>
          </motion.div>

          <motion.div
            variants={slideInRight}
            initial="hidden"
            animate="visible"
            className="hidden md:block"
          >
            <div className="relative">
              <div className="bg-[#1e2a3a] border border-white/10 rounded-2xl p-6 shadow-[0_8px_40px_rgba(0,0,0,0.4)]">
                <div className="flex items-center justify-between mb-5">
                  <span className="text-white font-bold text-sm">
                    Seller Dashboard
                  </span>
                  <span className="text-[#FF9900] text-xs font-semibold bg-[#FF9900]/10 px-2 py-1 rounded-full">
                    Live
                  </span>
                </div>
                <div className="grid grid-cols-2 gap-3 mb-5">
                  {[
                    { label: "Today's Sales", value: "$1,284", change: "+12%" },
                    { label: "Orders", value: "47", change: "+8%" },
                    { label: "Inventory", value: "1,203", change: "units" },
                    { label: "Rating", value: "4.9", change: "★ 98% pos." },
                  ].map((stat) => (
                    <div
                      key={stat.label}
                      className="bg-[#131921] rounded-xl p-3 border border-white/5"
                    >
                      <p className="text-[#AAAAAA] text-[10px] mb-1">
                        {stat.label}
                      </p>
                      <p className="text-white font-bold text-lg leading-none">
                        {stat.value}
                      </p>
                      <p className="text-[#FF9900] text-[10px] mt-1">
                        {stat.change}
                      </p>
                    </div>
                  ))}
                </div>
                <div className="space-y-2">
                  {[
                    { name: "Wireless Headphones", sold: 18, revenue: "$3,240" },
                    { name: "Laptop Stand", sold: 12, revenue: "$840" },
                    { name: "USB-C Hub", sold: 9, revenue: "$450" },
                  ].map((item) => (
                    <div
                      key={item.name}
                      className="flex items-center justify-between bg-[#131921] rounded-lg px-3 py-2 border border-white/5"
                    >
                      <span className="text-white text-xs">{item.name}</span>
                      <span className="text-[#AAAAAA] text-xs">
                        {item.sold} sold
                      </span>
                      <span className="text-[#FF9900] text-xs font-semibold">
                        {item.revenue}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
              <div className="absolute -bottom-4 -right-4 bg-[#FF9900] text-[#131921] rounded-xl px-4 py-2 text-xs font-bold shadow-lg">
                +23% this month
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Stats bar */}
      <section className="bg-[#F0F2F2] border-b border-gray-200">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
          className="max-w-[1200px] mx-auto px-6 py-8 grid grid-cols-2 md:grid-cols-4 gap-6"
        >
          {STATS.map((stat) => (
            <motion.div
              key={stat.label}
              variants={scaleIn}
              className="text-center"
            >
              <p className="text-3xl font-extrabold text-[#131921] tracking-tight">
                {stat.value}
              </p>
              <p className="text-gray-500 text-sm mt-1">{stat.label}</p>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* How it works */}
      <section id="how-it-works" className="py-20 bg-white">
        <div className="max-w-[1200px] mx-auto px-6">
          <motion.div
            variants={fadeInUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-60px" }}
            className="text-center mb-14"
          >
            <h2 className="text-3xl md:text-4xl font-extrabold text-[#131921] tracking-tight mb-3">
              How selling on ShopNow works
            </h2>
            <p className="text-gray-500 text-lg max-w-xl mx-auto text-pretty">
              From registration to your first sale, we make the process simple
              and transparent.
            </p>
          </motion.div>

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-60px" }}
            className="grid md:grid-cols-4 gap-8"
          >
            {STEPS.map((step) => {
              const Icon = step.icon;
              return (
                <motion.div
                  key={step.number}
                  variants={fadeInUp}
                  whileHover={{ y: -4 }}
                  className="relative flex flex-col items-center text-center group"
                >
                  <div className="w-14 h-14 rounded-2xl bg-[#FF9900]/10 border border-[#FF9900]/20 flex items-center justify-center mb-4 group-hover:bg-[#FF9900]/20 transition-colors duration-200">
                    <Icon size={24} className="text-[#FF9900]" />
                  </div>
                  <span className="text-[#FF9900] font-extrabold text-xs tracking-widest mb-2">
                    STEP {step.number}
                  </span>
                  <h3 className="text-[#131921] font-bold text-base mb-2">
                    {step.title}
                  </h3>
                  <p className="text-gray-500 text-sm leading-relaxed">
                    {step.description}
                  </p>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-20 bg-[#F7F8FA]">
        <div className="max-w-[1200px] mx-auto px-6">
          <motion.div
            variants={slideInLeft}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-60px" }}
            className="mb-14"
          >
            <h2 className="text-3xl md:text-4xl font-extrabold text-[#131921] tracking-tight mb-3">
              Everything you need to succeed
            </h2>
            <p className="text-gray-500 text-lg max-w-xl text-pretty">
              ShopNow gives sellers the tools, reach, and support to build a
              thriving business at any scale.
            </p>
          </motion.div>

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-60px" }}
            className="grid md:grid-cols-3 gap-6"
          >
            {BENEFITS.map((benefit) => {
              const Icon = benefit.icon;
              return (
                <motion.div
                  key={benefit.title}
                  variants={scaleIn}
                  whileHover={{
                    y: -4,
                    boxShadow:
                      "0 8px 32px rgba(0,0,0,0.10)",
                  }}
                  className="bg-white rounded-2xl p-6 border border-gray-100 shadow-[0_1px_4px_rgba(0,0,0,0.06)] transition-all duration-300"
                >
                  <div className="w-11 h-11 rounded-xl bg-[#FF9900]/10 flex items-center justify-center mb-4">
                    <Icon size={20} className="text-[#FF9900]" />
                  </div>
                  <h3 className="text-[#131921] font-bold text-base mb-2">
                    {benefit.title}
                  </h3>
                  <p className="text-gray-500 text-sm leading-relaxed">
                    {benefit.description}
                  </p>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </section>

      {/* Pricing */}
      <section className="py-20 bg-white">
        <div className="max-w-[1200px] mx-auto px-6">
          <motion.div
            variants={fadeInUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-60px" }}
            className="text-center mb-14"
          >
            <h2 className="text-3xl md:text-4xl font-extrabold text-[#131921] tracking-tight mb-3">
              Simple, transparent pricing
            </h2>
            <p className="text-gray-500 text-lg max-w-xl mx-auto text-pretty">
              Choose the plan that fits your selling volume. Upgrade or downgrade
              at any time.
            </p>
          </motion.div>

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-60px" }}
            className="grid md:grid-cols-2 gap-8 max-w-3xl mx-auto"
          >
            {PLANS.map((plan) => (
              <motion.div
                key={plan.name}
                variants={scaleIn}
                whileHover={{ y: -4 }}
                className={`rounded-2xl p-8 border transition-all duration-300 ${
                  plan.highlight
                    ? "bg-[#131921] border-[#FF9900]/40 shadow-[0_8px_40px_rgba(255,153,0,0.15)]"
                    : "bg-white border-gray-200 shadow-[0_1px_4px_rgba(0,0,0,0.06)]"
                }`}
              >
                {plan.highlight && (
                  <span className="inline-block bg-[#FF9900] text-[#131921] text-xs font-bold px-3 py-1 rounded-full mb-4">
                    Most Popular
                  </span>
                )}
                <h3
                  className={`font-extrabold text-xl mb-1 ${
                    plan.highlight ? "text-white" : "text-[#131921]"
                  }`}
                >
                  {plan.name}
                </h3>
                <p
                  className={`text-sm mb-4 ${
                    plan.highlight ? "text-[#AAAAAA]" : "text-gray-500"
                  }`}
                >
                  {plan.description}
                </p>
                <div className="mb-1">
                  <span
                    className={`text-4xl font-extrabold tracking-tight ${
                      plan.highlight ? "text-[#FF9900]" : "text-[#131921]"
                    }`}
                  >
                    {plan.price}
                  </span>
                  <span
                    className={`text-sm ml-1 ${
                      plan.highlight ? "text-[#AAAAAA]" : "text-gray-400"
                    }`}
                  >
                    {plan.period}
                  </span>
                </div>
                <p
                  className={`text-xs mb-6 ${
                    plan.highlight ? "text-[#AAAAAA]" : "text-gray-400"
                  }`}
                >
                  {plan.perSale}
                </p>
                <ul className="space-y-3 mb-8">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-2">
                      <CheckCircle
                        size={16}
                        className="text-[#FF9900] flex-shrink-0 mt-0.5"
                      />
                      <span
                        className={`text-sm ${
                          plan.highlight ? "text-[#DDDDDD]" : "text-gray-600"
                        }`}
                      >
                        {feature}
                      </span>
                    </li>
                  ))}
                </ul>
                <Link
                  href="#get-started"
                  className={`block text-center font-bold text-sm px-6 py-3 rounded-lg transition-all duration-200 ${
                    plan.highlight
                      ? "bg-[#FF9900] hover:bg-[#e68900] text-[#131921] shadow-[0_4px_16px_rgba(255,153,0,0.3)]"
                      : "bg-[#131921] hover:bg-[#1e2a3a] text-white"
                  }`}
                >
                  {plan.cta}
                </Link>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-[#F7F8FA]">
        <div className="max-w-[1200px] mx-auto px-6">
          <motion.div
            variants={fadeInUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-60px" }}
            className="text-center mb-14"
          >
            <h2 className="text-3xl md:text-4xl font-extrabold text-[#131921] tracking-tight mb-3">
              Sellers who grew with ShopNow
            </h2>
            <p className="text-gray-500 text-lg max-w-xl mx-auto text-pretty">
              Real stories from real sellers who built their businesses on our
              platform.
            </p>
          </motion.div>

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-60px" }}
            className="grid md:grid-cols-3 gap-6"
          >
            {TESTIMONIALS.map((testimonial) => (
              <motion.div
                key={testimonial.name}
                variants={fadeInUp}
                whileHover={{ y: -4 }}
                className="bg-white rounded-2xl p-6 border border-gray-100 shadow-[0_1px_4px_rgba(0,0,0,0.06)] flex flex-col transition-all duration-300"
              >
                <div className="flex items-center gap-1 mb-4">
                  {Array.from({ length: testimonial.rating }).map((_, i) => (
                    <Star
                      key={i}
                      size={14}
                      className="text-[#FF9900] fill-[#FF9900]"
                    />
                  ))}
                </div>
                <p className="text-gray-600 text-sm leading-relaxed mb-6 flex-1">
                  &ldquo;{testimonial.quote}&rdquo;
                </p>
                <div className="flex items-center gap-3 pt-4 border-t border-gray-100">
                  <img
                    src={testimonial.avatar}
                    alt={testimonial.name}
                    className="w-10 h-10 rounded-full object-cover ring-2 ring-[#FF9900]/20"
                    onError={(e) => {
                      (e.target as HTMLImageElement).src =
                        "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='40' height='40' viewBox='0 0 40 40'%3E%3Crect width='40' height='40' fill='%23F0F2F2'/%3E%3Ccircle cx='20' cy='16' r='7' fill='%23CCCCCC'/%3E%3Cellipse cx='20' cy='34' rx='12' ry='8' fill='%23CCCCCC'/%3E%3C/svg%3E";
                    }}
                  />
                  <div className="flex-1 min-w-0">
                    <p className="text-[#131921] font-bold text-sm truncate">
                      {testimonial.name}
                    </p>
                    <p className="text-gray-400 text-xs truncate">
                      {testimonial.business}
                    </p>
                  </div>
                  <div className="text-right flex-shrink-0">
                    <p className="text-[#FF9900] font-extrabold text-sm">
                      {testimonial.revenue}
                    </p>
                    <p className="text-gray-400 text-[10px]">
                      {testimonial.period}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20 bg-white">
        <div className="max-w-[800px] mx-auto px-6">
          <motion.div
            variants={fadeInUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-60px" }}
            className="text-center mb-14"
          >
            <h2 className="text-3xl md:text-4xl font-extrabold text-[#131921] tracking-tight mb-3">
              Frequently asked questions
            </h2>
            <p className="text-gray-500 text-lg text-pretty">
              Everything you need to know before you start selling.
            </p>
          </motion.div>

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-60px" }}
            className="space-y-3"
          >
            {FAQS.map((faq, index) => (
              <motion.div
                key={faq.question}
                variants={fadeInUp}
                className="border border-gray-200 rounded-xl overflow-hidden"
              >
                <button
                  onClick={() => toggleFaq(index)}
                  className="w-full flex items-center justify-between px-5 py-4 text-left hover:bg-gray-50 transition-colors duration-150"
                >
                  <span className="text-[#131921] font-semibold text-sm pr-4">
                    {faq.question}
                  </span>
                  {openFaq === index ? (
                    <ChevronUp
                      size={18}
                      className="text-[#FF9900] flex-shrink-0"
                    />
                  ) : (
                    <ChevronDown
                      size={18}
                      className="text-gray-400 flex-shrink-0"
                    />
                  )}
                </button>
                {openFaq === index && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.25, ease: "easeOut" }}
                    className="px-5 pb-4"
                  >
                    <p className="text-gray-500 text-sm leading-relaxed">
                      {faq.answer}
                    </p>
                  </motion.div>
                )}
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Get Started Form */}
      <section
        id="get-started"
        className="py-20 bg-[#131921] relative overflow-hidden"
      >
        <div className="absolute inset-0 bg-gradient-to-br from-[#1a2535] via-[#131921] to-[#0d1117] pointer-events-none" />
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-[#FF9900]/5 rounded-full blur-3xl pointer-events-none" />
        <div className="relative max-w-[600px] mx-auto px-6">
          <motion.div
            variants={fadeInUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-60px" }}
            className="text-center mb-10"
          >
            <h2 className="text-3xl md:text-4xl font-extrabold text-white tracking-tight mb-3">
              Ready to start selling?
            </h2>
            <p className="text-[#CCCCCC] text-lg text-pretty">
              Tell us about your business and a ShopNow seller advisor will reach
              out within one business day.
            </p>
          </motion.div>

          {submitted ? (
            <motion.div
              variants={scaleIn}
              initial="hidden"
              animate="visible"
              className="bg-[#1e2a3a] border border-[#FF9900]/30 rounded-2xl p-10 text-center"
            >
              <div className="w-16 h-16 rounded-full bg-[#FF9900]/10 flex items-center justify-center mx-auto mb-4">
                <CheckCircle size={32} className="text-[#FF9900]" />
              </div>
              <h3 className="text-white font-extrabold text-xl mb-2">
                You&apos;re on the list!
              </h3>
              <p className="text-[#CCCCCC] text-sm leading-relaxed">
                Thanks for your interest in selling on ShopNow. A seller advisor
                will contact you at{" "}
                <span className="text-[#FF9900] font-semibold">
                  {formData.email || "your email"}
                </span>{" "}
                within one business day.
              </p>
              <div className="mt-6 flex items-center justify-center gap-2 text-[#AAAAAA] text-xs">
                <Clock size={12} />
                <span>Average response time: 4 hours</span>
              </div>
            </motion.div>
          ) : (
            <motion.form
              variants={fadeIn}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-60px" }}
              onSubmit={handleFormSubmit}
              className="bg-[#1e2a3a] border border-white/10 rounded-2xl p-8 space-y-4 shadow-[0_8px_40px_rgba(0,0,0,0.4)]"
            >
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[#CCCCCC] text-xs font-semibold mb-1.5">
                    Business Name
                  </label>
                  <input
                    type="text"
                    name="businessName"
                    value={formData.businessName}
                    onChange={handleFormChange}
                    placeholder="Your business name"
                    required
                    className="w-full bg-[#131921] border border-white/10 rounded-lg px-3 py-2.5 text-white text-sm placeholder-[#666] focus:outline-none focus:border-[#FF9900]/50 focus:ring-1 focus:ring-[#FF9900]/30 transition-colors duration-150"
                  />
                </div>
                <div>
                  <label className="block text-[#CCCCCC] text-xs font-semibold mb-1.5">
                    Email Address
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleFormChange}
                    placeholder="you@business.com"
                    required
                    className="w-full bg-[#131921] border border-white/10 rounded-lg px-3 py-2.5 text-white text-sm placeholder-[#666] focus:outline-none focus:border-[#FF9900]/50 focus:ring-1 focus:ring-[#FF9900]/30 transition-colors duration-150"
                  />
                </div>
              </div>
              <div>
                <label className="block text-[#CCCCCC] text-xs font-semibold mb-1.5">
                  Phone Number
                </label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleFormChange}
                  placeholder="+1 (555) 000-0000"
                  className="w-full bg-[#131921] border border-white/10 rounded-lg px-3 py-2.5 text-white text-sm placeholder-[#666] focus:outline-none focus:border-[#FF9900]/50 focus:ring-1 focus:ring-[#FF9900]/30 transition-colors duration-150"
                />
              </div>
              <div>
                <label className="block text-[#CCCCCC] text-xs font-semibold mb-1.5">
                  Primary Category
                </label>
                <select
                  name="category"
                  value={formData.category}
                  onChange={handleFormChange}
                  required
                  className="w-full bg-[#131921] border border-white/10 rounded-lg px-3 py-2.5 text-white text-sm focus:outline-none focus:border-[#FF9900]/50 focus:ring-1 focus:ring-[#FF9900]/30 transition-colors duration-150"
                >
                  <option value="">Select a category</option>
                  <option value="electronics">Electronics</option>
                  <option value="fashion">Fashion</option>
                  <option value="home">Home &amp; Garden</option>
                  <option value="books">Books</option>
                  <option value="sports">Sports</option>
                  <option value="toys">Toys</option>
                  <option value="beauty">Beauty</option>
                  <option value="automotive">Automotive</option>
                  <option value="other">Other</option>
                </select>
              </div>
              <div>
                <label className="block text-[#CCCCCC] text-xs font-semibold mb-1.5">
                  Estimated Monthly Sales Volume
                </label>
                <select
                  name="monthlyVolume"
                  value={formData.monthlyVolume}
                  onChange={handleFormChange}
                  required
                  className="w-full bg-[#131921] border border-white/10 rounded-lg px-3 py-2.5 text-white text-sm focus:outline-none focus:border-[#FF9900]/50 focus:ring-1 focus:ring-[#FF9900]/30 transition-colors duration-150"
                >
                  <option value="">Select volume</option>
                  <option value="under-1k">Under $1,000</option>
                  <option value="1k-10k">$1,000 to $10,000</option>
                  <option value="10k-50k">$10,000 to $50,000</option>
                  <option value="50k-250k">$50,000 to $250,000</option>
                  <option value="over-250k">Over $250,000</option>
                </select>
              </div>
              <button
                type="submit"
                className="w-full bg-[#FF9900] hover:bg-[#e68900] text-[#131921] font-bold py-3.5 rounded-lg transition-all duration-200 text-sm shadow-[0_4px_16px_rgba(255,153,0,0.3)] hover:shadow-[0_6px_24px_rgba(255,153,0,0.45)] hover:-translate-y-0.5 flex items-center justify-center gap-2"
              >
                Get started now
                <ArrowRight size={16} />
              </button>
              <p className="text-[#666] text-xs text-center">
                By submitting, you agree to ShopNow&apos;s Seller Agreement and
                Privacy Policy. No credit card required.
              </p>
            </motion.form>
          )}
        </div>
      </section>

      {/* Bottom CTA strip */}
      <section className="bg-[#F0F2F2] border-t border-gray-200 py-10">
        <div className="max-w-[1200px] mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <h3 className="text-[#131921] font-extrabold text-xl mb-1">
              Questions? We&apos;re here to help.
            </h3>
            <p className="text-gray-500 text-sm">
              Our seller support team is available 24/7 to guide you through
              every step.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row gap-3 flex-shrink-0">
            <Link
              href="/help"
              className="inline-flex items-center justify-center gap-2 border border-[#131921] text-[#131921] hover:bg-[#131921] hover:text-white font-semibold px-6 py-2.5 rounded-lg transition-all duration-200 text-sm"
            >
              Visit Help Center
            </Link>
            <Link
              href="#get-started"
              className="inline-flex items-center justify-center gap-2 bg-[#FF9900] hover:bg-[#e68900] text-[#131921] font-bold px-6 py-2.5 rounded-lg transition-all duration-200 text-sm shadow-[0_4px_16px_rgba(255,153,0,0.25)]"
            >
              Start selling
              <ArrowRight size={14} />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}