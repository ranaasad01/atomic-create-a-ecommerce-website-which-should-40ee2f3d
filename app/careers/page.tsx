"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { fadeInUp, fadeIn, staggerContainer, scaleIn, slideInLeft, slideInRight } from "@/lib/motion";
import { useTranslations } from "next-intl";
import { Search, MapPin, Briefcase, Users, Star, Heart, Globe, ArrowRight, ChevronDown, CheckCircle, Zap, Shield, TrendingUp, Coffee, Award } from 'lucide-react';

const DEPARTMENTS = ["All", "Engineering", "Product", "Design", "Marketing", "Operations", "Finance", "HR"];
const LOCATIONS = ["All Locations", "Seattle, WA", "New York, NY", "Austin, TX", "San Francisco, CA", "Remote"];
const JOB_TYPES = ["All Types", "Full-time", "Part-time", "Contract", "Internship"];

interface Job {
  id: string;
  title: string;
  department: string;
  location: string;
  type: string;
  level: string;
  posted: string;
  description: string;
  tags: string[];
  hot: boolean;
}

const JOBS: Job[] = [
  {
    id: "j1",
    title: "Senior Software Engineer, Platform",
    department: "Engineering",
    location: "Seattle, WA",
    type: "Full-time",
    level: "Senior",
    posted: "2 days ago",
    description: "Build and scale the core infrastructure powering millions of daily transactions. You will work on distributed systems, microservices, and real-time data pipelines.",
    tags: ["Go", "Kubernetes", "AWS", "Distributed Systems"],
    hot: true,
  },
  {
    id: "j2",
    title: "Product Manager, Checkout Experience",
    department: "Product",
    location: "New York, NY",
    type: "Full-time",
    level: "Mid",
    posted: "4 days ago",
    description: "Own the end-to-end checkout funnel. Partner with engineering, design, and data science to reduce friction and increase conversion across web and mobile.",
    tags: ["Product Strategy", "A/B Testing", "Analytics", "Roadmapping"],
    hot: true,
  },
  {
    id: "j3",
    title: "Staff UX Designer, Mobile App",
    department: "Design",
    location: "San Francisco, CA",
    type: "Full-time",
    level: "Staff",
    posted: "1 week ago",
    description: "Lead design for our flagship mobile shopping experience. Define design systems, mentor junior designers, and collaborate closely with product and engineering.",
    tags: ["Figma", "Design Systems", "Mobile UX", "Prototyping"],
    hot: false,
  },
  {
    id: "j4",
    title: "Data Scientist, Recommendations",
    department: "Engineering",
    location: "Remote",
    type: "Full-time",
    level: "Mid",
    posted: "3 days ago",
    description: "Develop and improve personalized product recommendation models serving hundreds of millions of users. Work with petabyte-scale datasets and cutting-edge ML techniques.",
    tags: ["Python", "PyTorch", "Spark", "Recommendation Systems"],
    hot: true,
  },
  {
    id: "j5",
    title: "Growth Marketing Manager",
    department: "Marketing",
    location: "Austin, TX",
    type: "Full-time",
    level: "Mid",
    posted: "5 days ago",
    description: "Drive customer acquisition and retention through data-driven campaigns across paid, organic, and lifecycle channels. Own a multi-million dollar budget.",
    tags: ["Paid Media", "SEO", "Email Marketing", "Attribution"],
    hot: false,
  },
  {
    id: "j6",
    title: "Logistics Operations Analyst",
    department: "Operations",
    location: "Seattle, WA",
    type: "Full-time",
    level: "Junior",
    posted: "1 week ago",
    description: "Analyze fulfillment center performance, identify bottlenecks, and implement process improvements that reduce delivery times and operational costs.",
    tags: ["SQL", "Excel", "Supply Chain", "Process Improvement"],
    hot: false,
  },
  {
    id: "j7",
    title: "Frontend Engineer, Storefront",
    department: "Engineering",
    location: "Remote",
    type: "Full-time",
    level: "Mid",
    posted: "6 days ago",
    description: "Build fast, accessible, and beautiful shopping experiences used by millions. Champion performance, Core Web Vitals, and component-driven architecture.",
    tags: ["React", "TypeScript", "Next.js", "Performance"],
    hot: false,
  },
  {
    id: "j8",
    title: "Finance Business Partner",
    department: "Finance",
    location: "New York, NY",
    type: "Full-time",
    level: "Senior",
    posted: "2 weeks ago",
    description: "Partner with business leaders to drive financial planning, forecasting, and strategic decision-making across our fastest-growing product lines.",
    tags: ["FP&A", "Financial Modeling", "Business Partnering", "Excel"],
    hot: false,
  },
  {
    id: "j9",
    title: "Summer Engineering Intern",
    department: "Engineering",
    location: "Seattle, WA",
    type: "Internship",
    level: "Intern",
    posted: "3 days ago",
    description: "Join our 12-week summer program and work on real projects alongside senior engineers. Interns ship code that reaches millions of customers.",
    tags: ["Any Language", "Algorithms", "Teamwork", "Curiosity"],
    hot: true,
  },
];

