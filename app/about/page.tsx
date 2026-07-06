"use client";

import { motion } from "framer-motion";
import { fadeInUp, fadeIn, staggerContainer, scaleIn, slideInLeft, slideInRight } from "@/lib/motion";
import { APP_NAME, APP_TAGLINE } from "@/lib/data";
import { Users, Package, Globe, Award, Heart, Truck, ShieldCheck, Star, ArrowRight, Sparkles } from 'lucide-react';
import Link from "next/link";
import { useTranslations } from "next-intl";

const stats = [
  { label: "Products Listed", value: "350M+", icon: Package },
  { label: "Happy Customers", value: "200M+", icon: Users },
  { label: "Countries Served", value: "100+", icon: Globe },
  { label: "Years of Trust", value: "15+", icon: Award },
];

const values = [
  {
    icon: Heart,
    title: "Customer Obsession",
    description:
      "We start with the customer and work backwards. Every decision we make is guided by what is best for the people who shop with us.",
  },
  {
    icon: Truck,
    title: "Fast, Reliable Delivery",
    description:
      "From same-day delivery in major cities to free two-day shipping on millions of items, we make sure your order arrives when you need it.",
  },
  {
    icon: ShieldCheck,
    title: "Safe and Secure Shopping",
    description:
      "Your data and payments are protected by industry-leading encryption and fraud detection systems, so you can shop with confidence.",
  },
  {
    icon: Star,
    title: "Unbeatable Selection",
    description:
      "Whether you are looking for the latest electronics, everyday essentials, or rare finds, our catalog has something for everyone.",
  },
  {
    icon: Sparkles,
    title: "Innovation at Every Step",
    description:
      "We invest in technology and logistics to continuously improve your experience, from smarter recommendations to faster checkouts.",
  },
  {
    icon: Globe,
    title: "Global Reach, Local Feel",
    description:
      "We operate in over 100 countries while tailoring the experience to local languages, currencies, and cultural preferences.",
  },
];

const timeline = [
  {
    year: "2009",
    title: "Founded in a Garage",
    description:
      "ShopNow was born from a simple idea: make online shopping accessible, affordable, and enjoyable for everyone.",
  },
  {
    year: "2012",
    title: "One Million Products",
    description:
      "Three years in, our catalog crossed the one-million-product milestone, spanning electronics, fashion, and home goods.",
  },
  {
    year: "2015",
    title: "Prime Membership Launched",
    description:
      "We introduced ShopNow Prime, offering free two-day shipping, exclusive deals, and early access to sales for members.",
  },
  {
    year: "2018",
    title: "Global Expansion",
    description:
      "ShopNow expanded to 50 countries, bringing our curated marketplace to customers across Europe, Asia, and Latin America.",
  },
  {
    year: "2021",
    title: "100 Million Customers",
    description:
      "A decade of trust: we celebrated serving 100 million active customers worldwide, with a 4.8-star average satisfaction rating.",
  },
  {
    year: "2024",
    title: "The Future of Shopping",
    description:
      "Today we are building AI-powered personalization, same-hour delivery in select cities, and a zero-waste packaging initiative.",
  },
];

const team = [
  {
    name: "Sarah Chen",
    role: "Chief Executive Officer",
    image: "/images/team-ceo-sarah-chen.jpg",
    bio: "Former VP at a Fortune 500 retailer, Sarah has led ShopNow through its most ambitious growth phase.",
  },
  {
    name: "Marcus Rivera",
    role: "Chief Technology Officer",
    image: "/images/team-cto-marcus-rivera.jpg",
    bio: "A veteran engineer who built the logistics platform that powers millions of daily shipments.",
  },
  {
    name: "Priya Nair",
    role: "Chief Product Officer",
    image: "/images/team-cpo-priya-nair.jpg",
    bio: "Priya obsesses over the customer journey, turning data into delightful shopping experiences.",
  },
  {
    name: "James Okafor",
    role: "VP of Seller Relations",
    image: "/images/team-vp-james-okafor.jpg",
    bio: "James has helped over 500,000 small businesses launch and grow on the ShopNow marketplace.",
  },
];

