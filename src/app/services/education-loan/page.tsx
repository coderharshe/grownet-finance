"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { GraduationCap, DollarSign, BookOpen, TrendingUp, ChevronDown, PhoneCall, Mail } from "lucide-react";
import EMICalculator from "@/components/EMICalculator";

export default function EducationLoan() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const faqs = [
    {
      q: "What is the maximum loan amount for an Education Loan?",
      a: "We offer Education Loans from ₹10,000 up to ₹10,00,000 depending on the admission details, co-applicant profile, and course structure.",
    },
    {
      q: "Does the course need to be approved or recognized?",
      a: "Yes, we fund courses at recognized universities, colleges, and professional training institutes in India.",
    },
    {
      q: "Is there a moratorium or grace period for repayment?",
      a: "Yes, we support student-friendly structures with flexible repayment pauses during the study period, or immediate EMI setups based on preference.",
    },
    {
      q: "What documents are required for the student and co-applicant?",
      a: "You will need admission proof, academic transcripts, along with KYC and income details of the co-applicant (parent/guardian).",
    },
  ];

  return (
    <div className="flex-1 bg-white text-charcoal">
      {/* 1. Hero Banner Section */}
      <section className="relative w-full h-[300px] sm:h-[400px] overflow-hidden flex items-center bg-black">
        <div className="absolute inset-0 z-0">
          <img
            src="/assets/static/media/education_banner_new.05898fb1aea1bc1d23f3.png"
            alt="Education Loan Banner"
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
              Academic Financing
            </span>
            <h1 className="font-display text-4xl sm:text-5xl font-black text-white leading-none">
              Education Loan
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
              <span className="text-white">Education Loan</span>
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
              Education Loan Calculator - <span className="text-secondary">Check Your EMI</span>
            </h2>
            <p className="text-zinc-500 text-sm sm:text-base leading-relaxed">
              Your pursuit of knowledge starts with informed financial planning! To support your academic aspirations, we have developed an Education Loan Calculator - a powerful tool designed to empower you with accurate and transparent information for effective financial planning. It provides personalized loan calculations based on your preferred loan amount, interest rate, and repayment period, ensuring your education loan aligns and fits perfectly with your educational journey.
            </p>
          </div>

          <EMICalculator
            minAmount={10000}
            maxAmount={1000000}
            defaultAmount={500000}
            amountStep={10000}
            minRate={1}
            maxRate={22}
            defaultRate={18}
            rateStep={0.1}
            minTenure={6}
            maxTenure={96}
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
              Education Loan Features
            </h2>
            <p className="text-zinc-400 text-sm sm:text-base">
              Unlock the door to academic success with Grownet's Education Loan, a financial solution designed to support your educational aspirations.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              {
                id: "1",
                title: "Tailored Loan Amounts",
                desc: "Customize your education financing to match the unique requirements of your chosen academic pursuit that aligns seamlessly with your educational goals.",
              },
              {
                id: "2",
                title: "Competitive Interest Rates",
                desc: "Enjoy cost-effective education loans at competitive interest rates to make quality education accessible without compromising your financial stability.",
              },
              {
                id: "3",
                title: "Quick Approval & Disbursement",
                desc: "Time is of the essence when it comes to education. Understanding that, we ensure a swift approval process, and once approved, funds are disbursed promptly.",
              },
              {
                id: "4",
                title: "Online Account Management",
                desc: "Stay in control of your education financing. Manage your Education Loan conveniently through our online account management platform. Monitor your status and repayment schedules effortlessly.",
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
              Education Loan Advantages
            </h2>
            <p className="text-zinc-500 text-sm sm:text-base">
              We let you embark on a journey where academic dreams become accomplishments. Take the first step toward a brighter future.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              {
                title: "Empower Academic Journey",
                desc: "Our Education Loan is your key to unlocking a world of opportunities & empowers you to pursue the education you desire without financial constraints.",
                icon: GraduationCap,
              },
              {
                title: "Budget-Friendly Education",
                desc: "Our competitive interest rates and flexible repayment terms make education financing not only accessible but also budget-friendly.",
                icon: DollarSign,
              },
              {
                title: "Focus on Studies, Not Finances",
                desc: "Focus on studies without immediate financial stress. Our grace period for repayment gives you the space to transition smoothly into your career.",
                icon: BookOpen,
              },
              {
                title: "Secure Your Future, Today",
                desc: "Invest in your future with our Education Loan. It's not just financing; it's a step towards securing a brighter tomorrow through quality education.",
                icon: TrendingUp,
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
