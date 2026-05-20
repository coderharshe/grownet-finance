"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, Star, Quote } from "lucide-react";

interface Testimonial {
  name: string;
  city: string;
  loanType: string;
  rating: number;
  text: string;
  initials: string;
  color: string;
}

const testimonials: Testimonial[] = [
  {
    name: "Priya Sharma",
    city: "Pune",
    loanType: "Education Loan",
    rating: 5,
    text: "Grownet made my dream of studying abroad possible. The entire process was paperless and the disbursement went directly to my university. Zero stress, maximum support.",
    initials: "PS",
    color: "bg-primary",
  },
  {
    name: "Rahul Mehta",
    city: "Mumbai",
    loanType: "Loan Against Mutual Funds",
    rating: 5,
    text: "Got ₹15 Lakhs in 24 hours without selling a single unit of my investments. The interest rate was far better than any personal loan I had checked. Highly recommended!",
    initials: "RM",
    color: "bg-secondary",
  },
  {
    name: "Ananya Patel",
    city: "Ahmedabad",
    loanType: "Healthcare Loan",
    rating: 5,
    text: "During my father's surgery, Grownet approved our healthcare loan within hours. The amount was sent directly to the hospital. I can't thank them enough.",
    initials: "AP",
    color: "bg-blue-500",
  },
  {
    name: "Vikram Nair",
    city: "Bengaluru",
    loanType: "Travel Loan",
    rating: 5,
    text: "Booked my Europe trip without touching my savings. The disbursement went directly to my travel agency. Flexible EMIs made it completely stress-free.",
    initials: "VN",
    color: "bg-purple-500",
  },
  {
    name: "Sneha Reddy",
    city: "Hyderabad",
    loanType: "Personal Loan",
    rating: 5,
    text: "Needed funds urgently for home renovation. Grownet processed everything digitally in one day. Transparent charges with absolutely no hidden fees.",
    initials: "SR",
    color: "bg-rose-500",
  },
  {
    name: "Arjun Desai",
    city: "Surat",
    loanType: "Education Loan",
    rating: 5,
    text: "The moratorium period option was a lifesaver. I could focus on my studies without worrying about EMIs until I secured a job. Ethical and transparent throughout.",
    initials: "AD",
    color: "bg-amber-500",
  },
];

export default function TestimonialsCarousel() {
  const [current, setCurrent] = useState(0);

  const prev = () => setCurrent((c) => (c - 1 + testimonials.length) % testimonials.length);
  const next = () => setCurrent((c) => (c + 1) % testimonials.length);

  // Show 3 visible cards on desktop, 1 on mobile
  const visible = [
    testimonials[(current) % testimonials.length],
    testimonials[(current + 1) % testimonials.length],
    testimonials[(current + 2) % testimonials.length],
  ];

  return (
    <div className="relative">
      {/* Desktop 3-card grid */}
      <div className="hidden md:grid md:grid-cols-3 gap-6">
        {visible.map((t, idx) => (
          <motion.div
            key={`${t.name}-${idx}`}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.08 }}
            className="bg-white rounded-2xl border border-zinc-100 p-6 shadow-sm hover:shadow-md transition-premium flex flex-col"
          >
            <Quote className="w-6 h-6 text-primary/20 mb-3" />
            <p className="text-sm text-zinc-600 leading-relaxed flex-1 italic">&ldquo;{t.text}&rdquo;</p>
            <div className="mt-5 flex items-center gap-3 pt-4 border-t border-zinc-50">
              <div className={`w-10 h-10 rounded-full ${t.color} text-white flex items-center justify-center text-xs font-bold flex-shrink-0`}>
                {t.initials}
              </div>
              <div>
                <p className="text-sm font-bold text-charcoal">{t.name}</p>
                <p className="text-[11px] text-zinc-400">{t.city} · {t.loanType}</p>
              </div>
              <div className="ml-auto flex items-center gap-0.5">
                {Array.from({ length: t.rating }).map((_, i) => (
                  <Star key={i} className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                ))}
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Mobile single card */}
      <div className="md:hidden">
        <AnimatePresence mode="wait">
          <motion.div
            key={current}
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -40 }}
            transition={{ type: "spring", damping: 22 }}
            className="bg-white rounded-2xl border border-zinc-100 p-6 shadow-sm"
          >
            <Quote className="w-6 h-6 text-primary/20 mb-3" />
            <p className="text-sm text-zinc-600 leading-relaxed italic">&ldquo;{testimonials[current].text}&rdquo;</p>
            <div className="mt-5 flex items-center gap-3 pt-4 border-t border-zinc-50">
              <div className={`w-10 h-10 rounded-full ${testimonials[current].color} text-white flex items-center justify-center text-xs font-bold flex-shrink-0`}>
                {testimonials[current].initials}
              </div>
              <div>
                <p className="text-sm font-bold text-charcoal">{testimonials[current].name}</p>
                <p className="text-[11px] text-zinc-400">{testimonials[current].city} · {testimonials[current].loanType}</p>
              </div>
              <div className="ml-auto flex items-center gap-0.5">
                {Array.from({ length: testimonials[current].rating }).map((_, i) => (
                  <Star key={i} className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                ))}
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Navigation */}
      <div className="flex items-center justify-center gap-4 mt-8">
        <button
          onClick={prev}
          id="testimonials-prev"
          aria-label="Previous testimonial"
          className="w-10 h-10 rounded-full border border-zinc-200 flex items-center justify-center text-zinc-500 hover:border-primary hover:text-primary transition-premium"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>
        <div className="flex items-center gap-2">
          {testimonials.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setCurrent(idx)}
              aria-label={`Go to testimonial ${idx + 1}`}
              className={`h-2 rounded-full transition-all duration-300 ${
                idx === current ? "w-6 bg-primary" : "w-2 bg-zinc-200 hover:bg-zinc-300"
              }`}
            />
          ))}
        </div>
        <button
          onClick={next}
          id="testimonials-next"
          aria-label="Next testimonial"
          className="w-10 h-10 rounded-full border border-zinc-200 flex items-center justify-center text-zinc-500 hover:border-primary hover:text-primary transition-premium"
        >
          <ChevronRight className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
}
