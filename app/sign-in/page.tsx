"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Mail, Lock, Eye, EyeOff, ArrowRight, ShieldCheck, Truck, RotateCcw } from 'lucide-react';
import { APP_NAME } from "@/lib/data";
import { fadeInUp, fadeIn, scaleIn, staggerContainer } from "@/lib/motion";
import { useTranslations } from "next-intl";

export default function SignInPage() {
  const t = useTranslations();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");
    if (!email.trim()) {
      setError("Please enter your email address.");
      return;
    }
    if (!password.trim()) {
      setError("Please enter your password.");
      return;
    }
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setError("Invalid email or password. Please try again.");
    }, 1400);
  }

  const benefits = [
    {
      icon: <Truck size={22} className="text-[#FF9900]" />,
      title: "Free & Fast Delivery",
      desc: "Prime members get free two-day shipping on millions of items.",
    },
    {
      icon: <ShieldCheck size={22} className="text-[#FF9900]" />,
      title: "Secure Checkout",
      desc: "Your payment info is encrypted and never shared with sellers.",
    },
    {
      icon: <RotateCcw size={22} className="text-[#FF9900]" />,
      title: "Easy Returns",
      desc: "Hassle-free returns within 30 days on most items.",
    },
  ];

  return (
    <main className="min-h-screen bg-[#EAEDED] flex flex-col items-center justify-start py-10 px-4">
      {/* Logo */}
      <motion.div
        variants={fadeIn}
        initial="hidden"
        animate="visible"
        className="mb-6"
      >
        <Link href="/" className="flex items-center gap-1">
          <span className="text-[#131921] font-extrabold text-3xl tracking-tight leading-none">shop</span>
          <span className="text-[#FF9900] font-extrabold text-3xl tracking-tight leading-none">now</span>
          <span className="text-[#FF9900] text-sm font-bold leading-none mt-auto mb-0.5">.com</span>
        </Link>
      </motion.div>

      {/* Sign-in card */}
      <motion.div
        variants={scaleIn}
        initial="hidden"
        animate="visible"
        className="w-full max-w-sm bg-white rounded-lg border border-[#D5D9D9] shadow-[0_2px_8px_rgba(0,0,0,0.08)] px-7 py-6"
      >
        <h1 className="text-[#0F1111] text-2xl font-semibold mb-5 tracking-tight">Sign in</h1>

        {error && (
          <motion.div
            variants={fadeInUp}
            initial="hidden"
            animate="visible"
            className="mb-4 bg-[#FFF0F0] border border-[#E77600] rounded-md px-4 py-3 text-sm text-[#C40000] leading-snug"
          >
            {error}
          </motion.div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4" noValidate>
          {/* Email */}
          <div>
            <label htmlFor="email" className="block text-sm font-semibold text-[#0F1111] mb-1">
              Email or mobile phone number
            </label>
            <div className="relative">
              <Mail size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#767676] pointer-events-none" />
              <input
                id="email"
                type="email"
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="w-full pl-9 pr-3 py-2.5 border border-[#888C8C] rounded-md text-sm text-[#0F1111] placeholder-[#AAAAAA] focus:outline-none focus:ring-2 focus:ring-[#E77600] focus:border-[#E77600] transition-all duration-200"
              />
            </div>
          </div>

          {/* Password */}
          <div>
            <div className="flex items-center justify-between mb-1">
              <label htmlFor="password" className="block text-sm font-semibold text-[#0F1111]">
                Password
              </label>
              <Link
                href="/forgot-password"
                className="text-xs text-[#0066C0] hover:text-[#C45500] hover:underline transition-colors duration-150"
              >
                Forgot password?
              </Link>
            </div>
            <div className="relative">
              <Lock size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#767676] pointer-events-none" />
              <input
                id="password"
                type={showPassword ? "text" : "password"}
                autoComplete="current-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="At least 6 characters"
                className="w-full pl-9 pr-10 py-2.5 border border-[#888C8C] rounded-md text-sm text-[#0F1111] placeholder-[#AAAAAA] focus:outline-none focus:ring-2 focus:ring-[#E77600] focus:border-[#E77600] transition-all duration-200"
              />
              <button
                type="button"
                onClick={() => setShowPassword((v) => !v)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-[#767676] hover:text-[#0F1111] transition-colors duration-150"
                aria-label={showPassword ? "Hide password" : "Show password"}
              >
                {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            </div>
          </div>

          {/* Remember me */}
          <div className="flex items-center gap-2">
            <input
              id="remember"
              type="checkbox"
              checked={rememberMe}
              onChange={(e) => setRememberMe(e.target.checked)}
              className="w-4 h-4 accent-[#FF9900] cursor-pointer"
            />
            <label htmlFor="remember" className="text-sm text-[#0F1111] cursor-pointer select-none">
              Keep me signed in
            </label>
          </div>

          {/* Submit */}
          <motion.button
            type="submit"
            disabled={loading}
            whileHover={{ scale: 1.015 }}
            whileTap={{ scale: 0.985 }}
            className="w-full bg-[#FFD814] hover:bg-[#F7CA00] active:bg-[#E8BB00] text-[#0F1111] font-semibold text-sm py-2.5 rounded-full border border-[#FCD200] shadow-[0_1px_2px_rgba(0,0,0,0.12)] transition-all duration-200 flex items-center justify-center gap-2 disabled:opacity-60 disabled:cursor-not-allowed"
          >
            {loading ? (
              <span className="flex items-center gap-2">
                <svg className="animate-spin h-4 w-4 text-[#0F1111]" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z" />
                </svg>
                Signing in...
              </span>
            ) : (
              <>
                Sign in
                <ArrowRight size={15} />
              </>
            )}
          </motion.button>
        </form>

        <p className="text-[10px] text-[#555] leading-relaxed mt-4">
          By continuing, you agree to {APP_NAME}&apos;s{" "}
          <Link href="/conditions" className="text-[#0066C0] hover:underline">Conditions of Use</Link>{" "}
          and{" "}
          <Link href="/privacy" className="text-[#0066C0] hover:underline">Privacy Notice</Link>.
        </p>

        {/* Divider */}
        <div className="relative my-5">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-[#E7E7E7]" />
          </div>
          <div className="relative flex justify-center">
            <span className="bg-white px-3 text-xs text-[#767676]">New to {APP_NAME}?</span>
          </div>
        </div>

        {/* Create account */}
        <motion.div whileHover={{ scale: 1.015 }} whileTap={{ scale: 0.985 }}>
          <Link
            href="/register"
            className="block w-full text-center bg-white hover:bg-[#F7F8F8] text-[#0F1111] font-semibold text-sm py-2.5 rounded-full border border-[#D5D9D9] shadow-[0_1px_2px_rgba(0,0,0,0.06)] transition-all duration-200"
          >
            Create your {APP_NAME} account
          </Link>
        </motion.div>
      </motion.div>

      {/* Benefits section */}
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-60px" }}
        className="w-full max-w-sm mt-8 space-y-3"
      >
        {benefits.map((b) => (
          <motion.div
            key={b.title}
            variants={fadeInUp}
            whileHover={{ y: -2, boxShadow: "0 4px 16px rgba(0,0,0,0.10)" }}
            className="flex items-start gap-4 bg-white rounded-lg border border-[#D5D9D9] px-5 py-4 shadow-[0_1px_3px_rgba(0,0,0,0.06)] transition-all duration-200"
          >
            <div className="flex-shrink-0 mt-0.5">{b.icon}</div>
            <div>
              <p className="text-sm font-semibold text-[#0F1111] leading-snug">{b.title}</p>
              <p className="text-xs text-[#565959] leading-relaxed mt-0.5">{b.desc}</p>
            </div>
          </motion.div>
        ))}
      </motion.div>

      {/* Footer links */}
      <motion.div
        variants={fadeIn}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="mt-8 flex flex-wrap items-center justify-center gap-x-4 gap-y-1 text-xs text-[#0066C0]"
      >
        <Link href="/conditions" className="hover:underline hover:text-[#C45500] transition-colors duration-150">Conditions of Use</Link>
        <Link href="/privacy" className="hover:underline hover:text-[#C45500] transition-colors duration-150">Privacy Notice</Link>
        <Link href="/help" className="hover:underline hover:text-[#C45500] transition-colors duration-150">Help</Link>
      </motion.div>
      <p className="mt-2 text-xs text-[#767676]">© 2024 {APP_NAME}, Inc. or its affiliates. All rights reserved.</p>
    </main>
  );
}