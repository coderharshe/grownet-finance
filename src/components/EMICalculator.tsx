"use client";

import React, { useState, useEffect } from "react";
import { ArrowRight } from "lucide-react";

interface EMICalculatorProps {
  minAmount: number;
  maxAmount: number;
  defaultAmount: number;
  amountStep: number;
  minRate: number;
  maxRate: number;
  defaultRate: number;
  rateStep: number;
  minTenure: number;
  maxTenure: number;
  defaultTenure: number;
  tenureStep: number;
  isSimpleFlat?: boolean;
  applyUrl?: string;
  tenureType?: "months" | "years";
}

export default function EMICalculator({
  minAmount,
  maxAmount,
  defaultAmount,
  amountStep,
  minRate,
  maxRate,
  defaultRate,
  rateStep,
  minTenure,
  maxTenure,
  defaultTenure,
  tenureStep,
  isSimpleFlat = false,
  applyUrl = "https://los.grownetfinance.com/customer-login",
  tenureType = "months",
}: EMICalculatorProps) {
  const [amount, setAmount] = useState(defaultAmount);
  const [rate, setRate] = useState(defaultRate);
  const [tenure, setTenure] = useState(defaultTenure);

  const [monthlyEMI, setMonthlyEMI] = useState(0);
  const [totalInterest, setTotalInterest] = useState(0);
  const [totalAmount, setTotalAmount] = useState(0);

  useEffect(() => {
    // Convert tenure to months if it's specified in years (though we pass months usually)
    const totalMonths = tenure;

    if (isSimpleFlat) {
      // Simple Interest Flat Rate Formula
      // Total Interest = P * R * T (T is in years)
      const years = totalMonths / 12;
      const calculatedInterest = amount * (rate / 100) * years;
      const calculatedTotal = amount + calculatedInterest;
      const calculatedEMI = calculatedTotal / totalMonths;

      setTotalInterest(calculatedInterest);
      setTotalAmount(calculatedTotal);
      setMonthlyEMI(calculatedEMI);
    } else {
      // Standard Compounding EMI Formula
      // EMI = [P * r * (1 + r)^n] / [(1 + r)^n - 1]
      const monthlyRate = rate / 12 / 100;
      
      if (monthlyRate === 0) {
        setMonthlyEMI(amount / totalMonths);
        setTotalInterest(0);
        setTotalAmount(amount);
      } else {
        const compoundingFactor = Math.pow(1 + monthlyRate, totalMonths);
        const calculatedEMI = (amount * monthlyRate * compoundingFactor) / (compoundingFactor - 1);
        const calculatedTotal = calculatedEMI * totalMonths;
        const calculatedInterest = calculatedTotal - amount;

        setMonthlyEMI(calculatedEMI);
        setTotalInterest(calculatedInterest);
        setTotalAmount(calculatedTotal);
      }
    }
  }, [amount, rate, tenure, isSimpleFlat]);

  // Format currency in Indian Rupees format (e.g., Lakhs/Crores grouping)
  const formatRupee = (value: number) => {
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 0,
    }).format(value);
  };

  // Pie chart calculation
  const total = amount + totalInterest;
  const principalPercentage = total > 0 ? (amount / total) * 100 : 50;
  const interestPercentage = total > 0 ? (totalInterest / total) * 100 : 50;

  // SVG Pie values
  const radius = 50;
  const circumference = 2 * Math.PI * radius;
  const principalStrokeDashoffset = circumference - (circumference * principalPercentage) / 100;
  const interestStrokeDashoffset = circumference - (circumference * interestPercentage) / 100;

  return (
    <div className="bg-white border border-zinc-200 rounded-3xl p-6 sm:p-8 shadow-premium grid grid-cols-1 lg:grid-cols-12 gap-8 text-left">
      {/* Input controls (Sliders) */}
      <div className="lg:col-span-7 space-y-6">
        {/* Slider 1: Loan Amount */}
        <div className="space-y-3">
          <div className="flex justify-between items-center">
            <span className="text-xs sm:text-sm font-bold text-zinc-500">Loan Amount</span>
            <div className="flex items-center space-x-1 bg-zinc-50 border border-zinc-200 rounded-xl px-3 py-1 font-display font-extrabold text-charcoal text-sm sm:text-base">
              <span className="text-primary">₹</span>
              <input
                type="number"
                min={minAmount}
                max={maxAmount}
                step={amountStep}
                value={amount}
                onChange={(e) => {
                  const val = Number(e.target.value);
                  if (val >= minAmount && val <= maxAmount) setAmount(val);
                }}
                className="w-24 bg-transparent outline-none border-none text-right font-display"
              />
            </div>
          </div>
          <input
            type="range"
            min={minAmount}
            max={maxAmount}
            step={amountStep}
            value={amount}
            onChange={(e) => setAmount(Number(e.target.value))}
            className="w-full h-2 bg-zinc-100 rounded-lg appearance-none cursor-pointer accent-primary"
          />
          <div className="flex justify-between text-[10px] font-bold text-zinc-400">
            <span>{formatRupee(minAmount)}</span>
            <span>{formatRupee(maxAmount)}</span>
          </div>
        </div>

        {/* Slider 2: Rate of Interest */}
        <div className="space-y-3">
          <div className="flex justify-between items-center">
            <span className="text-xs sm:text-sm font-bold text-zinc-500">Rate of Interest (P.a)</span>
            <div className="flex items-center space-x-1 bg-zinc-50 border border-zinc-200 rounded-xl px-3 py-1 font-display font-extrabold text-charcoal text-sm sm:text-base">
              <input
                type="number"
                min={minRate}
                max={maxRate}
                step={rateStep}
                value={rate}
                onChange={(e) => {
                  const val = Number(e.target.value);
                  if (val >= minRate && val <= maxRate) setRate(val);
                }}
                className="w-12 bg-transparent outline-none border-none text-right font-display"
              />
              <span className="text-primary">%</span>
            </div>
          </div>
          <input
            type="range"
            min={minRate}
            max={maxRate}
            step={rateStep}
            value={rate}
            onChange={(e) => setRate(Number(e.target.value))}
            className="w-full h-2 bg-zinc-100 rounded-lg appearance-none cursor-pointer accent-primary"
          />
          <div className="flex justify-between text-[10px] font-bold text-zinc-400">
            <span>{minRate}%</span>
            <span>{maxRate}%</span>
          </div>
        </div>

        {/* Slider 3: Loan Tenure */}
        <div className="space-y-3">
          <div className="flex justify-between items-center">
            <span className="text-xs sm:text-sm font-bold text-zinc-500">
              Loan Tenure ({tenureType === "months" ? "Months" : "Years"})
            </span>
            <div className="flex items-center space-x-1 bg-zinc-50 border border-zinc-200 rounded-xl px-3 py-1 font-display font-extrabold text-charcoal text-sm sm:text-base">
              <input
                type="number"
                min={minTenure}
                max={maxTenure}
                step={tenureStep}
                value={tenure}
                onChange={(e) => {
                  const val = Number(e.target.value);
                  if (val >= minTenure && val <= maxTenure) setTenure(val);
                }}
                className="w-12 bg-transparent outline-none border-none text-right font-display"
              />
              <span className="text-primary text-xs font-bold uppercase">
                {tenureType === "months" ? "M" : "Y"}
              </span>
            </div>
          </div>
          <input
            type="range"
            min={minTenure}
            max={maxTenure}
            step={tenureStep}
            value={tenure}
            onChange={(e) => setTenure(Number(e.target.value))}
            className="w-full h-2 bg-zinc-100 rounded-lg appearance-none cursor-pointer accent-primary"
          />
          <div className="flex justify-between text-[10px] font-bold text-zinc-400">
            <span>{minTenure} {tenureType === "months" ? "Months" : "Years"}</span>
            <span>{maxTenure} {tenureType === "months" ? "Months" : "Years"}</span>
          </div>
        </div>

        {/* Total Cost Display box */}
        <div className="bg-zinc-50 border border-zinc-150 rounded-2xl p-5 flex justify-between items-center">
          <span className="text-xs sm:text-sm font-bold text-zinc-500">Total Amount Payable</span>
          <span className="font-display text-lg sm:text-xl font-black text-charcoal">
            {formatRupee(totalAmount)}
          </span>
        </div>
      </div>

      {/* Visual Chart and Calculation Output */}
      <div className="lg:col-span-5 flex flex-col justify-between items-center bg-zinc-50/50 border border-zinc-200 rounded-3xl p-6 sm:p-8 space-y-6">
        {/* Responsive Custom SVG Donut Chart */}
        <div className="relative w-44 h-44 flex items-center justify-center">
          <svg className="w-full h-full transform -rotate-90" viewBox="0 0 120 120">
            {/* Background base circle */}
            <circle
              cx="60"
              cy="60"
              r={radius}
              className="stroke-zinc-200"
              strokeWidth="14"
              fill="transparent"
            />
            {/* Principal Circle segment (Green) */}
            <circle
              cx="60"
              cy="60"
              r={radius}
              className="stroke-primary transition-all duration-300"
              strokeWidth="14"
              fill="transparent"
              strokeDasharray={circumference}
              strokeDashoffset={principalStrokeDashoffset}
            />
            {/* Interest Circle segment (Gold) */}
            <circle
              cx="60"
              cy="60"
              r={radius}
              className="stroke-secondary transition-all duration-300"
              strokeWidth="14"
              fill="transparent"
              strokeDasharray={circumference}
              strokeDashoffset={interestStrokeDashoffset}
              transform={`rotate(${(principalPercentage / 100) * 360} 60 60)`}
            />
          </svg>
          {/* Inner details tag */}
          <div className="absolute text-center">
            <span className="text-[10px] uppercase font-extrabold tracking-wider text-zinc-400 block">
              Monthly EMI
            </span>
            <span className="font-display text-lg sm:text-xl font-black text-charcoal block">
              {formatRupee(monthlyEMI)}
            </span>
          </div>
        </div>

        {/* Legend metrics & numerical values */}
        <div className="w-full space-y-3">
          <div className="flex items-center justify-between text-xs sm:text-sm font-semibold">
            <div className="flex items-center space-x-2">
              <div className="w-3.5 h-3.5 rounded-md bg-primary" />
              <span className="text-zinc-500">Principal Loan</span>
            </div>
            <span className="text-charcoal font-bold">{formatRupee(amount)}</span>
          </div>
          <div className="flex items-center justify-between text-xs sm:text-sm font-semibold">
            <div className="flex items-center space-x-2">
              <div className="w-3.5 h-3.5 rounded-md bg-secondary" />
              <span className="text-zinc-500">Total Interest</span>
            </div>
            <span className="text-charcoal font-bold">{formatRupee(totalInterest)}</span>
          </div>
        </div>

        {/* Apply CTA Button */}
        <a
          href={applyUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="w-full py-4 rounded-2xl bg-primary hover:bg-primary-hover text-white text-xs sm:text-sm font-bold flex items-center justify-center space-x-2 shadow-lg shadow-primary/20 transition-premium"
        >
          <span>Apply Now</span>
          <ArrowRight className="w-4.5 h-4.5" />
        </a>
      </div>
    </div>
  );
}
