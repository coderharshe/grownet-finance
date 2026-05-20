"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, ArrowRight, ShieldCheck, Clock, Zap, BadgeCheck } from "lucide-react";
import Link from "next/link";
import EligibilityChecker from "@/components/EligibilityChecker";
import { Analytics } from "@/lib/analytics";

interface Slide {
  badge: string;
  title: string;
  subtitle: string;
  image: string;
  ctaText: string;
  ctaLink: string;
  isExternal?: boolean;
}

const slides: Slide[] = [
  {
    badge: "Loan Against Mutual Funds",
    title: "Unlock liquidity without selling your investments.",
    subtitle: "Get up to ₹20 Lakhs against your mutual fund portfolio. 100% digital, disbursed in hours.",
    image: "/assets/external/api_grownetfinance_com/uploads/media/fOKSVnURjO0MaMeluENT_1775632037.png",
    ctaText: "Check My Eligibility",
    ctaLink: "/apply",
  },
  {
    badge: "Travel Loan",
    title: "Your dream trip is one application away.",
    subtitle: "Flexible EMIs, direct disbursement to your travel partner. No compromise on your wanderlust.",
    image: "/assets/external/api_grownetfinance_com/uploads/media/rkHN36CC5STwN3h5CCAJ_1747654436.png",
    ctaText: "Apply for Travel Loan",
    ctaLink: "/apply",
  },
  {
    badge: "Education Loan",
    title: "Invest in your future — not your stress.",
    subtitle: "Paper-light process, disbursed directly to your university. Ethical, transparent pricing.",
    image: "/assets/external/api_grownetfinance_com/uploads/media/UQEZOYj97L7X1Xd9UqSs_1703682388.png",
    ctaText: "Apply for Education Loan",
    ctaLink: "/apply",
  },
  {
    badge: "Healthcare Loan",
    title: "Focus on recovery, not finances.",
    subtitle: "Instant emergency funding blocks. Disbursement goes directly to the hospital.",
    image: "/assets/external/api_grownetfinance_com/uploads/media/8lzAMn26hv3WIs3kit83_1775631971.png",
    ctaText: "Apply for Healthcare Loan",
    ctaLink: "/apply",
  },
];

const trustBadges = [
  { icon: <ShieldCheck className="w-4 h-4" />, label: "RBI-NBFC Regulated" },
  { icon: <Clock className="w-4 h-4" />, label: "Approval in 24h" },
  { icon: <Zap className="w-4 h-4" />, label: "100% Online" },
  { icon: <BadgeCheck className="w-4 h-4" />, label: "Zero Hidden Fees" },
];

export default function HeroSlider() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => setCurrent((prev) => (prev + 1) % slides.length), 7000);
    return () => clearInterval(timer);
  }, []);

  const handlePrev = () => setCurrent((prev) => (prev - 1 + slides.length) % slides.length);
  const handleNext = () => setCurrent((prev) => (prev + 1) % slides.length);

  return (
    <div className="relative w-full overflow-hidden hero-gradient">
      {/* Background radial accent */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(0,155,53,0.07),transparent_55%)] pointer-events-none" />

      {/* Trust badges strip — ABOVE THE FOLD */}
      <div className="bg-white/70 backdrop-blur-sm border-b border-zinc-100/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2">
          <div className="flex flex-wrap items-center justify-center sm:justify-start gap-x-6 gap-y-1.5">
            {trustBadges.map((badge) => (
              <span key={badge.label} className="flex items-center gap-1.5 text-xs font-semibold text-charcoal">
                <span className="text-primary">{badge.icon}</span>
                {badge.label}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Slide content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16 lg:py-20 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">

          {/* Left — Text */}
          <div className="lg:col-span-6 space-y-6">
            <AnimatePresence mode="wait">
              <motion.div
                key={current}
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -16 }}
                transition={{ duration: 0.4 }}
                className="space-y-5"
              >
                <span className="inline-block text-xs uppercase font-extrabold tracking-widest text-primary px-3 py-1 bg-primary/10 rounded-full">
                  {slides[current].badge}
                </span>
                <h1 className="font-display text-3xl sm:text-4xl md:text-[2.6rem] font-black text-charcoal leading-tight">
                  {slides[current].title}
                </h1>
                <p className="text-base sm:text-lg text-zinc-600 font-medium leading-relaxed max-w-xl">
                  {slides[current].subtitle}
                </p>
                <div className="flex flex-wrap gap-3 pt-1">
                  <Link
                    href={slides[current].ctaLink}
                    onClick={() => Analytics.applyNowClick(`hero_slide_${current}`)}
                    className="inline-flex items-center gap-2 px-7 py-3.5 text-base font-bold rounded-xl bg-primary hover:bg-primary-hover text-white shadow-lg hover:shadow-primary/30 transform active:scale-95 transition-premium"
                  >
                    {slides[current].ctaText} <ArrowRight className="w-5 h-5" />
                  </Link>
                  <Link
                    href="/financial-tools/emi-calculator"
                    className="inline-flex items-center gap-2 px-6 py-3.5 text-sm font-semibold rounded-xl border border-zinc-200 bg-white/80 text-charcoal hover:border-primary/30 hover:text-primary transition-premium"
                  >
                    Calculate EMI
                  </Link>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Slide dots */}
            <div className="flex items-center gap-2 pt-2">
              {slides.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setCurrent(idx)}
                  aria-label={`Go to slide ${idx + 1}`}
                  className={`h-2 rounded-full transition-all duration-300 ${
                    current === idx ? "w-7 bg-primary" : "w-2 bg-zinc-300 hover:bg-zinc-400"
                  }`}
                />
              ))}
            </div>
          </div>

          {/* Right — Image + Eligibility Checker */}
          <div className="lg:col-span-6 flex flex-col-reverse lg:flex-col gap-6">
            {/* Image */}
            <AnimatePresence mode="wait">
              <motion.div
                key={current}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.4, delay: 0.05 }}
                className="hidden lg:flex justify-center"
              >
                <img
                  src={slides[current].image}
                  alt={slides[current].title}
                  className="w-full max-w-lg h-auto object-contain max-h-[320px] drop-shadow-[0_20px_50px_rgba(0,155,53,0.1)]"
                />
              </motion.div>
            </AnimatePresence>

            {/* Eligibility checker widget */}
            <EligibilityChecker />
          </div>
        </div>
      </div>

      {/* Arrow controls */}
      <button
        onClick={handlePrev}
        aria-label="Previous slide"
        className="absolute left-4 top-1/2 -translate-y-1/2 w-11 h-11 hidden md:flex items-center justify-center rounded-full bg-white/80 hover:bg-white text-charcoal hover:text-primary shadow-md z-20 transition-premium"
      >
        <ChevronLeft className="w-5 h-5" />
      </button>
      <button
        onClick={handleNext}
        aria-label="Next slide"
        className="absolute right-4 top-1/2 -translate-y-1/2 w-11 h-11 hidden md:flex items-center justify-center rounded-full bg-white/80 hover:bg-white text-charcoal hover:text-primary shadow-md z-20 transition-premium"
      >
        <ChevronRight className="w-5 h-5" />
      </button>
    </div>
  );
}
