"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { FileText, Shield, CheckCircle, Scale, CreditCard, Landmark, HelpCircle, ArrowRight, MapPin, Phone, Mail } from "lucide-react";
import Link from "next/link";

interface Section {
  id: string;
  title: string;
  icon: any;
  content: React.ReactNode;
}

export default function TermsAndCondition() {
  const [activeSection, setActiveSection] = useState("intro");

  const sections: Section[] = [
    {
      id: "intro",
      title: "1. Introduction",
      icon: FileText,
      content: (
        <div className="space-y-4">
          <p>
            These terms and conditions govern the use of the products, services, content, tools,
            information, and functions offered by <strong>Grownet Finance Pvt Ltd</strong>, an RBI
            approved Non-Banking Financial Company (NBFC) registered in Pune, Maharashtra. We provide
            tailored credit lines, loans, and other financial solutions to individuals and businesses
            across India.
          </p>
          <p>
            By using our website, applying for any of our products/services, or otherwise
            interacting with us, you agree to be bound by these terms and conditions. Please read
            them carefully before proceeding with any financial application.
          </p>
        </div>
      ),
    },
    {
      id: "loans",
      title: "2. Loan Products",
      icon: Landmark,
      content: (
        <div className="space-y-4">
          <p>
            The interest rates, processing fees, credit limits, eligibility criteria, and other specific terms
            applicable to our various loan products (such as Travel Loans, Healthcare Loans, Education Loans,
            Loans Against Mutual Funds, and Personal Loans) are detailed separately on their respective product pages.
            By applying for a loan facility, you explicitly agree to those product-specific terms.
          </p>
          <p>
            Minimum eligibility criteria regarding applicant age, income, employment stability, credit score, and collateral
            adequacy will apply for each loan product. Meeting the minimum eligibility requirements does not guarantee
            loan sanction or approval. Final loan sanction, interest rates, and loan terms are at the sole discretion
            of Grownet Finance based on internal underwriting guidelines and risk profiles.
          </p>
          <p>
            Repayment tenures for our loan facilities vary from 15 days to 10 years depending on the selected product. Details of
            the repayment frequency, EMI structure, and auto-debit (NACH) mandates will be officially communicated in the
            sanction letter and loan agreement. Timely repayment as per the agreed terms is the strict legal obligation of the borrower.
          </p>
        </div>
      ),
    },
    {
      id: "fees",
      title: "3. Charges & Fees",
      icon: CreditCard,
      content: (
        <div className="space-y-4">
          <p>
            Processing fees, documentation charges, stamp duties, and other applicable transaction costs as detailed in the
            relevant product section will be charged during the loan disbursal process. Taxes (including GST) as applicable
            will be charged additionally on all fees and administrative charges.
          </p>
          <p>
            Any default or delay in repayment as per the agreed schedule will attract additional overdue interest, penal charges,
            and administrative bounce charges as per Grownet Finance policies. Delayed payment charges may range from 2% to 10%
            per month on the overdue principal amount, compounded as per the signed loan covenants.
          </p>
        </div>
      ),
    },
    {
      id: "credit",
      title: "4. Credit Reporting",
      icon: Shield,
      content: (
        <div className="space-y-4">
          <p>
            As a regulated financial institution, Grownet Finance is legally mandated to report borrowers' credit files, loan accounts, and repayment behavior (including defaults or delays) to all authorized Credit Information Companies (CICs/Credit Bureaus) in India (such as CIBIL, Equifax, Experian, and CRIF High Mark) on a monthly basis.
          </p>
          <p>
            This reported information is accessible by other banks, NBFCs, and financial entities to evaluate creditworthiness.
            Non-payment, defaults, or delayed payment of dues will adversely impact the borrower's credit score, credit profile,
            and future borrowing capacity.
          </p>
        </div>
      ),
    },
    {
      id: "security",
      title: "5. Security & Collateral",
      icon: Scale,
      content: (
        <div className="space-y-4">
          <p>
            Depending on the loan product availed (such as Loan Against Mutual Funds), suitable collateral security of adequate value
            and margin requirements must be pledged in favor of Grownet Finance. Collateral security may be in the form of equity
            mutual fund units, debt instruments, fixed deposits, or property liens.
          </p>
          <p>
            In the event of a margin shortfall, market devaluation, or default, Grownet Finance reserves the absolute right to
            liquidate the pledged assets to recover outstanding dues in accordance with the signed pledge agreements.
          </p>
        </div>
      ),
    },
    {
      id: "law",
      title: "6. Governing Law",
      icon: Scale,
      content: (
        <div className="space-y-4">
          <p>
            These terms and conditions and the use of products, credit lines, and financial services of Grownet Finance shall be
            governed by and construed in accordance with the laws of India.
          </p>
          <p>
            The courts of Pune, Maharashtra shall have exclusive jurisdiction over any disputes, claims, or legal proceedings
            arising out of or in connection with these terms.
          </p>
        </div>
      ),
    },
    {
      id: "changes",
      title: "7. Modifications",
      icon: CheckCircle,
      content: (
        <div className="space-y-4">
          <p>
            Grownet Finance reserves the right to modify, amend, or change these terms and conditions, interest policies, and pricing charts
            at any time without prior individual notice. Any changed terms and conditions will be promptly updated on our website.
          </p>
          <p>
            Your continued use of Grownet Finance products, website, and services after changes are published implies your absolute
            acceptance of the revised terms and conditions.
          </p>
        </div>
      ),
    },
    {
      id: "contact",
      title: "8. Support Contact",
      icon: HelpCircle,
      content: (
        <div className="space-y-4">
          <p>
            Reach out to our customer service desk at{" "}
            <a href="mailto:customercare@grownetfinance.com" className="text-primary font-bold hover:underline">
              customercare@grownetfinance.com
            </a>{" "}
            for any queries, clarifications, or grievances. Our support team is committed to addressing and resolving your
            enquiries as soon as possible.
          </p>
        </div>
      ),
    },
  ];

  return (
    <div className="flex-1 bg-white text-charcoal">
      {/* 1. Page Header Banner */}
      <section className="relative w-full h-[300px] sm:h-[400px] overflow-hidden flex items-center bg-black">
        <div className="absolute inset-0 z-0">
          <img
            src="/assets/static/media/terms.f45ca3471af9dcf3bc2a.jpg"
            alt="Terms and Conditions Banner"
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
              Regulatory Covenants
            </span>
            <h1 className="font-display text-4xl sm:text-5xl font-black text-white leading-none">
              Terms &amp; Conditions
            </h1>
            <div className="flex items-center space-x-2 text-zinc-300 font-semibold text-xs sm:text-sm">
              <Link href="/" className="hover:text-primary transition-colors">
                Home
              </Link>
              <span>&gt;</span>
              <span className="text-white">Terms &amp; Conditions</span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 2. Main Content Layout */}
      <section className="py-20 bg-zinc-50 border-b border-zinc-150">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            {/* Sidebar Navigation */}
            <div className="lg:col-span-4 sticky top-28 bg-white border border-zinc-200 rounded-3xl p-6 shadow-sm space-y-4 text-left">
              <h3 className="text-xs uppercase font-extrabold tracking-wider text-zinc-400 px-3">
                Table of Contents
              </h3>
              <nav className="space-y-1">
                {sections.map((sec) => (
                  <button
                    key={sec.id}
                    onClick={() => {
                      setActiveSection(sec.id);
                      document.getElementById(sec.id)?.scrollIntoView({ behavior: "smooth", block: "center" });
                    }}
                    className={`w-full flex items-center justify-between px-3 py-3 rounded-xl text-xs sm:text-sm font-semibold transition-premium ${
                      activeSection === sec.id
                        ? "bg-primary/10 text-primary"
                        : "text-zinc-600 hover:bg-zinc-100"
                    }`}
                  >
                    <span>{sec.title}</span>
                    <ArrowRight className={`w-4 h-4 transition-transform duration-300 ${
                      activeSection === sec.id ? "translate-x-1" : "opacity-0"
                    }`} />
                  </button>
                ))}
              </nav>
            </div>

            {/* Articles Document */}
            <div className="lg:col-span-8 bg-white border border-zinc-200 rounded-3xl p-6 sm:p-10 shadow-sm space-y-12 text-left">
              {sections.map((sec) => {
                const Icon = sec.icon;
                return (
                  <div
                    key={sec.id}
                    id={sec.id}
                    className="space-y-4 scroll-mt-24 border-b border-zinc-100 last:border-0 pb-10 last:pb-0"
                  >
                    <div className="flex items-center space-x-3 text-primary">
                      <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
                        <Icon className="w-5 h-5" />
                      </div>
                      <h2 className="font-display text-xl sm:text-2xl font-extrabold text-charcoal">
                        {sec.title}
                      </h2>
                    </div>
                    <div className="text-zinc-600 text-xs sm:text-sm leading-relaxed pl-13">
                      {sec.content}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 3. Registered Support Cards Bottom */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-zinc-50 border border-zinc-200 rounded-3xl p-8 text-center space-y-4">
              <div className="w-12 h-12 bg-primary/10 text-primary flex items-center justify-center rounded-2xl mx-auto">
                <MapPin className="w-6 h-6" />
              </div>
              <h4 className="text-base font-extrabold text-charcoal">Registered Office</h4>
              <p className="text-xs text-zinc-500 leading-relaxed font-semibold">
                FL.No.P1 -004, Pentagon, Magarpatta City, Pune, MH, India, 411028
              </p>
            </div>
            <div className="bg-zinc-50 border border-zinc-200 rounded-3xl p-8 text-center space-y-4">
              <div className="w-12 h-12 bg-primary/10 text-primary flex items-center justify-center rounded-2xl mx-auto">
                <Phone className="w-6 h-6" />
              </div>
              <h4 className="text-base font-extrabold text-charcoal">Call Us At</h4>
              <a href="tel:+918484969919" className="text-base font-extrabold text-primary hover:text-primary-hover block">
                +91 8484969919
              </a>
            </div>
            <div className="bg-zinc-50 border border-zinc-200 rounded-3xl p-8 text-center space-y-4">
              <div className="w-12 h-12 bg-primary/10 text-primary flex items-center justify-center rounded-2xl mx-auto">
                <Mail className="w-6 h-6" />
              </div>
              <h4 className="text-base font-extrabold text-charcoal">Email Support</h4>
              <a href="mailto:customercare@grownetfinance.com" className="text-base font-extrabold text-primary hover:text-primary-hover block">
                customercare@grownetfinance.com
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
