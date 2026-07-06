"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { TrendingUp, TrendingDown, DollarSign, BarChart2, Users, Package, Calendar, Download, ChevronRight, ArrowUpRight, ArrowDownRight, Globe, Award, FileText, Mail } from 'lucide-react';
import {
  LineChart,
  Line,
  AreaChart,
  Area,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";
import { fadeInUp, fadeIn, staggerContainer, scaleIn } from "@/lib/motion";
import { useTranslations } from "next-intl";

const revenueData = [
  { quarter: "Q1 2022", revenue: 116.4, netIncome: 7.2, operatingIncome: 9.1 },
  { quarter: "Q2 2022", revenue: 121.2, netIncome: -2.0, operatingIncome: 3.3 },
  { quarter: "Q3 2022", revenue: 127.1, netIncome: 2.9, operatingIncome: 4.0 },
  { quarter: "Q4 2022", revenue: 149.2, netIncome: 0.3, operatingIncome: 2.7 },
  { quarter: "Q1 2023", revenue: 127.4, netIncome: 3.2, operatingIncome: 4.8 },
  { quarter: "Q2 2023", revenue: 134.4, netIncome: 6.7, operatingIncome: 7.7 },
  { quarter: "Q3 2023", revenue: 143.1, netIncome: 9.9, operatingIncome: 11.2 },
  { quarter: "Q4 2023", revenue: 169.9, netIncome: 10.6, operatingIncome: 13.2 },
  { quarter: "Q1 2024", revenue: 143.3, netIncome: 10.4, operatingIncome: 15.3 },
  { quarter: "Q2 2024", revenue: 148.0, netIncome: 13.5, operatingIncome: 14.7 },
];

const segmentData = [
  { name: "Online Stores", value: 54.9, color: "#FF9900" },
  { name: "Third-Party Seller Services", value: 36.2, color: "#131921" },
  { name: "AWS", value: 27.5, color: "#37475A" },
  { name: "Advertising", value: 14.7, color: "#FF6600" },
  { name: "Subscription Services", value: 10.9, color: "#888888" },
  { name: "Physical Stores", value: 5.2, color: "#AAAAAA" },
];

const stockData = [
  { month: "Jan", price: 153.4 },
  { month: "Feb", price: 171.8 },
  { month: "Mar", price: 178.3 },
  { month: "Apr", price: 182.1 },
  { month: "May", price: 186.5 },
  { month: "Jun", price: 192.7 },
  { month: "Jul", price: 188.4 },
  { month: "Aug", price: 179.6 },
  { month: "Sep", price: 175.3 },
  { month: "Oct", price: 191.2 },
  { month: "Nov", price: 198.6 },
  { month: "Dec", price: 204.1 },
];

const pressReleases = [
  {
    id: "pr1",
    date: "Nov 14, 2024",
    title: "ShopNow Reports Third Quarter Results",
    category: "Earnings",
    href: "#",
  },
  {
    id: "pr2",
    date: "Oct 3, 2024",
    title: "ShopNow Announces New Fulfillment Centers Across North America",
    category: "Operations",
    href: "#",
  },
  {
    id: "pr3",
    date: "Sep 18, 2024",
    title: "ShopNow Cloud Services Reaches $100B Annual Revenue Run Rate",
    category: "Cloud",
    href: "#",
  },
  {
    id: "pr4",
    date: "Aug 7, 2024",
    title: "ShopNow Prime Membership Surpasses 250 Million Worldwide",
    category: "Membership",
    href: "#",
  },
  {
    id: "pr5",
    date: "Jul 22, 2024",
    title: "ShopNow Reports Second Quarter 2024 Financial Results",
    category: "Earnings",
    href: "#",
  },
  {
    id: "pr6",
    date: "Jun 5, 2024",
    title: "ShopNow Expands Same-Day Delivery to 50 New Metro Areas",
    category: "Logistics",
    href: "#",
  },
];

const keyMetrics = [
  {
    id: "m1",
    label: "Annual Revenue",
    value: "$590.7B",
    change: "+12.4%",
    positive: true,
    icon: DollarSign,
    sub: "FY 2024",
  },
  {
    id: "m2",
    label: "Net Income",
    value: "$44.4B",
    change: "+89.2%",
    positive: true,
    icon: TrendingUp,
    sub: "FY 2024",
  },
  {
    id: "m3",
    label: "Active Customers",
    value: "310M+",
    change: "+8.1%",
    positive: true,
    icon: Users,
    sub: "Worldwide",
  },
  {
    id: "m4",
    label: "Third-Party Sellers",
    value: "2.5M+",
    change: "+14.3%",
    positive: true,
    icon: Package,
    sub: "Active sellers",
  },
];

const boardMembers = [
  {
    id: "b1",
    name: "Andrew Jassy",
    title: "President & CEO",
    image: "/images/executive-ceo-portrait.jpg",
    since: "2021",
  },
  {
    id: "b2",
    name: "Jeffrey Blackburn",
    title: "Senior Vice President",
    image: "/images/executive-svp-portrait.jpg",
    since: "2004",
  },
  {
    id: "b3",
    name: "Shelley Reynolds",
    title: "VP, Worldwide Controller",
    image: "/images/executive-vp-finance-portrait.jpg",
    since: "2006",
  },
  {
    id: "b4",
    name: "Brian Olsavsky",
    title: "Senior VP & CFO",
    image: "/images/executive-cfo-portrait.jpg",
    since: "2015",
  },
];

const annualReports = [
  { year: "2023", size: "4.2 MB", href: "#" },
  { year: "2022", size: "3.9 MB", href: "#" },
  { year: "2021", size: "3.7 MB", href: "#" },
  { year: "2020", size: "3.5 MB", href: "#" },
];

const ACCENT = "#FF9900";

export default function InvestorsPage() {
  const [activeTab, setActiveTab] = useState<"revenue" | "stock">("revenue");

  return (
    <main className="bg-[#F3F3F3] min-h-screen">
      {/* Hero Banner */}
      <motion.section
        variants={fadeIn}
        initial="hidden"
        animate="visible"
        className="bg-[#131921] text-white py-16 px-4"
      >
        <div className="max-w-[1200px] mx-auto">
          <motion.div variants={staggerContainer} initial="hidden" animate="visible">
            <motion.p
              variants={fadeInUp}
              className="text-[#FF9900] text-sm font-semibold uppercase tracking-widest mb-3"
            >
              Investor Relations
            </motion.p>
            <motion.h1
              variants={fadeInUp}
              className="text-4xl md:text-5xl font-extrabold tracking-tight text-balance mb-4"
            >
              ShopNow Investor Center
            </motion.h1>
            <motion.p
              variants={fadeInUp}
              className="text-[#CCCCCC] text-lg max-w-2xl leading-relaxed text-pretty"
            >
              Financial results, shareholder information, SEC filings, and corporate governance
              resources for ShopNow investors and analysts.
            </motion.p>
            <motion.div variants={fadeInUp} className="flex flex-wrap gap-3 mt-8">
              <a
                href="#financials"
                className="bg-[#FF9900] hover:bg-[#e68a00] text-[#131921] font-bold px-6 py-2.5 rounded-md text-sm transition-colors duration-200"
              >
                View Financials
              </a>
              <a
                href="#reports"
                className="border border-white/30 hover:border-white text-white font-semibold px-6 py-2.5 rounded-md text-sm transition-colors duration-200"
              >
                Annual Reports
              </a>
            </motion.div>
          </motion.div>
        </div>
      </motion.section>

      {/* Key Metrics */}
      <section className="max-w-[1200px] mx-auto px-4 -mt-6 relative z-10">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
          className="grid grid-cols-2 lg:grid-cols-4 gap-4"
        >
          {keyMetrics.map((metric) => {
            const Icon = metric.icon;
            return (
              <motion.div
                key={metric.id}
                variants={scaleIn}
                whileHover={{ y: -3, transition: { duration: 0.2 } }}
                className="bg-white rounded-xl p-5 shadow-[0_1px_2px_rgba(0,0,0,0.04),0_8px_24px_-8px_rgba(0,0,0,0.10)] border border-black/5"
              >
                <div className="flex items-start justify-between mb-3">
                  <div className="w-9 h-9 rounded-lg bg-[#FF9900]/10 flex items-center justify-center">
                    <Icon size={18} className="text-[#FF9900]" />
                  </div>
                  <span
                    className={`flex items-center gap-0.5 text-xs font-semibold ${
                      metric.positive ? "text-green-600" : "text-red-500"
                    }`}
                  >
                    {metric.positive ? (
                      <ArrowUpRight size={13} />
                    ) : (
                      <ArrowDownRight size={13} />
                    )}
                    {metric.change}
                  </span>
                </div>
                <p className="text-2xl font-extrabold text-[#131921] tracking-tight">
                  {metric.value}
                </p>
                <p className="text-sm font-semibold text-[#131921] mt-0.5">{metric.label}</p>
                <p className="text-xs text-[#888888] mt-0.5">{metric.sub}</p>
              </motion.div>
            );
          })}
        </motion.div>
      </section>

      {/* Financial Charts */}
      <section id="financials" className="max-w-[1200px] mx-auto px-4 mt-10">
        <motion.div
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
          className="bg-white rounded-xl shadow-[0_1px_2px_rgba(0,0,0,0.04),0_8px_24px_-8px_rgba(0,0,0,0.10)] border border-black/5 p-6"
        >
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
            <div>
              <h2 className="text-xl font-extrabold text-[#131921] tracking-tight">
                Financial Performance
              </h2>
              <p className="text-sm text-[#666666] mt-0.5">Quarterly results (in billions USD)</p>
            </div>
            <div className="flex gap-2">
              <button
                onClick={() => setActiveTab("revenue")}
                className={`px-4 py-1.5 rounded-full text-sm font-semibold transition-colors duration-200 ${
                  activeTab === "revenue"
                    ? "bg-[#FF9900] text-[#131921]"
                    : "bg-[#F3F3F3] text-[#555555] hover:bg-[#e8e8e8]"
                }`}
              >
                Revenue
              </button>
              <button
                onClick={() => setActiveTab("stock")}
                className={`px-4 py-1.5 rounded-full text-sm font-semibold transition-colors duration-200 ${
                  activeTab === "stock"
                    ? "bg-[#FF9900] text-[#131921]"
                    : "bg-[#F3F3F3] text-[#555555] hover:bg-[#e8e8e8]"
                }`}
              >
                Stock Price
              </button>
            </div>
          </div>

          {activeTab === "revenue" ? (
            <ResponsiveContainer width="100%" height={320}>
              <AreaChart data={revenueData} margin={{ top: 5, right: 10, left: 0, bottom: 5 }}>
                <defs>
                  <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#FF9900" stopOpacity={0.18} />
                    <stop offset="95%" stopColor="#FF9900" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="colorNet" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#131921" stopOpacity={0.12} />
                    <stop offset="95%" stopColor="#131921" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#F0F0F0" />
                <XAxis
                  dataKey="quarter"
                  tick={{ fontSize: 11, fill: "#888888" }}
                  axisLine={false}
                  tickLine={false}
                />
                <YAxis
                  tick={{ fontSize: 11, fill: "#888888" }}
                  axisLine={false}
                  tickLine={false}
                  tickFormatter={(v) => `$${v}B`}
                />
                <Tooltip
                  formatter={(value: number) => [`$${value}B`, ""]}
                  contentStyle={{
                    borderRadius: "8px",
                    border: "1px solid #E8E8E8",
                    fontSize: "12px",
                  }}
                />
                <Legend wrapperStyle={{ fontSize: "12px" }} />
                <Area
                  type="monotone"
                  dataKey="revenue"
                  name="Revenue"
                  stroke="#FF9900"
                  strokeWidth={2.5}
                  fill="url(#colorRevenue)"
                  dot={false}
                  activeDot={{ r: 5 }}
                />
                <Area
                  type="monotone"
                  dataKey="netIncome"
                  name="Net Income"
                  stroke="#131921"
                  strokeWidth={2}
                  fill="url(#colorNet)"
                  dot={false}
                  activeDot={{ r: 5 }}
                />
              </AreaChart>
            </ResponsiveContainer>
          ) : (
            <ResponsiveContainer width="100%" height={320}>
              <LineChart data={stockData} margin={{ top: 5, right: 10, left: 0, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#F0F0F0" />
                <XAxis
                  dataKey="month"
                  tick={{ fontSize: 11, fill: "#888888" }}
                  axisLine={false}
                  tickLine={false}
                />
                <YAxis
                  tick={{ fontSize: 11, fill: "#888888" }}
                  axisLine={false}
                  tickLine={false}
                  tickFormatter={(v) => `$${v}`}
                  domain={[140, 220]}
                />
                <Tooltip
                  formatter={(value: number) => [`$${value.toFixed(2)}`, "SHOP"]}
                  contentStyle={{
                    borderRadius: "8px",
                    border: "1px solid #E8E8E8",
                    fontSize: "12px",
                  }}
                />
                <Line
                  type="monotone"
                  dataKey="price"
                  name="Stock Price"
                  stroke="#FF9900"
                  strokeWidth={2.5}
                  dot={false}
                  activeDot={{ r: 5, fill: "#FF9900" }}
                />
              </LineChart>
            </ResponsiveContainer>
          )}
        </motion.div>
      </section>

      {/* Revenue by Segment + Press Releases */}
      <section className="max-w-[1200px] mx-auto px-4 mt-8 grid grid-cols-1 lg:grid-cols-5 gap-6">
        {/* Segment Bar Chart */}
        <motion.div
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
          className="lg:col-span-2 bg-white rounded-xl shadow-[0_1px_2px_rgba(0,0,0,0.04),0_8px_24px_-8px_rgba(0,0,0,0.10)] border border-black/5 p-6"
        >
          <h2 className="text-lg font-extrabold text-[#131921] tracking-tight mb-1">
            Revenue by Segment
          </h2>
          <p className="text-xs text-[#888888] mb-5">Q2 2024 (in billions USD)</p>
          <div className="space-y-3">
            {segmentData.map((seg) => {
              const maxVal = 60;
              const pct = Math.min((seg.value / maxVal) * 100, 100);
              return (
                <div key={seg.name}>
                  <div className="flex justify-between items-center mb-1">
                    <span className="text-xs font-semibold text-[#333333]">{seg.name}</span>
                    <span className="text-xs font-bold text-[#131921]">${seg.value}B</span>
                  </div>
                  <div className="h-2 bg-[#F3F3F3] rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${pct}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.7, ease: "easeOut", delay: 0.1 }}
                      className="h-full rounded-full"
                      style={{ backgroundColor: seg.color }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </motion.div>

        {/* Press Releases */}
        <motion.div
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
          className="lg:col-span-3 bg-white rounded-xl shadow-[0_1px_2px_rgba(0,0,0,0.04),0_8px_24px_-8px_rgba(0,0,0,0.10)] border border-black/5 p-6"
        >
          <div className="flex items-center justify-between mb-5">
            <div>
              <h2 className="text-lg font-extrabold text-[#131921] tracking-tight">
                Press Releases
              </h2>
              <p className="text-xs text-[#888888] mt-0.5">Latest news and announcements</p>
            </div>
            <Link
              href="#"
              className="text-xs font-semibold text-[#FF9900] hover:underline flex items-center gap-1"
            >
              View all <ChevronRight size={13} />
            </Link>
          </div>
          <motion.ul
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="divide-y divide-[#F3F3F3]"
          >
            {pressReleases.map((pr) => (
              <motion.li key={pr.id} variants={fadeInUp}>
                <Link
                  href={pr.href}
                  className="flex items-start gap-3 py-3 group hover:bg-[#FAFAFA] -mx-2 px-2 rounded-lg transition-colors duration-150"
                >
                  <div className="flex-shrink-0 mt-0.5">
                    <span className="inline-block bg-[#FF9900]/10 text-[#FF9900] text-[10px] font-bold px-2 py-0.5 rounded-full">
                      {pr.category}
                    </span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-semibold text-[#131921] group-hover:text-[#FF9900] transition-colors duration-150 leading-snug">
                      {pr.title}
                    </p>
                    <p className="text-xs text-[#888888] mt-0.5 flex items-center gap-1">
                      <Calendar size={11} />
                      {pr.date}
                    </p>
                  </div>
                  <ChevronRight
                    size={15}
                    className="text-[#CCCCCC] group-hover:text-[#FF9900] flex-shrink-0 mt-1 transition-colors duration-150"
                  />
                </Link>
              </motion.li>
            ))}
          </motion.ul>
        </motion.div>
      </section>

      {/* Annual Reports */}
      <section id="reports" className="max-w-[1200px] mx-auto px-4 mt-8">
        <motion.div
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
          className="bg-[#131921] rounded-xl p-6 md:p-8"
        >
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div>
              <p className="text-[#FF9900] text-xs font-bold uppercase tracking-widest mb-2">
                SEC Filings
              </p>
              <h2 className="text-2xl font-extrabold text-white tracking-tight">
                Annual Reports &amp; Filings
              </h2>
              <p className="text-[#AAAAAA] text-sm mt-2 max-w-md leading-relaxed">
                Download ShopNow annual reports, 10-K filings, proxy statements, and other SEC
                documents for your due diligence.
              </p>
            </div>
            <motion.div
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="grid grid-cols-2 sm:grid-cols-4 gap-3"
            >
              {annualReports.map((report) => (
                <motion.a
                  key={report.year}
                  href={report.href}
                  variants={scaleIn}
                  whileHover={{ scale: 1.04 }}
                  whileTap={{ scale: 0.97 }}
                  className="flex flex-col items-center gap-2 bg-[#1E2A35] hover:bg-[#263340] border border-white/10 rounded-xl p-4 transition-colors duration-200 group"
                >
                  <FileText size={22} className="text-[#FF9900]" />
                  <span className="text-white font-bold text-sm">{report.year}</span>
                  <span className="text-[#888888] text-[10px]">{report.size}</span>
                  <Download
                    size={13}
                    className="text-[#888888] group-hover:text-[#FF9900] transition-colors duration-150"
                  />
                </motion.a>
              ))}
            </motion.div>
          </div>
        </motion.div>
      </section>

      {/* Leadership */}
      <section className="max-w-[1200px] mx-auto px-4 mt-10">
        <motion.div
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
          className="mb-6"
        >
          <h2 className="text-2xl font-extrabold text-[#131921] tracking-tight">
            Executive Leadership
          </h2>
          <p className="text-sm text-[#666666] mt-1">
            The team driving ShopNow's long-term growth and shareholder value.
          </p>
        </motion.div>
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
          className="grid grid-cols-2 md:grid-cols-4 gap-5"
        >
          {boardMembers.map((member) => (
            <motion.div
              key={member.id}
              variants={scaleIn}
              whileHover={{ y: -4, transition: { duration: 0.2 } }}
              className="bg-white rounded-xl overflow-hidden shadow-[0_1px_2px_rgba(0,0,0,0.04),0_8px_24px_-8px_rgba(0,0,0,0.10)] border border-black/5"
            >
              <div className="aspect-square bg-[#E8E8E8] overflow-hidden">
                <img
                  src={member.image}
                  alt={member.name}
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    (e.currentTarget as HTMLImageElement).style.display = "none";
                  }}
                />
              </div>
              <div className="p-4">
                <p className="font-bold text-[#131921] text-sm leading-tight">{member.name}</p>
                <p className="text-xs text-[#666666] mt-0.5 leading-snug">{member.title}</p>
                <p className="text-[10px] text-[#FF9900] font-semibold mt-2">
                  Since {member.since}
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* ESG + Governance */}
      <section className="max-w-[1200px] mx-auto px-4 mt-10">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
          className="grid grid-cols-1 md:grid-cols-3 gap-5"
        >
          {[
            {
              id: "esg1",
              icon: Globe,
              title: "Sustainability",
              desc: "ShopNow is committed to The Climate Pledge, targeting net-zero carbon by 2040. We have invested over $10B in renewable energy projects across 18 countries.",
              link: "#",
              linkLabel: "Read ESG Report",
            },
            {
              id: "esg2",
              icon: Award,
              title: "Corporate Governance",
              desc: "Our Board of Directors includes 10 independent members with diverse expertise in technology, retail, finance, and public policy, ensuring robust oversight.",
              link: "#",
              linkLabel: "View Board Charter",
            },
            {
              id: "esg3",
              icon: BarChart2,
              title: "Shareholder Value",
              desc: "ShopNow has returned over $15B to shareholders through buyback programs in 2024, reflecting confidence in our long-term business fundamentals.",
              link: "#",
              linkLabel: "Buyback Details",
            },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.id}
                variants={fadeInUp}
                whileHover={{ y: -3, transition: { duration: 0.2 } }}
                className="bg-white rounded-xl p-6 shadow-[0_1px_2px_rgba(0,0,0,0.04),0_8px_24px_-8px_rgba(0,0,0,0.10)] border border-black/5"
              >
                <div className="w-10 h-10 rounded-xl bg-[#FF9900]/10 flex items-center justify-center mb-4">
                  <Icon size={20} className="text-[#FF9900]" />
                </div>
                <h3 className="font-extrabold text-[#131921] text-base mb-2">{item.title}</h3>
                <p className="text-sm text-[#555555] leading-relaxed mb-4">{item.desc}</p>
                <a
                  href={item.link}
                  className="text-xs font-bold text-[#FF9900] hover:underline flex items-center gap-1"
                >
                  {item.linkLabel} <ChevronRight size={12} />
                </a>
              </motion.div>
            );
          })}
        </motion.div>
      </section>

      {/* IR Contact */}
      <section className="max-w-[1200px] mx-auto px-4 mt-10 mb-16">
        <motion.div
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
          className="bg-gradient-to-br from-[#131921] to-[#1E2A35] rounded-xl p-8 flex flex-col md:flex-row items-center justify-between gap-6 border border-white/5"
        >
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-full bg-[#FF9900]/15 flex items-center justify-center flex-shrink-0">
              <Mail size={22} className="text-[#FF9900]" />
            </div>
            <div>
              <h2 className="text-xl font-extrabold text-white tracking-tight">
                Investor Relations Contact
              </h2>
              <p className="text-[#AAAAAA] text-sm mt-1 leading-relaxed max-w-md">
                For investor inquiries, analyst questions, or media requests related to financial
                matters, reach our dedicated IR team directly.
              </p>
              <p className="text-[#FF9900] text-sm font-semibold mt-2">
                ir@shopnow.com
              </p>
            </div>
          </div>
          <div className="flex flex-col sm:flex-row gap-3 flex-shrink-0">
            <a
              href="mailto:ir@shopnow.com"
              className="bg-[#FF9900] hover:bg-[#e68a00] text-[#131921] font-bold px-6 py-2.5 rounded-md text-sm transition-colors duration-200 text-center"
            >
              Email IR Team
            </a>
            <a
              href="#"
              className="border border-white/20 hover:border-white/50 text-white font-semibold px-6 py-2.5 rounded-md text-sm transition-colors duration-200 text-center"
            >
              Subscribe to Updates
            </a>
          </div>
        </motion.div>
      </section>
    </main>
  );
}