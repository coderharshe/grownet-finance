"use client";

import React from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight, Plane, GraduationCap, HeartPulse, BadgePercent, User, ChevronRight } from "lucide-react";

interface ServiceItem {
  id: string;
  title: string;
  description: string;
  image: string;
  icon: any;
  href: string;
  features: string[];
}

export default function ServicesIndex() {
  const services: ServiceItem[] = [
    {
      id: "travel-loan",
      title: "Travel Loan",
      description: "Turn your travel dreams into reality with our quick, efficient and economical travel loan with flexible tenures. Choose the travel partner to design your itinerary. Disbursement to the travel partner directly.",
      image: "/assets/static/media/travel_service_new.17363066c46e22be145e.png",
      icon: Plane,
      href: "/services/travel-loan",
      features: [
        "Quick & Easy Application Process",
        "Quick Approval",
        "Competitive Interest Rates",
        "Flexible Repayment Options",
        "Transparent Terms & Conditions",
        "No Hidden Fees",
      ],
    },
    {
      id: "education-loan",
      title: "Education Loan",
      description: "Quick, paper-light digital process from application to disbursement directly to the approved university/college with ethical, transparent pricing.",
      image: "/assets/static/media/education_service_new.925cf6d3a0a8403d74eb.png",
      icon: GraduationCap,
      href: "/services/education-loan",
      features: [
        "Affordable Financing",
        "Flexible Repayment Plans",
        "Swift Approval and Disbursement",
        "Competitive Interest Rates",
        "Course-Specific Financing",
        "Moratorium Period Option",
      ],
    },
    {
      id: "healthcare-loan",
      title: "Healthcare Loan",
      description: "Avail financial support for medical emergencies and treatments with our fast & efficient digital process. Disbursement is done directly to the hospital.",
      image: "/assets/static/media/healthcare_service_new.1e9a2c3ded2bfcb7be98.png",
      icon: HeartPulse,
      href: "/services/healthcare-loan",
      features: [
        "Instant Emergency Funding",
        "Covers Most Procedures",
        "No Hidden Charges",
        "Comprehensive Coverage",
        "Competitive Interest Rates",
        "Flexible Tenure Options",
      ],
    },
    {
      id: "loan-against-mutual-funds",
      title: "Loan Against Mutual Funds",
      description: "Get instant liquidity by pledging your mutual funds. Enjoy highly competitive interest rates with no paperwork and instant disbursal with a completely digital process.",
      image: "/assets/static/media/lamf_service_new.78409c86f08262f1bd82.png",
      icon: BadgePercent,
      href: "/services/loan-against-mutual-funds",
      features: [
        "Instant Credit Line",
        "Keep Earning Fund Returns",
        "Most Competitive Rates",
        "100% Digital & Paperless",
        "Secured NAV Unit Pledge",
        "Equity & Debt Fund Support",
      ],
    },
    {
      id: "personal-loan",
      title: "Personal Loan",
      description: "Access quick funds for any personal requirement with our seamless, hassle-free personal loans. Instant approvals and flexible repayment options make it easier to manage your finances.",
      image: "/assets/static/media/personal_service_new.144f6ef6ff1e90dfaa11.png",
      icon: User,
      href: "/services/personal-loan",
      features: [
        "No Collateral Required",
        "Same Day Disbursals",
        "Competitive Interest Rates",
        "Completely Digital Process",
        "Multi-purpose Usage",
        "Zero Hidden Fees",
      ],
    },
  ];

  return (
    <div className="flex-1 bg-white text-charcoal">
      {/* 1. Page Header Banner */}
      <section className="relative w-full h-[300px] sm:h-[400px] overflow-hidden flex items-center bg-black">
        <div className="absolute inset-0 z-0">
          <img
            src="/assets/static/media/servicesImage.247dce1dcb7ea68169af.jpg"
            alt="Services Banner"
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
              Credit offerings
            </span>
            <h1 className="font-display text-4xl sm:text-5xl font-black text-white leading-none">
              Our Financial Services
            </h1>
            <div className="flex items-center space-x-2 text-zinc-300 font-semibold text-xs sm:text-sm">
              <Link href="/" className="hover:text-primary transition-colors">
                Home
              </Link>
              <span>&gt;</span>
              <span className="text-white">Services</span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 2. Services Segment */}
      <section className="py-24 bg-zinc-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-24">
            {services.map((service, index) => {
              const ServiceIcon = service.icon;
              const isEven = index % 2 === 0;

              return (
                <motion.div
                  key={service.id}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.6, ease: "easeOut" }}
                  className={`grid grid-cols-1 lg:grid-cols-12 gap-12 items-center ${
                    isEven ? "" : "lg:flex-row-reverse"
                  }`}
                  style={{
                    direction: isEven ? "ltr" : "rtl",
                  }}
                >
                  {/* Left Column: Premium Styled Image */}
                  <div
                    className="lg:col-span-6 w-full"
                    style={{ direction: "ltr" }}
                  >
                    <div className="relative group overflow-hidden rounded-3xl border border-zinc-200 bg-white p-3 shadow-md">
                      <img
                        src={service.image}
                        alt={service.title}
                        className="w-full h-auto object-cover rounded-2xl group-hover:scale-103 transition-transform duration-500"
                      />
                      <div className="absolute top-6 left-6 bg-primary text-white p-4 rounded-2xl shadow-lg">
                        <ServiceIcon className="w-6 h-6" />
                      </div>
                    </div>
                  </div>

                  {/* Right Column: Descriptions & Details */}
                  <div
                    className="lg:col-span-6 space-y-6 text-left"
                    style={{ direction: "ltr" }}
                  >
                    <div className="space-y-3">
                      <span className="text-xs uppercase font-extrabold tracking-widest text-primary">
                        Grownet Specialization
                      </span>
                      <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-charcoal leading-tight">
                        {service.title}
                      </h2>
                    </div>

                    <p className="text-zinc-600 text-sm sm:text-base leading-relaxed">
                      {service.description}
                    </p>

                    {/* Features checklist */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {service.features.map((feature, fIdx) => (
                        <div
                          key={fIdx}
                          className="flex items-center space-x-2 text-zinc-700 text-xs sm:text-sm font-semibold"
                        >
                          <div className="w-5 h-5 rounded-full bg-primary/10 flex items-center justify-center text-primary flex-shrink-0">
                            <svg
                              className="w-3.5 h-3.5"
                              fill="none"
                              viewBox="0 0 24 24"
                              stroke="currentColor"
                              strokeWidth="3"
                            >
                              <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth="3"
                                d="M5 13l4 4L19 7"
                              />
                            </svg>
                          </div>
                          <span>{feature}</span>
                        </div>
                      ))}
                    </div>

                    {/* CTA Trigger buttons */}
                    <div className="pt-4 flex flex-wrap gap-4">
                      <Link
                        href={service.href}
                        className="px-6 py-3 rounded-2xl bg-primary hover:bg-primary-hover text-white text-xs sm:text-sm font-bold flex items-center space-x-2 shadow-lg shadow-primary/20 transition-premium"
                      >
                        <span>Check your EMI</span>
                        <ArrowRight className="w-4 h-4" />
                      </Link>
                      <Link
                        href="/contact"
                        className="px-6 py-3 rounded-2xl bg-white border border-zinc-200 text-zinc-700 hover:bg-zinc-50 text-xs sm:text-sm font-semibold flex items-center space-x-1 transition-premium"
                      >
                        <span>Get Appointment</span>
                        <ChevronRight className="w-4 h-4 text-zinc-400" />
                      </Link>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. Steps/Timeline section at the bottom */}
      <section className="py-24 bg-white border-t border-zinc-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-12">
          <div className="space-y-4 max-w-3xl mx-auto">
            <span className="text-xs uppercase font-extrabold tracking-widest text-primary">
              Simple Workflow
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-charcoal">
              How does it work?
            </h2>
            <p className="text-zinc-500 text-sm sm:text-base">
              We are your partner in achieving your financial aspirations with ease. Get credited in 4 quick steps.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                step: "01",
                title: "Choose Your Service",
                desc: "Select a custom financial loan product fit for your goal.",
              },
              {
                step: "02",
                title: "Apply Online",
                desc: "Complete our quick paperless eligibility submission form.",
              },
              {
                step: "03",
                title: "Quick Approval",
                desc: "Our underwriting team responds with custom quotes in hours.",
              },
              {
                step: "04",
                title: "Receive Funds",
                desc: "Direct-to-bank or direct-to-institution fast cash disburals.",
              },
            ].map((item, idx) => (
              <div
                key={idx}
                className="bg-zinc-50 border border-zinc-200 rounded-3xl p-8 text-left space-y-4 hover:-translate-y-1 transition-all duration-300 shadow-sm"
              >
                <div className="text-3xl font-black text-primary/20 leading-none">
                  {item.step}
                </div>
                <h4 className="text-base font-extrabold text-charcoal">
                  {item.title}
                </h4>
                <p className="text-xs text-zinc-500 leading-relaxed font-semibold">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
