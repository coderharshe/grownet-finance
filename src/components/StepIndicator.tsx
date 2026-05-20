"use client";

import React from "react";
import { motion } from "framer-motion";
import { Check } from "lucide-react";

interface StepIndicatorProps {
  steps: string[];
  currentStep: number;
  className?: string;
}

export default function StepIndicator({ steps, currentStep, className = "" }: StepIndicatorProps) {
  return (
    <div className={`w-full ${className}`}>
      {/* Progress bar */}
      <div className="relative h-1.5 bg-zinc-100 rounded-full mb-6 overflow-hidden">
        <motion.div
          className="absolute inset-y-0 left-0 bg-primary rounded-full"
          animate={{ width: `${((currentStep) / (steps.length - 1)) * 100}%` }}
          transition={{ duration: 0.4, ease: "easeInOut" }}
        />
      </div>

      {/* Step indicators */}
      <div className="flex items-start justify-between">
        {steps.map((label, idx) => {
          const isCompleted = idx < currentStep;
          const isActive = idx === currentStep;

          return (
            <div key={label} className="flex flex-col items-center gap-1.5 flex-1">
              <motion.div
                animate={{
                  backgroundColor: isCompleted ? "#009b35" : isActive ? "#009b35" : "#e4e4e7",
                  borderColor: isCompleted ? "#009b35" : isActive ? "#009b35" : "#e4e4e7",
                  scale: isActive ? 1.1 : 1,
                }}
                transition={{ duration: 0.3 }}
                className="w-8 h-8 rounded-full border-2 flex items-center justify-center"
              >
                {isCompleted ? (
                  <Check className="w-4 h-4 text-white" />
                ) : (
                  <span className={`text-xs font-bold ${isActive ? "text-white" : "text-zinc-400"}`}>
                    {idx + 1}
                  </span>
                )}
              </motion.div>
              <span className={`text-[10px] font-semibold text-center leading-tight hidden sm:block ${
                isActive ? "text-primary" : isCompleted ? "text-zinc-500" : "text-zinc-300"
              }`}>
                {label}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
