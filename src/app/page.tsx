"use client";

import React from "react";
import { motion, type Variants } from "framer-motion";
import {
  ArrowRight, CheckCircle2, ShieldCheck,
  Mail, PhoneCall, Map,
  Users, TrendingUp, Star, Clock,
  Calculator,
} from "lucide-react";
import HeroSlider from "@/components/HeroSlider";
import TestimonialsCarousel from "@/components/TestimonialsCarousel";
import PricingTable from "@/components/PricingTable";
import FAQAccordion, { GENERAL_FAQS } from "@/components/FAQAccordion";
import Link from "next/link";

/* ─────────────────────────────── Data ──────────────────────────────── */
interface Product {
  title: string;
  description: string;
  icon: string;
  href: string;
  isExternalIcon?: boolean;
}

interface Spotlight {
  title: string;
  description: string;
  image: string;
  bullets: string[];
  href: string;
  reverse: boolean;
}

const products: Product[] = [
  {
    title: "Travel Loan",
    description: "Turn your travel dreams into reality with our quick, efficient and economical travel loan with flexible tenures. Disbursement to the travel partner directly.",
    icon: "/assets/static/media/flight.d39748e71501f5ec5fa0dd30600a1a6c.svg",
    href: "/services/travel-loan",
  },
  {
    title: "Healthcare Loan",
    description: "Avail financial support for any medical emergencies and treatments with our fast & efficient digital process. Disbursement shall be done to the hospital directly.",
    icon: "/assets/external/cdn-icons-png_freepik_com/512/2300/2300414.png",
    href: "/services/healthcare-loan",
    isExternalIcon: true,
  },
  {
    title: "Education Loan",
    description: "Quick, paper-light digital process from application to disbursement to the approved university / college directly with ethical, transparent pricing.",
    icon: "/assets/static/media/education.70cbb215eb0a5cf094aba9cc90c06e29.svg",
    href: "/services/education-loan",
  },
  {
    title: "Loan Against Mutual Funds",
    description: "Get instant liquidity by pledging your mutual funds. Enjoy most competitive interest rates with no documentation and instant disbursal with a completely digital process.",
    icon: "/assets/external/cdn-icons-png_freepik_com/512/3133/3133430.png",
    href: "/services/loan-against-mutual-funds",
    isExternalIcon: true,
  },
  {
    title: "Personal Loan",
    description: "Access quick funds for any personal requirement with our seamless, hassle-free personal loans. Instant approvals and flexible repayment options.",
    icon: "/assets/static/media/salary.c1db97752d2a4a91aad81dda13c1f892.svg",
    href: "/services/personal-loan",
  },
];

