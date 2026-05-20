"use client";

import React, { useState, useCallback, useMemo } from "react";
import { motion } from "framer-motion";
import { Calculator, Share2, TrendingDown, ChevronDown } from "lucide-react";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import { Analytics } from "@/lib/analytics";

interface AmortizationRow {
  month: number;
  emi: number;
  principal: number;
  interest: number;
  balance: number;
}

const LOAN_PRESETS = [
  { label: "Personal", rate: 10.5 },
  { label: "Travel", rate: 11 },
  { label: "Education", rate: 10 },
  { label: "Healthcare", rate: 12 },
  { label: "Loan vs MF", rate: 10 },
];

function calcEMI(p: number, annualRate: number, months: number): number {
  const r = annualRate / 100 / 12;
  if (!r) return p / months;
  return (p * r * Math.pow(1 + r, months)) / (Math.pow(1 + r, months) - 1);
}

function buildSchedule(p: number, annualRate: number, months: number, emi: number): AmortizationRow[] {
  const r = annualRate / 100 / 12;
  const rows: AmortizationRow[] = [];
  let balance = p;
  for (let m = 1; m <= months; m++) {
    const interest = balance * r;
    const principal = Math.min(emi - interest, balance);
    balance = Math.max(0, balance - principal);
    rows.push({ month: m, emi: Math.round(emi), principal: Math.round(principal), interest: Math.round(interest), balance: Math.round(balance) });
  }
  return rows;
}

