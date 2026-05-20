"use client";

import React from "react";
import { motion, type Variants } from "framer-motion";
import { Search, ClipboardList, Zap, ArrowRightLeft, ShieldCheck } from "lucide-react";
import Link from "next/link";

interface Step {
  stepNumber: string;
  title: string;
  description: string;
  icon: React.ReactNode;
}

const steps: Step[] = [
  {
    stepNumber: "01",
    title: "Select Loan Solution",
    description: "Browse and select from our diverse range of tailored financial solutions (Travel, Education, Healthcare, LAMF, Personal Loans) that exactly align with your specific capital requirements.",
    icon: <Search className="w-6 h-6 text-primary" />,
  },
  {
    stepNumber: "02",
    title: "Simple Application Form",
    description: "Fill out our quick, highly secure, and paper-light online application form in under 5 minutes from the absolute comfort of your home or office.",
    icon: <ClipboardList className="w-6 h-6 text-primary" />,
  },
  {
    stepNumber: "03",
    title: "Swift Credit Evaluation",
    description: "Experience ultra-fast digital credit assessments and approval turn-around times (TAT) customized entirely around your scheduling and convenience.",
    icon: <Zap className="w-6 h-6 text-primary" />,
  },
  {
    stepNumber: "04",
    title: "Direct Fund Disbursement",
    description: "Receive your approved credit line or loan capital promptly. For student and healthcare/travel loans, disbursement is made directly to secure partners/hospitals for hassle-free processing.",
    icon: <ArrowRightLeft className="w-6 h-6 text-primary" />,
  },
];

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.2 },
  },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, x: -30 },
  visible: { opacity: 1, x: 0, transition: { type: "spring", damping: 25, stiffness: 100 } },
};

export default function HowItWorks() {
  return (
    <div className="flex-1 bg-white">
      {/* 1. Header Hero Section */}
      <section className="relative w-full py-16 sm:py-24 bg-gradient-to-br from-mint to-white border-b border-primary/10 overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(0,155,53,0.06),transparent_50%)]" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-left">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-4"
          >
            <span className="text-xs uppercase font-extrabold tracking-widest text-primary px-3 py-1 bg-primary/10 rounded-full">
              Hassle-Free Credit Pathways
            </span>
            <h1 className="font-display text-4xl sm:text-5xl font-black text-charcoal leading-none">
              How It Works
            </h1>
            <p className="text-zinc-600 text-sm sm:text-base font-semibold max-w-xl leading-relaxed">
              We have completely re-engineered the lending pipeline. Say goodbye to piles of paperwork, long bank queues, and tedious waiting periods.
            </p>
          </motion.div>
        </div>
      </section>

      {/* 2. Interactive Steps & Graphic Split */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            
            {/* Timeline Column */}
            <div className="lg:col-span-7">
              <div className="space-y-4 text-left mb-12">
                <span className="text-xs uppercase font-extrabold tracking-widest text-primary">
                  Step-by-step Process
                </span>
                <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-charcoal">
                  Our Four-Step Digital Pipeline
                </h2>
              </div>

              {/* Steps Layout */}
              <motion.div
                variants={containerVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-100px" }}
                className="relative border-l border-zinc-200 pl-6 md:pl-8 space-y-12 ml-4 text-left"
              >
                {steps.map((step) => (
                  <motion.div
                    key={step.stepNumber}
                    variants={itemVariants}
                    className="relative"
                  >
                    {/* Circle Indicator */}
                    <div className="absolute -left-[45px] md:-left-[53px] top-1.5 w-9 h-9 md:w-11 md:h-11 rounded-full bg-white border-2 border-primary flex items-center justify-center shadow-md font-bold text-primary text-xs sm:text-sm">
                      {step.stepNumber}
                    </div>

                    {/* Step Content */}
                    <div className="bg-zinc-50 border border-zinc-200/60 rounded-3xl p-6 md:p-8 hover:shadow-lg hover:border-primary/20 transition-premium space-y-3">
                      <div className="flex items-center gap-3">
                        <div className="p-2.5 bg-mint/55 rounded-xl flex items-center justify-center">
                          {step.icon}
                        </div>
                        <h3 className="text-base sm:text-lg font-extrabold text-charcoal">
                          {step.title}
                        </h3>
                      </div>
                      <p className="text-zinc-500 text-xs sm:text-sm leading-relaxed font-medium">
                        {step.description}
                      </p>
                    </div>
                  </motion.div>
                ))}
              </motion.div>
            </div>

            {/* Graphic Column */}
            <div className="lg:col-span-5 flex flex-col items-center justify-center space-y-8">
              <div className="relative w-full max-w-md lg:max-w-none aspect-[4/3] rounded-3xl overflow-hidden shadow-lg border border-zinc-100">
                <img
                  src="/assets/static/media/howItImage.2536f545d70d72658280.jpg"
                  alt="How Grownet Works Illustration"
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Mini trust credential */}
              <div className="bg-zinc-50 border border-zinc-200/60 rounded-3xl p-6 w-full max-w-md text-left flex gap-4">
                <ShieldCheck className="w-10 h-10 text-primary flex-shrink-0" />
                <div className="space-y-1">
                  <h4 className="text-sm font-extrabold text-charcoal">RBI Registered NBFC</h4>
                  <p className="text-zinc-500 text-xs leading-relaxed font-semibold">
                    Absolute transparency in rates and fees. Full regulatory compliance safeguards your privacy.
                  </p>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 3. bottom Help CTA block */}
      <section className="py-20 bg-zinc-50 border-t border-zinc-150">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
          <h2 className="font-display text-3xl font-black text-charcoal">
            Ready to Begin Your Financial Journey?
          </h2>
          <p className="text-zinc-500 text-sm sm:text-base leading-relaxed max-w-2xl mx-auto">
            Calculate your monthly repayment plans, check your credit limit, and let's turn your life aspirations into simple realities.
          </p>
          <div className="pt-2 flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/financial-tools/compound-interest-calculator"
              className="inline-flex items-center justify-center px-7 py-3.5 text-sm font-bold text-white bg-primary hover:bg-primary-hover rounded-xl shadow-lg transition-premium"
            >
              Interest Calculator
            </Link>
            <a
              href="https://los.grownetfinance.com/customer-login"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center px-7 py-3.5 text-sm font-bold text-charcoal bg-white border border-zinc-200 hover:bg-zinc-50 rounded-xl transition-premium"
            >
              Apply Online Now
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
