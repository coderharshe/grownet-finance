"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";

export default function PopupBanner() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    // Check if user has already dismissed the popup in the current session
    const isDismissed = sessionStorage.getItem("grownet-popup-dismissed");
    if (!isDismissed) {
      const timer = setTimeout(() => {
        setIsVisible(true);
      }, 3000); // 3 seconds delay for a premium user experience
      return () => clearTimeout(timer);
    }
  }, []);

  const handleClose = () => {
    setIsVisible(false);
    sessionStorage.setItem("grownet-popup-dismissed", "true");
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.6 }}
            exit={{ opacity: 0 }}
            onClick={handleClose}
            className="absolute inset-0 bg-black/70 backdrop-blur-sm"
          />

          {/* Modal Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            transition={{ type: "spring", damping: 25, stiffness: 300 }}
            className="relative w-full max-w-lg bg-zinc-950 rounded-3xl overflow-hidden shadow-2xl border border-zinc-800 flex flex-col items-center"
          >
            {/* Close Button */}
            <button
              onClick={handleClose}
              className="absolute top-4 right-4 z-10 w-9 h-9 flex items-center justify-center rounded-full bg-black/60 hover:bg-black/90 text-white hover:text-primary transition-premium"
              aria-label="Close banner"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Banner Image */}
            <div className="relative w-full aspect-video">
              <img
                src="/assets/static/media/bannerwithoutbutton.513c04ee7b9a25418608.png"
                alt="Grownet Finance Eligibility Check"
                className="w-full h-full object-cover"
              />
            </div>

            {/* CTA Content Section */}
            <div className="w-full p-6 text-center bg-gradient-to-b from-zinc-900 to-zinc-950 flex flex-col gap-4">
              <h3 className="text-xl font-bold text-white tracking-tight">
                Unlock Direct Credit Eligibility
              </h3>
              <p className="text-zinc-400 text-xs leading-relaxed max-w-sm mx-auto">
                Discover your pre-approved loan amounts and interest rates in 2 minutes. Transparent, fast, and 100% digital.
              </p>

              <div className="flex flex-col sm:flex-row gap-3 pt-2">
                <a
                  href="https://los.grownetfinance.com/customer-login"
                  target="_blank"
                  rel="noreferrer"
                  onClick={handleClose}
                  className="flex-1 py-3 px-5 text-sm font-bold text-white bg-primary hover:bg-primary-hover rounded-xl shadow-lg hover:shadow-primary/20 transform active:scale-95 transition-premium text-center"
                >
                  CHECK YOUR ELIGIBILITY
                </a>
                <button
                  onClick={handleClose}
                  className="py-3 px-5 text-sm font-semibold text-zinc-300 hover:text-white bg-zinc-800 hover:bg-zinc-700 rounded-xl transition-premium"
                >
                  Maybe Later
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