const spotlights: Spotlight[] = [
  {
    title: "Travel Loan",
    description: "Turn your travel dreams into reality with our quick, efficient and economical travel loan. Choose your own travel partner or agency. Disbursement is sent directly to the travel partner.",
    image: "/assets/static/media/travel_service_new.17363066c46e22be145e.png",
    bullets: [
      "Quick & Easy Application Process",
      "Immediate Digital Approval",
      "Competitive Interest Rates",
      "Flexible Repayment Tenures",
      "Fully Transparent Terms & Conditions",
      "No Secret Fees or Hidden Charges",
    ],
    href: "/services/travel-loan",
    reverse: false,
  },
  {
    title: "Education Loan",
    description: "Quick, paper-light digital process from application to disbursement to the approved university or college directly, with ethical and completely transparent pricing.",
    image: "/assets/static/media/education_service_new.925cf6d3a0a8403d74eb.png",
    bullets: [
      "Extremely Affordable Financing",
      "Flexible Repayment Plans Post Graduation",
      "Swift Approval and Direct-to-College Disbursal",
      "Lowest Dynamic Student Interest Rates",
      "Course & Accommodation Specific Financing",
      "Generous Moratorium Period Options",
    ],
    href: "/services/education-loan",
    reverse: true,
  },
  {
    title: "Healthcare Loan",
    description: "Avail comprehensive financial support for any medical emergencies, elective surgeries, and treatments with our fast, efficient digital process.",
    image: "/assets/static/media/healthcare_service_new.1e9a2c3ded2bfcb7be98.png",
    bullets: [
      "Instant Emergency Funding Blocks",
      "Covers Most Major Surgeries & Procedures",
      "Zero Hidden Cost Charges",
      "Comprehensive Family Medical Coverage",
      "Most Competitive Medical Interest Rates",
      "Custom Flexible Repayment Tenures",
    ],
    href: "/services/healthcare-loan",
    reverse: false,
  },
  {
    title: "Loan Against Mutual Funds",
    description: "Get instant liquidity without selling your mutual fund investments. Retain full fund ownership, compounding interest, and dividends.",
    image: "/assets/static/media/lamf_service_new.78409c86f08262f1bd82.png",
    bullets: [
      "Instant Overdraft Limits from ₹25k to ₹20 Lakhs",
      "100% Fully Online & Paperless Process",
      "High-Fidelity Bank Grade Security Encryption",
      "Retain 100% Ownership & Dividend Compounding",
      "Extremely Low Interest Rates vs Personal Loans",
      "Zero Pre-payment or Foreclosure Charges",
    ],
    href: "/services/loan-against-mutual-funds",
    reverse: true,
  },
  {
    title: "Personal Loan",
    description: "Access quick funds for any personal milestone, wedding, renovation, or debt consolidation with rapid approvals and flexible tenures.",
    image: "/assets/static/media/personal_service_new.144f6ef6ff1e90dfaa11.png",
    bullets: [
      "Seamless 100% Online Mobile Application",
      "Super-fast Credit Scoring & Approval",
      "Zero Collateral or Guarantees Required",
      "Fully Clear & Transparent Charge Matrices",
      "Highly Flexible & Manageable Repayment Terms",
      "Highly Competitive Interest Rates",
    ],
    href: "/services/personal-loan",
    reverse: false,
  },
];

/* ─────────────────────────────── Animations ─────────────────────────── */
const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.09 } },
};

const cardVariants: Variants = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0, transition: { type: "spring", damping: 20 } },
};

/* ─────────────────────────────── Stats ─────────────────────────────── */
const stats = [
  { icon: <Users className="w-5 h-5" />, value: "10,000+", label: "Loans Disbursed" },
  { icon: <TrendingUp className="w-5 h-5" />, value: "₹150 Cr+", label: "Total Disbursed" },
  { icon: <Star className="w-5 h-5" />, value: "4.8★", label: "Customer Rating" },
  { icon: <Clock className="w-5 h-5" />, value: "< 24 Hrs", label: "Avg. Approval Time" },
];

