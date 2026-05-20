"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  HelpCircle,
  Search,
  BookOpen,
  MessageSquare,
  FileText,
  Clock,
  ThumbsUp,
  ShieldCheck,
  Globe,
  TrendingUp,
  MapPin,
  Phone,
  Mail,
  ChevronDown,
} from "lucide-react";
import Link from "next/link";

interface FAQItem {
  title: string;
  icon: any;
  content: string;
}

const faqList: FAQItem[] = [
  {
    title: "Dedicated Support Channels",
    icon: MessageSquare,
    content:
      "Our Company offers multiple channels for customers to reach out for support, including phone, email, and a dynamic live chat channel coming soon. These touchpoints are actively staffed to ensure you can resolve queries related to interest calculations, payment cycles, or credit limits quickly.",
  },
  {
    title: "Comprehensive Knowledge Base",
    icon: BookOpen,
    content:
      "We maintain a structured knowledge base containing articles, detailed FAQs, and guides covering various aspects of our loan offerings, credit scoring policies, step-by-step application walkthroughs, interest rate parameters, and flexible repayment frameworks.",
  },
  {
    title: "Robust Request Tracking System",
    icon: FileText,
    content:
      "Grownet Finance uses a modern ticketing and workflow system to organize and monitor customer inquiries and grievances. Every support request is logged with a unique ID and mapped to a dedicated customer support manager for efficient resolution.",
  },
  {
    title: "Service Level Agreements (SLAs)",
    icon: Clock,
    content:
      "We comply with structured customer redressal policies as laid down by the Reserve Bank of India for NBFCs. Our SLA defines clear turnaround timelines for general queries, transaction statements, interest certificates, and high-priority customer complaints.",
  },
  {
    title: "Grievance Redressal Escalation",
    icon: TrendingUp,
    content:
      "If a customer request remains unresolved within the standard timeframe, we offer a multi-tier board-approved escalation protocol. Details of our Grievance Redressal Officer, Nodal Officer, and regulatory Ombudsman are detailed in our Grievance Policy on the website.",
  },
  {
    title: "Data Security and Compliance",
    icon: ShieldCheck,
    content:
      "Your personal financial data is handled with maximum care and absolute regulatory compliance. We implement state-of-the-art encryption algorithms and adhere strictly to India's DPDP Act, safeguarding customer information against unauthorized access.",
  },
  {
    title: "Multilingual Support Capabilities",
    icon: Globe,
    content:
      "To accommodate a diverse group of borrowers across states, our support lines offer multilingual communication. You can speak with our experts in English, Hindi, and Marathi, and we will continue adding more regional dialects as our network expands.",
  },
  {
    title: "Continuous Feedback Mechanism",
    icon: ThumbsUp,
    content:
      "Your feedback drives our continuous process improvements. We systematically review customer ratings of our support agents and loan processing speeds to refine our UI, underwriting logic, and client-facing response times.",
  },
];

