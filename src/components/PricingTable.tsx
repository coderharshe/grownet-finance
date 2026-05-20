"use client";

import React from "react";
import { motion } from "framer-motion";
import { Check, CheckCircle2, X } from "lucide-react";

interface PricingRow {
  feature: string;
  grownet: string;
  bank: string;
  others: string;
}

const pricingRows: PricingRow[] = [
  { feature: "Interest Rate", grownet: "From 10.5% p.a.", bank: "12–18% p.a.", others: "14–24% p.a." },
  { feature: "Processing Time", grownet: "24–48 Hours", bank: "5–15 Days", others: "3–7 Days" },
  { feature: "Processing Fee", grownet: "1–2% (upfront)", bank: "1–3% + GST", others: "2–4% + hidden" },
  { feature: "Prepayment Charges", grownet: "Zero", bank: "2–5%", others: "3–6%" },
  { feature: "Documentation", grownet: "100% Digital", bank: "Physical + Digital", others: "Mixed" },
  { feature: "Direct Disbursement", grownet: "Yes (to partner)", bank: "No", others: "Rare" },
  { feature: "Hidden Charges", grownet: "None", bank: "Possible", others: "Common" },
];

const loanHighlights = [
  { label: "Personal Loan", rate: "From 10.5%", tenure: "Up to 60 months", amount: "₹50K–₹25L" },
  { label: "Travel Loan", rate: "From 11%", tenure: "Up to 36 months", amount: "₹30K–₹10L" },
  { label: "Education Loan", rate: "From 10%", tenure: "Up to 84 months", amount: "₹50K–₹20L" },
  { label: "Healthcare Loan", rate: "From 12%", tenure: "Up to 48 months", amount: "₹10K–₹15L" },
  { label: "Loan Against MF", rate: "From 10%", tenure: "Revolving OD", amount: "₹25K–₹20L" },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.06 } },
};

const rowVariants = {
  hidden: { opacity: 0, y: 8 },
  visible: { opacity: 1, y: 0, transition: { type: "spring" as const, damping: 22 } },
};

const POSITIVE_KEYWORDS = ["zero", "none", "yes", "100%", "24–48", "1–2%", "from"];

function isPositive(value: string) {
  return POSITIVE_KEYWORDS.some((k) => value.toLowerCase().includes(k));
}

export default function PricingTable() {
  return (
    <div className="space-y-8">
      {/* Rate cards — 2 cols mobile, 3 tablet, 5 desktop */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 sm:gap-4"
      >
        {loanHighlights.map((loan) => (
          <motion.div
            key={loan.label}
            variants={rowVariants}
            className="bg-white rounded-2xl border border-zinc-100 p-3 sm:p-4 shadow-sm text-center hover:border-primary/30 hover:shadow-md transition-premium"
          >
            <p className="text-[10px] sm:text-[11px] font-bold text-zinc-400 uppercase tracking-wider mb-1.5 leading-tight">{loan.label}</p>
            <p className="text-base sm:text-lg font-black text-primary">{loan.rate}</p>
            <p className="text-[11px] text-zinc-500 mt-0.5">{loan.amount}</p>
            <p className="text-[10px] text-zinc-400 mt-0.5">{loan.tenure}</p>
          </motion.div>
        ))}
      </motion.div>

      {/* ── Mobile Card View (< md) ── */}
      <div className="md:hidden space-y-3">
        {pricingRows.map((row) => (
          <div key={row.feature} className="bg-white rounded-2xl border border-zinc-100 p-4 shadow-sm">
            <p className="text-xs font-bold text-zinc-500 uppercase tracking-wider mb-3">{row.feature}</p>
            <div className="grid grid-cols-3 gap-2 text-center">
              {/* Grownet */}
              <div className="bg-primary/5 rounded-xl p-2.5 border border-primary/10">
                <p className="text-[10px] font-bold text-primary mb-1">Grownet</p>
                <p className="text-xs font-bold text-charcoal leading-tight">{row.grownet}</p>
              </div>
              {/* Banks */}
              <div className="bg-zinc-50 rounded-xl p-2.5">
                <p className="text-[10px] font-bold text-zinc-400 mb-1">Banks</p>
                <p className="text-xs text-zinc-500 leading-tight">{row.bank}</p>
              </div>
              {/* Others */}
              <div className="bg-zinc-50 rounded-xl p-2.5">
                <p className="text-[10px] font-bold text-zinc-400 mb-1">Others</p>
                <p className="text-xs text-zinc-500 leading-tight">{row.others}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* ── Desktop Table (md+) ── */}
      <div className="hidden md:block overflow-x-auto rounded-2xl border border-zinc-100 shadow-sm">
        <table className="w-full text-sm">
          <thead>
            <tr className="bg-zinc-50 border-b border-zinc-100">
              <th className="text-left px-5 py-4 text-xs font-bold text-zinc-400 uppercase tracking-wider w-2/5">
                Feature
              </th>
              <th className="px-5 py-4 text-center w-1/5">
                <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-primary/10 text-primary text-xs font-bold">
                  <Check className="w-3.5 h-3.5" /> Grownet
                </span>
              </th>
              <th className="px-5 py-4 text-center text-xs font-semibold text-zinc-400 w-1/5">Banks</th>
              <th className="px-5 py-4 text-center text-xs font-semibold text-zinc-400 w-1/5">Other NBFCs</th>
            </tr>
          </thead>
          <motion.tbody variants={containerVariants} initial="hidden" whileInView="visible" viewport={{ once: true }}>
            {pricingRows.map((row, idx) => (
              <motion.tr
                key={row.feature}
                variants={rowVariants}
                className={`border-b border-zinc-50 last:border-0 ${idx % 2 === 0 ? "bg-white" : "bg-zinc-50/30"}`}
              >
                <td className="px-5 py-3.5 font-semibold text-charcoal">{row.feature}</td>
                <td className="px-5 py-3.5 text-center">
                  <span className="font-bold text-primary inline-flex items-center gap-1 justify-center">
                    <CheckCircle2 className="w-3.5 h-3.5 flex-shrink-0" /> {row.grownet}
                  </span>
                </td>
                <td className="px-5 py-3.5 text-center text-zinc-400">
                  <span className="inline-flex items-center gap-1 justify-center">
                    {!isPositive(row.bank) && <X className="w-3 h-3 text-red-400 flex-shrink-0" />} {row.bank}
                  </span>
                </td>
                <td className="px-5 py-3.5 text-center text-zinc-400">
                  <span className="inline-flex items-center gap-1 justify-center">
                    {!isPositive(row.others) && <X className="w-3 h-3 text-red-400 flex-shrink-0" />} {row.others}
                  </span>
                </td>
              </motion.tr>
            ))}
          </motion.tbody>
        </table>
      </div>

      <p className="text-[11px] text-zinc-400 text-center px-4">
        * Indicative rates. Actual terms depend on credit profile & loan type. Fees subject to GST.
      </p>
    </div>
  );
}
