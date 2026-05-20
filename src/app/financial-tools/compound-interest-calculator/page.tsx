"use client";

import React, { useState, useMemo } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { Calculator, TrendingUp, DollarSign, Clock, HelpCircle, PhoneCall, Mail } from "lucide-react";

export default function CompoundInterestCalculator() {
  const [principal, setPrincipal] = useState(1000000);
  const [rate, setRate] = useState(7.5);
  const [years, setYears] = useState(3);
  const [frequency, setFrequency] = useState(1); // 1 = Yearly, 2 = Half Yearly, 4 = Quarterly, 12 = Monthly

  // Calculate compound interest
  const calculations = useMemo(() => {
    const P = principal;
    const r = rate / 100;
    const t = years;
    const n = frequency;

    // A = P * (1 + r/n)^(n*t)
    const totalAmount = P * Math.pow(1 + r / n, n * t);
    const totalInterest = totalAmount - P;

    // Generate coordinate data for growth chart
    const dataPoints: { year: number; amount: number }[] = [];
    for (let y = 0; y <= t; y++) {
      const amt = P * Math.pow(1 + r / n, n * y);
      dataPoints.push({ year: y, amount: amt });
    }

    return {
      totalAmount,
      totalInterest,
      dataPoints,
    };
  }, [principal, rate, years, frequency]);

  // SVG Chart path calculation
  const chartPath = useMemo(() => {
    const width = 500;
    const height = 200;
    const padding = 20;

    const points = calculations.dataPoints;
    const maxVal = calculations.totalAmount;
    const minVal = principal;
    const range = maxVal - minVal || 1;

    const coords = points.map((p, idx) => {
      const x = padding + (idx / (points.length - 1)) * (width - 2 * padding);
      const y = height - padding - ((p.amount - minVal) / range) * (height - 2 * padding);
      return `${x},${y}`;
    });

    return `M ${coords.join(" L ")}`;
  }, [calculations, principal]);

  // Format currency
  const formatINR = (val: number) => {
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 2,
    }).format(val);
  };

  return (
    <div className="flex-1 bg-white text-charcoal">
      {/* 1. Page Header Banner */}
      <section className="relative w-full h-[300px] sm:h-[400px] overflow-hidden flex items-center bg-black">
        <div className="absolute inset-0 z-0">
          <img
            src="/assets/static/media/financialInnerImage.75422a16a29e76b064c6.jpg"
            alt="Compound Interest Banner"
            className="w-full h-full object-cover opacity-60"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-zinc-950/80 to-transparent" />
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full relative z-10 text-left">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-4"
          >
            <span className="text-xs uppercase font-extrabold tracking-widest text-primary px-3 py-1 bg-primary/20 rounded-full text-white">
              Wealth Planning
            </span>
            <h1 className="font-display text-4xl sm:text-5xl font-black text-white leading-none">
              Compound Interest Calculator
            </h1>
            <div className="flex items-center space-x-2 text-zinc-300 font-semibold text-xs sm:text-sm">
              <Link href="/" className="hover:text-primary transition-colors">
                Home
              </Link>
              <span>&gt;</span>
              <span className="text-white">Compound Interest</span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 2. Interactive Calculator Section */}
      <section className="py-20 bg-zinc-50 border-b border-zinc-150">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="text-center space-y-4 max-w-3xl mx-auto">
            <span className="text-xs uppercase font-extrabold tracking-widest text-primary">
              Growth Assessment
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-charcoal">
              Empower Savings - <span className="text-secondary">Compound Interest</span>
            </h2>
            <p className="text-zinc-500 text-sm sm:text-base leading-relaxed">
              Our Compound Interest Calculator is a valuable tool to help you understand the potential growth of your investments. Input your principal amount, interest rate, compounding frequency, and tenure to visualize the compounded growth of your investments.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Input controls column */}
            <div className="lg:col-span-7 bg-white border border-zinc-200 rounded-3xl p-6 sm:p-8 space-y-6 shadow-sm">
              {/* Principal Input */}
              <div className="space-y-2">
                <div className="flex items-center justify-between text-xs sm:text-sm font-extrabold text-charcoal">
                  <label htmlFor="principal-input">Total Investment (Principal)</label>
                  <div className="flex items-center border border-zinc-200 rounded-lg overflow-hidden bg-zinc-50 focus-within:border-primary transition-colors">
                    <span className="px-2 text-zinc-400 font-bold">₹</span>
                    <input
                      id="principal-input"
                      type="number"
                      min={100000}
                      max={10000000}
                      step={10000}
                      value={principal}
                      onChange={(e) => setPrincipal(Math.max(100000, Math.min(10000000, Number(e.target.value))))}
                      className="w-24 sm:w-28 px-2 py-1 bg-transparent focus:outline-none text-right font-extrabold text-xs sm:text-sm text-charcoal"
                    />
                  </div>
                </div>
                <input
                  id="principal-slider"
                  type="range"
                  min={100000}
                  max={10000000}
                  step={10000}
                  value={principal}
                  onChange={(e) => setPrincipal(Number(e.target.value))}
                  className="w-full accent-primary h-1.5 bg-zinc-150 rounded-lg cursor-pointer"
                />
                <div className="flex justify-between text-[10px] text-zinc-400 font-extrabold">
                  <span>₹1,00,000</span>
                  <span>₹1 Crore</span>
                </div>
              </div>

              {/* Rate Input */}
              <div className="space-y-2">
                <div className="flex items-center justify-between text-xs sm:text-sm font-extrabold text-charcoal">
                  <label htmlFor="rate-input">Rate of Interest (P.a)</label>
                  <div className="flex items-center border border-zinc-200 rounded-lg overflow-hidden bg-zinc-50 focus-within:border-primary transition-colors">
                    <input
                      id="rate-input"
                      type="number"
                      min={0.1}
                      max={50}
                      step={0.1}
                      value={rate}
                      onChange={(e) => setRate(Math.max(0.1, Math.min(50, Number(e.target.value))))}
                      className="w-16 px-2 py-1 bg-transparent focus:outline-none text-right font-extrabold text-xs sm:text-sm text-charcoal"
                    />
                    <span className="px-2 text-zinc-400 font-bold">%</span>
                  </div>
                </div>
                <input
                  id="rate-slider"
                  type="range"
                  min={0.1}
                  max={50}
                  step={0.1}
                  value={rate}
                  onChange={(e) => setRate(Number(e.target.value))}
                  className="w-full accent-primary h-1.5 bg-zinc-150 rounded-lg cursor-pointer"
                />
                <div className="flex justify-between text-[10px] text-zinc-400 font-extrabold">
                  <span>0.1%</span>
                  <span>50%</span>
                </div>
              </div>

              {/* Years Input */}
              <div className="space-y-2">
                <div className="flex items-center justify-between text-xs sm:text-sm font-extrabold text-charcoal">
                  <label htmlFor="years-input">Time Period (Years)</label>
                  <div className="flex items-center border border-zinc-200 rounded-lg overflow-hidden bg-zinc-50 focus-within:border-primary transition-colors">
                    <input
                      id="years-input"
                      type="number"
                      min={1}
                      max={30}
                      step={1}
                      value={years}
                      onChange={(e) => setYears(Math.max(1, Math.min(30, Number(e.target.value))))}
                      className="w-16 px-2 py-1 bg-transparent focus:outline-none text-right font-extrabold text-xs sm:text-sm text-charcoal"
                    />
                    <span className="px-2 text-zinc-400 font-semibold text-[10px]">yrs</span>
                  </div>
                </div>
                <input
                  id="years-slider"
                  type="range"
                  min={1}
                  max={30}
                  step={1}
                  value={years}
                  onChange={(e) => setYears(Number(e.target.value))}
                  className="w-full accent-primary h-1.5 bg-zinc-150 rounded-lg cursor-pointer"
                />
                <div className="flex justify-between text-[10px] text-zinc-400 font-extrabold">
                  <span>1 Yr</span>
                  <span>30 Yrs</span>
                </div>
              </div>

              {/* Compounding Frequency */}
              <div className="space-y-2">
                <label htmlFor="frequency-select" className="block text-xs sm:text-sm font-extrabold text-charcoal">
                  Compound Frequency
                </label>
                <select
                  id="frequency-select"
                  value={frequency}
                  onChange={(e) => setFrequency(Number(e.target.value))}
                  className="w-full px-4 py-3 bg-zinc-50 border border-zinc-200 rounded-xl focus:outline-none focus:ring-4 focus:ring-primary/10 focus:border-primary text-xs sm:text-sm font-extrabold text-charcoal shadow-sm transition-all"
                >
                  <option value={1}>Yearly</option>
                  <option value={2}>Half Yearly</option>
                  <option value={4}>Quarterly</option>
                  <option value={12}>Monthly</option>
                </select>
              </div>
            </div>

            {/* Results visualization column */}
            <div className="lg:col-span-5 bg-white border border-zinc-200 rounded-3xl p-6 sm:p-8 space-y-8 shadow-sm text-left">
              {/* Graphic Chart */}
              <div className="bg-zinc-50 rounded-2xl p-4 border border-zinc-100 flex flex-col justify-between h-[220px]">
                <span className="text-[10px] uppercase font-extrabold tracking-widest text-primary">
                  Growth Trajectory (INR)
                </span>
                <div className="relative w-full h-[140px] mt-2">
                  <svg className="w-full h-full overflow-visible" viewBox="0 0 500 200" preserveAspectRatio="none">
                    {/* Shadow overlay area */}
                    <path
                      d={`${chartPath} L 480,180 L 20,180 Z`}
                      fill="url(#grad)"
                      className="opacity-20"
                    />
                    {/* Stroke line */}
                    <path
                      d={chartPath}
                      fill="none"
                      stroke="#009b35"
                      strokeWidth="3.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <defs>
                      <linearGradient id="grad" x1="0%" y1="0%" x2="0%" y2="100%">
                        <stop offset="0%" stopColor="#009b35" />
                        <stop offset="100%" stopColor="#ffffff" />
                      </linearGradient>
                    </defs>
                  </svg>
                </div>
                <div className="flex justify-between text-[10px] font-bold text-zinc-400">
                  <span>Start (Year 0)</span>
                  <span>End (Year {years})</span>
                </div>
              </div>

              {/* Data Blocks */}
              <div className="space-y-4">
                <div className="flex justify-between items-center py-2 border-b border-zinc-100">
                  <span className="text-xs sm:text-sm font-semibold text-zinc-500">Principal Amount</span>
                  <span className="text-sm sm:text-base font-extrabold text-charcoal">{formatINR(principal)}</span>
                </div>
                <div className="flex justify-between items-center py-2 border-b border-zinc-100">
                  <span className="text-xs sm:text-sm font-semibold text-zinc-500">Total Interest Earned</span>
                  <span className="text-sm sm:text-base font-extrabold text-primary">{formatINR(calculations.totalInterest)}</span>
                </div>
                <div className="flex justify-between items-center py-2 border-b border-zinc-100">
                  <span className="text-xs sm:text-sm font-semibold text-zinc-500">Maturity Future Value</span>
                  <span className="text-base sm:text-lg font-black text-secondary">{formatINR(calculations.totalAmount)}</span>
                </div>
              </div>

              <div className="pt-2">
                <a
                  href="https://los.grownetfinance.com/customer-login"
                  target="_blank"
                  rel="noreferrer"
                  className="w-full inline-flex justify-center py-3 bg-primary hover:bg-primary-hover text-white text-xs sm:text-sm font-bold rounded-2xl shadow-lg shadow-primary/20 transition-premium"
                >
                  Apply & Grow Now
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Wealth Growth Advantage Section */}
      <section className="py-20 bg-zinc-900 text-white relative overflow-hidden">
        {/* Subtle background glow */}
        <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-72 h-72 rounded-full bg-primary/10 blur-3xl pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12 relative z-10">
          <div className="text-center space-y-4 max-w-3xl mx-auto">
            <span className="text-xs uppercase font-extrabold tracking-widest text-primary">
              Compound Dynamics
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold">
              Why Compound Savings with Grownet?
            </h2>
            <p className="text-zinc-400 text-sm sm:text-base">
              Unlock the compounding potential of your hard-earned investments and let your capital generate sustainable exponential yields.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                title: "The Power of Compounding",
                desc: "By reinvesting your earnings instead of withdrawing them, you acquire gains on your prior gains, initiating a high-yield snowball effect.",
                icon: Calculator,
              },
              {
                title: "Strategic Asset Allocation",
                desc: "Evaluating compounding frequencies (yearly, quarterly, monthly) allows you to model capital structures with optimum fiscal efficiency.",
                icon: TrendingUp,
              },
              {
                title: "Financial Future Safeguard",
                desc: "Small monthly or lump-sum compounding allocations transform minor regular contributions into substantial wealth portfolios over time.",
                icon: Clock,
              },
            ].map((adv, idx) => {
              const Icon = adv.icon;
              return (
                <div
                  key={idx}
                  className="bg-zinc-800/50 border border-zinc-700/50 rounded-3xl p-8 text-left space-y-4 hover:border-primary/50 transition-premium"
                >
                  <div className="w-12 h-12 rounded-2xl bg-primary/20 text-primary flex items-center justify-center">
                    <Icon className="w-6 h-6" />
                  </div>
                  <h4 className="text-lg font-extrabold text-white">{adv.title}</h4>
                  <p className="text-xs text-zinc-400 leading-relaxed font-semibold">
                    {adv.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. FAQs & Help Consultation Section */}
      <section className="py-20 bg-zinc-50 border-t border-zinc-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            {/* Left FAQ accordion col */}
            <div className="lg:col-span-6 space-y-6 text-left">
              <div className="space-y-3">
                <span className="text-xs uppercase font-extrabold tracking-widest text-primary">
                  FAQ Database
                </span>
                <h2 className="font-display text-3xl font-extrabold text-charcoal">
                  Frequently Asked Questions
                </h2>
              </div>

              <div className="space-y-3">
                {[
                  {
                    q: "What is compounding and how does it work?",
                    a: "Compounding is the process where your investment earns interest, and then the accumulated interest itself earns interest in subsequent periods, yielding exponential growth.",
                  },
                  {
                    q: "How does compounding frequency impact returns?",
                    a: "The more frequently interest is compounded (e.g. monthly vs. yearly), the faster your wealth expands, because interest is generated on interest at shorter intervals.",
                  },
                  {
                    q: "Can I use this calculator for recurring monthly SIPs?",
                    a: "This calculator determines growth for lump-sum principal investments. Grownet will soon launch a dedicated SIP calculator to model recurring monthly deposits.",
                  },
                ].map((faq, idx) => (
                  <div
                    key={idx}
                    className="bg-white border border-zinc-200 rounded-2xl overflow-hidden shadow-sm"
                  >
                    <div className="w-full px-5 py-4 text-left font-semibold text-xs sm:text-sm text-charcoal">
                      <span>{faq.q}</span>
                    </div>
                    <div className="px-5 pb-5 pt-1 text-xs sm:text-sm text-zinc-500 leading-relaxed border-t border-zinc-100">
                      {faq.a}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Consultation col */}
            <div className="lg:col-span-6">
              <div className="bg-zinc-900 border border-zinc-800 rounded-3xl overflow-hidden shadow-xl text-left relative group">
                <div className="absolute top-0 right-0 w-32 h-32 bg-primary/20 blur-3xl pointer-events-none" />
                
                {/* Visual Image */}
                <img
                  src="/assets/static/media/faqImage.9315d00b2986e0d66b89.jpg"
                  alt="FAQ Consultation"
                  className="w-full h-48 object-cover opacity-80"
                />

                <div className="p-8 space-y-6">
                  <h4 className="text-lg font-extrabold text-white">
                    Need any help? Get a free consultation
                  </h4>
                  <p className="text-xs text-zinc-400 leading-relaxed font-semibold">
                    Our credit advisors are available round-the-clock to guide you through terms, rates, eligibility criteria, and help select the perfect loan package.
                  </p>

                  <div className="flex flex-col sm:flex-row gap-4 pt-2">
                    <a
                      href="tel:+918484969919"
                      className="flex items-center space-x-3 bg-zinc-800 hover:bg-zinc-700/80 border border-zinc-700/50 rounded-2xl px-5 py-3 transition-premium"
                    >
                      <div className="w-8 h-8 rounded-lg bg-primary/20 text-primary flex items-center justify-center">
                        <PhoneCall className="w-4 h-4" />
                      </div>
                      <div>
                        <span className="text-[10px] text-zinc-400 block uppercase font-bold">Call Customer Care</span>
                        <span className="text-xs font-extrabold text-white block">+91 8484969919</span>
                      </div>
                    </a>

                    <a
                      href="mailto:customercare@grownetfinance.com"
                      className="flex items-center space-x-3 bg-zinc-800 hover:bg-zinc-700/80 border border-zinc-700/50 rounded-2xl px-5 py-3 transition-premium"
                    >
                      <div className="w-8 h-8 rounded-lg bg-secondary/20 text-secondary flex items-center justify-center">
                        <Mail className="w-4 h-4" />
                      </div>
                      <div>
                        <span className="text-[10px] text-zinc-400 block uppercase font-bold">Email Desk</span>
                        <span className="text-xs font-extrabold text-white block">customercare@grownetfinance.com</span>
                      </div>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
