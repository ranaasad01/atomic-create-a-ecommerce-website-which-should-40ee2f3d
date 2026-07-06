"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Mail, Lock, Eye, EyeOff, User, Phone, CheckCircle, ArrowRight, ShieldCheck, Truck, RotateCcw } from 'lucide-react';
import { fadeInUp, fadeIn, staggerContainer, scaleIn } from "@/lib/motion";
import { APP_NAME, ACCENT_COLOR } from "@/lib/data";
import { useTranslations } from "next-intl";

type Mode = "signin" | "register";

const benefits = [
  { icon: ShieldCheck, title: "Secure Shopping", desc: "Your data is protected with 256-bit encryption." },
  { icon: Truck, title: "Free Delivery", desc: "Prime members get free two-day shipping on millions of items." },
  { icon: RotateCcw, title: "Easy Returns", desc: "30-day hassle-free returns on most products." },
];

export default function SignInRegisterPage() {
  const t = useTranslations();

  const [mode, setMode] = useState<Mode>("signin");

  // Sign-in form state
  const [signInEmail, setSignInEmail] = useState("");
  const [signInPassword, setSignInPassword] = useState("");
  const [signInShowPassword, setSignInShowPassword] = useState(false);
  const [signInLoading, setSignInLoading] = useState(false);
  const [signInSuccess, setSignInSuccess] = useState(false);
  const [signInError, setSignInError] = useState("");

  // Register form state
  const [regName, setRegName] = useState("");
  const [regEmail, setRegEmail] = useState("");
  const [regPhone, setRegPhone] = useState("");
  const [regPassword, setRegPassword] = useState("");
  const [regConfirm, setRegConfirm] = useState("");
  const [regShowPassword, setRegShowPassword] = useState(false);
  const [regShowConfirm, setRegShowConfirm] = useState(false);
  const [regLoading, setRegLoading] = useState(false);
  const [regSuccess, setRegSuccess] = useState(false);
  const [regError, setRegError] = useState("");

  function handleSignIn(e: React.FormEvent) {
    e.preventDefault();
    setSignInError("");
    if (!signInEmail.trim() || !signInPassword.trim()) {
      setSignInError("Please enter your email and password.");
      return;
    }
    setSignInLoading(true);
    setTimeout(() => {
      setSignInLoading(false);
      setSignInSuccess(true);
    }, 1400);
  }

  function handleRegister(e: React.FormEvent) {
    e.preventDefault();
    setRegError("");
    if (!regName.trim() || !regEmail.trim() || !regPassword.trim() || !regConfirm.trim()) {
      setRegError("Please fill in all required fields.");
      return;
    }
    if (regPassword !== regConfirm) {
      setRegError("Passwords do not match.");
      return;
    }
    if (regPassword.length < 8) {
      setRegError("Password must be at least 8 characters.");
      return;
    }
    setRegLoading(true);
    setTimeout(() => {
      setRegLoading(false);
      setRegSuccess(true);
    }, 1400);
  }

  const passwordStrength = (pw: string): { label: string; color: string; width: string } => {
    if (pw.length === 0) return { label: "", color: "bg-gray-200", width: "w-0" };
    if (pw.length < 6) return { label: "Weak", color: "bg-red-500", width: "w-1/4" };
    if (pw.length < 10) return { label: "Fair", color: "bg-yellow-500", width: "w-1/2" };
    if (pw.length < 14) return { label: "Good", color: "bg-blue-500", width: "w-3/4" };
    return { label: "Strong", color: "bg-green-500", width: "w-full" };
  };

  const strength = passwordStrength(regPassword);

  return (
    <main className="min-h-screen bg-[#EAEDED] flex flex-col">
      {/* Page heading (SEO / accessibility) */}
      <h1 className="sr-only">Sign In or Create an Account — {APP_NAME}</h1>

      {/* Hero strip */}
      <motion.div
        variants={fadeIn}
        initial="hidden"
        animate="visible"
        className="bg-[#131921] text-white py-6 px-4 text-center"
      >
        <p className="text-sm text-[#CCCCCC]">Welcome to</p>
        <div className="flex items-center justify-center gap-1 mt-1">
          <span className="text-white font-extrabold text-2xl tracking-tight">shop</span>
          <span className="text-[#FF9900] font-extrabold text-2xl tracking-tight">now</span>
          <span className="text-[#FF9900] text-sm font-bold">.com</span>
        </div>
        <p className="text-[#AAAAAA] text-xs mt-1">Millions of products. Delivered fast.</p>
      </motion.div>

      {/* Tab switcher + form area */}
      <div className="flex-1 flex flex-col items-center justify-start py-8 px-4">
        <motion.div
          variants={scaleIn}
          initial="hidden"
          animate="visible"
          className="w-full max-w-md"
        >
          {/* Tab switcher */}
          <div className="flex rounded-xl overflow-hidden border border-[#D5D9D9] mb-6 shadow-[0_1px_3px_rgba(0,0,0,0.08)]">
            <button
              onClick={() => { setMode("signin"); setSignInError(""); setSignInSuccess(false); }}
              className={`flex-1 py-3 text-sm font-semibold transition-all duration-200 ${
                mode === "signin"
                  ? "bg-[#FF9900] text-[#131921]"
                  : "bg-white text-[#555] hover:bg-[#F7F7F7]"
              }`}
            >
              Sign In
            </button>
            <button
              onClick={() => { setMode("register"); setRegError(""); setRegSuccess(false); }}
              className={`flex-1 py-3 text-sm font-semibold transition-all duration-200 ${
                mode === "register"
                  ? "bg-[#FF9900] text-[#131921]"
                  : "bg-white text-[#555] hover:bg-[#F7F7F7]"
              }`}
            >
              Create Account
            </button>
          </div>

          {/* Card */}
          <motion.div
            key={mode}
            variants={fadeInUp}
            initial="hidden"
            animate="visible"
            className="bg-white rounded-2xl border border-[#D5D9D9] shadow-[0_2px_8px_rgba(0,0,0,0.08),0_1px_2px_rgba(0,0,0,0.04)] p-8"
          >
            {/* ── SIGN IN ── */}
            {mode === "signin" && (
              <>
                {signInSuccess ? (
                  <motion.div
                    variants={scaleIn}
                    initial="hidden"
                    animate="visible"
                    className="flex flex-col items-center gap-4 py-6 text-center"
                  >
                    <CheckCircle size={52} className="text-green-500" />
                    <h2 className="text-xl font-bold text-[#131921]">Welcome back!</h2>
                    <p className="text-sm text-[#555]">You have signed in successfully. Redirecting you to your account.</p>
                    <Link
                      href="/"
                      className="mt-2 inline-flex items-center gap-2 bg-[#FF9900] hover:bg-[#e68a00] text-[#131921] font-semibold text-sm px-6 py-2.5 rounded-full transition-colors duration-200"
                    >
                      Go to Homepage <ArrowRight size={14} />
                    </Link>
                  </motion.div>
                ) : (
                  <>
                    <h2 className="text-xl font-bold text-[#131921] mb-1">Sign In</h2>
                    <p className="text-sm text-[#666] mb-6">Access your {APP_NAME} account.</p>

                    {signInError && (
                      <div className="mb-4 bg-red-50 border border-red-200 text-red-700 text-sm rounded-lg px-4 py-3">
                        {signInError}
                      </div>
                    )}

                    <form onSubmit={handleSignIn} className="space-y-4">
                      {/* Email */}
                      <div>
                        <label className="block text-xs font-semibold text-[#131921] mb-1.5" htmlFor="signin-email">
                          Email address
                        </label>
                        <div className="relative">
                          <Mail size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#999]" />
                          <input
                            id="signin-email"
                            type="email"
                            value={signInEmail}
                            onChange={(e) => setSignInEmail(e.target.value)}
                            placeholder="you@example.com"
                            className="w-full pl-9 pr-4 py-2.5 text-sm border border-[#D5D9D9] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#FF9900] focus:border-[#FF9900] transition-all duration-200 bg-[#FAFAFA]"
                          />
                        </div>
                      </div>

                      {/* Password */}
                      <div>
                        <div className="flex items-center justify-between mb-1.5">
                          <label className="block text-xs font-semibold text-[#131921]" htmlFor="signin-password">
                            Password
                          </label>
                          <Link href="/help" className="text-xs text-[#0066C0] hover:text-[#c45500] hover:underline transition-colors">
                            Forgot password?
                          </Link>
                        </div>
                        <div className="relative">
                          <Lock size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#999]" />
                          <input
                            id="signin-password"
                            type={signInShowPassword ? "text" : "password"}
                            value={signInPassword}
                            onChange={(e) => setSignInPassword(e.target.value)}
                            placeholder="Enter your password"
                            className="w-full pl-9 pr-10 py-2.5 text-sm border border-[#D5D9D9] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#FF9900] focus:border-[#FF9900] transition-all duration-200 bg-[#FAFAFA]"
                          />
                          <button
                            type="button"
                            onClick={() => setSignInShowPassword(!signInShowPassword)}
                            className="absolute right-3 top-1/2 -translate-y-1/2 text-[#999] hover:text-[#555] transition-colors"
                          >
                            {signInShowPassword ? <EyeOff size={15} /> : <Eye size={15} />}
                          </button>
                        </div>
                      </div>

                      {/* Submit */}
                      <motion.button
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        type="submit"
                        disabled={signInLoading}
                        className="w-full bg-[#FF9900] hover:bg-[#e68a00] disabled:opacity-70 text-[#131921] font-bold text-sm py-3 rounded-full transition-all duration-200 flex items-center justify-center gap-2 shadow-[0_2px_6px_rgba(255,153,0,0.35)]"
                      >
                        {signInLoading ? (
                          <span className="flex items-center gap-2">
                            <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24" fill="none">
                              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z" />
                            </svg>
                            Signing in...
                          </span>
                        ) : (
                          <>Sign In <ArrowRight size={14} /></>
                        )}
                      </motion.button>
                    </form>

                    <div className="mt-5 flex items-center gap-3">
                      <div className="flex-1 h-px bg-[#E8E8E8]" />
                      <span className="text-xs text-[#999]">or continue with</span>
                      <div className="flex-1 h-px bg-[#E8E8E8]" />
                    </div>

                    {/* Social sign-in */}
                    <div className="mt-4 grid grid-cols-2 gap-3">
                      <button className="flex items-center justify-center gap-2 border border-[#D5D9D9] rounded-lg py-2.5 text-sm font-medium text-[#333] hover:bg-[#F7F7F7] transition-colors duration-200">
                        <svg width="16" height="16" viewBox="0 0 24 24"><path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/><path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/><path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z"/><path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/></svg>
                        Google
                      </button>
                      <button className="flex items-center justify-center gap-2 border border-[#D5D9D9] rounded-lg py-2.5 text-sm font-medium text-[#333] hover:bg-[#F7F7F7] transition-colors duration-200">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="#1877F2"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>
                        Facebook
                      </button>
                    </div>

                    <p className="mt-5 text-center text-xs text-[#666]">
                      New to {APP_NAME}?{" "}
                      <button
                        onClick={() => setMode("register")}
                        className="text-[#0066C0] hover:text-[#c45500] hover:underline font-medium transition-colors"
                      >
                        Create your account
                      </button>
                    </p>
                  </>
                )}
              </>
            )}

            {/* ── REGISTER ── */}
            {mode === "register" && (
              <>
                {regSuccess ? (
                  <motion.div
                    variants={scaleIn}
                    initial="hidden"
                    animate="visible"
                    className="flex flex-col items-center gap-4 py-6 text-center"
                  >
                    <CheckCircle size={52} className="text-green-500" />
                    <h2 className="text-xl font-bold text-[#131921]">Account Created!</h2>
                    <p className="text-sm text-[#555]">
                      Welcome to {APP_NAME}, {regName.split(" ")[0] ?? "there"}! Your account is ready.
                    </p>
                    <Link
                      href="/"
                      className="mt-2 inline-flex items-center gap-2 bg-[#FF9900] hover:bg-[#e68a00] text-[#131921] font-semibold text-sm px-6 py-2.5 rounded-full transition-colors duration-200"
                    >
                      Start Shopping <ArrowRight size={14} />
                    </Link>
                  </motion.div>
                ) : (
                  <>
                    <h2 className="text-xl font-bold text-[#131921] mb-1">Create Account</h2>
                    <p className="text-sm text-[#666] mb-6">Join millions of happy shoppers.</p>

                    {regError && (
                      <div className="mb-4 bg-red-50 border border-red-200 text-red-700 text-sm rounded-lg px-4 py-3">
                        {regError}
                      </div>
                    )}

                    <form onSubmit={handleRegister} className="space-y-4">
                      {/* Full name */}
                      <div>
                        <label className="block text-xs font-semibold text-[#131921] mb-1.5" htmlFor="reg-name">
                          Full name <span className="text-red-500">*</span>
                        </label>
                        <div className="relative">
                          <User size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#999]" />
                          <input
                            id="reg-name"
                            type="text"
                            value={regName}
                            onChange={(e) => setRegName(e.target.value)}
                            placeholder="Jane Doe"
                            className="w-full pl-9 pr-4 py-2.5 text-sm border border-[#D5D9D9] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#FF9900] focus:border-[#FF9900] transition-all duration-200 bg-[#FAFAFA]"
                          />
                        </div>
                      </div>

                      {/* Email */}
                      <div>
                        <label className="block text-xs font-semibold text-[#131921] mb-1.5" htmlFor="reg-email">
                          Email address <span className="text-red-500">*</span>
                        </label>
                        <div className="relative">
                          <Mail size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#999]" />
                          <input
                            id="reg-email"
                            type="email"
                            value={regEmail}
                            onChange={(e) => setRegEmail(e.target.value)}
                            placeholder="you@example.com"
                            className="w-full pl-9 pr-4 py-2.5 text-sm border border-[#D5D9D9] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#FF9900] focus:border-[#FF9900] transition-all duration-200 bg-[#FAFAFA]"
                          />
                        </div>
                      </div>

                      {/* Phone */}
                      <div>
                        <label className="block text-xs font-semibold text-[#131921] mb-1.5" htmlFor="reg-phone">
                          Phone number <span className="text-[#999] font-normal">(optional)</span>
                        </label>
                        <div className="relative">
                          <Phone size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#999]" />
                          <input
                            id="reg-phone"
                            type="tel"
                            value={regPhone}
                            onChange={(e) => setRegPhone(e.target.value)}
                            placeholder="+1 (555) 000-0000"
                            className="w-full pl-9 pr-4 py-2.5 text-sm border border-[#D5D9D9] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#FF9900] focus:border-[#FF9900] transition-all duration-200 bg-[#FAFAFA]"
                          />
                        </div>
                      </div>

                      {/* Password */}
                      <div>
                        <label className="block text-xs font-semibold text-[#131921] mb-1.5" htmlFor="reg-password">
                          Password <span className="text-red-500">*</span>
                        </label>
                        <div className="relative">
                          <Lock size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#999]" />
                          <input
                            id="reg-password"
                            type={regShowPassword ? "text" : "password"}
                            value={regPassword}
                            onChange={(e) => setRegPassword(e.target.value)}
                            placeholder="At least 8 characters"
                            className="w-full pl-9 pr-10 py-2.5 text-sm border border-[#D5D9D9] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#FF9900] focus:border-[#FF9900] transition-all duration-200 bg-[#FAFAFA]"
                          />
                          <button
                            type="button"
                            onClick={() => setRegShowPassword(!regShowPassword)}
                            className="absolute right-3 top-1/2 -translate-y-1/2 text-[#999] hover:text-[#555] transition-colors"
                          >
                            {regShowPassword ? <EyeOff size={15} /> : <Eye size={15} />}
                          </button>
                        </div>
                        {/* Strength bar */}
                        {regPassword.length > 0 && (
                          <div className="mt-2">
                            <div className="h-1.5 bg-gray-200 rounded-full overflow-hidden">
                              <div className={`h-full rounded-full transition-all duration-300 ${strength.color} ${strength.width}`} />
                            </div>
                            <p className="text-xs text-[#666] mt-1">
                              Strength: <span className="font-semibold">{strength.label}</span>
                            </p>
                          </div>
                        )}
                      </div>

                      {/* Confirm password */}
                      <div>
                        <label className="block text-xs font-semibold text-[#131921] mb-1.5" htmlFor="reg-confirm">
                          Confirm password <span className="text-red-500">*</span>
                        </label>
                        <div className="relative">
                          <Lock size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#999]" />
                          <input
                            id="reg-confirm"
                            type={regShowConfirm ? "text" : "password"}
                            value={regConfirm}
                            onChange={(e) => setRegConfirm(e.target.value)}
                            placeholder="Re-enter your password"
                            className="w-full pl-9 pr-10 py-2.5 text-sm border border-[#D5D9D9] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#FF9900] focus:border-[#FF9900] transition-all duration-200 bg-[#FAFAFA]"
                          />
                          <button
                            type="button"
                            onClick={() => setRegShowConfirm(!regShowConfirm)}
                            className="absolute right-3 top-1/2 -translate-y-1/2 text-[#999] hover:text-[#555] transition-colors"
                          >
                            {regShowConfirm ? <EyeOff size={15} /> : <Eye size={15} />}
                          </button>
                        </div>
                        {regConfirm.length > 0 && regPassword !== regConfirm && (
                          <p className="text-xs text-red-500 mt-1">Passwords do not match.</p>
                        )}
                        {regConfirm.length > 0 && regPassword === regConfirm && (
                          <p className="text-xs text-green-600 mt-1 flex items-center gap-1"><CheckCircle size={11} /> Passwords match.</p>
                        )}
                      </div>

                      {/* Terms */}
                      <p className="text-xs text-[#666] leading-relaxed">
                        By creating an account, you agree to {APP_NAME}&apos;s{" "}
                        <Link href="/conditions" className="text-[#0066C0] hover:underline">Conditions of Use</Link>{" "}
                        and{" "}
                        <Link href="/privacy" className="text-[#0066C0] hover:underline">Privacy Notice</Link>.
                      </p>

                      {/* Submit */}
                      <motion.button
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        type="submit"
                        disabled={regLoading}
                        className="w-full bg-[#FF9900] hover:bg-[#e68a00] disabled:opacity-70 text-[#131921] font-bold text-sm py-3 rounded-full transition-all duration-200 flex items-center justify-center gap-2 shadow-[0_2px_6px_rgba(255,153,0,0.35)]"
                      >
                        {regLoading ? (
                          <span className="flex items-center gap-2">
                            <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24" fill="none">
                              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z" />
                            </svg>
                            Creating account...
                          </span>
                        ) : (
                          <>Create Account <ArrowRight size={14} /></>
                        )}
                      </motion.button>
                    </form>

                    <p className="mt-5 text-center text-xs text-[#666]">
                      Already have an account?{" "}
                      <button
                        onClick={() => setMode("signin")}
                        className="text-[#0066C0] hover:text-[#c45500] hover:underline font-medium transition-colors"
                      >
                        Sign in
                      </button>
                    </p>
                  </>
                )}
              </>
            )}
          </motion.div>
        </motion.div>

        {/* Benefits strip */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
          className="w-full max-w-2xl mt-10 grid grid-cols-1 sm:grid-cols-3 gap-4"
        >
          {benefits.map((b) => (
            <motion.div
              key={b.title}
              variants={fadeInUp}
              whileHover={{ y: -3, transition: { duration: 0.2 } }}
              className="bg-white rounded-xl border border-[#D5D9D9] shadow-[0_1px_3px_rgba(0,0,0,0.06)] p-5 flex flex-col items-center text-center gap-2"
            >
              <div className="w-10 h-10 rounded-full bg-[#FFF3CD] flex items-center justify-center">
                <b.icon size={20} className="text-[#FF9900]" />
              </div>
              <p className="text-sm font-semibold text-[#131921]">{b.title}</p>
              <p className="text-xs text-[#666] leading-relaxed">{b.desc}</p>
            </motion.div>
          ))}
        </motion.div>

        {/* Trust badges */}
        <motion.div
          variants={fadeIn}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-40px" }}
          className="mt-8 mb-4 flex flex-wrap items-center justify-center gap-6 text-xs text-[#888]"
        >
          <span className="flex items-center gap-1.5"><ShieldCheck size={13} className="text-green-500" /> SSL Secured</span>
          <span className="flex items-center gap-1.5"><CheckCircle size={13} className="text-blue-500" /> Verified Sellers</span>
          <span className="flex items-center gap-1.5"><Lock size={13} className="text-[#FF9900]" /> Private &amp; Safe</span>
        </motion.div>
      </div>
    </main>
  );
}