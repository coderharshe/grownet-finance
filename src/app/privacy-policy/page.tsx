"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { FileText, Shield, CheckCircle, Scale, Database, UserCheck, EyeOff, HelpCircle, ArrowRight, MapPin, Phone, Mail } from "lucide-react";
import Link from "next/link";

interface Section {
  id: string;
  title: string;
  icon: any;
  content: React.ReactNode;
}

export default function PrivacyPolicy() {
  const [activeSection, setActiveSection] = useState("intro");

  const sections: Section[] = [
    {
      id: "intro",
      title: "1. Privacy Commitment",
      icon: FileText,
      content: (
        <div className="space-y-4">
          <p>
            <strong>Grownet Finance Pvt Ltd</strong> understands the importance of maintaining the privacy, confidentiality, and security of personal information shared with us. As an RBI-approved Non-Banking Financial Company (NBFC) registered in Pune, Maharashtra, we are committed to safeguarding the data of our applicants, customers, and partners.
          </p>
          <p>
            This privacy policy applies to the information we collect through our website, mobile interfaces, branches, associates, and partner channels for providing tailored credit lines, travel loans, education loans, healthcare loans, loans against mutual funds, and other financial services.
          </p>
        </div>
      ),
    },
    {
      id: "collect",
      title: "2. Information We Collect",
      icon: Database,
      content: (
        <div className="space-y-4">
          <p>
            We collect personal identification data such as your name, date of birth, contact information (email, phone, address), PAN details, Aadhar information, and employment status. This information is typically submitted by you through our loan application forms or digital portals.
          </p>
          <p>
            We also collect financial information related to your monthly income, assets, credit score, banking transactions, existing loans, and liabilities in order to assess your credit eligibility and underwriting parameters.
          </p>
          <p>
            If you only browse our website, we automatically collect technical details such as your browser type, operating system, IP address, device identifier, and page interaction metrics. This anonymous analytical data helps us optimize platform performance and does not identify you individually.
          </p>
        </div>
      ),
    },
    {
      id: "use",
      title: "3. How We Use Information",
      icon: UserCheck,
      content: (
        <div className="space-y-4">
          <p>
            The personal and financial data collected from applicants and customers is strictly used for evaluating loan applications, conducting background checks, identity verification, risk management, and underwriting operations.
          </p>
          <p>
            Upon loan approval, this data is used to establish and manage the lending relationship, process disbursements, set up auto-debit (NACH) mandates, collect payments, and provide customer support services.
          </p>
          <p>
            Aggregated and anonymized data may be used for internal analytics, reporting, service enhancement, and standard regulatory compliance audits.
          </p>
        </div>
      ),
    },
    {
      id: "share",
      title: "4. Sharing of Information",
      icon: EyeOff,
      content: (
        <div className="space-y-4">
          <p>
            At Grownet Finance, we do not sell, rent, or trade your personal data to any third-party marketing companies.
          </p>
          <p>
            Your information is shared strictly on a need-to-know basis with credit information bureaus (e.g. CIBIL, Experian, Equifax), rating agencies, legal counsel, and certified vendors engaged for verification or collection services. This sharing is done solely to facilitate the underwriting, lending, and collection processes.
          </p>
          <p>
            We may also share information to satisfy legal or regulatory mandates, court orders, or requests from authorized government departments.
          </p>
        </div>
      ),
    },
    {
      id: "security",
      title: "5. Data Security",
      icon: Shield,
      content: (
        <div className="space-y-4">
          <p>
            We implement administrative, technical, and physical safeguards designed to protect personal data from loss, theft, misuse, unauthorized access, disclosure, alteration, or destruction.
          </p>
          <p>
            We employ industry-standard encryption practices for data transmission and store all information on secured servers behind advanced firewalls. Regular security audits are conducted to monitor and strengthen our security posture.
          </p>
        </div>
      ),
    },
    {
      id: "rights",
      title: "6. Data Access & Rights",
      icon: Scale,
      content: (
        <div className="space-y-4">
          <p>
            Grownet Finance respects your right to access and review the personal information we hold about you. You have the right to request corrections or updates to any inaccurate or incomplete data.
          </p>
          <p>
            To submit a data access or correction request, or if you wish to restrict the processing of your data under specific conditions, please contact our privacy compliance team at{" "}
            <a href="mailto:support@grownetfinance.com" className="text-primary font-bold hover:underline">
              support@grownetfinance.com
            </a>.
          </p>
        </div>
      ),
    },
    {
      id: "law",
      title: "7. Governing Law",
      icon: Scale,
      content: (
        <div className="space-y-4">
          <p>
            This privacy policy and the data practices of Grownet Finance shall be governed by and interpreted in accordance with the laws of India.
          </p>
          <p>
            Any disputes arising out of this policy or privacy practices shall be subject to the exclusive jurisdiction of the courts located in <strong>Pune, Maharashtra, India</strong>. All regulatory grievances can also be addressed as per guidelines issued by the Reserve Bank of India.
          </p>
          <p>
            Please direct all questions, concerns, or grievances regarding this privacy policy or data handling procedures to our support email at{" "}
            <a href="mailto:customercare@grownetfinance.com" className="text-primary font-bold hover:underline">
              customercare@grownetfinance.com
            </a>
            . We will review and address all inquiries within 30 days.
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
            src="/assets/static/media/privacy-policy.c6da5ec8e4849f053681.jpg"
            alt="Privacy Policy Banner"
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
              Data protection
            </span>
            <h1 className="font-display text-4xl sm:text-5xl font-black text-white leading-none">
              Privacy Policy
            </h1>
            <div className="flex items-center space-x-2 text-zinc-300 font-semibold text-xs sm:text-sm">
              <Link href="/" className="hover:text-primary transition-colors">
                Home
              </Link>
              <span>&gt;</span>
              <span className="text-white">Privacy Policy</span>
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
                Sections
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
