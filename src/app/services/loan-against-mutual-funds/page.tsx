"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { Percent, TrendingUp, CheckCircle, Zap, ChevronDown, PhoneCall, Mail } from "lucide-react";
import EMICalculator from "@/components/EMICalculator";

export default function LoanAgainstMutualFunds() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const faqs = [
    {
      q: "How does a Loan Against Mutual Funds work?",
      a: "You lien-mark your mutual fund units digitally through our partner portal. You get a credit limit based on the asset value, while continuing to earn dividends and portfolio growth.",
    },
    {
      q: "What percentage of the mutual fund value can I borrow?",
      a: "You can get a loan of up to 50% of the Net Asset Value (NAV) for equity mutual funds and up to 80% for debt mutual funds.",
    },
    {
      q: "Do I have to pay EMIs on the full sanctioned amount?",
      a: "No, you only pay interest on the actual amount drawn and utilized, not the entire approved credit limit, making it highly cost-efficient.",
    },
    {
      q: "Will my mutual funds be sold if I take a loan?",
      a: "No, your funds are only pledged as security. You retain complete ownership, and they are never sold unless there is a default on interest repayments.",
    },
  ];

  return (
    <div className="flex-1 bg-white text-charcoal">
      {/* 1. Hero Banner Section */}
      <section className="relative w-full h-[300px] sm:h-[400px] overflow-hidden flex items-center bg-black">
        <div className="absolute inset-0 z-0">
          <img
            src="/assets/static/media/lamf_banner_new.e37a4cd582cc8ab9c986.png"
            alt="LAMF Banner"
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
              Secured Credit Limit
            </span>
            <h1 className="font-display text-4xl sm:text-5xl font-black text-white leading-none">
              Loan Against Mutual Funds
            </h1>
            <div className="flex items-center space-x-2 text-zinc-300 font-semibold text-xs sm:text-sm">
              <Link href="/" className="hover:text-primary transition-colors">
                Home
              </Link>
              <span>&gt;</span>
              <Link href="/services" className="hover:text-primary transition-colors">
                Services
              </Link>
              <span>&gt;</span>
              <span className="text-white">Loan Against Mutual Funds</span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 2. Interactive Calculator Section */}
      <section className="py-20 bg-zinc-50 border-b border-zinc-150">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="text-center space-y-4 max-w-3xl mx-auto">
            <span className="text-xs uppercase font-extrabold tracking-widest text-primary">
              EMI Assessment
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-charcoal">
              Mutual Fund Loan Calculator - <span className="text-secondary">Check Your EMI in ₹</span>
            </h2>
            <p className="text-zinc-500 text-sm sm:text-base leading-relaxed">
              Unlock the liquidity of your portfolio in minutes! Use our responsive calculator to evaluate credit limits, interest parameters, and repayment metrics. Take advantage of low interest rates by keeping your assets active and secure.
            </p>
          </div>

          <EMICalculator
            minAmount={10000}
            maxAmount={5000000}
            defaultAmount={500000}
            amountStep={10000}
            minRate={1}
            maxRate={22}
            defaultRate={9.5}
            rateStep={0.1}
            minTenure={1}
            maxTenure={60}
            defaultTenure={12}
            tenureStep={1}
            isSimpleFlat={false} // Standard compounding EMI
          />
        </div>
      </section>

      {/* 3. Features Section */}
      <section className="py-20 bg-zinc-900 text-white relative overflow-hidden">
        {/* Subtle background glow */}
        <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-72 h-72 rounded-full bg-primary/10 blur-3xl pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12 relative z-10">
          <div className="text-center space-y-4 max-w-3xl mx-auto">
            <span className="text-xs uppercase font-extrabold tracking-widest text-primary">
              Value Proposition
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold">
              Why Choose LAMF?
            </h2>
            <p className="text-zinc-400 text-sm sm:text-base">
              A smarter way to raise quick capital without liquidating your investments. Keep earning returns while leveraging cash flows.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              {
                id: "1",
                title: "Retain Ownership",
                desc: "Keep your mutual fund units and continue to benefit from any market appreciation, compounding, and dividends.",
              },
              {
                id: "2",
                title: "Instant Liquidity",
                desc: "Get an instant line of credit or loan against your portfolio without selling your valuable long-term investments.",
              },
              {
                id: "3",
                title: "Low Interest Rates",
                desc: "Enjoy significantly lower interest rates compared to unsecured personal loans, thanks to your backing assets.",
              },
              {
                id: "4",
                title: "Flexible Limit",
                desc: "Borrow based on the value of your mutual fund holdings, with the flexibility to draw only what you need, when you need it.",
              },
            ].map((feature) => (
              <div
                key={feature.id}
                className="bg-zinc-800/50 border border-zinc-700/50 rounded-3xl p-6 space-y-4 flex flex-col justify-between hover:border-primary/50 transition-all duration-300 text-left"
              >
                <div className="space-y-4">
                  <div className="w-10 h-10 rounded-xl bg-primary/20 text-primary flex items-center justify-center font-display font-extrabold text-base">
                    {feature.id}
                  </div>
                  <h4 className="text-base font-extrabold text-white">
                    {feature.title}
                  </h4>
                  <p className="text-xs text-zinc-400 leading-relaxed font-semibold">
                    {feature.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Advantages Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="text-center space-y-4 max-w-3xl mx-auto">
            <span className="text-xs uppercase font-extrabold tracking-widest text-primary">
              Core Benefits
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-charcoal">
              Strategic Credit Advantages
            </h2>
            <p className="text-zinc-500 text-sm sm:text-base">
              A comprehensive financial instrument designed to optimize personal tax planning, retain asset gains, and acquire dynamic liquidity.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              {
                title: "Interest on Actual Usage",
                desc: "Only pay interest on the amount you draw, not the entire sanctioned limit, keeping capital costs extremely low.",
                icon: Percent,
              },
              {
                title: "Higher Loan-to-Value",
                desc: "Get up to 50% for equity funds and up to 80% for debt funds as an instant paperless digital credit line.",
                icon: TrendingUp,
              },
              {
                title: "No Prepayment Penalty",
                desc: "Repay your loan anytime at your convenience without any additional charges or prepayment lock-ins.",
                icon: CheckCircle,
              },
              {
                title: "Seamless Digital Process",
                desc: "Lien-mark your funds digitally and get instant access to credit without any physical paperwork or manual verification.",
                icon: Zap,
              },
            ].map((adv, idx) => {
              const Icon = adv.icon;
              return (
                <div
                  key={idx}
                  className="bg-zinc-50 border border-zinc-200 rounded-3xl p-6 text-left space-y-4 hover:shadow-premium transition-all duration-300"
                >
                  <div className="w-12 h-12 rounded-2xl bg-primary/10 text-primary flex items-center justify-center">
                    <Icon className="w-6 h-6" />
                  </div>
                  <h4 className="text-base font-extrabold text-charcoal">{adv.title}</h4>
                  <p className="text-xs text-zinc-500 leading-relaxed font-semibold">
                    {adv.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. FAQs & Help Consultation Section */}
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
                {faqs.map((faq, idx) => (
                  <div
                    key={idx}
                    className="bg-white border border-zinc-200 rounded-2xl overflow-hidden shadow-sm"
                  >
                    <button
                      onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                      className="w-full px-5 py-4 flex items-center justify-between text-left font-semibold text-xs sm:text-sm text-charcoal hover:bg-zinc-50 transition-colors"
                    >
                      <span>{faq.q}</span>
                      <ChevronDown
                        className={`w-4 h-4 text-zinc-400 transition-transform duration-300 ${
                          openFaq === idx ? "rotate-180" : ""
                        }`}
                      />
                    </button>
                    <AnimatePresence initial={false}>
                      {openFaq === idx && (
                        <motion.div
                          initial={{ height: 0 }}
                          animate={{ height: "auto" }}
                          exit={{ height: 0 }}
                          transition={{ duration: 0.3 }}
                          className="overflow-hidden"
                        >
                          <div className="px-5 pb-5 pt-1 text-xs sm:text-sm text-zinc-500 leading-relaxed border-t border-zinc-100">
                            {faq.a}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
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
