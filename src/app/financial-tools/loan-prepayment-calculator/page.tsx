"use client";

import React, { useState, useMemo } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { Landmark, ArrowRight, ShieldCheck, HelpCircle, PhoneCall, Mail } from "lucide-react";

export default function LoanPrepaymentCalculator() {
  const [outstanding, setOutstanding] = useState(2500000);
  const [rate, setRate] = useState(12);
  const [tenure, setTenure] = useState(5);
  const [prepayment, setPrepayment] = useState(100000);

  // Calculations for flat prepayment loan comparison
  const stats = useMemo(() => {
    const P = outstanding;
    const PP = prepayment;
    const r = rate / 100;
    const t = tenure;

    // 1. Standard Scenario (No Prepayment)
    const stdInterest = P * r * t;
    const stdTotal = P + stdInterest;
    const stdEMI = stdTotal / (t * 12);

    // 2. Prepaid Scenario (Immediate Prepayment)
    // The outstanding reduces immediately by the prepayment amount
    const prepOutstanding = Math.max(0, P - PP);
    const prepInterest = prepOutstanding * r * t;
    const prepTotal = prepOutstanding + prepInterest;
    const prepEMI = prepTotal / (t * 12);

    // Interest Saved
    const interestSaved = stdInterest - prepInterest;

    // SVG comparison chart points
    const stdPoints: { month: number; amount: number }[] = [];
    const prepPoints: { month: number; amount: number }[] = [];
    const totalMonths = t * 12;

    for (let m = 0; m <= totalMonths; m++) {
      // Standard remaining balance simulation
      const stdAmt = stdTotal - m * stdEMI;
      const prepAmt = Math.max(0, prepTotal - m * prepEMI);
      stdPoints.push({ month: m, amount: Math.max(0, stdAmt) });
      prepPoints.push({ month: m, amount: prepAmt });
    }

    return {
      stdEMI,
      stdInterest,
      stdTotal,
      prepEMI,
      prepInterest,
      prepTotal,
      interestSaved,
      stdPoints,
      prepPoints,
    };
  }, [outstanding, rate, tenure, prepayment]);

  // SVG Chart path generation
  const chartPaths = useMemo(() => {
    const width = 500;
    const height = 200;
    const padding = 20;

    const stdPoints = stats.stdPoints;
    const prepPoints = stats.prepPoints;
    const maxVal = Math.max(stats.stdTotal, stats.prepTotal) || 1;

    const stdCoords = stdPoints.map((p, idx) => {
      const x = padding + (idx / (stdPoints.length - 1)) * (width - 2 * padding);
      const y = height - padding - (p.amount / maxVal) * (height - 2 * padding);
      return `${x},${y}`;
    });

    const prepCoords = prepPoints.map((p, idx) => {
      const x = padding + (idx / (prepPoints.length - 1)) * (width - 2 * padding);
      const y = height - padding - (p.amount / maxVal) * (height - 2 * padding);
      return `${x},${y}`;
    });

    return {
      stdPath: `M ${stdCoords.join(" L ")}`,
      prepPath: `M ${prepCoords.join(" L ")}`,
    };
  }, [stats]);

  // Format currency
  const formatINR = (val: number) => {
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 0,
    }).format(val);
  };

  return (
    <div className="flex-1 bg-white text-charcoal">
      {/* 1. Page Header Banner */}
      <section className="relative w-full h-[300px] sm:h-[400px] overflow-hidden flex items-center bg-black">
        <div className="absolute inset-0 z-0">
          <img
            src="/assets/static/media/terms.f45ca3471af9dcf3bc2a.jpg"
            alt="Prepayment Banner"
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
              Debt Optimization
            </span>
            <h1 className="font-display text-4xl sm:text-5xl font-black text-white leading-none">
              Loan Prepayment Calculator
            </h1>
            <div className="flex items-center space-x-2 text-zinc-300 font-semibold text-xs sm:text-sm">
              <Link href="/" className="hover:text-primary transition-colors">
                Home
              </Link>
              <span>&gt;</span>
              <span className="text-white">Loan Prepayment</span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 2. Interactive Calculator Section */}
      <section className="py-20 bg-zinc-50 border-b border-zinc-150">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="text-center space-y-4 max-w-3xl mx-auto">
            <span className="text-xs uppercase font-extrabold tracking-widest text-primary">
              Prepayment Strategy
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-charcoal">
              Optimize Repayments - <span className="text-secondary">Reduce Total Interest</span>
            </h2>
            <p className="text-zinc-500 text-sm sm:text-base leading-relaxed">
              Grownet's Loan Prepayment Calculator tool is designed to empower you to manage and pay off your loans efficiently. You can just input your outstanding loan amount, interest rate, remaining tenure, and the prepayment amount to calculate how prepayments impact your loan.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Input controls column */}
            <div className="lg:col-span-7 bg-white border border-zinc-200 rounded-3xl p-6 sm:p-8 space-y-6 shadow-sm">
              {/* Outstanding Amount */}
              <div className="space-y-2">
                <div className="flex items-center justify-between text-xs sm:text-sm font-extrabold text-charcoal">
                  <label htmlFor="outstanding-input">Outstanding Loan Amount</label>
                  <div className="flex items-center border border-zinc-200 rounded-lg overflow-hidden bg-zinc-50 focus-within:border-primary transition-colors">
                    <span className="px-2 text-zinc-400 font-bold">₹</span>
                    <input
                      id="outstanding-input"
                      type="number"
                      min={100000}
                      max={10000000}
                      step={10000}
                      value={outstanding}
                      onChange={(e) => setOutstanding(Math.max(100000, Math.min(10000000, Number(e.target.value))))}
                      className="w-24 sm:w-28 px-2 py-1 bg-transparent focus:outline-none text-right font-extrabold text-xs sm:text-sm text-charcoal"
                    />
                  </div>
                </div>
                <input
                  id="outstanding-slider"
                  type="range"
                  min={100000}
                  max={10000000}
                  step={10000}
                  value={outstanding}
                  onChange={(e) => setOutstanding(Number(e.target.value))}
                  className="w-full accent-primary h-1.5 bg-zinc-150 rounded-lg cursor-pointer"
                />
                <div className="flex justify-between text-[10px] text-zinc-400 font-extrabold">
                  <span>₹1,00,000</span>
                  <span>₹1 Crore</span>
                </div>
              </div>

              {/* Rate of Interest */}
              <div className="space-y-2">
                <div className="flex items-center justify-between text-xs sm:text-sm font-extrabold text-charcoal">
                  <label htmlFor="rate-input">Rate of Interest (P.a)</label>
                  <div className="flex items-center border border-zinc-200 rounded-lg overflow-hidden bg-zinc-50 focus-within:border-primary transition-colors">
                    <input
                      id="rate-input"
                      type="number"
                      min={0.1}
                      max={45}
                      step={0.1}
                      value={rate}
                      onChange={(e) => setRate(Math.max(0.1, Math.min(45, Number(e.target.value))))}
                      className="w-16 px-2 py-1 bg-transparent focus:outline-none text-right font-extrabold text-xs sm:text-sm text-charcoal"
                    />
                    <span className="px-2 text-zinc-400 font-bold">%</span>
                  </div>
                </div>
                <input
                  id="rate-slider"
                  type="range"
                  min={0.1}
                  max={45}
                  step={0.1}
                  value={rate}
                  onChange={(e) => setRate(Number(e.target.value))}
                  className="w-full accent-primary h-1.5 bg-zinc-150 rounded-lg cursor-pointer"
                />
                <div className="flex justify-between text-[10px] text-zinc-400 font-extrabold">
                  <span>0.1%</span>
                  <span>45%</span>
                </div>
              </div>

              {/* Loan Tenure */}
              <div className="space-y-2">
                <div className="flex items-center justify-between text-xs sm:text-sm font-extrabold text-charcoal">
                  <label htmlFor="tenure-input">Loan Tenure (Years)</label>
                  <div className="flex items-center border border-zinc-200 rounded-lg overflow-hidden bg-zinc-50 focus-within:border-primary transition-colors">
                    <input
                      id="tenure-input"
                      type="number"
                      min={1}
                      max={30}
                      step={1}
                      value={tenure}
                      onChange={(e) => setTenure(Math.max(1, Math.min(30, Number(e.target.value))))}
                      className="w-16 px-2 py-1 bg-transparent focus:outline-none text-right font-extrabold text-xs sm:text-sm text-charcoal"
                    />
                    <span className="px-2 text-zinc-400 font-semibold text-[10px]">yrs</span>
                  </div>
                </div>
                <input
                  id="tenure-slider"
                  type="range"
                  min={1}
                  max={30}
                  step={1}
                  value={tenure}
                  onChange={(e) => setTenure(Number(e.target.value))}
                  className="w-full accent-primary h-1.5 bg-zinc-150 rounded-lg cursor-pointer"
                />
                <div className="flex justify-between text-[10px] text-zinc-400 font-extrabold">
                  <span>1 Yr</span>
                  <span>30 Yrs</span>
                </div>
              </div>

              {/* Part-prepayment amount */}
              <div className="space-y-2">
                <div className="flex items-center justify-between text-xs sm:text-sm font-extrabold text-charcoal">
                  <label htmlFor="prepayment-input">Part-prepayment Amount</label>
                  <div className="flex items-center border border-zinc-200 rounded-lg overflow-hidden bg-zinc-50 focus-within:border-primary transition-colors">
                    <span className="px-2 text-zinc-400 font-bold">₹</span>
                    <input
                      id="prepayment-input"
                      type="number"
                      min={0}
                      max={outstanding}
                      step={10000}
                      value={prepayment}
                      onChange={(e) => setPrepayment(Math.max(0, Math.min(outstanding, Number(e.target.value))))}
                      className="w-24 sm:w-28 px-2 py-1 bg-transparent focus:outline-none text-right font-extrabold text-xs sm:text-sm text-charcoal"
                    />
                  </div>
                </div>
                <input
                  id="prepayment-slider"
                  type="range"
                  min={0}
                  max={outstanding}
                  step={10000}
                  value={prepayment}
                  onChange={(e) => setPrepayment(Number(e.target.value))}
                  className="w-full accent-secondary h-1.5 bg-zinc-150 rounded-lg cursor-pointer"
                />
                <div className="flex justify-between text-[10px] text-zinc-400 font-extrabold">
                  <span>₹0</span>
                  <span>{formatINR(outstanding)}</span>
                </div>
              </div>
            </div>

            {/* Results comparison column */}
            <div className="lg:col-span-5 bg-white border border-zinc-200 rounded-3xl p-6 sm:p-8 space-y-8 shadow-sm text-left">
              {/* Amortization curves */}
              <div className="bg-zinc-50 rounded-2xl p-4 border border-zinc-100 flex flex-col justify-between h-[220px]">
                <div className="flex justify-between items-center text-[10px] uppercase font-extrabold tracking-widest text-zinc-400">
                  <span>Payment Curves</span>
                  <div className="flex gap-2">
                    <span className="text-zinc-400">● Std</span>
                    <span className="text-primary">● Prepaid</span>
                  </div>
                </div>
                <div className="relative w-full h-[140px] mt-2">
                  <svg className="w-full h-full overflow-visible" viewBox="0 0 500 200" preserveAspectRatio="none">
                    {/* Standard Curve */}
                    <path
                      d={chartPaths.stdPath}
                      fill="none"
                      stroke="#ef8200"
                      strokeWidth="2.5"
                      strokeDasharray="4 4"
                      className="opacity-70"
                    />
                    {/* Prepaid Curve */}
                    <path
                      d={chartPaths.prepPath}
                      fill="none"
                      stroke="#009b35"
                      strokeWidth="3.5"
                    />
                  </svg>
                </div>
                <div className="flex justify-between text-[10px] font-bold text-zinc-400">
                  <span>Start (Month 0)</span>
                  <span>End (Month {tenure * 12})</span>
                </div>
              </div>

              {/* Data Blocks */}
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4 border-b border-zinc-100 pb-3">
                  <div>
                    <span className="text-[10px] uppercase font-extrabold text-zinc-400 block">Std EMI</span>
                    <span className="text-sm font-extrabold text-charcoal">{formatINR(stats.stdEMI)}</span>
                  </div>
                  <div>
                    <span className="text-[10px] uppercase font-extrabold text-primary block">Prepaid EMI</span>
                    <span className="text-sm font-extrabold text-primary">{formatINR(stats.prepEMI)}</span>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4 border-b border-zinc-100 pb-3">
                  <div>
                    <span className="text-[10px] uppercase font-extrabold text-zinc-400 block">Std Interest</span>
                    <span className="text-sm font-extrabold text-charcoal">{formatINR(stats.stdInterest)}</span>
                  </div>
                  <div>
                    <span className="text-[10px] uppercase font-extrabold text-primary block">Prepaid Interest</span>
                    <span className="text-sm font-extrabold text-primary">{formatINR(stats.prepInterest)}</span>
                  </div>
                </div>

                <div className="bg-primary/10 border border-primary/20 rounded-2xl p-4 flex justify-between items-center">
                  <div>
                    <span className="text-[10px] uppercase font-extrabold text-primary block">Total Interest Saved</span>
                    <span className="text-lg font-black text-primary">{formatINR(stats.interestSaved)}</span>
                  </div>
                  <div className="w-10 h-10 rounded-xl bg-primary/20 flex items-center justify-center text-primary font-bold text-lg">
                    ✓
                  </div>
                </div>
              </div>

              <div className="pt-2">
                <a
                  href="https://los.grownetfinance.com/customer-login"
                  target="_blank"
                  rel="noreferrer"
                  className="w-full inline-flex justify-center py-3 bg-secondary hover:bg-secondary-hover text-white text-xs sm:text-sm font-bold rounded-2xl shadow-lg shadow-secondary/20 transition-premium"
                >
                  Accelerate Financial Freedom
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Prepayment Advantages Section */}
      <section className="py-20 bg-zinc-900 text-white relative overflow-hidden">
        {/* Subtle background glow */}
        <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-72 h-72 rounded-full bg-primary/10 blur-3xl pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12 relative z-10">
          <div className="text-center space-y-4 max-w-3xl mx-auto">
            <span className="text-xs uppercase font-extrabold tracking-widest text-primary">
              Prepayment Benefits
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold">
              Why Use Loan Prepayment Calculator?
            </h2>
            <p className="text-zinc-400 text-sm sm:text-base">
              Make informed decisions to accelerate your journey to financial freedom. Optimize payments and reduce debt burdens.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                title: "Accelerate Debt Freedom",
                desc: "By understanding the direct impact of prepayments on outstanding balances, you can establish clear milestones to pay off obligations ahead of schedule.",
                icon: Landmark,
              },
              {
                title: "Maximize Interest Savings",
                desc: "Every rupee prepaid directly targets the core principal, saving you compounding interest charges across the remaining tenure.",
                icon: ShieldCheck,
              },
              {
                title: "Proactive Financial Planning",
                desc: "Calculate dynamic prepayment schedules using surplus income to align your outstanding obligations with long-term household goals.",
                icon: ArrowRight,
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
                    q: "What is a loan part-prepayment?",
                    a: "A part-prepayment is any lump-sum payment made towards your outstanding loan principal in addition to your regular monthly EMIs, directly reducing your core debt.",
                  },
                  {
                    q: "Does prepaying a loan carry penalty charges?",
                    a: "Under RBI guidelines, floating-rate personal loans do not attract prepayment penalties. For fixed-rate loans, minor foreclosure or prepayment clauses may apply depending on details.",
                  },
                  {
                    q: "How does prepayment affect my EMI vs tenure?",
                    a: "A prepayment gives you the strategic choice of either reducing your monthly EMI amount (keeping tenure same) or reducing the tenure (keeping the monthly EMI payment same).",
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
