"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { HeartPulse, Sparkles, Activity, ShieldCheck, ChevronDown, PhoneCall, Mail } from "lucide-react";
import EMICalculator from "@/components/EMICalculator";

export default function HealthcareLoan() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const faqs = [
    {
      q: "What treatments or procedures are covered under the Healthcare Loan?",
      a: "Our Healthcare Loans cover hospital stays, elective surgeries, diagnostic evaluations, post-operative treatments, dental care, and medicine costs.",
    },
    {
      q: "How fast can the funds be disbursed during medical emergencies?",
      a: "We prioritize healthcare requests with superfast approvals, often dispersing funds directly to the hospital or your account within 24 hours of approval.",
    },
    {
      q: "Do I need to provide any collateral for medical loans?",
      a: "No, Grownet Healthcare Loans are 100% unsecured personal credits designed to protect your assets during medical exigencies.",
    },
    {
      q: "Is there a minimum and maximum loan limit?",
      a: "We provide comprehensive medical funding ranging from ₹10,000 up to ₹1,00,00,000 to cover expensive surgical operations and treatments.",
    },
  ];

  return (
    <div className="flex-1 bg-white text-charcoal">
      {/* 1. Hero Banner Section */}
      <section className="relative w-full h-[300px] sm:h-[400px] overflow-hidden flex items-center bg-black">
        <div className="absolute inset-0 z-0">
          <img
            src="/assets/static/media/healthcare_banner_new.166a6a08a08662d1ded1.png"
            alt="Healthcare Loan Banner"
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
              Medical Financing
            </span>
            <h1 className="font-display text-4xl sm:text-5xl font-black text-white leading-none">
              Healthcare Loan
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
              <span className="text-white">Healthcare Loan</span>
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
              Healthcare Loan Calculator - <span className="text-secondary">Check Your EMI</span>
            </h2>
            <p className="text-zinc-500 text-sm sm:text-base leading-relaxed">
              At Grownet, we prioritize your health and well-being. To help you manage medical expenses seamlessly, our Healthcare Loan Calculator offers rapid, clear estimates of your monthly payments. Customize your loan amount, tenure, and interest rate to make informed decisions for immediate or planned clinical treatments.
            </p>
          </div>

          <EMICalculator
            minAmount={10000}
            maxAmount={10000000}
            defaultAmount={300000}
            amountStep={10000}
            minRate={1}
            maxRate={22}
            defaultRate={11}
            rateStep={0.1}
            minTenure={1}
            maxTenure={120}
            defaultTenure={36}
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
              Healthcare Loan Features
            </h2>
            <p className="text-zinc-400 text-sm sm:text-base">
              Protect what matters most. Grownet's comprehensive medical loan features guarantee that financial constraints never stand between you and premium medical care.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              {
                id: "1",
                title: "Emergency Coverage",
                desc: "Instant financing for medical emergencies, surgical procedures, and urgent hospital bills without delay.",
              },
              {
                id: "2",
                title: "Comprehensive Funding",
                desc: "Covers all medical expenses including medicines, diagnostic tests, consults, and post-operative care.",
              },
              {
                id: "3",
                title: "Hassle-free Approvals",
                desc: "Quick processing with minimal documentation to ensure your primary focus remains strictly on recovery.",
              },
              {
                id: "4",
                title: "Flexible Repayment",
                desc: "Affordable EMI options tailored specifically to your family's dynamic monthly repayment capacity.",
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
              Healthcare Loan Advantages
            </h2>
            <p className="text-zinc-500 text-sm sm:text-base">
              Address medical requirements with immediate, transparent liquidity. Keep your savings intact while securing top-tier treatment.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              {
                title: "Immediate Financial Support",
                desc: "Address medical emergencies without worrying about upfront costs or hospital deposit demands.",
                icon: HeartPulse,
              },
              {
                title: "Zero Hidden Charges",
                desc: "Transparent processing with no surprise fees, ensuring you know exactly what you pay from day one.",
                icon: Sparkles,
              },
              {
                title: "High Loan Amounts",
                desc: "Get substantial funding to cover expensive surgeries, critical therapies, and long-term treatments.",
                icon: Activity,
              },
              {
                title: "No Impact on Savings",
                desc: "Preserve your hard-earned savings for future goals while Grownet takes care of your health costs.",
                icon: ShieldCheck,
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
