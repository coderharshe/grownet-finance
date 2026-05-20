"use client";

import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle2, XCircle, ArrowRight, Calculator } from "lucide-react";
import Link from "next/link";
import { Analytics } from "@/lib/analytics";

const LOAN_TYPES = [
  { id: "personal-loan", label: "Personal Loan", min: 50000, max: 2500000 },
  { id: "travel-loan", label: "Travel Loan", min: 30000, max: 1000000 },
  { id: "education-loan", label: "Education Loan", min: 50000, max: 2000000 },
  { id: "healthcare-loan", label: "Healthcare Loan", min: 10000, max: 1500000 },
  { id: "loan-against-mutual-funds", label: "Loan Against MF", min: 25000, max: 2000000 },
];

type EligibilityResult = "eligible" | "not_eligible" | null;

interface FormState {
  loanType: string;
  income: string;
  amount: string;
}

function checkEligibility(state: FormState): EligibilityResult {
  const income = Number(state.income);
  const amount = Number(state.amount);
  const loan = LOAN_TYPES.find((l) => l.id === state.loanType);
  if (!loan || !income || !amount) return null;
  const maxAffordable = income * 60;
  if (amount < loan.min || amount > loan.max) return "not_eligible";
  if (income < 15000) return "not_eligible";
  if (amount > maxAffordable) return "not_eligible";
  return "eligible";
}

export default function EligibilityChecker() {
  const [form, setForm] = React.useState<FormState>({ loanType: "", income: "", amount: "" });
  const [result, setResult] = React.useState<EligibilityResult>(null);
  const [checked, setChecked] = React.useState(false);

  const handleCheck = (e: React.FormEvent) => {
    e.preventDefault();
    const res = checkEligibility(form);
    setResult(res);
    setChecked(true);
    if (res !== null) Analytics.eligibilityChecked(form.loanType, res === "eligible");
  };

  const selectedLoan = LOAN_TYPES.find((l) => l.id === form.loanType);

  return (
    <div className="bg-white/95 backdrop-blur-sm rounded-2xl shadow-xl border border-zinc-100 p-4 sm:p-5 w-full">
      {/* Header */}
      <div className="flex items-center gap-2.5 mb-4">
        <div className="w-9 h-9 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
          <Calculator className="w-4.5 h-4.5 text-primary" />
        </div>
        <div>
          <p className="text-sm font-bold text-charcoal leading-tight">Quick Eligibility Check</p>
          <p className="text-[11px] text-zinc-500 leading-tight">Results in seconds · No credit impact</p>
        </div>
      </div>

      <form onSubmit={handleCheck} className="space-y-3" id="eligibility-checker-form" noValidate>
        {/* Loan Type */}
        <div>
          <label htmlFor="elig-loan-type" className="block text-xs font-semibold text-zinc-600 mb-1.5">
            Loan Type
          </label>
          <select
            id="elig-loan-type"
            required
            value={form.loanType}
            onChange={(e) => {
              setForm((f) => ({ ...f, loanType: e.target.value, amount: "" }));
              setChecked(false);
              if (e.target.value) Analytics.loanTypeSelected(e.target.value, "eligibility_checker");
            }}
            className="w-full px-3 py-3 rounded-xl border border-zinc-200 text-sm text-charcoal bg-white focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-colors appearance-none"
            style={{ fontSize: "16px" /* Prevents iOS zoom */ }}
          >
            <option value="">Select loan type…</option>
            {LOAN_TYPES.map((loan) => (
              <option key={loan.id} value={loan.id}>{loan.label}</option>
            ))}
          </select>
        </div>

        {/* Monthly Income + Loan Amount — side by side on sm+ */}
        <div className="grid grid-cols-1 xs:grid-cols-2 gap-3">
          <div>
            <label htmlFor="elig-income" className="block text-xs font-semibold text-zinc-600 mb-1.5">
              Monthly Income (₹)
            </label>
            <div className="relative">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-400 text-sm font-semibold pointer-events-none">₹</span>
              <input
                id="elig-income"
                type="number"
                inputMode="numeric"
                min={0}
                required
                placeholder="50,000"
                value={form.income}
                onChange={(e) => { setForm((f) => ({ ...f, income: e.target.value })); setChecked(false); }}
                style={{ fontSize: "16px" }}
                className="w-full pl-7 pr-2 py-3 rounded-xl border border-zinc-200 text-sm text-charcoal focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-colors"
              />
            </div>
          </div>

          <div>
            <label htmlFor="elig-amount" className="block text-xs font-semibold text-zinc-600 mb-1.5">
              Loan Amount (₹)
              {selectedLoan && (
                <span className="ml-1 text-zinc-400 font-normal text-[10px]">
                  max ₹{(selectedLoan.max / 100000).toFixed(0)}L
                </span>
              )}
            </label>
            <div className="relative">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-400 text-sm font-semibold pointer-events-none">₹</span>
              <input
                id="elig-amount"
                type="number"
                inputMode="numeric"
                min={selectedLoan?.min ?? 0}
                max={selectedLoan?.max}
                required
                placeholder="2,00,000"
                value={form.amount}
                onChange={(e) => { setForm((f) => ({ ...f, amount: e.target.value })); setChecked(false); }}
                style={{ fontSize: "16px" }}
                className="w-full pl-7 pr-2 py-3 rounded-xl border border-zinc-200 text-sm text-charcoal focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-colors"
              />
            </div>
          </div>
        </div>

        <button
          type="submit"
          id="eligibility-check-btn"
          className="w-full py-3 px-4 rounded-xl bg-primary hover:bg-primary-hover text-white text-sm font-bold shadow-md transition-premium active:scale-95 min-h-[48px]"
        >
          Check My Eligibility →
        </button>
      </form>

      {/* Result */}
      <AnimatePresence>
        {checked && result !== null && (
          <motion.div
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 6 }}
            className={`mt-3 rounded-xl p-3.5 border ${
              result === "eligible" ? "bg-primary/5 border-primary/20" : "bg-red-50 border-red-100"
            }`}
          >
            <div className="flex items-start gap-2.5">
              {result === "eligible" ? (
                <CheckCircle2 className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
              ) : (
                <XCircle className="w-5 h-5 text-red-500 flex-shrink-0 mt-0.5" />
              )}
              <div className="min-w-0">
                <p className={`text-sm font-bold leading-snug ${result === "eligible" ? "text-primary" : "text-red-600"}`}>
                  {result === "eligible" ? "Great news! You likely qualify." : "You may not qualify right now."}
                </p>
                <p className="text-xs text-zinc-500 mt-0.5 leading-snug">
                  {result === "eligible"
                    ? "Complete your application in minutes — no paperwork."
                    : "Try a lower amount or talk to our team."}
                </p>
                <Link
                  href={result === "eligible" ? "/apply" : "/contact"}
                  onClick={() => Analytics.applyNowClick("eligibility_checker_result")}
                  className={`mt-2 inline-flex items-center gap-1 text-xs font-bold transition-colors min-h-[32px] ${
                    result === "eligible" ? "text-primary hover:text-primary-hover" : "text-zinc-600 hover:text-charcoal"
                  }`}
                >
                  {result === "eligible" ? "Apply Now" : "Talk to an Expert"} <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