export default function AboutPage() {
  return (
    <main className="bg-white min-h-screen">
      {/* Hero */}
      <section className="bg-[#131921] text-white py-24 px-4 relative overflow-hidden">
        <div
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage:
              "radial-gradient(ellipse 80% 60% at 60% 40%, #FF9900 0%, transparent 70%)",
          }}
        />
        <div className="max-w-4xl mx-auto relative z-10">
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
            className="text-center"
          >
            <motion.p
              variants={fadeIn}
              className="text-[#FF9900] text-sm font-semibold uppercase tracking-widest mb-4"
            >
              Our Story
            </motion.p>
            <motion.h1
              variants={fadeInUp}
              className="text-4xl md:text-6xl font-extrabold tracking-tight text-balance mb-6 leading-tight"
            >
              Shopping, Reimagined for{" "}
              <span className="text-[#FF9900]">Everyone</span>
            </motion.h1>
            <motion.p
              variants={fadeInUp}
              className="text-[#CCCCCC] text-lg md:text-xl leading-relaxed max-w-2xl mx-auto text-pretty"
            >
              {APP_NAME} started with a single belief: that great products at fair prices should be
              within reach of every person on the planet. Fifteen years later, that belief still
              drives everything we do.
            </motion.p>
            <motion.div variants={fadeInUp} className="mt-8 flex flex-wrap gap-4 justify-center">
              <Link
                href="/products"
                className="inline-flex items-center gap-2 bg-[#FF9900] hover:bg-[#e68900] text-[#131921] font-bold px-6 py-3 rounded-full transition-all duration-300 text-sm"
              >
                Shop Now <ArrowRight size={16} />
              </Link>
              <Link
                href="/sell"
                className="inline-flex items-center gap-2 border border-white/30 hover:border-white text-white font-semibold px-6 py-3 rounded-full transition-all duration-300 text-sm"
              >
                Sell With Us
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Stats */}
      <section className="bg-[#F7F8FA] py-16 px-4 border-b border-gray-200">
        <div className="max-w-5xl mx-auto">
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            className="grid grid-cols-2 md:grid-cols-4 gap-6"
          >
            {stats.map((stat) => {
              const Icon = stat.icon;
              return (
                <motion.div
                  key={stat.label}
                  variants={scaleIn}
                  whileHover={{ y: -4, transition: { duration: 0.2 } }}
                  className="bg-white rounded-2xl p-6 text-center shadow-[0_1px_2px_rgba(0,0,0,0.04),0_8px_24px_-8px_rgba(0,0,0,0.10)] border border-black/5"
                >
                  <div className="w-10 h-10 rounded-full bg-[#FFF3E0] flex items-center justify-center mx-auto mb-3">
                    <Icon size={20} className="text-[#FF9900]" />
                  </div>
                  <p className="text-3xl font-extrabold text-[#131921] tracking-tight">{stat.value}</p>
                  <p className="text-sm text-gray-500 mt-1">{stat.label}</p>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </section>

      {/* Mission Split */}
      <section className="py-24 px-4">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">
          <motion.div
            variants={slideInLeft}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
          >
            <p className="text-[#FF9900] text-sm font-semibold uppercase tracking-widest mb-3">
              Our Mission
            </p>
            <h2 className="text-3xl md:text-4xl font-extrabold text-[#131921] tracking-tight text-balance mb-5 leading-tight">
              To be the most customer-centric company on Earth
            </h2>
            <p className="text-gray-600 leading-relaxed mb-4 text-pretty">
              We believe commerce should be effortless. From the moment you search for a product to
              the second it lands on your doorstep, every touchpoint should feel fast, fair, and
              frictionless.
            </p>
            <p className="text-gray-600 leading-relaxed text-pretty">
              We partner with hundreds of thousands of independent sellers, manufacturers, and brands
              to bring you the widest selection at the most competitive prices, backed by a returns
              policy you can actually trust.
            </p>
          </motion.div>
          <motion.div
            variants={slideInRight}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            className="relative"
          >
            <div className="rounded-2xl overflow-hidden shadow-[0_4px_6px_rgba(0,0,0,0.04),0_20px_40px_-12px_rgba(0,0,0,0.15)] border border-black/5">
              <img
                src="/images/about-mission-warehouse.jpg"
                alt="ShopNow fulfillment center"
                className="w-full h-72 md:h-96 object-cover"
                onError={(e) => {
                  (e.currentTarget as HTMLImageElement).style.display = "none";
                }}
              />
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-t from-[#131921]/40 to-transparent pointer-events-none" />
            </div>
            <div className="absolute -bottom-4 -left-4 bg-[#FF9900] text-[#131921] font-bold text-sm px-4 py-2 rounded-xl shadow-lg">
              Est. 2009
            </div>
          </motion.div>
        </div>
      </section>

      {/* Values */}
      <section className="bg-[#F7F8FA] py-24 px-4">
        <div className="max-w-6xl mx-auto">
          <motion.div
            variants={fadeInUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            className="text-center mb-14"
          >
            <p className="text-[#FF9900] text-sm font-semibold uppercase tracking-widest mb-3">
              What We Stand For
            </p>
            <h2 className="text-3xl md:text-4xl font-extrabold text-[#131921] tracking-tight text-balance">
              The principles that guide us
            </h2>
          </motion.div>
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {values.map((v) => {
              const Icon = v.icon;
              return (
                <motion.div
                  key={v.title}
                  variants={fadeInUp}
                  whileHover={{ y: -4, transition: { duration: 0.2 } }}
                  className="bg-white rounded-2xl p-6 shadow-[0_1px_2px_rgba(0,0,0,0.04),0_8px_24px_-8px_rgba(0,0,0,0.10)] border border-black/5"
                >
                  <div className="w-10 h-10 rounded-xl bg-[#FFF3E0] flex items-center justify-center mb-4">
                    <Icon size={20} className="text-[#FF9900]" />
                  </div>
                  <h3 className="text-[#131921] font-bold text-base mb-2">{v.title}</h3>
                  <p className="text-gray-500 text-sm leading-relaxed">{v.description}</p>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-24 px-4">
        <div className="max-w-4xl mx-auto">
          <motion.div
            variants={fadeInUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            className="text-center mb-14"
          >
            <p className="text-[#FF9900] text-sm font-semibold uppercase tracking-widest mb-3">
              Our Journey
            </p>
            <h2 className="text-3xl md:text-4xl font-extrabold text-[#131921] tracking-tight text-balance">
              Fifteen years of building trust
            </h2>
          </motion.div>
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            className="relative"
          >
            {/* Vertical line */}
            <div className="absolute left-6 md:left-1/2 top-0 bottom-0 w-px bg-gray-200 -translate-x-1/2 hidden sm:block" />
            <div className="space-y-10">
              {timeline.map((item, i) => (
                <motion.div
                  key={item.year}
                  variants={fadeInUp}
                  className={`relative flex flex-col sm:flex-row gap-4 sm:gap-8 items-start ${
                    i % 2 === 0 ? "sm:flex-row" : "sm:flex-row-reverse"
                  }`}
                >
                  {/* Year bubble */}
                  <div className="hidden sm:flex absolute left-1/2 -translate-x-1/2 w-12 h-12 rounded-full bg-[#FF9900] text-[#131921] font-extrabold text-xs items-center justify-center shadow-md z-10 flex-shrink-0">
                    {item.year}
                  </div>
                  {/* Content */}
                  <div
                    className={`sm:w-[calc(50%-3rem)] bg-white rounded-2xl p-5 shadow-[0_1px_2px_rgba(0,0,0,0.04),0_8px_24px_-8px_rgba(0,0,0,0.10)] border border-black/5 ${
                      i % 2 === 0 ? "sm:ml-0 sm:mr-auto" : "sm:ml-auto sm:mr-0"
                    }`}
                  >
                    <span className="inline-block sm:hidden text-[#FF9900] font-extrabold text-sm mb-1">
                      {item.year}
                    </span>
                    <h3 className="text-[#131921] font-bold text-base mb-1">{item.title}</h3>
                    <p className="text-gray-500 text-sm leading-relaxed">{item.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Team */}
      <section className="bg-[#131921] py-24 px-4">
        <div className="max-w-6xl mx-auto">
          <motion.div
            variants={fadeInUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            className="text-center mb-14"
          >
            <p className="text-[#FF9900] text-sm font-semibold uppercase tracking-widest mb-3">
              The People Behind It
            </p>
            <h2 className="text-3xl md:text-4xl font-extrabold text-white tracking-tight text-balance">
              Meet our leadership team
            </h2>
          </motion.div>
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6"
          >
            {team.map((member) => (
              <motion.div
                key={member.name}
                variants={scaleIn}
                whileHover={{ y: -6, transition: { duration: 0.2 } }}
                className="bg-[#1E2A38] rounded-2xl overflow-hidden border border-white/10 shadow-[0_4px_6px_rgba(0,0,0,0.2),0_20px_40px_-12px_rgba(0,0,0,0.4)]"
              >
                <div className="h-48 overflow-hidden bg-[#37475A]">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      (e.currentTarget as HTMLImageElement).style.display = "none";
                    }}
                  />
                </div>
                <div className="p-5">
                  <h3 className="text-white font-bold text-sm">{member.name}</h3>
                  <p className="text-[#FF9900] text-xs font-semibold mb-2">{member.role}</p>
                  <p className="text-[#AAAAAA] text-xs leading-relaxed">{member.bio}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 px-4 bg-white">
        <div className="max-w-3xl mx-auto text-center">
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
          >
            <motion.p
              variants={fadeIn}
              className="text-[#FF9900] text-sm font-semibold uppercase tracking-widest mb-3"
            >
              Join Millions of Shoppers
            </motion.p>
            <motion.h2
              variants={fadeInUp}
              className="text-3xl md:text-5xl font-extrabold text-[#131921] tracking-tight text-balance mb-5 leading-tight"
            >
              Ready to experience {APP_NAME}?
            </motion.h2>
            <motion.p
              variants={fadeInUp}
              className="text-gray-500 text-lg leading-relaxed mb-8 text-pretty"
            >
              Discover millions of products, exclusive deals, and fast delivery. Your next great
              purchase is just a click away.
            </motion.p>
            <motion.div variants={fadeInUp} className="flex flex-wrap gap-4 justify-center">
              <Link
                href="/products"
                className="inline-flex items-center gap-2 bg-[#FF9900] hover:bg-[#e68900] text-[#131921] font-bold px-8 py-3 rounded-full transition-all duration-300 shadow-[0_4px_14px_rgba(255,153,0,0.4)] hover:shadow-[0_6px_20px_rgba(255,153,0,0.5)]"
              >
                Start Shopping <ArrowRight size={16} />
              </Link>
              <Link
                href="/sell"
                className="inline-flex items-center gap-2 border-2 border-[#131921] hover:bg-[#131921] hover:text-white text-[#131921] font-bold px-8 py-3 rounded-full transition-all duration-300"
              >
                Become a Seller
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>
    </main>
  );
}