function formatINR(n: number): string {
  return n.toLocaleString("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 });
}

export default function EMICalculatorPage() {
  const [principal, setPrincipal] = useState(500000);
  const [rate, setRate] = useState(10.5);
  const [tenure, setTenure] = useState(24);
  const [showSchedule, setShowSchedule] = useState(false);
  const [selectedPreset, setSelectedPreset] = useState(0);
  const [copied, setCopied] = useState(false);

  const emi = useMemo(() => calcEMI(principal, rate, tenure), [principal, rate, tenure]);
  const totalPayment = useMemo(() => emi * tenure, [emi, tenure]);
  const totalInterest = useMemo(() => totalPayment - principal, [totalPayment, principal]);
  const schedule = useMemo(() => buildSchedule(principal, rate, tenure, emi), [principal, rate, tenure, emi]);

  const handleCalculate = useCallback(() => {
    Analytics.emiCalculated(LOAN_PRESETS[selectedPreset]?.label ?? "custom", principal, tenure);
  }, [principal, tenure, selectedPreset]);

  const principalPct = Math.round((principal / totalPayment) * 100);
  const interestPct = 100 - principalPct;

  const handleShare = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch { /* ignore */ }
  };

  return (
    <div className="min-h-screen bg-zinc-50">
      <Breadcrumb />

      {/* Header */}
      <div className="bg-white border-b border-zinc-100 py-8 sm:py-10 px-4">
        <div className="max-w-5xl mx-auto text-center space-y-2.5">
          <span className="inline-flex items-center gap-1.5 text-xs font-bold text-primary px-3 py-1 bg-primary/10 rounded-full uppercase tracking-widest">
            <Calculator className="w-3.5 h-3.5" /> Financial Tool
          </span>
          <h1 className="text-2xl sm:text-4xl font-black text-charcoal">EMI Calculator</h1>
          <p className="text-zinc-500 text-sm max-w-xl mx-auto">
            Calculate your monthly EMI, total interest, and get a full amortization schedule instantly.
          </p>
        </div>
      </div>

      {/* Main */}
      <div className="max-w-5xl mx-auto px-4 py-6 sm:py-10 space-y-6">

        {/* Loan type presets — horizontal scroll on mobile */}
        <div className="flex gap-2 overflow-x-auto pb-1 -mx-1 px-1 scrollbar-hide snap-x">
          {LOAN_PRESETS.map((preset, idx) => (
            <button
              key={preset.label}
              id={`emi-preset-${idx}`}
              onClick={() => { setSelectedPreset(idx); setRate(preset.rate); }}
              className={`px-4 py-2.5 rounded-xl border text-sm font-semibold transition-premium flex-shrink-0 snap-start min-h-[44px] ${
                selectedPreset === idx
                  ? "border-primary bg-primary/10 text-primary"
                  : "border-zinc-200 bg-white text-zinc-600 hover:border-primary/40"
              }`}
            >
              {preset.label}
            </button>
          ))}
        </div>

        {/* Input + Result — stack on mobile, side-by-side on lg */}
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-5">

          {/* ── Inputs ── */}
          <div className="lg:col-span-2 bg-white rounded-2xl border border-zinc-100 shadow-sm p-5 sm:p-6 space-y-5">

            {/* Principal */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <label htmlFor="emi-principal" className="text-xs font-bold text-zinc-600">Loan Amount</label>
                <span className="text-sm font-black text-primary">{formatINR(principal)}</span>
              </div>
              <input id="emi-principal" type="range" min={10000} max={5000000} step={10000} value={principal}
                onChange={(e) => setPrincipal(Number(e.target.value))}
                className="w-full accent-primary h-1.5 cursor-pointer" />
              <div className="flex justify-between text-[10px] text-zinc-400 mt-1"><span>₹10K</span><span>₹50L</span></div>
            </div>

            {/* Rate */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <label htmlFor="emi-rate" className="text-xs font-bold text-zinc-600">Interest Rate (p.a.)</label>
                <span className="text-sm font-black text-primary">{rate.toFixed(1)}%</span>
              </div>
              <input id="emi-rate" type="range" min={5} max={30} step={0.1} value={rate}
                onChange={(e) => setRate(Number(e.target.value))}
                className="w-full accent-primary h-1.5 cursor-pointer" />
              <div className="flex justify-between text-[10px] text-zinc-400 mt-1"><span>5%</span><span>30%</span></div>
            </div>

            {/* Tenure */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <label htmlFor="emi-tenure" className="text-xs font-bold text-zinc-600">Tenure</label>
                <span className="text-sm font-black text-primary">{tenure} months</span>
              </div>
              <input id="emi-tenure" type="range" min={3} max={84} step={3} value={tenure}
                onChange={(e) => setTenure(Number(e.target.value))}
                className="w-full accent-primary h-1.5 cursor-pointer" />
              <div className="flex justify-between text-[10px] text-zinc-400 mt-1"><span>3m</span><span>84m</span></div>
            </div>

            <button
              id="calculate-emi-btn"
              type="button"
              onClick={handleCalculate}
              className="w-full py-3 rounded-xl bg-primary hover:bg-primary-hover text-white font-bold text-sm shadow-md transition-premium active:scale-95 min-h-[48px]"
            >
              Calculate EMI
            </button>
          </div>

          {/* ── Results ── */}
          <div className="lg:col-span-3 space-y-4">
            {/* EMI card */}
            <motion.div
              key={Math.round(emi)}
              initial={{ scale: 0.98, opacity: 0.7 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.18 }}
              className="bg-white rounded-2xl border border-zinc-100 shadow-sm p-5 sm:p-6"
            >
              <p className="text-xs font-bold text-zinc-400 uppercase tracking-wider mb-1">Monthly EMI</p>
              <p className="text-3xl sm:text-4xl font-black text-primary">{formatINR(Math.round(emi))}</p>
              <p className="text-xs text-zinc-400 mt-1">per month for {tenure} months</p>

              {/* Breakdown */}
              <div className="mt-5 grid grid-cols-2 gap-3">
                <div className="p-3 sm:p-4 rounded-xl bg-zinc-50">
                  <p className="text-[10px] font-bold text-zinc-400 uppercase">Principal</p>
                  <p className="text-base sm:text-lg font-black text-charcoal mt-1">{formatINR(principal)}</p>
                  <p className="text-[11px] text-zinc-400">{principalPct}% of total</p>
                </div>
                <div className="p-3 sm:p-4 rounded-xl bg-red-50/60">
                  <p className="text-[10px] font-bold text-zinc-400 uppercase">Total Interest</p>
                  <p className="text-base sm:text-lg font-black text-red-500 mt-1">{formatINR(Math.round(totalInterest))}</p>
                  <p className="text-[11px] text-zinc-400">{interestPct}% of total</p>
                </div>
              </div>

              {/* Progress bar */}
              <div className="mt-4 h-2.5 rounded-full bg-zinc-100 overflow-hidden flex">
                <div className="bg-primary transition-all duration-500" style={{ width: `${principalPct}%` }} />
                <div className="bg-red-400 flex-1" />
              </div>
              <div className="flex gap-4 mt-2 text-[10px] text-zinc-400">
                <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-primary" />Principal</span>
                <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-red-400" />Interest</span>
              </div>

              <p className="text-sm font-bold text-zinc-600 mt-4 pt-4 border-t border-zinc-50">
                Total Payment: <span className="text-charcoal">{formatINR(Math.round(totalPayment))}</span>
              </p>
            </motion.div>

            {/* Action buttons */}
            <div className="flex gap-3">
              <Link
                href="/apply"
                className="flex-1 flex items-center justify-center gap-2 py-3 rounded-xl bg-primary hover:bg-primary-hover text-white font-bold text-sm transition-premium shadow-md min-h-[48px]"
              >
                Apply at This Rate <TrendingDown className="w-4 h-4" />
              </Link>
              <button
                id="share-emi-btn"
                type="button"
                onClick={handleShare}
                className="flex items-center gap-2 px-4 py-3 rounded-xl border border-zinc-200 text-sm font-semibold text-zinc-600 hover:border-primary/40 hover:text-primary transition-premium min-h-[48px]"
                aria-label="Copy link"
              >
                <Share2 className="w-4 h-4" />
                {copied ? <span className="text-xs text-primary">Copied!</span> : null}
              </button>
            </div>
          </div>
        </div>

        {/* Amortization Schedule */}
        <div className="bg-white rounded-2xl border border-zinc-100 shadow-sm overflow-hidden">
          <button
            id="toggle-amortization"
            type="button"
            onClick={() => setShowSchedule((v) => !v)}
            className="w-full flex items-center justify-between px-5 py-4 text-sm font-bold text-charcoal hover:bg-zinc-50 transition-colors min-h-[56px]"
          >
            <span>View Amortization Schedule ({tenure} payments)</span>
            <ChevronDown className={`w-4 h-4 text-primary transition-transform ${showSchedule ? "rotate-180" : ""}`} />
          </button>

          {showSchedule && (
            <motion.div initial={{ height: 0 }} animate={{ height: "auto" }} className="overflow-hidden">
              {/* Mobile — condensed cards */}
              <div className="md:hidden p-4 space-y-2 max-h-96 overflow-y-auto">
                {schedule.map((row) => (
                  <div key={row.month} className="grid grid-cols-3 gap-2 text-xs border-b border-zinc-50 pb-2">
                    <div><span className="text-zinc-400">M{row.month}</span><br /><span className="font-bold text-charcoal">{formatINR(row.emi)}</span></div>
                    <div><span className="text-zinc-400">Principal</span><br /><span className="font-semibold text-primary">{formatINR(row.principal)}</span></div>
                    <div><span className="text-zinc-400">Balance</span><br /><span className="font-semibold text-zinc-600">{formatINR(row.balance)}</span></div>
                  </div>
                ))}
              </div>
              {/* Desktop — full table */}
              <div className="hidden md:block overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="bg-zinc-50 border-y border-zinc-100 text-left">
                      {["Month", "EMI", "Principal", "Interest", "Balance"].map((h) => (
                        <th key={h} className="px-4 py-3 text-[11px] font-bold text-zinc-400 uppercase tracking-wider">{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {schedule.map((row) => (
                      <tr key={row.month} className="border-b border-zinc-50 hover:bg-primary/[0.02] transition-colors">
                        <td className="px-4 py-2.5 font-semibold text-zinc-500">{row.month}</td>
                        <td className="px-4 py-2.5 font-bold text-charcoal">{formatINR(row.emi)}</td>
                        <td className="px-4 py-2.5 text-primary font-semibold">{formatINR(row.principal)}</td>
                        <td className="px-4 py-2.5 text-red-500 font-semibold">{formatINR(row.interest)}</td>
                        <td className="px-4 py-2.5 text-zinc-500">{formatINR(row.balance)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </motion.div>
          )}
        </div>

        <p className="text-[11px] text-center text-zinc-400 px-4">
          * Indicative values using the reducing balance method. Actual EMI may vary based on your credit profile and lender terms.
        </p>
      </div>
    </div>
  );
}
