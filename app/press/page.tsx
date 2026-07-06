"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { fadeInUp, fadeIn, staggerContainer, scaleIn, slideInLeft, slideInRight } from "@/lib/motion";
import { APP_NAME } from "@/lib/data";
import { Calendar, Download, ExternalLink, Mail, Phone, ArrowRight, Newspaper, Award, TrendingUp, Users, Globe, ChevronDown, ChevronUp } from 'lucide-react';
import { useTranslations } from "next-intl";

const pressReleases = [
  {
    id: "pr1",
    date: "June 10, 2025",
    category: "Company News",
    title: "ShopNow Surpasses 50 Million Active Customers Worldwide",
    summary: "ShopNow today announced it has reached a milestone of 50 million active customers globally, reflecting strong growth across North America, Europe, and Asia-Pacific markets.",
    link: "#",
    featured: true,
  },
  {
    id: "pr2",
    date: "May 28, 2025",
    category: "Product Launch",
    title: "ShopNow Launches Same-Day Delivery in 30 New Cities",
    summary: "Expanding its logistics network, ShopNow now offers same-day delivery to customers in 30 additional metropolitan areas, bringing the total to over 120 cities served.",
    link: "#",
    featured: true,
  },
  {
    id: "pr3",
    date: "May 14, 2025",
    category: "Sustainability",
    title: "ShopNow Commits to Carbon-Neutral Shipping by 2030",
    summary: "As part of its environmental responsibility initiative, ShopNow has pledged to achieve fully carbon-neutral shipping operations across all markets by the end of 2030.",
    link: "#",
    featured: false,
  },
  {
    id: "pr4",
    date: "April 30, 2025",
    category: "Financial",
    title: "ShopNow Reports Record Q1 2025 Revenue of $4.2 Billion",
    summary: "ShopNow's first quarter 2025 results exceeded analyst expectations, with revenue growing 34% year-over-year driven by marketplace expansion and Prime membership growth.",
    link: "#",
    featured: false,
  },
  {
    id: "pr5",
    date: "April 12, 2025",
    category: "Partnership",
    title: "ShopNow Partners with 10,000 Small Businesses for Exclusive Storefronts",
    summary: "A new initiative to empower independent sellers, ShopNow's Small Business Spotlight program gives curated storefronts and promotional support to qualifying entrepreneurs.",
    link: "#",
    featured: false,
  },
  {
    id: "pr6",
    date: "March 22, 2025",
    category: "Technology",
    title: "ShopNow Introduces AI-Powered Personalized Shopping Assistant",
    summary: "Leveraging advanced machine learning, ShopNow's new shopping assistant provides real-time product recommendations, price alerts, and deal notifications tailored to each customer.",
    link: "#",
    featured: false,
  },
  {
    id: "pr7",
    date: "March 5, 2025",
    category: "Awards",
    title: "ShopNow Named Best E-Commerce Platform by Retail Innovation Awards 2025",
    summary: "For the third consecutive year, ShopNow has been recognized as the leading e-commerce platform for customer experience, logistics excellence, and seller ecosystem.",
    link: "#",
    featured: false,
  },
  {
    id: "pr8",
    date: "February 18, 2025",
    category: "Company News",
    title: "ShopNow Opens New Fulfillment Center in Dallas, Creating 2,000 Jobs",
    summary: "ShopNow's newest 1.2-million-square-foot fulfillment center in Dallas, Texas, is now operational, supporting faster delivery times across the South-Central United States.",
    link: "#",
    featured: false,
  },
];

const mediaCoverage = [
  {
    id: "mc1",
    outlet: "The Wall Street Journal",
    logo: "WSJ",
    headline: "ShopNow Is Quietly Becoming the Most Trusted Name in Online Retail",
    date: "June 8, 2025",
    link: "#",
  },
  {
    id: "mc2",
    outlet: "TechCrunch",
    logo: "TC",
    headline: "How ShopNow's AI Shopping Assistant Is Changing the Way We Buy Online",
    date: "March 25, 2025",
    link: "#",
  },
  {
    id: "mc3",
    outlet: "Forbes",
    logo: "F",
    headline: "ShopNow's Seller Ecosystem: A Blueprint for Marketplace Success",
    date: "April 20, 2025",
    link: "#",
  },
  {
    id: "mc4",
    outlet: "Bloomberg",
    logo: "BB",
    headline: "ShopNow's Q1 Earnings Signal a New Era for E-Commerce Growth",
    date: "May 2, 2025",
    link: "#",
  },
];

