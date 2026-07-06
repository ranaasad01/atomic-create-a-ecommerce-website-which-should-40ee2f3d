"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import { fadeInUp, staggerContainer } from "@/lib/motion";
import { APP_NAME, footerLinks } from "@/lib/data";
import { useTranslations } from "next-intl";

export default function Footer() {
  const t = useTranslations();
  const pathname = usePathname();

  function resolveHref(href: string): string {
    if (href.startsWith("#")) {
      return pathname === "/" ? href : `/${href}`;
    }
    return href;
  }

  function handleLinkClick(e: React.MouseEvent<HTMLAnchorElement>, href: string) {
    if (href.startsWith("#") && pathname === "/") {
      e.preventDefault();
      document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
    }
  }

  return (
    <footer className="bg-[#131921] text-white mt-auto">
      {/* Back to top */}
      <button
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        className="w-full bg-[#37475A] hover:bg-[#485769] text-white text-sm py-3 text-center transition-colors duration-200"
      >
        {t("footer.backToTop")}
      </button>

      {/* Main footer links */}
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-60px" }}
        className="max-w-[1500px] mx-auto px-6 py-10 grid grid-cols-2 sm:grid-cols-2 md:grid-cols-4 gap-8"
      >
        {Object.entries(footerLinks).map(([section, links]) => (
          <motion.div key={section} variants={fadeInUp}>
            <h3 className="text-white font-bold text-sm mb-3">{section}</h3>
            <ul className="space-y-2">
              {links.map((link) => (
                <li key={link.href}>
                  <Link
                    href={resolveHref(link.href)}
                    onClick={(e) => handleLinkClick(e, link.href)}
                    className="text-[#DDDDDD] text-sm hover:text-white hover:underline transition-colors duration-150"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>
        ))}
      </motion.div>

      {/* Divider */}
      <div className="border-t border-[#3A4553]" />

      {/* Logo + legal row */}
      <div className="max-w-[1500px] mx-auto px-6 py-6 flex flex-col md:flex-row items-center justify-between gap-4">
        <Link href="/" className="flex items-center gap-1">
          <span className="text-white font-extrabold text-lg tracking-tight">shop</span>
          <span className="text-[#FF9900] font-extrabold text-lg tracking-tight">now</span>
          <span className="text-[#FF9900] text-xs font-bold">.com</span>
        </Link>

        <div className="flex flex-wrap items-center justify-center gap-4 text-[#DDDDDD] text-xs">
          <Link href="/conditions" className="hover:text-white hover:underline transition-colors">
            {t("footer.conditions")}
          </Link>
          <Link href="/privacy" className="hover:text-white hover:underline transition-colors">
            {t("footer.privacy")}
          </Link>
          <Link href="/help" className="hover:text-white hover:underline transition-colors">
            {t("footer.help")}
          </Link>
          <Link href="/cookies" className="hover:text-white hover:underline transition-colors">
            {t("footer.cookies")}
          </Link>
        </div>

        <p className="text-[#AAAAAA] text-xs text-center">
          {t("footer.copyright")}
        </p>
      </div>

      {/* Bottom bar */}
      <div className="bg-[#0F1923] py-3 px-6">
        <div className="max-w-[1500px] mx-auto flex flex-wrap items-center justify-center gap-4 text-[#AAAAAA] text-xs">
          <span>{t("footer.country")}</span>
          <span>{t("footer.language")}</span>
          <span>{t("footer.currency")}</span>
        </div>
      </div>
    </footer>
  );
}