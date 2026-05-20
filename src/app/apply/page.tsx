"use client";

import React, { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowRight, ArrowLeft, ShieldCheck, CheckCircle2,
  Plane, GraduationCap, HeartPulse, TrendingUp, CreditCard,
} from "lucide-react";
import Link from "next/link";
import StepIndicator from "@/components/StepIndicator";
import { Analytics } from "@/lib/analytics";

/* ─────────────────────────────── Types ─────────────────────────────── */
interface LoanOption {
  id: string;
  label: string;
  icon: React.ReactNode;
  minAmount: number;
  maxAmount: number;
  rateFrom: string;
}

interface FormData {
  loanType: string;
  employmentType: string;
  monthlyIncome: string;
  existingEMIs: string;
  loanAmount: string;
  tenure: string;
  fullName: string;
  phone: string;
  email: string;
}

/* ─────────────────────────────── Data ──────────────────────────────── */
const LOAN_OPTIONS: LoanOption[] = [
  { id: "personal-loan", label: "Personal Loan", icon: <CreditCard className="w-5 h-5" />, minAmount: 50000, maxAmount: 2500000, rateFrom: "10.5%" },
  { id: "travel-loan", label: "Travel Loan", icon: <Plane className="w-5 h-5" />, minAmount: 30000, maxAmount: 1000000, rateFrom: "11%" },
  { id: "education-loan", label: "Education Loan", icon: <GraduationCap className="w-5 h-5" />, minAmount: 50000, maxAmount: 2000000, rateFrom: "10%" },
  { id: "healthcare-loan", label: "Healthcare Loan", icon: <HeartPulse className="w-5 h-5" />, minAmount: 10000, maxAmount: 1500000, rateFrom: "12%" },
  { id: "loan-against-mutual-funds", label: "Loan Against MF", icon: <TrendingUp className="w-5 h-5" />, minAmount: 25000, maxAmount: 2000000, rateFrom: "10%" },
];

const STEPS = ["Loan Type", "Income", "Amount", "Your Details"];
const EMPLOYMENT_TYPES = ["Salaried", "Self-Employed", "Business Owner", "Freelancer", "Student"];
const TENURES = [6, 12, 18, 24, 36, 48, 60];
const STORAGE_KEY = "grownet_apply_form";

/* ─────────────────────────────── Utils ─────────────────────────────── */
function calcEMI(principal: number, rateStr: string, months: number): number {
  const r = parseFloat(rateStr.replace("%", "")) / 100 / 12;
  if (!r || !months || !principal) return 0;
  return Math.round((principal * r * Math.pow(1 + r, months)) / (Math.pow(1 + r, months) - 1));
}

