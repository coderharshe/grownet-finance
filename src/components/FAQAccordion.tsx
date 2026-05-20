"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";

export interface FAQItem {
  question: string;
  answer: string;
}

interface FAQAccordionProps {
  items: FAQItem[];
  className?: string;
}

export const GENERAL_FAQS: FAQItem[] = [
  {
    question: "Is Grownet Finance an RBI-regulated entity?",
    answer:
      "Yes. Grownet Finance operates as a registered Non-Banking Financial Company (NBFC) fully compliant with Reserve Bank of India (RBI) guidelines. Your data and transactions are fully secure under regulatory oversight.",
  },
  {
    question: "How long does loan approval take?",
    answer:
      "For most loan types, you can expect digital approval within 24–48 hours of submitting a complete application. Loan Against Mutual Funds can be approved and disbursed in as little as 2–4 hours.",
  },
  {
    question: "Are there any hidden charges or processing fees?",
    answer:
      "Absolutely none. We maintain complete transparency in our pricing. All applicable fees — including processing charges, GST, and any foreclosure fees — are disclosed upfront before you sign anything.",
  },
  {
    question: "Can I prepay or foreclose my loan early?",
    answer:
      "Yes. Most of our loan products carry zero prepayment penalties. For Loan Against Mutual Funds, there are no foreclosure charges at all. Terms are specified clearly in your loan agreement.",
  },
  {
    question: "What documents are required to apply?",
    answer:
      "Our process is largely paperless. Typically you'll need your PAN card, Aadhaar card, last 3 months' bank statements, and income proof (salary slips or ITR). The exact requirements vary by loan type.",
  },
  {
    question: "Is my personal data safe with Grownet?",
    answer:
      "Yes. We use bank-grade AES-256 encryption for all data in transit and at rest. We never share your personal information with third parties without your explicit consent, in line with our Privacy Policy.",
  },
  {
    question: "What is the minimum and maximum loan amount?",
    answer:
      "Loan amounts vary by product: Personal Loan (₹50K–₹25L), Travel Loan (₹30K–₹10L), Education Loan (₹50K–₹20L), Healthcare Loan (₹10K–₹15L), and Loan Against Mutual Funds (₹25K–₹20L).",
  },
  {
    question: "How do I track my loan application status?",
    answer:
      "Once you apply, you'll receive SMS and email updates at each stage of the approval process. You can also log in to our Customer Portal at los.grownetfinance.com to check real-time status.",
  },
];

export default function FAQAccordion({ items, className = "" }: FAQAccordionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggle = (idx: number) => setOpenIndex(openIndex === idx ? null : idx);

  return (
    <div className={`space-y-3 ${className}`}>
      {items.map((item, idx) => {
        const isOpen = openIndex === idx;
        return (
          <div
            key={idx}
            className={`rounded-xl border transition-colors duration-200 ${
              isOpen ? "border-primary/30 bg-primary/[0.02]" : "border-zinc-100 bg-white"
            }`}
          >
            <button
              id={`faq-btn-${idx}`}
              onClick={() => toggle(idx)}
              aria-expanded={isOpen}
              aria-controls={`faq-answer-${idx}`}
              className="w-full flex items-center justify-between gap-4 px-5 py-4 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40 rounded-xl"
            >
              <span className={`text-sm font-semibold leading-snug ${isOpen ? "text-primary" : "text-charcoal"}`}>
                {item.question}
              </span>
              <motion.div
                animate={{ rotate: isOpen ? 180 : 0 }}
                transition={{ duration: 0.2 }}
                className="flex-shrink-0"
              >
                <ChevronDown className={`w-4.5 h-4.5 ${isOpen ? "text-primary" : "text-zinc-400"}`} />
              </motion.div>
            </button>

            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  id={`faq-answer-${idx}`}
                  role="region"
                  aria-labelledby={`faq-btn-${idx}`}
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.25, ease: "easeInOut" }}
                  className="overflow-hidden"
                >
                  <p className="px-5 pb-5 text-sm text-zinc-600 leading-relaxed">
                    {item.answer}
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