const companyStats = [
  { label: "Active Customers", value: "50M+", icon: Users },
  { label: "Countries Served", value: "42", icon: Globe },
  { label: "Seller Partners", value: "2.5M+", icon: TrendingUp },
  { label: "Annual Revenue", value: "$16B+", icon: Award },
];

const pressContacts = [
  {
    name: "Sarah Mitchell",
    title: "Head of Global Communications",
    email: "sarah.mitchell@shopnow.com",
    phone: "+1 (206) 555-0142",
    region: "North America",
  },
  {
    name: "James Okafor",
    title: "Senior PR Manager, Europe",
    email: "james.okafor@shopnow.com",
    phone: "+44 20 7946 0321",
    region: "Europe",
  },
  {
    name: "Priya Nair",
    title: "Communications Director, Asia-Pacific",
    email: "priya.nair@shopnow.com",
    phone: "+65 6123 4567",
    region: "Asia-Pacific",
  },
];

const brandAssets = [
  { name: "ShopNow Logo Pack (SVG + PNG)", size: "2.4 MB", type: "ZIP" },
  { name: "Brand Guidelines 2025", size: "8.1 MB", type: "PDF" },
  { name: "Executive Headshots", size: "14.7 MB", type: "ZIP" },
  { name: "Product Photography Kit", size: "32.5 MB", type: "ZIP" },
  { name: "Company Fact Sheet Q2 2025", size: "1.2 MB", type: "PDF" },
];

const CATEGORY_FILTERS = ["All", "Company News", "Product Launch", "Financial", "Technology", "Sustainability", "Partnership", "Awards"];