function formatINR(n: number): string {
  return n.toLocaleString("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 });
}

const FONT16 = { fontSize: "16px" } as const; // Prevents iOS zoom on inputs

/* ─────────────────────────────── Component ─────────────────────────── */
export default function ApplyPage() {
  const [step, setStep] = useState(0);
  const [form, setForm] = useState<FormData>({
    loanType: "", employmentType: "", monthlyIncome: "", existingEMIs: "",
    loanAmount: "", tenure: "24", fullName: "", phone: "", email: "",
  });
  const [errors, setErrors] = useState<Partial<FormData>>({});
  const [submitted, setSubmitted] = useState(false);
  const [direction, setDirection] = useState(1);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as Partial<FormData & { step: number }>;
        if (parsed.step !== undefined) setStep(parsed.step);
        setForm((f) => ({ ...f, ...parsed }));
      }
    } catch { /* ignore */ }
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({ ...form, step }));
    } catch { /* ignore */ }
  }, [form, step]);

  const update = useCallback((key: keyof FormData, value: string) => {
    setForm((f) => ({ ...f, [key]: value }));
    setErrors((e) => ({ ...e, [key]: undefined }));
  }, []);

  const selectedLoan = LOAN_OPTIONS.find((l) => l.id === form.loanType);
  const emi = selectedLoan
    ? calcEMI(Number(form.loanAmount), selectedLoan.rateFrom, Number(form.tenure))
    : 0;

  const validate = (): boolean => {
    const e: Partial<FormData> = {};
    if (step === 0 && !form.loanType) e.loanType = "Please select a loan type.";
    if (step === 1) {
      if (!form.employmentType) e.employmentType = "Required";
      if (!form.monthlyIncome || Number(form.monthlyIncome) < 10000) e.monthlyIncome = "Minimum ₹10,000/month";
    }
    if (step === 2) {
      if (!form.loanAmount) e.loanAmount = "Required";
      if (selectedLoan) {
        if (Number(form.loanAmount) < selectedLoan.minAmount) e.loanAmount = `Min ₹${(selectedLoan.minAmount / 1000).toFixed(0)}K`;
        if (Number(form.loanAmount) > selectedLoan.maxAmount) e.loanAmount = `Max ₹${(selectedLoan.maxAmount / 100000).toFixed(1)}L`;
      }
    }
    if (step === 3) {
      if (!form.fullName.trim()) e.fullName = "Required";
      if (!form.phone || !/^[6-9]\d{9}$/.test(form.phone)) e.phone = "Valid 10-digit mobile number";
      if (!form.email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = "Valid email address";
    }
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const goNext = () => {
    if (!validate()) return;
    Analytics.applyFormStep(step + 1, STEPS[step]);
    setDirection(1);
    setStep((s) => s + 1);
    // Scroll to top of form on mobile
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const goPrev = () => {
    setDirection(-1);
    setStep((s) => s - 1);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    Analytics.applyFormSubmitted(form.loanType);
    setSubmitted(true);
    localStorage.removeItem(STORAGE_KEY);
    const params = new URLSearchParams({
      loanType: form.loanType, amount: form.loanAmount,
      tenure: form.tenure, name: form.fullName, phone: form.phone, email: form.email,
    });
    window.open(`https://los.grownetfinance.com/customer-login?${params.toString()}`, "_blank");
  };

  const slideVariants = {
    enter: (d: number) => ({ x: d > 0 ? 48 : -48, opacity: 0 }),
    center: { x: 0, opacity: 1 },
    exit: (d: number) => ({ x: d > 0 ? -48 : 48, opacity: 0 }),
  };

  if (submitted) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-primary/5 via-white to-mint/30 flex items-center justify-center px-4 py-16">
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="bg-white rounded-3xl border border-zinc-100 shadow-xl p-8 sm:p-10 text-center max-w-md w-full"
        >
          <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle2 className="w-9 h-9 text-primary" />
          </div>
          <h2 className="text-2xl font-black text-charcoal mb-3">Application Submitted!</h2>
          <p className="text-zinc-500 text-sm leading-relaxed mb-7">
            Your pre-qualification is complete. Our loan portal has opened in a new tab. Our team will contact you within 24 hours.
          </p>
          <div className="space-y-3">
            <Link href="/" className="block w-full py-3.5 rounded-xl bg-primary text-white font-bold text-sm hover:bg-primary-hover transition-premium min-h-[48px] flex items-center justify-center">
              Back to Home
            </Link>
            <Link href="/financial-tools/emi-calculator" className="block w-full py-3.5 rounded-xl border border-zinc-200 text-sm font-semibold text-charcoal hover:border-primary/30 hover:text-primary transition-premium min-h-[48px] flex items-center justify-center">
              Calculate Your EMI
            </Link>
          </div>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-zinc-50 via-white to-mint/20">
      {/* Hero band */}
      <div className="bg-white border-b border-zinc-100 py-6 sm:py-8 px-4">
        <div className="max-w-2xl mx-auto text-center space-y-2">
          <span className="text-xs font-bold text-primary px-3 py-1 bg-primary/10 rounded-full uppercase tracking-widest">
            Quick Application
          </span>
          <h1 className="text-xl sm:text-3xl font-black text-charcoal">Apply for a Loan in Minutes</h1>
          <p className="text-sm text-zinc-500">100% digital · No paperwork · No credit impact</p>
        </div>
      </div>

      {/* Form */}
      <div className="max-w-2xl mx-auto px-4 py-6 sm:py-10">
        <div className="bg-white rounded-2xl sm:rounded-3xl border border-zinc-100 shadow-lg sm:shadow-xl overflow-hidden">
          {/* Step indicator */}
          <div className="px-4 sm:px-8 pt-6 sm:pt-8 pb-5 border-b border-zinc-50">
            <StepIndicator steps={STEPS} currentStep={step} />
          </div>

          <form onSubmit={handleSubmit} noValidate>
            <div className="px-4 sm:px-8 py-6 sm:py-8 min-h-[320px] overflow-hidden">
              <AnimatePresence custom={direction} mode="wait">
                <motion.div
                  key={step}
                  custom={direction}
                  variants={slideVariants}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  transition={{ type: "spring", damping: 26, stiffness: 220 }}
                >
                  {/* ── Step 0: Loan Type ── */}
                  {step === 0 && (
                    <div className="space-y-4">
                      <h2 className="text-base sm:text-lg font-bold text-charcoal">What type of loan do you need?</h2>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                        {LOAN_OPTIONS.map((loan) => (
                          <button
                            key={loan.id}
                            type="button"
                            id={`loan-type-${loan.id}`}
                            onClick={() => { update("loanType", loan.id); Analytics.loanTypeSelected(loan.id, "apply_form"); }}
                            className={`flex items-center gap-3 p-3.5 sm:p-4 rounded-2xl border-2 text-left transition-premium min-h-[64px] ${
                              form.loanType === loan.id
                                ? "border-primary bg-primary/5 shadow-sm"
                                : "border-zinc-100 hover:border-primary/40 hover:bg-zinc-50 active:bg-zinc-50"
                            }`}
                          >
                            <span className={`w-9 h-9 sm:w-10 sm:h-10 rounded-xl flex items-center justify-center flex-shrink-0 ${
                              form.loanType === loan.id ? "bg-primary text-white" : "bg-zinc-100 text-zinc-500"
                            }`}>
                              {loan.icon}
                            </span>
                            <div className="min-w-0">
                              <p className={`text-sm font-bold leading-tight ${form.loanType === loan.id ? "text-primary" : "text-charcoal"}`}>
                                {loan.label}
                              </p>
                              <p className="text-[11px] text-zinc-400 mt-0.5">From {loan.rateFrom} p.a.</p>
                            </div>
                          </button>
                        ))}
                      </div>
                      {errors.loanType && <p className="text-xs text-red-500 mt-1">{errors.loanType}</p>}
                    </div>
                  )}

                  {/* ── Step 1: Income Details ── */}
                  {step === 1 && (
                    <div className="space-y-5">
                      <h2 className="text-base sm:text-lg font-bold text-charcoal">Tell us about your income</h2>
                      <div>
                        <label className="block text-xs font-semibold text-zinc-600 mb-2">Employment Type</label>
                        <div className="flex flex-wrap gap-2">
                          {EMPLOYMENT_TYPES.map((type) => (
                            <button
                              key={type}
                              type="button"
                              id={`employment-${type.toLowerCase().replace(/ /g, "-")}`}
                              onClick={() => update("employmentType", type)}
                              className={`px-3.5 py-2 rounded-xl border text-sm font-medium transition-premium min-h-[44px] ${
                                form.employmentType === type
                                  ? "border-primary bg-primary/10 text-primary"
                                  : "border-zinc-200 text-zinc-600 hover:border-primary/40 active:bg-zinc-50"
                              }`}
                            >
                              {type}
                            </button>
                          ))}
                        </div>
                        {errors.employmentType && <p className="text-xs text-red-500 mt-1.5">{errors.employmentType}</p>}
                      </div>

                      <div>
                        <label htmlFor="monthly-income" className="block text-xs font-semibold text-zinc-600 mb-1.5">
                          Monthly Income (₹)
                        </label>
                        <div className="relative">
                          <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-zinc-400 font-semibold text-sm pointer-events-none">₹</span>
                          <input
                            id="monthly-income"
                            type="number"
                            inputMode="numeric"
                            min={0}
                            placeholder="60,000"
                            value={form.monthlyIncome}
                            onChange={(e) => update("monthlyIncome", e.target.value)}
                            style={FONT16}
                            className={`w-full pl-8 pr-4 py-3.5 rounded-xl border text-sm focus:outline-none focus:ring-2 transition-colors min-h-[52px] ${
                              errors.monthlyIncome ? "border-red-300 focus:ring-red-200" : "border-zinc-200 focus:ring-primary/30 focus:border-primary"
                            }`}
                          />
                        </div>
                        {errors.monthlyIncome && <p className="text-xs text-red-500 mt-1">{errors.monthlyIncome}</p>}
                      </div>

                      <div>
                        <label htmlFor="existing-emis" className="block text-xs font-semibold text-zinc-600 mb-1.5">
                          Existing Monthly EMIs (₹) <span className="text-zinc-400 font-normal">(optional)</span>
                        </label>
                        <div className="relative">
                          <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-zinc-400 font-semibold text-sm pointer-events-none">₹</span>
                          <input
                            id="existing-emis"
                            type="number"
                            inputMode="numeric"
                            min={0}
                            placeholder="0"
                            value={form.existingEMIs}
                            onChange={(e) => update("existingEMIs", e.target.value)}
                            style={FONT16}
                            className="w-full pl-8 pr-4 py-3.5 rounded-xl border border-zinc-200 text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-colors min-h-[52px]"
                          />
                        </div>
                      </div>
                    </div>
                  )}

                  {/* ── Step 2: Loan Amount ── */}
                  {step === 2 && (
                    <div className="space-y-5">
                      <h2 className="text-base sm:text-lg font-bold text-charcoal">How much do you need?</h2>

                      <div>
                        <label htmlFor="loan-amount" className="block text-xs font-semibold text-zinc-600 mb-1.5">
                          Loan Amount (₹)
                          {selectedLoan && (
                            <span className="ml-1 text-zinc-400 font-normal">
                              (₹{(selectedLoan.minAmount / 1000).toFixed(0)}K – ₹{(selectedLoan.maxAmount / 100000).toFixed(1)}L)
                            </span>
                          )}
                        </label>
                        <div className="relative">
                          <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-zinc-400 font-semibold text-sm pointer-events-none">₹</span>
                          <input
                            id="loan-amount"
                            type="number"
                            inputMode="numeric"
                            min={selectedLoan?.minAmount ?? 0}
                            max={selectedLoan?.maxAmount}
                            placeholder="5,00,000"
                            value={form.loanAmount}
                            onChange={(e) => update("loanAmount", e.target.value)}
                            style={FONT16}
                            className={`w-full pl-8 pr-4 py-3.5 rounded-xl border text-sm focus:outline-none focus:ring-2 transition-colors min-h-[52px] ${
                              errors.loanAmount ? "border-red-300 focus:ring-red-200" : "border-zinc-200 focus:ring-primary/30 focus:border-primary"
                            }`}
                          />
                        </div>
                        {errors.loanAmount && <p className="text-xs text-red-500 mt-1">{errors.loanAmount}</p>}
                      </div>

                      <div>
                        <label className="block text-xs font-semibold text-zinc-600 mb-2">Preferred Tenure (months)</label>
                        <div className="flex flex-wrap gap-2">
                          {TENURES.map((t) => (
                            <button
                              key={t}
                              type="button"
                              id={`tenure-${t}`}
                              onClick={() => update("tenure", String(t))}
                              className={`px-4 py-2.5 rounded-xl border text-sm font-semibold transition-premium min-h-[44px] min-w-[56px] ${
                                form.tenure === String(t)
                                  ? "border-primary bg-primary/10 text-primary"
                                  : "border-zinc-200 text-zinc-600 hover:border-primary/40 active:bg-zinc-50"
                              }`}
                            >
                              {t}m
                            </button>
                          ))}
                        </div>
                      </div>

                      {/* EMI Preview */}
                      {emi > 0 && (
                        <motion.div
                          initial={{ opacity: 0, y: 8 }}
                          animate={{ opacity: 1, y: 0 }}
                          className="p-4 rounded-2xl bg-primary/5 border border-primary/20"
                        >
                          <p className="text-xs font-bold text-primary uppercase tracking-wide mb-1">Estimated Monthly EMI</p>
                          <p className="text-2xl sm:text-3xl font-black text-charcoal">
                            {formatINR(emi)}<span className="text-sm font-medium text-zinc-400"> /month</span>
                          </p>
                          <p className="text-[11px] text-zinc-400 mt-1">
                            Based on {selectedLoan?.rateFrom} p.a. · {form.tenure} months · Indicative only
                          </p>
                        </motion.div>
                      )}
                    </div>
                  )}

                  {/* ── Step 3: Personal Info ── */}
                  {step === 3 && (
                    <div className="space-y-4">
                      <h2 className="text-base sm:text-lg font-bold text-charcoal">Almost there — your details</h2>

                      <div>
                        <label htmlFor="full-name" className="block text-xs font-semibold text-zinc-600 mb-1.5">Full Name (as per PAN)</label>
                        <input
                          id="full-name"
                          type="text"
                          autoComplete="name"
                          placeholder="Rahul Sharma"
                          value={form.fullName}
                          onChange={(e) => update("fullName", e.target.value)}
                          style={FONT16}
                          className={`w-full px-4 py-3.5 rounded-xl border text-sm focus:outline-none focus:ring-2 transition-colors min-h-[52px] ${
                            errors.fullName ? "border-red-300 focus:ring-red-200" : "border-zinc-200 focus:ring-primary/30 focus:border-primary"
                          }`}
                        />
                        {errors.fullName && <p className="text-xs text-red-500 mt-1">{errors.fullName}</p>}
                      </div>

                      <div>
                        <label htmlFor="phone" className="block text-xs font-semibold text-zinc-600 mb-1.5">Mobile Number</label>
                        <div className="relative">
                          <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-zinc-400 text-sm font-semibold pointer-events-none">+91</span>
                          <input
                            id="phone"
                            type="tel"
                            autoComplete="tel"
                            inputMode="tel"
                            placeholder="9876543210"
                            maxLength={10}
                            value={form.phone}
                            onChange={(e) => update("phone", e.target.value.replace(/\D/g, ""))}
                            style={FONT16}
                            className={`w-full pl-12 pr-4 py-3.5 rounded-xl border text-sm focus:outline-none focus:ring-2 transition-colors min-h-[52px] ${
                              errors.phone ? "border-red-300 focus:ring-red-200" : "border-zinc-200 focus:ring-primary/30 focus:border-primary"
                            }`}
                          />
                        </div>
                        {errors.phone && <p className="text-xs text-red-500 mt-1">{errors.phone}</p>}
                      </div>

                      <div>
                        <label htmlFor="email" className="block text-xs font-semibold text-zinc-600 mb-1.5">Email Address</label>
                        <input
                          id="email"
                          type="email"
                          autoComplete="email"
                          inputMode="email"
                          placeholder="rahul@example.com"
                          value={form.email}
                          onChange={(e) => update("email", e.target.value)}
                          style={FONT16}
                          className={`w-full px-4 py-3.5 rounded-xl border text-sm focus:outline-none focus:ring-2 transition-colors min-h-[52px] ${
                            errors.email ? "border-red-300 focus:ring-red-200" : "border-zinc-200 focus:ring-primary/30 focus:border-primary"
                          }`}
                        />
                        {errors.email && <p className="text-xs text-red-500 mt-1">{errors.email}</p>}
                      </div>

                      <p className="text-[11px] text-zinc-400 leading-relaxed">
                        By submitting, you agree to our{" "}
                        <Link href="/terms-and-condition" className="underline hover:text-primary">Terms</Link> and{" "}
                        <Link href="/privacy-policy" className="underline hover:text-primary">Privacy Policy</Link>.
                        Your data is encrypted and never sold.
                      </p>
                    </div>
                  )}
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Navigation */}
            <div className="px-4 sm:px-8 pb-6 sm:pb-8 flex items-center justify-between gap-3 border-t border-zinc-50 pt-5">
              {step > 0 ? (
                <button
                  type="button"
                  onClick={goPrev}
                  className="flex items-center gap-2 px-4 sm:px-5 py-3 rounded-xl border border-zinc-200 text-sm font-semibold text-charcoal hover:border-zinc-300 transition-premium min-h-[48px]"
                >
                  <ArrowLeft className="w-4 h-4" /> Back
                </button>
              ) : (
                <div />
              )}

              {step < STEPS.length - 1 ? (
                <button
                  type="button"
                  id={`apply-next-step-${step}`}
                  onClick={goNext}
                  className="flex items-center gap-2 px-5 sm:px-7 py-3 rounded-xl bg-primary hover:bg-primary-hover text-white font-bold text-sm shadow-md transition-premium active:scale-95 min-h-[48px]"
                >
                  Continue <ArrowRight className="w-4 h-4" />
                </button>
              ) : (
                <button
                  type="submit"
                  id="apply-form-submit"
                  className="flex items-center gap-2 px-5 sm:px-7 py-3 rounded-xl bg-primary hover:bg-primary-hover text-white font-bold text-sm shadow-md transition-premium active:scale-95 min-h-[48px]"
                >
                  Submit <ArrowRight className="w-4 h-4" />
                </button>
              )}
            </div>
          </form>
        </div>

        {/* Trust row */}
        <div className="mt-6 grid grid-cols-2 sm:flex sm:flex-wrap justify-center gap-3 sm:gap-6 text-xs text-zinc-400 px-2">
          {["256-bit SSL Encrypted", "RBI-NBFC Registered", "No Credit Impact", "Zero Hidden Fees"].map((t) => (
            <span key={t} className="flex items-center gap-1.5">
              <ShieldCheck className="w-3.5 h-3.5 text-primary flex-shrink-0" /> {t}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