const PERKS = [
  {
    icon: Heart,
    title: "Comprehensive Health",
    description: "Medical, dental, and vision coverage for you and your family from day one.",
  },
  {
    icon: TrendingUp,
    title: "Equity & Growth",
    description: "Competitive RSU grants and a clear path to advance your career at every level.",
  },
  {
    icon: Coffee,
    title: "Flexible Work",
    description: "Hybrid and remote options, flexible hours, and generous paid time off.",
  },
  {
    icon: Award,
    title: "Learning Budget",
    description: "$3,000 annual learning stipend for courses, conferences, and certifications.",
  },
  {
    icon: Shield,
    title: "Financial Security",
    description: "401(k) with company match, life insurance, and disability coverage.",
  },
  {
    icon: Globe,
    title: "Global Impact",
    description: "Work on products used by hundreds of millions of people across 50+ countries.",
  },
];

const VALUES = [
  {
    title: "Customer Obsession",
    description: "We start with the customer and work backwards. Every decision is made with the end user in mind.",
    color: "bg-orange-50 border-orange-200",
    accent: "text-[#FF9900]",
  },
  {
    title: "Invent and Simplify",
    description: "We expect and require innovation from our teams. Complexity is the enemy of great products.",
    color: "bg-blue-50 border-blue-200",
    accent: "text-blue-600",
  },
  {
    title: "Bias for Action",
    description: "Speed matters. Many decisions are reversible. We value calculated risk-taking over analysis paralysis.",
    color: "bg-green-50 border-green-200",
    accent: "text-green-600",
  },
  {
    title: "Earn Trust",
    description: "We listen attentively, speak candidly, and treat others respectfully. Trust is built through consistency.",
    color: "bg-purple-50 border-purple-200",
    accent: "text-purple-600",
  },
];

const STATS = [
  { value: "12,000+", label: "Employees Worldwide" },
  { value: "50+", label: "Countries Served" },
  { value: "4.6", label: "Glassdoor Rating" },
  { value: "94%", label: "Would Recommend" },
];