export default function HelpCenter() {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState<number | null>(0);

  const filteredFaqs = faqList.filter(
    (faq) =>
      faq.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      faq.content.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="flex-1 bg-white text-charcoal">
      {/* 1. Page Header Banner */}
      <section className="relative w-full h-[300px] sm:h-[400px] overflow-hidden flex items-center bg-black">
        <div className="absolute inset-0 z-0">
          <img
            src="/assets/static/media/Helpcenter.7819a798d7e4d105420b.jpg"
            alt="Help Center Banner"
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
              Customer Support
            </span>
            <h1 className="font-display text-4xl sm:text-5xl font-black text-white leading-none">
              Help Center
            </h1>
            <div className="flex items-center space-x-2 text-zinc-300 font-semibold text-xs sm:text-sm">
              <Link href="/" className="hover:text-primary transition-colors">
                Home
              </Link>
              <span>&gt;</span>
              <span className="text-white">Help Center</span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 2. Core Intro with Live Search */}
      <section className="py-16 bg-white border-b border-zinc-150">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-8">
          <div className="space-y-3">
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-charcoal">
              Grownet Finance - Help Center
            </h2>
            <p className="text-zinc-500 text-sm sm:text-base leading-relaxed">
              We are a fully regulated Non-Banking Financial Company (NBFC) in India. Our Help Center is designed to resolve borrower queries quickly, offering absolute policy transparency and highly efficient support pipelines.
            </p>
          </div>

          {/* Search Box */}
          <div className="relative max-w-xl mx-auto">
            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-zinc-400">
              <Search className="w-5 h-5" />
            </div>
            <input
              type="text"
              placeholder="Search help topics, FAQs, and policies..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-12 pr-4 py-4 bg-zinc-50 border border-zinc-200 focus:bg-white rounded-2xl focus:outline-none focus:ring-4 focus:ring-primary/10 focus:border-primary transition-all text-sm shadow-sm"
            />
          </div>
        </div>
      </section>

      {/* 3. Accordion Policy List */}
      <section className="py-20 bg-zinc-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-4">
            {filteredFaqs.length > 0 ? (
              filteredFaqs.map((faq, index) => {
                const IconComponent = faq.icon;
                const isOpen = activeIndex === index;

                return (
                  <div
                    key={faq.title}
                    className="bg-white border border-zinc-200 rounded-2xl overflow-hidden shadow-sm transition-all duration-300"
                  >
                    <button
                      onClick={() => setActiveIndex(isOpen ? null : index)}
                      className="w-full px-6 py-5 flex items-center justify-between text-left focus:outline-none"
                    >
                      <div className="flex items-center space-x-4">
                        <div className="w-10 h-10 rounded-xl bg-primary/10 text-primary flex items-center justify-center flex-shrink-0">
                          <IconComponent className="w-5 h-5" />
                        </div>
                        <h4 className="text-sm sm:text-base font-extrabold text-charcoal">
                          {faq.title}
                        </h4>
                      </div>
                      <ChevronDown
                        className={`w-5 h-5 text-zinc-400 transition-transform duration-300 ${
                          isOpen ? "transform rotate-180" : ""
                        }`}
                      />
                    </button>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.25, ease: "easeInOut" }}
                        >
                          <div className="px-6 pb-6 pt-1 border-t border-zinc-100 text-zinc-500 text-xs sm:text-sm leading-relaxed text-left pl-20">
                            {faq.content}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })
            ) : (
              <div className="text-center py-12 bg-white rounded-2xl border border-zinc-200">
                <HelpCircle className="w-12 h-12 text-zinc-300 mx-auto mb-3" />
                <p className="text-zinc-500 font-bold text-sm">No match found for your search query.</p>
                <button
                  onClick={() => setSearchQuery("")}
                  className="mt-2 text-xs font-semibold text-primary hover:underline"
                >
                  Clear search filters
                </button>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* 4. Help Contact Row */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
            <h2 className="font-display text-3xl font-black text-charcoal">
              We Are Here To Help You!
            </h2>
            <p className="text-zinc-500 text-sm sm:text-base">
              Your Financial Partner, Every Step of the Way! Reach out via the following channels for swift support.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Registered Office */}
            <div className="bg-zinc-50 border border-zinc-200 hover:border-primary/20 rounded-3xl p-8 text-center space-y-4 hover:shadow-lg transition-premium flex flex-col justify-between">
              <div className="w-16 h-16 rounded-2xl bg-white border border-zinc-150 flex items-center justify-center mx-auto shadow-sm text-primary">
                <MapPin className="w-8 h-8" />
              </div>
              <div className="space-y-2">
                <h4 className="text-base font-extrabold text-charcoal">Registered Office</h4>
                <p className="text-xs text-zinc-500 leading-relaxed font-semibold">
                  FL.No.P1 -004, Pentagon, Magarpatta City, Pune, MH, India, 411028
                </p>
              </div>
              <span className="text-xs font-bold text-zinc-400 uppercase tracking-widest pt-2">
                Pune, India
              </span>
            </div>

            {/* Phone */}
            <div className="bg-zinc-50 border border-zinc-200 hover:border-primary/20 rounded-3xl p-8 text-center space-y-4 hover:shadow-lg transition-premium flex flex-col justify-between">
              <div className="w-16 h-16 rounded-2xl bg-white border border-zinc-150 flex items-center justify-center mx-auto shadow-sm text-primary">
                <Phone className="w-8 h-8" />
              </div>
              <div className="space-y-2">
                <h4 className="text-base font-extrabold text-charcoal">Call Us At</h4>
                <a
                  href="tel:+918484969919"
                  className="text-base font-extrabold text-primary hover:text-primary-hover block"
                >
                  +91 8484969919
                </a>
              </div>
              <span className="text-xs font-bold text-zinc-400 uppercase tracking-widest pt-2">
                Mon - Sat: 9 AM - 6 PM
              </span>
            </div>

            {/* Email */}
            <div className="bg-zinc-50 border border-zinc-200 hover:border-primary/20 rounded-3xl p-8 text-center space-y-4 hover:shadow-lg transition-premium flex flex-col justify-between">
              <div className="w-16 h-16 rounded-2xl bg-white border border-zinc-150 flex items-center justify-center mx-auto shadow-sm text-primary">
                <Mail className="w-8 h-8" />
              </div>
              <div className="space-y-2">
                <h4 className="text-base font-extrabold text-charcoal">Email Address</h4>
                <a
                  href="mailto:customercare@grownetfinance.com"
                  className="text-base font-extrabold text-primary hover:text-primary-hover block"
                >
                  customercare@grownetfinance.com
                </a>
              </div>
              <span className="text-xs font-bold text-zinc-400 uppercase tracking-widest pt-2">
                24/7 Digital Support
              </span>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
