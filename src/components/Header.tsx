"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  Menu, X, ChevronDown, Landmark, Calculator,
  User, Briefcase, ArrowRight, Search,
  Plane, GraduationCap, HeartPulse, TrendingUp, CreditCard,
} from "lucide-react";
import { Analytics } from "@/lib/analytics";

/* ─────────────────────────────── Types ─────────────────────────────── */
interface NavItem {
  name: string;
  href: string;
}

interface LoanItem extends NavItem {
  icon: React.ReactNode;
  description: string;
}

/* ─────────────────────────────── Data ──────────────────────────────── */
const loans: LoanItem[] = [
  { name: "Travel Loan", href: "/services/travel-loan", icon: <Plane className="w-4 h-4" />, description: "Fund your dream journey" },
  { name: "Education Loan", href: "/services/education-loan", icon: <GraduationCap className="w-4 h-4" />, description: "Invest in your future" },
  { name: "Healthcare Loan", href: "/services/healthcare-loan", icon: <HeartPulse className="w-4 h-4" />, description: "Medical cover without stress" },
  { name: "Loan Against Mutual Funds", href: "/services/loan-against-mutual-funds", icon: <TrendingUp className="w-4 h-4" />, description: "Liquidity without selling" },
  { name: "Personal Loan", href: "/services/personal-loan", icon: <CreditCard className="w-4 h-4" />, description: "Quick funds, flexible terms" },
];

const tools: NavItem[] = [
  { name: "EMI Calculator", href: "/financial-tools/emi-calculator" },
  { name: "Compound Interest", href: "/financial-tools/compound-interest-calculator" },
  { name: "Loan Prepayment", href: "/financial-tools/loan-prepayment-calculator" },
];

const mainLinks: NavItem[] = [
  { name: "Home", href: "/" },
  { name: "How It Works", href: "/how-it-works" },
  { name: "About", href: "/about" },
  { name: "Contact", href: "/contact" },
];

/* ──────────────────────────── Dropdown wrapper ───────────────────────── */
function DropdownWrapper({
  children,
  panel,
  id,
  activeDropdown,
  setActiveDropdown,
}: {
  children: React.ReactNode;
  panel: React.ReactNode;
  id: string;
  activeDropdown: string | null;
  setActiveDropdown: (v: string | null) => void;
}) {
  const isOpen = activeDropdown === id;
  return (
    <div
      className="relative"
      onMouseEnter={() => setActiveDropdown(id)}
      onMouseLeave={() => setActiveDropdown(null)}
    >
      {children}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 8 }}
            transition={{ duration: 0.15 }}
            className="absolute left-0 top-full mt-1 z-50"
          >
            {panel}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