export default function CareersPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedDept, setSelectedDept] = useState("All");
  const [selectedLocation, setSelectedLocation] = useState("All Locations");
  const [selectedType, setSelectedType] = useState("All Types");
  const [expandedJob, setExpandedJob] = useState<string | null>(null);

  const filtered = JOBS.filter((job) => {
    const matchesSearch =
      searchQuery === "" ||
      job.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      job.department.toLowerCase().includes(searchQuery.toLowerCase()) ||
      job.tags.some((tag) => tag.toLowerCase().includes(searchQuery.toLowerCase()));
    const matchesDept = selectedDept === "All" || job.department === selectedDept;
    const matchesLocation = selectedLocation === "All Locations" || job.location === selectedLocation;
    const matchesType = selectedType === "All Types" || job.type === selectedType;
    return matchesSearch && matchesDept && matchesLocation && matchesType;
  });

  return (
    <main className="bg-[#EAEDED] min-h-screen">
      {/* Hero */}
      <section className="bg-[#131921] text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-[#1a2332] via-[#131921] to-[#0d1117] pointer-events-none" />
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-[#FF9900]/5 rounded-full blur-3xl pointer-events-none" />
        <div className="relative max-w-[1200px] mx-auto px-4 py-20 md:py-28">
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
            className="max-w-2xl"
          >
            <motion.div variants={fadeInUp} className="flex items-center gap-2 mb-4">
              <span className="bg-[#FF9900]/20 text-[#FF9900] text-xs font-semibold px-3 py-1 rounded-full border border-[#FF9900]/30">
                We are Hiring
              </span>
              <span className="text-[#AAAAAA] text-sm">{JOBS.length} open roles</span>
            </motion.div>
            <motion.h1
              variants={fadeInUp}
              className="text-4xl md:text-5xl font-extrabold tracking-tight text-white leading-tight mb-4"
            >
              Build the future of{" "}
              <span className="text-[#FF9900]">commerce</span>{" "}
              with us
            </motion.h1>
            <motion.p
              variants={fadeInUp}
              className="text-[#CCCCCC] text-lg leading-relaxed mb-8"
            >
              Join a team of builders, thinkers, and problem-solvers who are redefining how the world shops. At ShopNow, your work reaches millions of customers every single day.
            </motion.p>
            <motion.div variants={fadeInUp} className="flex flex-col sm:flex-row gap-3">
              <a
                href="#open-roles"
                className="inline-flex items-center justify-center gap-2 bg-[#FF9900] hover:bg-[#e68900] text-[#131921] font-bold px-6 py-3 rounded-md transition-all duration-200 text-sm"
              >
                View Open Roles <ArrowRight size={16} />
              </a>
              <a
                href="#life-at-shopnow"
                className="inline-flex items-center justify-center gap-2 bg-white/10 hover:bg-white/20 text-white font-semibold px-6 py-3 rounded-md transition-all duration-200 text-sm border border-white/20"
              >
                Life at ShopNow
              </a>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Stats */}
      <section className="bg-white border-b border-gray-200">
        <div className="max-w-[1200px] mx-auto px-4 py-10">
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-60px" }}
            className="grid grid-cols-2 md:grid-cols-4 gap-6"
          >
            {STATS.map((stat) => (
              <motion.div
                key={stat.label}
                variants={scaleIn}
                className="text-center"
              >
                <div className="text-3xl font-extrabold text-[#131921] tracking-tight">{stat.value}</div>
                <div className="text-sm text-gray-500 mt-1">{stat.label}</div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Life at ShopNow */}
      <section id="life-at-shopnow" className="bg-white py-16 md:py-20">
        <div className="max-w-[1200px] mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <motion.div
              variants={slideInLeft}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-80px" }}
            >
              <span className="text-[#FF9900] text-sm font-semibold uppercase tracking-widest">Our Culture</span>
              <h2 className="text-3xl md:text-4xl font-extrabold text-[#131921] tracking-tight mt-2 mb-4">
                Life at ShopNow
              </h2>
              <p className="text-gray-600 leading-relaxed mb-4">
                We are a company of builders. From day one, you will own meaningful work, collaborate with talented teammates, and see the direct impact of your contributions on customers around the world.
              </p>
              <p className="text-gray-600 leading-relaxed mb-6">
                We believe diverse perspectives build better products. Our teams span backgrounds, disciplines, and time zones, united by a shared mission to make shopping simpler, faster, and more delightful for everyone.
              </p>
              <div className="flex flex-wrap gap-3">
                {["Inclusive", "Fast-moving", "Customer-first", "Data-driven", "Collaborative"].map((tag) => (
                  <span
                    key={tag}
                    className="bg-[#EAEDED] text-[#131921] text-xs font-semibold px-3 py-1.5 rounded-full"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </motion.div>
            <motion.div
              variants={slideInRight}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-80px" }}
              className="grid grid-cols-2 gap-4"
            >
              <img
                src="/images/team-collaboration-office.jpg"
                alt="Team collaborating in office"
                className="rounded-xl object-cover w-full h-40 shadow-[0_4px_16px_rgba(0,0,0,0.1)]"
              />
              <img
                src="/images/engineers-working-together.jpg"
                alt="Engineers working together"
                className="rounded-xl object-cover w-full h-40 shadow-[0_4px_16px_rgba(0,0,0,0.1)] mt-6"
              />
              <img
                src="/images/company-all-hands-event.jpg"
                alt="Company all-hands event"
                className="rounded-xl object-cover w-full h-40 shadow-[0_4px_16px_rgba(0,0,0,0.1)] -mt-6"
              />
              <img
                src="/images/remote-work-setup.jpg"
                alt="Remote work setup"
                className="rounded-xl object-cover w-full h-40 shadow-[0_4px_16px_rgba(0,0,0,0.1)]"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="bg-[#EAEDED] py-16 md:py-20">
        <div className="max-w-[1200px] mx-auto px-4">
          <motion.div
            variants={fadeInUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            className="text-center mb-12"
          >
            <span className="text-[#FF9900] text-sm font-semibold uppercase tracking-widest">What We Stand For</span>
            <h2 className="text-3xl md:text-4xl font-extrabold text-[#131921] tracking-tight mt-2">
              Our Leadership Principles
            </h2>
          </motion.div>
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-60px" }}
            className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5"
          >
            {VALUES.map((value) => (
              <motion.div
                key={value.title}
                variants={fadeInUp}
                whileHover={{ y: -4, transition: { duration: 0.2 } }}
                className={`rounded-xl border p-6 ${value.color} shadow-[0_1px_4px_rgba(0,0,0,0.06)]`}
              >
                <h3 className={`font-bold text-base mb-2 ${value.accent}`}>{value.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{value.description}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Perks */}
      <section className="bg-white py-16 md:py-20">
        <div className="max-w-[1200px] mx-auto px-4">
          <motion.div
            variants={fadeInUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            className="text-center mb-12"
          >
            <span className="text-[#FF9900] text-sm font-semibold uppercase tracking-widest">Benefits</span>
            <h2 className="text-3xl md:text-4xl font-extrabold text-[#131921] tracking-tight mt-2">
              Everything you need to do your best work
            </h2>
          </motion.div>
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-60px" }}
            className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {PERKS.map((perk) => {
              const Icon = perk.icon;
              return (
                <motion.div
                  key={perk.title}
                  variants={scaleIn}
                  whileHover={{ scale: 1.02, transition: { duration: 0.2 } }}
                  className="flex gap-4 p-6 rounded-xl border border-gray-100 shadow-[0_1px_4px_rgba(0,0,0,0.06)] hover:shadow-[0_4px_16px_rgba(0,0,0,0.1)] transition-shadow duration-300"
                >
                  <div className="flex-shrink-0 w-10 h-10 bg-[#FF9900]/10 rounded-lg flex items-center justify-center">
                    <Icon size={20} className="text-[#FF9900]" />
                  </div>
                  <div>
                    <h3 className="font-bold text-[#131921] text-sm mb-1">{perk.title}</h3>
                    <p className="text-gray-500 text-sm leading-relaxed">{perk.description}</p>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </section>

      {/* Open Roles */}
      <section id="open-roles" className="bg-[#EAEDED] py-16 md:py-20">
        <div className="max-w-[1200px] mx-auto px-4">
          <motion.div
            variants={fadeInUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            className="mb-8"
          >
            <span className="text-[#FF9900] text-sm font-semibold uppercase tracking-widest">Join the Team</span>
            <h2 className="text-3xl md:text-4xl font-extrabold text-[#131921] tracking-tight mt-2 mb-1">
              Open Roles
            </h2>
            <p className="text-gray-500 text-sm">{filtered.length} position{filtered.length !== 1 ? "s" : ""} found</p>
          </motion.div>

          {/* Filters */}
          <motion.div
            variants={fadeIn}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="bg-white rounded-xl border border-gray-200 p-4 mb-6 shadow-[0_1px_4px_rgba(0,0,0,0.06)]"
          >
            <div className="flex flex-col md:flex-row gap-3">
              {/* Search */}
              <div className="relative flex-1">
                <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search roles, skills, or teams..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-9 pr-4 py-2.5 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#FF9900]/40 focus:border-[#FF9900] transition-all"
                />
              </div>
              {/* Department */}
              <div className="relative">
                <select
                  value={selectedDept}
                  onChange={(e) => setSelectedDept(e.target.value)}
                  className="appearance-none pl-3 pr-8 py-2.5 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#FF9900]/40 focus:border-[#FF9900] transition-all bg-white cursor-pointer"
                >
                  {DEPARTMENTS.map((d) => (
                    <option key={d} value={d}>{d}</option>
                  ))}
                </select>
                <ChevronDown size={14} className="absolute right-2.5 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
              </div>
              {/* Location */}
              <div className="relative">
                <select
                  value={selectedLocation}
                  onChange={(e) => setSelectedLocation(e.target.value)}
                  className="appearance-none pl-3 pr-8 py-2.5 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#FF9900]/40 focus:border-[#FF9900] transition-all bg-white cursor-pointer"
                >
                  {LOCATIONS.map((l) => (
                    <option key={l} value={l}>{l}</option>
                  ))}
                </select>
                <ChevronDown size={14} className="absolute right-2.5 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
              </div>
              {/* Type */}
              <div className="relative">
                <select
                  value={selectedType}
                  onChange={(e) => setSelectedType(e.target.value)}
                  className="appearance-none pl-3 pr-8 py-2.5 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#FF9900]/40 focus:border-[#FF9900] transition-all bg-white cursor-pointer"
                >
                  {JOB_TYPES.map((t) => (
                    <option key={t} value={t}>{t}</option>
                  ))}
                </select>
                <ChevronDown size={14} className="absolute right-2.5 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
              </div>
            </div>
          </motion.div>

          {/* Job Listings */}
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-40px" }}
            className="space-y-3"
          >
            {filtered.length === 0 ? (
              <motion.div variants={fadeIn} className="bg-white rounded-xl border border-gray-200 p-12 text-center">
                <Briefcase size={40} className="text-gray-300 mx-auto mb-3" />
                <p className="text-gray-500 font-medium">No roles match your search.</p>
                <p className="text-gray-400 text-sm mt-1">Try adjusting your filters or search terms.</p>
              </motion.div>
            ) : (
              (filtered ?? []).map((job) => (
                <motion.div
                  key={job.id}
                  variants={fadeInUp}
                  className="bg-white rounded-xl border border-gray-200 shadow-[0_1px_4px_rgba(0,0,0,0.06)] overflow-hidden"
                >
                  <button
                    onClick={() => setExpandedJob(expandedJob === job.id ? null : job.id)}
                    className="w-full text-left p-5 hover:bg-gray-50 transition-colors duration-150"
                  >
                    <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3">
                      <div className="flex-1 min-w-0">
                        <div className="flex flex-wrap items-center gap-2 mb-1">
                          <h3 className="font-bold text-[#131921] text-base leading-snug">{job.title}</h3>
                          {job.hot && (
                            <span className="bg-red-100 text-red-600 text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wide flex-shrink-0">
                              Hot
                            </span>
                          )}
                        </div>
                        <div className="flex flex-wrap items-center gap-3 text-sm text-gray-500">
                          <span className="flex items-center gap-1">
                            <Briefcase size={13} /> {job.department}
                          </span>
                          <span className="flex items-center gap-1">
                            <MapPin size={13} /> {job.location}
                          </span>
                          <span className="bg-[#EAEDED] text-[#131921] text-xs px-2 py-0.5 rounded-full font-medium">
                            {job.type}
                          </span>
                          <span className="bg-[#EAEDED] text-[#131921] text-xs px-2 py-0.5 rounded-full font-medium">
                            {job.level}
                          </span>
                        </div>
                      </div>
                      <div className="flex items-center gap-3 flex-shrink-0">
                        <span className="text-xs text-gray-400">{job.posted}</span>
                        <ChevronDown
                          size={16}
                          className={`text-gray-400 transition-transform duration-200 ${expandedJob === job.id ? "rotate-180" : ""}`}
                        />
                      </div>
                    </div>
                  </button>

                  {expandedJob === job.id && (
                    <div className="px-5 pb-5 border-t border-gray-100">
                      <p className="text-gray-600 text-sm leading-relaxed mt-4 mb-4">{job.description}</p>
                      <div className="flex flex-wrap gap-2 mb-5">
                        {(job.tags ?? []).map((tag) => (
                          <span
                            key={tag}
                            className="bg-blue-50 text-blue-700 text-xs font-medium px-2.5 py-1 rounded-full border border-blue-100"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                      <div className="flex flex-col sm:flex-row gap-3">
                        <motion.button
                          whileHover={{ scale: 1.02 }}
                          whileTap={{ scale: 0.98 }}
                          className="inline-flex items-center justify-center gap-2 bg-[#FF9900] hover:bg-[#e68900] text-[#131921] font-bold px-5 py-2.5 rounded-md text-sm transition-colors duration-200"
                        >
                          Apply Now <ArrowRight size={14} />
                        </motion.button>
                        <button className="inline-flex items-center justify-center gap-2 border border-gray-200 hover:border-gray-300 text-gray-600 hover:text-gray-800 font-medium px-5 py-2.5 rounded-md text-sm transition-colors duration-200">
                          Save Role <Heart size={14} />
                        </button>
                      </div>
                    </div>
                  )}
                </motion.div>
              ))
            )}
          </motion.div>
        </div>
      </section>

      {/* Hiring Process */}
      <section className="bg-white py-16 md:py-20">
        <div className="max-w-[1200px] mx-auto px-4">
          <motion.div
            variants={fadeInUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            className="text-center mb-12"
          >
            <span className="text-[#FF9900] text-sm font-semibold uppercase tracking-widest">What to Expect</span>
            <h2 className="text-3xl md:text-4xl font-extrabold text-[#131921] tracking-tight mt-2">
              Our Hiring Process
            </h2>
            <p className="text-gray-500 mt-3 max-w-xl mx-auto text-sm leading-relaxed">
              We keep things transparent and move quickly. Most candidates complete the process in 2 to 3 weeks.
            </p>
          </motion.div>
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-60px" }}
            className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6"
          >
            {[
              { step: "01", title: "Apply Online", desc: "Submit your resume and answer a few short questions. We review every application personally." },
              { step: "02", title: "Recruiter Screen", desc: "A 30-minute call with a recruiter to discuss your background, the role, and what you are looking for." },
              { step: "03", title: "Technical or Skills Interview", desc: "One to two focused interviews assessing the core skills needed for the role." },
              { step: "04", title: "Final Loop", desc: "Meet 3 to 4 team members across a half-day loop. We make decisions within 5 business days." },
            ].map((item) => (
              <motion.div
                key={item.step}
                variants={fadeInUp}
                whileHover={{ y: -4, transition: { duration: 0.2 } }}
                className="relative p-6 rounded-xl border border-gray-100 shadow-[0_1px_4px_rgba(0,0,0,0.06)] hover:shadow-[0_4px_16px_rgba(0,0,0,0.1)] transition-shadow duration-300"
              >
                <div className="text-4xl font-extrabold text-[#FF9900]/20 tracking-tight mb-3">{item.step}</div>
                <h3 className="font-bold text-[#131921] text-sm mb-2">{item.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="bg-[#131921] py-16">
        <div className="max-w-[1200px] mx-auto px-4">
          <motion.div
            variants={scaleIn}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            className="bg-gradient-to-r from-[#FF9900]/20 to-[#FF9900]/5 border border-[#FF9900]/30 rounded-2xl p-10 md:p-14 text-center"
          >
            <Zap size={36} className="text-[#FF9900] mx-auto mb-4" />
            <h2 className="text-3xl md:text-4xl font-extrabold text-white tracking-tight mb-3">
              Do not see the right role?
            </h2>
            <p className="text-[#CCCCCC] text-base leading-relaxed mb-8 max-w-lg mx-auto">
              Join our talent community and be the first to hear about new openings that match your skills and interests.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center max-w-md mx-auto">
              <input
                type="email"
                placeholder="Enter your email address"
                className="flex-1 px-4 py-3 rounded-md bg-white/10 border border-white/20 text-white placeholder-[#AAAAAA] text-sm focus:outline-none focus:ring-2 focus:ring-[#FF9900]/50 focus:border-[#FF9900] transition-all"
                defaultValue=""
              />
              <motion.button
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                className="bg-[#FF9900] hover:bg-[#e68900] text-[#131921] font-bold px-6 py-3 rounded-md text-sm transition-colors duration-200 whitespace-nowrap"
              >
                Stay in Touch
              </motion.button>
            </div>
          </motion.div>
        </div>
      </section>
    </main>
  );
}