export default function PressPage() {
  const t = useTranslations();
  const [activeFilter, setActiveFilter] = useState("All");
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const filteredReleases = pressReleases.filter(
    (pr) => activeFilter === "All" || pr.category === activeFilter
  );

  const featuredReleases = pressReleases.filter((pr) => pr.featured);

  return (
    <main className="bg-[#EAEDED] min-h-screen">
      {/* Hero */}
      <section className="bg-[#131921] text-white py-20 px-4 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 pointer-events-none"
          style={{ background: "radial-gradient(ellipse 80% 60% at 60% 40%, #FF9900 0%, transparent 70%)" }}
        />
        <div className="max-w-5xl mx-auto relative z-10">
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
            className="text-center"
          >
            <motion.div variants={fadeInUp} className="inline-flex items-center gap-2 bg-[#FF9900]/20 border border-[#FF9900]/40 rounded-full px-4 py-1.5 mb-6">
              <Newspaper size={14} className="text-[#FF9900]" />
              <span className="text-[#FF9900] text-sm font-semibold tracking-wide uppercase">Newsroom</span>
            </motion.div>
            <motion.h1 variants={fadeInUp} className="text-4xl md:text-6xl font-extrabold tracking-tight text-white mb-5 text-balance">
              {APP_NAME} Press Center
            </motion.h1>
            <motion.p variants={fadeInUp} className="text-[#CCCCCC] text-lg md:text-xl max-w-2xl mx-auto leading-relaxed text-pretty">
              The latest news, announcements, and media resources from ShopNow. For press inquiries, contact our communications team directly.
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* Stats Bar */}
      <section className="bg-[#232F3E] text-white py-8 px-4">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
          className="max-w-5xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-6"
        >
          {companyStats.map((stat) => {
            const Icon = stat.icon;
            return (
              <motion.div
                key={stat.label}
                variants={scaleIn}
                className="flex flex-col items-center text-center gap-2"
              >
                <Icon size={22} className="text-[#FF9900]" />
                <span className="text-2xl md:text-3xl font-extrabold text-white">{stat.value}</span>
                <span className="text-[#AAAAAA] text-xs uppercase tracking-wide">{stat.label}</span>
              </motion.div>
            );
          })}
        </motion.div>
      </section>

      {/* Featured Press Releases */}
      <section className="max-w-5xl mx-auto px-4 py-14">
        <motion.div
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
          className="mb-8"
        >
          <h2 className="text-2xl font-bold text-[#0F1111] mb-1">Featured Stories</h2>
          <p className="text-[#565959] text-sm">Our most recent major announcements</p>
        </motion.div>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
          className="grid md:grid-cols-2 gap-6 mb-14"
        >
          {featuredReleases.map((pr) => (
            <motion.div
              key={pr.id}
              variants={fadeInUp}
              whileHover={{ y: -4, transition: { duration: 0.2 } }}
              className="bg-white rounded-xl border border-black/5 shadow-[0_1px_2px_rgba(0,0,0,0.04),0_8px_24px_-8px_rgba(0,0,0,0.10)] p-6 flex flex-col gap-3 cursor-pointer"
            >
              <div className="flex items-center gap-2">
                <span className="bg-[#FF9900]/15 text-[#B35900] text-xs font-semibold px-2.5 py-0.5 rounded-full">{pr.category}</span>
                <span className="text-[#565959] text-xs flex items-center gap-1">
                  <Calendar size={11} /> {pr.date}
                </span>
              </div>
              <h3 className="text-[#0F1111] font-bold text-lg leading-snug text-balance">{pr.title}</h3>
              <p className="text-[#565959] text-sm leading-relaxed flex-1">{pr.summary}</p>
              <Link
                href={pr.link}
                className="inline-flex items-center gap-1.5 text-[#007185] text-sm font-semibold hover:text-[#C7511F] transition-colors duration-200 mt-1 group"
              >
                Read full release
                <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform duration-200" />
              </Link>
            </motion.div>
          ))}
        </motion.div>

        {/* Filter + All Press Releases */}
        <motion.div
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
          className="mb-6"
        >
          <h2 className="text-2xl font-bold text-[#0F1111] mb-4">All Press Releases</h2>
          <div className="flex flex-wrap gap-2">
            {CATEGORY_FILTERS.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveFilter(cat)}
                className={`px-3 py-1.5 rounded-full text-xs font-semibold border transition-all duration-200 ${
                  activeFilter === cat
                    ? "bg-[#FF9900] border-[#FF9900] text-[#0F1111]"
                    : "bg-white border-[#D5D9D9] text-[#565959] hover:border-[#FF9900] hover:text-[#0F1111]"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </motion.div>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
          className="flex flex-col gap-3"
        >
          {(filteredReleases ?? []).map((pr) => (
            <motion.div
              key={pr.id}
              variants={fadeInUp}
              className="bg-white rounded-xl border border-black/5 shadow-[0_1px_2px_rgba(0,0,0,0.04),0_4px_12px_-4px_rgba(0,0,0,0.08)] overflow-hidden"
            >
              <button
                onClick={() => setExpandedId(expandedId === pr.id ? null : pr.id)}
                className="w-full text-left px-6 py-4 flex items-start justify-between gap-4 hover:bg-[#F7F8F8] transition-colors duration-150"
              >
                <div className="flex-1 min-w-0">
                  <div className="flex flex-wrap items-center gap-2 mb-1.5">
                    <span className="bg-[#F0F2F2] text-[#565959] text-xs font-medium px-2 py-0.5 rounded-full">{pr.category}</span>
                    <span className="text-[#767676] text-xs flex items-center gap-1">
                      <Calendar size={10} /> {pr.date}
                    </span>
                  </div>
                  <h3 className="text-[#0F1111] font-semibold text-sm md:text-base leading-snug">{pr.title}</h3>
                </div>
                <span className="flex-shrink-0 text-[#565959] mt-1">
                  {expandedId === pr.id ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
                </span>
              </button>
              {expandedId === pr.id && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.25, ease: "easeOut" }}
                  className="px-6 pb-5 border-t border-[#F0F2F2]"
                >
                  <p className="text-[#565959] text-sm leading-relaxed mt-4 mb-3">{pr.summary}</p>
                  <Link
                    href={pr.link}
                    className="inline-flex items-center gap-1.5 text-[#007185] text-sm font-semibold hover:text-[#C7511F] transition-colors duration-200 group"
                  >
                    Read full release
                    <ExternalLink size={13} className="group-hover:translate-x-0.5 transition-transform duration-200" />
                  </Link>
                </motion.div>
              )}
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* Media Coverage */}
      <section className="bg-white py-14 px-4">
        <div className="max-w-5xl mx-auto">
          <motion.div
            variants={fadeInUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-60px" }}
            className="mb-8"
          >
            <h2 className="text-2xl font-bold text-[#0F1111] mb-1">In the News</h2>
            <p className="text-[#565959] text-sm">How leading media outlets are covering ShopNow</p>
          </motion.div>

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-60px" }}
            className="grid sm:grid-cols-2 gap-5"
          >
            {mediaCoverage.map((item) => (
              <motion.a
                key={item.id}
                href={item.link}
                variants={scaleIn}
                whileHover={{ scale: 1.02, transition: { duration: 0.2 } }}
                className="flex gap-4 items-start p-5 rounded-xl border border-[#D5D9D9] hover:border-[#FF9900] hover:shadow-[0_4px_16px_-4px_rgba(255,153,0,0.2)] transition-all duration-250 group"
              >
                <div className="w-12 h-12 rounded-lg bg-[#131921] flex items-center justify-center flex-shrink-0">
                  <span className="text-white text-xs font-extrabold tracking-tight">{item.logo}</span>
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-[#565959] text-xs mb-1 font-medium">{item.outlet} &middot; {item.date}</p>
                  <p className="text-[#0F1111] text-sm font-semibold leading-snug group-hover:text-[#C7511F] transition-colors duration-200">{item.headline}</p>
                </div>
                <ExternalLink size={14} className="text-[#AAAAAA] flex-shrink-0 mt-0.5 group-hover:text-[#FF9900] transition-colors duration-200" />
              </motion.a>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Brand Assets */}
      <section className="max-w-5xl mx-auto px-4 py-14">
        <motion.div
          variants={slideInLeft}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
          className="mb-8"
        >
          <h2 className="text-2xl font-bold text-[#0F1111] mb-1">Brand Assets</h2>
          <p className="text-[#565959] text-sm">Download official logos, guidelines, and media resources for press use</p>
        </motion.div>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
          className="bg-white rounded-xl border border-black/5 shadow-[0_1px_2px_rgba(0,0,0,0.04),0_8px_24px_-8px_rgba(0,0,0,0.10)] overflow-hidden"
        >
          {(brandAssets ?? []).map((asset, idx) => (
            <motion.div
              key={asset.name}
              variants={fadeInUp}
              className={`flex items-center justify-between px-6 py-4 gap-4 hover:bg-[#F7F8F8] transition-colors duration-150 ${idx < brandAssets.length - 1 ? "border-b border-[#F0F2F2]" : ""}`}
            >
              <div className="flex items-center gap-3 min-w-0">
                <span className={`text-xs font-bold px-2 py-0.5 rounded ${asset.type === "PDF" ? "bg-red-100 text-red-700" : "bg-blue-100 text-blue-700"}`}>
                  {asset.type}
                </span>
                <span className="text-[#0F1111] text-sm font-medium truncate">{asset.name}</span>
              </div>
              <div className="flex items-center gap-3 flex-shrink-0">
                <span className="text-[#767676] text-xs">{asset.size}</span>
                <button className="inline-flex items-center gap-1.5 bg-[#FF9900] hover:bg-[#FA8900] text-[#0F1111] text-xs font-bold px-3 py-1.5 rounded-full transition-colors duration-200">
                  <Download size={12} />
                  Download
                </button>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* Press Contacts */}
      <section className="bg-[#232F3E] text-white py-14 px-4">
        <div className="max-w-5xl mx-auto">
          <motion.div
            variants={fadeInUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-60px" }}
            className="mb-8 text-center"
          >
            <h2 className="text-2xl font-bold text-white mb-2">Press Contacts</h2>
            <p className="text-[#AAAAAA] text-sm max-w-xl mx-auto">
              Our communications team is available to assist journalists, analysts, and media professionals. Please reach out to the contact for your region.
            </p>
          </motion.div>

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-60px" }}
            className="grid sm:grid-cols-3 gap-5"
          >
            {pressContacts.map((contact) => (
              <motion.div
                key={contact.name}
                variants={scaleIn}
                whileHover={{ y: -4, transition: { duration: 0.2 } }}
                className="bg-[#131921] rounded-xl border border-white/10 p-6 flex flex-col gap-3"
              >
                <div className="w-12 h-12 rounded-full bg-[#FF9900]/20 border border-[#FF9900]/30 flex items-center justify-center mb-1">
                  <span className="text-[#FF9900] font-extrabold text-lg">
                    {(contact.name ?? "").charAt(0)}
                  </span>
                </div>
                <div>
                  <p className="text-white font-bold text-sm">{contact.name}</p>
                  <p className="text-[#AAAAAA] text-xs mt-0.5">{contact.title}</p>
                  <span className="inline-block mt-1.5 text-[10px] font-semibold bg-[#FF9900]/15 text-[#FF9900] px-2 py-0.5 rounded-full">{contact.region}</span>
                </div>
                <div className="flex flex-col gap-1.5 mt-1">
                  <a
                    href={`mailto:${contact.email}`}
                    className="flex items-center gap-2 text-[#CCCCCC] text-xs hover:text-[#FF9900] transition-colors duration-200 group"
                  >
                    <Mail size={12} className="flex-shrink-0 group-hover:text-[#FF9900]" />
                    <span className="truncate">{contact.email}</span>
                  </a>
                  <a
                    href={`tel:${contact.phone}`}
                    className="flex items-center gap-2 text-[#CCCCCC] text-xs hover:text-[#FF9900] transition-colors duration-200 group"
                  >
                    <Phone size={12} className="flex-shrink-0 group-hover:text-[#FF9900]" />
                    <span>{contact.phone}</span>
                  </a>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* CTA */}
      <section className="max-w-5xl mx-auto px-4 py-14 text-center">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
          className="bg-white rounded-2xl border border-black/5 shadow-[0_1px_2px_rgba(0,0,0,0.04),0_8px_32px_-8px_rgba(0,0,0,0.12)] px-8 py-12"
        >
          <motion.div variants={fadeInUp} className="w-14 h-14 rounded-full bg-[#FF9900]/15 flex items-center justify-center mx-auto mb-5">
            <Newspaper size={26} className="text-[#FF9900]" />
          </motion.div>
          <motion.h2 variants={fadeInUp} className="text-2xl md:text-3xl font-extrabold text-[#0F1111] mb-3 text-balance">
            Stay Ahead of the Story
          </motion.h2>
          <motion.p variants={fadeInUp} className="text-[#565959] text-base max-w-lg mx-auto mb-7 leading-relaxed text-pretty">
            Subscribe to the ShopNow press mailing list to receive the latest announcements, financial results, and product news directly in your inbox.
          </motion.p>
          <motion.div variants={fadeInUp} className="flex flex-col sm:flex-row gap-3 justify-center max-w-md mx-auto">
            <input
              type="email"
              placeholder="Enter your press email"
              className="flex-1 px-4 py-2.5 rounded-lg border border-[#D5D9D9] text-sm text-[#0F1111] placeholder:text-[#AAAAAA] focus:outline-none focus:ring-2 focus:ring-[#FF9900] focus:border-transparent transition-all duration-200"
              onChange={() => {}}
            />
            <button className="bg-[#FF9900] hover:bg-[#FA8900] text-[#0F1111] font-bold text-sm px-6 py-2.5 rounded-lg transition-colors duration-200 whitespace-nowrap">
              Subscribe
            </button>
          </motion.div>
          <motion.p variants={fadeInUp} className="text-[#767676] text-xs mt-4">
            For urgent media inquiries, email{" "}
            <a href="mailto:press@shopnow.com" className="text-[#007185] hover:underline">press@shopnow.com</a>
          </motion.p>
        </motion.div>
      </section>
    </main>
  );
}