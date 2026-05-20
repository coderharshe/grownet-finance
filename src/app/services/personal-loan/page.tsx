"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { Shield, Layers, Calendar, Smartphone, ChevronDown, PhoneCall, Mail } from "lucide-react";
import EMICalculator from "@/components/EMICalculator";

export default function PersonalLoan() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const faqs = [
    {
      q: "What is the eligibility criteria for a Grownet Personal Loan?",
      a: "Salaried individuals and self-employed professionals with a stable monthly income, active bank account, and KYC compliance are eligible.",
    },
    {
      q: "How much can I borrow and what are the interest rates?",
      a: "You can secure an unsecured personal credit from ₹10,000 up to ₹50,00,000. Interest rates start from 10.5% per annum based on your credit profile.",
    },
    {
      q: "Can I prepay or close my personal loan early?",
      a: "Yes, you can prepay or foreclose your personal loan. We offer customer-friendly terms with minimal or zero prepayment charges based on loan schedules.",
    },
    {
      q: "How long does the approval and documentation process take?",
      a: "The entire process is fully digital! You upload KYC and bank statements online, and approval takes less than 2 hours with instant disbursal.",
    },
  ];

  return (
    <div className="flex-1 bg-white text-charcoal">
      {/* 1. Hero Banner Section */}
      <section className="relative w-full h-[300px] sm:h-[400px] overflow-hidden flex items-center bg-black">
        <div className="absolute inset-0 z-0">
          <img
            src="/assets/static/media/personal_banner_new.8276014bcb5e5a9cf414.png"
            alt="Personal Loan Banner"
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
              Flexible Credit Solutions
            </span>
            <h1 className="font-display text-4xl sm:text-5xl font-black text-white leading-none">
              Personal Loan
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
              <span className="text-white">Personal Loan</span>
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
              Personal Loan Calculator - <span className="text-secondary">Check Your EMI</span>
            </h2>
            <p className="text-zinc-500 text-sm sm:text-base leading-relaxed">
              At Grownet, we empower you to take control of your financial goals. Use our advanced Personal Loan Calculator to assess dynamic interest scenarios, repayment milestones, and monthly EMI cash flows to match your active budget.
            </p>
          </div>

          <EMICalculator
            minAmount={10000}
            maxAmount={5000000}
            defaultAmount={200000}
            amountStep={10000}
            minRate={1}
            maxRate={22}
            defaultRate={10.5}
            rateStep={0.1}
            minTenure={1}
            maxTenure={360}
            defaultTenure={24}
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
              Personal Loan Features
            </h2>
            <p className="text-zinc-400 text-sm sm:text-base">
              Fast, simple, and customized to your specific needs. Grownet Personal Loans provide quick access to unsecured funds with complete pricing transparency.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              {
                id: "1",
                title: "Quick Disbursal",
                desc: "Get funds credited directly to your bank account within 24 hours of approval, ensuring immediate liquidity.",
              },
              {
                id: "2",
                title: "No Collateral Required",
                desc: "Our personal loans are 100% unsecured. You never have to provide any assets, security, or property pledge.",
              },
              {
                id: "3",
                title: "Flexible Tenure",
                desc: "Choose from a wide variety of repayment tenures ranging from 12 months up to 60 months that best suit your cash flows.",
              },
              {
                id: "4",
                title: "Minimal Documentation",
                desc: "Hassle-free application process with complete end-to-end digital submission of KYC and income proofs.",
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
              Advantages
            </h2>
            <p className="text-zinc-500 text-sm sm:text-base">
              A versatile financial asset that facilitates your goals with premium digital comfort, zero lock-ins, and flexible structures.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              {
                title: "Unsecured Credit",
                desc: "Get travel, medical, wedding, or educational liquidity without pledging any property, gold, or investment assets.",
                icon: Shield,
              },
              {
                title: "Multipurpose Use",
                desc: "Complete freedom of capital usage. Use the funds for consolidation, emergency repairs, upgrades, or large events.",
                icon: Layers,
              },
              {
                title: "Fixed Monthly EMIs",
                desc: "Predetermined structured payments help you manage household budgeting cleanly and forecast cash positions.",
                icon: Calendar,
              },
              {
                title: "Instant Online Process",
                desc: "A premium end-to-end paperless digital journey from instant application to bank account disbursal.",
                icon: Smartphone,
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