/* ─────────────────────────────── Page ───────────────────────────────── */
export default function Home() {
  return (
    <div className="flex-1 bg-white">

      {/* 1. Hero with Eligibility Checker */}
      <HeroSlider />

      {/* 2. Social Proof / Stats Strip */}
      <section className="bg-white border-b border-zinc-100 py-6" aria-label="Company statistics">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-0 lg:divide-x divide-zinc-100"
          >
            {stats.map((stat) => (
              <motion.div
                key={stat.label}
                variants={cardVariants}
                className="flex flex-col items-center text-center px-4 py-2"
              >
                <span className="text-primary mb-2">{stat.icon}</span>
                <p className="text-2xl font-black text-charcoal">{stat.value}</p>
                <p className="text-xs text-zinc-500 font-semibold mt-0.5">{stat.label}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* 3. Products Section Grid */}
      <section className="py-20 bg-zinc-50 border-b border-zinc-100" aria-labelledby="offerings-heading">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl text-left mb-12 space-y-4">
            <span className="text-xs uppercase font-extrabold tracking-widest text-primary px-3 py-1 bg-primary/10 rounded-full">
              Tailored Credit Products
            </span>
            <h2 id="offerings-heading" className="font-display text-3xl sm:text-4xl font-extrabold text-charcoal">
              Our Financial Offerings
            </h2>
            <p className="text-zinc-600 text-base leading-relaxed">
              Fully digital loan options with fast TAT, competitive interest rates, and flexible repayment terms. Backed by RBI-licensed NBFC compliance.
            </p>
          </div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8"
          >
            {products.map((item) => (
              <motion.div
                key={item.title}
                variants={cardVariants}
                className="group relative bg-white border border-zinc-200/60 rounded-3xl p-7 shadow-sm hover:shadow-xl hover:border-primary/20 transition-premium flex flex-col justify-between"
              >
                <div>
                  <div className="w-14 h-14 rounded-2xl bg-mint/50 flex items-center justify-center mb-6 group-hover:scale-110 transition-premium">
                    <img
                      src={item.icon}
                      alt={item.title}
                      className={`w-7 h-7 object-contain ${item.isExternalIcon ? "filter brightness-90" : ""}`}
                      loading="lazy"
                    />
                  </div>
                  <h3 className="text-lg font-bold text-charcoal mb-3 group-hover:text-primary transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-zinc-500 text-xs sm:text-sm leading-relaxed mb-6">
                    {item.description}
                  </p>
                </div>
                <Link
                  href={item.href}
                  className="inline-flex items-center gap-1 text-xs font-bold text-primary group-hover:text-secondary group-hover:translate-x-1.5 transition-premium no-min-touch"
                >
                  Learn More <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </motion.div>
            ))}
          </motion.div>

          {/* Apply CTA below grid */}
          <div className="text-center mt-12">
            <Link
              href="/apply"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-xl bg-primary hover:bg-primary-hover text-white font-bold text-sm shadow-lg hover:shadow-primary/25 transition-premium active:scale-95"
            >
              Start Your Application <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* 4. Alternating Feature Spotlights */}
      <section className="py-20 divide-y divide-zinc-100" aria-label="Loan product details">
        {spotlights.map((item) => (
          <div key={item.title} className="py-20 first:pt-0 last:pb-0">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className={`grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 items-center`}>
                <div className={`lg:col-span-6 flex justify-center ${item.reverse ? "lg:order-last" : ""}`}>
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true, margin: "-150px" }}
                    transition={{ duration: 0.5 }}
                    className="relative w-full max-w-md lg:max-w-none aspect-[4/3] rounded-3xl overflow-hidden shadow-lg border border-zinc-100"
                  >
                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-full h-full object-cover transform hover:scale-105 transition-premium"
                      loading="lazy"
                    />
                  </motion.div>
                </div>

                <div className="lg:col-span-6 space-y-6">
                  <span className="text-[10px] font-extrabold uppercase tracking-widest text-primary px-2.5 py-1 bg-primary/10 rounded-full no-min-touch">
                    Spotlight Product
                  </span>
                  <h3 className="font-display text-2xl sm:text-3xl font-black text-charcoal tracking-tight">
                    {item.title}
                  </h3>
                  <p className="text-zinc-600 text-sm sm:text-base leading-relaxed">
                    {item.description}
                  </p>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-zinc-600 text-xs sm:text-sm font-semibold pt-2">
                    {item.bullets.map((bullet) => (
                      <li key={bullet} className="flex items-start gap-2">
                        <CheckCircle2 className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="pt-4">
                    <Link
                      href="/apply"
                      className="inline-flex items-center justify-center px-6 py-3 text-sm font-bold text-white bg-primary hover:bg-primary-hover rounded-xl shadow-md transition-premium"
                    >
                      Apply Now — Check Eligibility
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </section>

      {/* 5. Transparent Pricing Section */}
      <section className="py-20 bg-zinc-50 border-y border-zinc-100" aria-labelledby="pricing-heading">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12 space-y-4">
            <span className="text-xs uppercase font-extrabold tracking-widest text-primary px-3 py-1 bg-primary/10 rounded-full">
              Transparent Pricing
            </span>
            <h2 id="pricing-heading" className="font-display text-3xl sm:text-4xl font-extrabold text-charcoal">
              See Exactly What You Pay
            </h2>
            <p className="text-zinc-500 text-sm leading-relaxed">
              No hidden fees, no surprises. We disclose every charge before you sign. Compare us against banks and other lenders.
            </p>
          </div>
          <PricingTable />
          <div className="text-center mt-10">
            <Link
              href="/financial-tools/emi-calculator"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl border border-zinc-200 bg-white text-sm font-semibold text-charcoal hover:border-primary/30 hover:text-primary transition-premium shadow-sm"
            >
              <Calculator className="w-4 h-4" /> Calculate Your Exact EMI
            </Link>
          </div>
        </div>
      </section>

      {/* 6. Testimonials Section */}
      <section className="py-20 bg-white" aria-labelledby="testimonials-heading">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12 space-y-4">
            <span className="text-xs uppercase font-extrabold tracking-widest text-primary px-3 py-1 bg-primary/10 rounded-full">
              Customer Stories
            </span>
            <h2 id="testimonials-heading" className="font-display text-3xl sm:text-4xl font-extrabold text-charcoal">
              Real People, Real Impact
            </h2>
            <p className="text-zinc-500 text-sm leading-relaxed">
              Thousands of customers across India have trusted Grownet Finance to meet their goals. Here's what they say.
            </p>
          </div>
          <TestimonialsCarousel />
        </div>
      </section>

      {/* 7. FAQ Section */}
      <section className="py-20 bg-zinc-50 border-y border-zinc-100" aria-labelledby="faq-heading">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 space-y-4">
            <span className="text-xs uppercase font-extrabold tracking-widest text-primary px-3 py-1 bg-primary/10 rounded-full">
              Frequently Asked
            </span>
            <h2 id="faq-heading" className="font-display text-3xl sm:text-4xl font-extrabold text-charcoal">
              Common Questions Answered
            </h2>
            <p className="text-zinc-500 text-sm">
              Everything you need to know about borrowing with Grownet Finance.
            </p>
          </div>
          <FAQAccordion items={GENERAL_FAQS} />
          <div className="text-center mt-10">
            <Link
              href="/help-center"
              className="inline-flex items-center gap-1 text-sm font-bold text-primary hover:text-primary-hover transition-colors no-min-touch"
            >
              Visit Help Center <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* 8. Credentials & Contact Section */}
      <section className="py-20 bg-zinc-950 text-white relative overflow-hidden" aria-labelledby="credentials-heading">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_left,rgba(0,155,53,0.1),transparent_60%)] pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
            <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center mx-auto mb-2 text-primary">
              <ShieldCheck className="w-7 h-7" />
            </div>
            <h2 id="credentials-heading" className="font-display text-3xl font-black tracking-tight">
              Regulated NBFC Direct Credit Partner
            </h2>
            <p className="text-zinc-400 text-sm leading-relaxed">
              We operate under absolute transparency and full compliance with RBI guidelines. Secured processes that safeguard your credentials and funds at every step.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-left">
            <div className="bg-zinc-900 border border-zinc-800 rounded-3xl p-8 space-y-5">
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center text-primary">
                <Map className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-white mb-2">Registered Office</h3>
                <p className="text-zinc-400 text-xs sm:text-sm leading-relaxed font-medium">
                  FL.No.P1-004, Pentagon, Magarpatta City, Pune, MH, India — 411028
                </p>
              </div>
            </div>

            <div className="bg-zinc-900 border border-zinc-800 rounded-3xl p-8 space-y-5">
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center text-primary">
                <PhoneCall className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-white mb-2">Call Us At</h3>
                <a href="tel:+918484969919" className="text-zinc-400 hover:text-white text-base font-bold transition-premium block">
                  +91 8484969919
                </a>
                <span className="text-[10px] text-zinc-500 font-semibold block mt-1">Available 9:00 AM – 6:00 PM</span>
              </div>
            </div>

            <div className="bg-zinc-900 border border-zinc-800 rounded-3xl p-8 space-y-5">
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center text-primary">
                <Mail className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-white mb-2">Direct Email</h3>
                <a href="mailto:customercare@grownetfinance.com" className="text-zinc-400 hover:text-white text-sm sm:text-base font-bold transition-premium block underline decoration-zinc-700">
                  customercare@grownetfinance.com
                </a>
                <span className="text-[10px] text-zinc-500 font-semibold block mt-1">Support SLA under 24 hours</span>
              </div>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}