/* ─────────────────────────────── Header ────────────────────────────── */
export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const [mobileExpanded, setMobileExpanded] = useState<string | null>(null);
  const [searchOpen, setSearchOpen] = useState(false);
  const searchRef = useRef<HTMLInputElement>(null);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => { setIsOpen(false); setSearchOpen(false); }, [pathname]);

  // Focus search input when opened
  useEffect(() => {
    if (searchOpen) setTimeout(() => searchRef.current?.focus(), 50);
  }, [searchOpen]);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <>
      <header
        className={`sticky top-0 w-full z-50 transition-all duration-300 ${
          scrolled
            ? "bg-white/95 backdrop-blur-md shadow-md border-b border-zinc-100 py-2.5"
            : "bg-white py-3.5"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between gap-4">

            {/* ── Logo ── */}
            <Link href="/" className="flex-shrink-0 flex items-center" aria-label="Grownet Finance — Home">
              <img
                src="/assets/static/media/logo.7227d59b1d3ca2f4f4520745cf7e08a9.svg"
                alt="Grownet Finance"
                className="h-9 w-auto"
              />
            </Link>

            {/* ── Desktop Nav ── */}
            <nav className="hidden lg:flex items-center gap-0.5" aria-label="Main navigation">

              {/* Home */}
              <Link
                href="/"
                className={`px-3.5 py-2 rounded-lg text-sm font-medium transition-premium ${
                  isActive("/") ? "text-primary bg-primary/5" : "text-charcoal hover:text-primary hover:bg-zinc-50"
                }`}
              >
                Home
              </Link>

              {/* Loans Dropdown */}
              <DropdownWrapper
                id="loans"
                activeDropdown={activeDropdown}
                setActiveDropdown={setActiveDropdown}
                panel={
                  <div className="w-72 rounded-2xl shadow-xl bg-white border border-zinc-100/80 py-3 overflow-hidden">
                    <div className="px-4 pb-2 mb-1 border-b border-zinc-50">
                      <span className="text-[10px] font-bold tracking-wider text-zinc-400 uppercase flex items-center gap-1.5">
                        <Landmark className="w-3.5 h-3.5 text-primary" /> Our Loan Products
                      </span>
                    </div>
                    {loans.map((item) => (
                      <Link
                        key={item.name}
                        href={item.href}
                        className="flex items-center gap-3 px-4 py-2.5 hover:bg-primary/5 group transition-colors"
                      >
                        <span className="w-8 h-8 rounded-lg bg-primary/10 text-primary flex items-center justify-center flex-shrink-0 group-hover:bg-primary group-hover:text-white transition-colors">
                          {item.icon}
                        </span>
                        <div>
                          <p className="text-sm font-semibold text-charcoal group-hover:text-primary transition-colors">{item.name}</p>
                          <p className="text-[11px] text-zinc-400">{item.description}</p>
                        </div>
                      </Link>
                    ))}
                    <div className="px-4 pt-2 mt-1 border-t border-zinc-50">
                      <Link href="/services" className="text-xs text-primary font-bold hover:underline flex items-center gap-1">
                        View All Loans <ArrowRight className="w-3 h-3" />
                      </Link>
                    </div>
                  </div>
                }
              >
                <button
                  className={`px-3.5 py-2 rounded-lg text-sm font-medium inline-flex items-center gap-1 transition-premium ${
                    isActive("/services") ? "text-primary bg-primary/5" : "text-charcoal hover:text-primary hover:bg-zinc-50"
                  }`}
                  aria-expanded={activeDropdown === "loans"}
                  aria-haspopup="true"
                >
                  Loans <ChevronDown className="w-3.5 h-3.5" />
                </button>
              </DropdownWrapper>

              {/* How It Works */}
              <Link
                href="/how-it-works"
                className={`px-3.5 py-2 rounded-lg text-sm font-medium transition-premium ${
                  isActive("/how-it-works") ? "text-primary bg-primary/5" : "text-charcoal hover:text-primary hover:bg-zinc-50"
                }`}
              >
                How It Works
              </Link>

              {/* Calculators Dropdown */}
              <DropdownWrapper
                id="tools"
                activeDropdown={activeDropdown}
                setActiveDropdown={setActiveDropdown}
                panel={
                  <div className="w-56 rounded-2xl shadow-xl bg-white border border-zinc-100/80 py-3">
                    <div className="px-4 pb-2 mb-1 border-b border-zinc-50">
                      <span className="text-[10px] font-bold tracking-wider text-zinc-400 uppercase flex items-center gap-1.5">
                        <Calculator className="w-3.5 h-3.5 text-secondary" /> Financial Tools
                      </span>
                    </div>
                    {tools.map((item) => (
                      <Link
                        key={item.name}
                        href={item.href}
                        className="block px-4 py-2.5 text-sm text-charcoal hover:text-primary hover:bg-primary/5 transition-colors font-medium"
                      >
                        {item.name}
                      </Link>
                    ))}
                  </div>
                }
              >
                <button
                  className={`px-3.5 py-2 rounded-lg text-sm font-medium inline-flex items-center gap-1 transition-premium ${
                    isActive("/financial-tools") ? "text-primary bg-primary/5" : "text-charcoal hover:text-primary hover:bg-zinc-50"
                  }`}
                  aria-expanded={activeDropdown === "tools"}
                  aria-haspopup="true"
                >
                  Calculators <ChevronDown className="w-3.5 h-3.5" />
                </button>
              </DropdownWrapper>

              {/* About */}
              <Link
                href="/about"
                className={`px-3.5 py-2 rounded-lg text-sm font-medium transition-premium ${
                  isActive("/about") ? "text-primary bg-primary/5" : "text-charcoal hover:text-primary hover:bg-zinc-50"
                }`}
              >
                About
              </Link>

              {/* Contact */}
              <Link
                href="/contact"
                className={`px-3.5 py-2 rounded-lg text-sm font-medium transition-premium ${
                  isActive("/contact") ? "text-primary bg-primary/5" : "text-charcoal hover:text-primary hover:bg-zinc-50"
                }`}
              >
                Contact
              </Link>
            </nav>

            {/* ── Right Actions ── */}
            <div className="flex items-center gap-2">

              {/* Search toggle */}
              <button
                id="header-search-btn"
                aria-label="Search"
                onClick={() => setSearchOpen((v) => !v)}
                className="hidden sm:flex w-9 h-9 items-center justify-center rounded-lg text-zinc-400 hover:text-primary hover:bg-zinc-50 transition-premium"
              >
                <Search className="w-4.5 h-4.5" />
              </button>

              {/* Apply Now — primary CTA */}
              <Link
                href="/apply"
                id="header-apply-now"
                onClick={() => Analytics.applyNowClick("header")}
                className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-primary hover:bg-primary-hover text-white text-sm font-bold shadow-sm transition-premium active:scale-95"
              >
                Apply Now <ArrowRight className="w-3.5 h-3.5" />
              </Link>

              {/* Login Dropdown */}
              <DropdownWrapper
                id="login"
                activeDropdown={activeDropdown}
                setActiveDropdown={setActiveDropdown}
                panel={
                  <div className="w-64 rounded-2xl shadow-xl bg-white border border-zinc-100/80 py-3 right-0 left-auto" style={{ right: 0, left: "auto" }}>
                    <div className="px-4 pb-2 mb-1 border-b border-zinc-50">
                      <span className="text-[10px] font-bold tracking-wider text-zinc-400 uppercase">Sign In To</span>
                    </div>
                    {/* Customer Login */}
                    <a
                      href="https://los.grownetfinance.com/customer-login"
                      target="_blank"
                      rel="noreferrer"
                      onClick={() => Analytics.loginClick("customer")}
                      className="flex items-center gap-3 px-4 py-3 hover:bg-primary/5 group transition-colors"
                    >
                      <span className="w-9 h-9 rounded-xl bg-primary/10 text-primary flex items-center justify-center flex-shrink-0 group-hover:bg-primary group-hover:text-white transition-colors">
                        <User className="w-4.5 h-4.5" />
                      </span>
                      <div>
                        <p className="text-sm font-bold text-charcoal group-hover:text-primary transition-colors">Customer Login</p>
                        <p className="text-[11px] text-zinc-400">Track your loan & payments</p>
                      </div>
                    </a>
                    {/* Partner Login */}
                    <Link
                      href="/login/partner"
                      onClick={() => Analytics.loginClick("partner")}
                      className="flex items-center gap-3 px-4 py-3 hover:bg-secondary/5 group transition-colors"
                    >
                      <span className="w-9 h-9 rounded-xl bg-secondary/10 text-secondary flex items-center justify-center flex-shrink-0 group-hover:bg-secondary group-hover:text-white transition-colors">
                        <Briefcase className="w-4.5 h-4.5" />
                      </span>
                      <div>
                        <p className="text-sm font-bold text-charcoal group-hover:text-secondary transition-colors">Partner Login</p>
                        <p className="text-[11px] text-zinc-400">DSA & business partner portal</p>
                      </div>
                    </Link>
                  </div>
                }
              >
                <button
                  id="header-login-btn"
                  aria-expanded={activeDropdown === "login"}
                  aria-haspopup="true"
                  className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2 rounded-lg border border-zinc-200 text-sm font-semibold text-charcoal hover:border-primary hover:text-primary transition-premium"
                >
                  Login <ChevronDown className="w-3.5 h-3.5" />
                </button>
              </DropdownWrapper>

              {/* Mobile menu toggle */}
              <button
                onClick={() => setIsOpen(!isOpen)}
                className="lg:hidden p-2 rounded-lg text-charcoal hover:bg-zinc-100 transition-premium min-w-[44px] min-h-[44px] flex items-center justify-center"
                aria-label={isOpen ? "Close menu" : "Open menu"}
                aria-expanded={isOpen}
              >
                {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </div>

          {/* Search bar — expands below nav */}
          <AnimatePresence>
            {searchOpen && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.2 }}
                className="overflow-hidden"
              >
                <div className="py-3 border-t border-zinc-100 mt-2">
                  <div className="relative">
                    <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-400" />
                    <input
                      ref={searchRef}
                      type="search"
                      placeholder="Search loans, calculators, FAQs…"
                      className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-zinc-200 text-sm text-charcoal focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-colors"
                    />
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </header>

      {/* ── Mobile Drawer ── */}
      <AnimatePresence>
        {isOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.4 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
              className="fixed inset-0 bg-black z-40 lg:hidden"
            />
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "tween", duration: 0.28 }}
              className="fixed right-0 top-0 bottom-0 w-80 bg-white shadow-2xl z-50 flex flex-col overflow-y-auto lg:hidden"
            >
              {/* Drawer header */}
              <div className="flex items-center justify-between px-5 py-4 border-b border-zinc-100">
                <img
                  src="/assets/static/media/logo.7227d59b1d3ca2f4f4520745cf7e08a9.svg"
                  alt="Grownet Finance"
                  className="h-8 w-auto"
                />
                <button
                  onClick={() => setIsOpen(false)}
                  className="p-2 rounded-lg hover:bg-zinc-100 transition-premium min-w-[44px] min-h-[44px] flex items-center justify-center"
                  aria-label="Close menu"
                >
                  <X className="w-5 h-5 text-charcoal" />
                </button>
              </div>

              {/* Drawer body */}
              <div className="flex-1 px-4 py-5 space-y-1.5 overflow-y-auto">

                {/* Apply Now — mobile top CTA */}
                <Link
                  href="/apply"
                  onClick={() => { setIsOpen(false); Analytics.applyNowClick("mobile_drawer"); }}
                  className="flex items-center justify-center gap-2 w-full py-3 px-4 rounded-xl bg-primary hover:bg-primary-hover text-white font-bold text-sm shadow-md transition-premium mb-4"
                >
                  Apply Now <ArrowRight className="w-4 h-4" />
                </Link>

                <Link href="/" onClick={() => setIsOpen(false)} className="flex items-center px-3 py-2.5 rounded-xl text-sm font-semibold text-charcoal hover:text-primary hover:bg-zinc-50 transition-colors min-h-[44px]">Home</Link>

                {/* Loans accordion */}
                <div>
                  <button
                    onClick={() => setMobileExpanded(mobileExpanded === "loans" ? null : "loans")}
                    className="flex items-center justify-between w-full px-3 py-2.5 rounded-xl text-sm font-semibold text-charcoal hover:text-primary hover:bg-zinc-50 transition-colors min-h-[44px]"
                  >
                    Loans <ChevronDown className={`w-4 h-4 transition-transform ${mobileExpanded === "loans" ? "rotate-180 text-primary" : ""}`} />
                  </button>
                  <AnimatePresence>
                    {mobileExpanded === "loans" && (
                      <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden">
                        <div className="pl-4 pb-1 space-y-0.5">
                          {loans.map((item) => (
                            <Link key={item.name} href={item.href} onClick={() => setIsOpen(false)} className="flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm text-zinc-600 hover:text-primary hover:bg-primary/5 transition-colors min-h-[44px]">
                              <span className="text-primary">{item.icon}</span> {item.name}
                            </Link>
                          ))}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                <Link href="/how-it-works" onClick={() => setIsOpen(false)} className="flex items-center px-3 py-2.5 rounded-xl text-sm font-semibold text-charcoal hover:text-primary hover:bg-zinc-50 transition-colors min-h-[44px]">How It Works</Link>

                {/* Calculators accordion */}
                <div>
                  <button
                    onClick={() => setMobileExpanded(mobileExpanded === "tools" ? null : "tools")}
                    className="flex items-center justify-between w-full px-3 py-2.5 rounded-xl text-sm font-semibold text-charcoal hover:text-primary hover:bg-zinc-50 transition-colors min-h-[44px]"
                  >
                    Calculators <ChevronDown className={`w-4 h-4 transition-transform ${mobileExpanded === "tools" ? "rotate-180 text-primary" : ""}`} />
                  </button>
                  <AnimatePresence>
                    {mobileExpanded === "tools" && (
                      <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden">
                        <div className="pl-4 pb-1 space-y-0.5">
                          {tools.map((item) => (
                            <Link key={item.name} href={item.href} onClick={() => setIsOpen(false)} className="block px-3 py-2 rounded-lg text-sm text-zinc-600 hover:text-primary hover:bg-primary/5 transition-colors min-h-[44px] flex items-center">
                              {item.name}
                            </Link>
                          ))}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                <Link href="/about" onClick={() => setIsOpen(false)} className="flex items-center px-3 py-2.5 rounded-xl text-sm font-semibold text-charcoal hover:text-primary hover:bg-zinc-50 transition-colors min-h-[44px]">About</Link>
                <Link href="/contact" onClick={() => setIsOpen(false)} className="flex items-center px-3 py-2.5 rounded-xl text-sm font-semibold text-charcoal hover:text-primary hover:bg-zinc-50 transition-colors min-h-[44px]">Contact</Link>
              </div>

              {/* Login options footer */}
              <div className="px-4 py-5 border-t border-zinc-100 space-y-2">
                <p className="text-[10px] font-bold text-zinc-400 uppercase tracking-wider px-1 mb-3">Sign In To</p>
                <a
                  href="https://los.grownetfinance.com/customer-login"
                  target="_blank"
                  rel="noreferrer"
                  onClick={() => { setIsOpen(false); Analytics.loginClick("customer"); }}
                  className="flex items-center gap-3 w-full px-4 py-3 rounded-xl border border-zinc-100 hover:border-primary/30 hover:bg-primary/5 transition-premium min-h-[56px]"
                >
                  <span className="w-9 h-9 rounded-lg bg-primary/10 text-primary flex items-center justify-center flex-shrink-0"><User className="w-4.5 h-4.5" /></span>
                  <div>
                    <p className="text-sm font-bold text-charcoal">Customer Login</p>
                    <p className="text-[11px] text-zinc-400">Track loans & payments</p>
                  </div>
                </a>
                <Link
                  href="/login/partner"
                  onClick={() => { setIsOpen(false); Analytics.loginClick("partner"); }}
                  className="flex items-center gap-3 w-full px-4 py-3 rounded-xl border border-zinc-100 hover:border-secondary/30 hover:bg-secondary/5 transition-premium min-h-[56px]"
                >
                  <span className="w-9 h-9 rounded-lg bg-secondary/10 text-secondary flex items-center justify-center flex-shrink-0"><Briefcase className="w-4.5 h-4.5" /></span>
                  <div>
                    <p className="text-sm font-bold text-charcoal">Partner Login</p>
                    <p className="text-[11px] text-zinc-400">DSA & business portal</p>
                  </div>
                </Link>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
