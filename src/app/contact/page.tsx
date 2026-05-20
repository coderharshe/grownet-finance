"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { MapPin, Mail, Phone, Globe, CheckCircle, Send } from "lucide-react";
import Link from "next/link";

interface StateCityMap {
  [key: string]: string[];
}

const stateCities: StateCityMap = {
  Maharashtra: ["Pune", "Mumbai", "Nagpur", "Nashik", "Thane", "Aurangabad", "Navi Mumbai"],
  "Delhi/NCR": ["New Delhi", "Gurugram", "Noida", "Faridabad", "Ghaziabad"],
  Gujarat: ["Ahmedabad", "Surat", "Vadodara", "Rajkot", "Gandhinagar"],
  Karnataka: ["Bengaluru", "Mysuru", "Hubballi", "Mangaluru", "Belagavi"],
};

export default function Contact() {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    loanType: "",
    state: "",
    city: "",
    pinCode: "",
    employmentStatus: "Salaried",
    message: "",
    consent: false,
  });

  const [cities, setCities] = useState<string[]>([]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [errors, setErrors] = useState<{ [key: string]: string }>({});

  const handleStateChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const selectedState = e.target.value;
    setFormData((prev) => ({ ...prev, state: selectedState, city: "" }));
    if (selectedState && stateCities[selectedState]) {
      setCities(stateCities[selectedState]);
    } else {
      setCities([]);
    }
  };

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  const handleCheckboxChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, checked } = e.target;
    setFormData((prev) => ({ ...prev, [name]: checked }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  const validate = () => {
    const newErrors: { [key: string]: string } = {};
    if (!formData.firstName.trim()) newErrors.firstName = "First name is required";
    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = "Please enter a valid email address";
    }
    if (!formData.phone.trim()) {
      newErrors.phone = "Phone number is required";
    } else if (!/^\d{10}$/.test(formData.phone.replace(/[^0-9]/g, ""))) {
      newErrors.phone = "Please enter a valid 10-digit number";
    }
    if (!formData.loanType) newErrors.loanType = "Please select a loan type";
    if (!formData.state) newErrors.state = "Please select a state";
    if (!formData.city) newErrors.city = "Please select a city";
    if (!formData.pinCode.trim()) {
      newErrors.pinCode = "Pin code is required";
    } else if (!/^\d{6}$/.test(formData.pinCode)) {
      newErrors.pinCode = "Please enter a valid 6-digit pin code";
    }
    if (!formData.consent) newErrors.consent = "You must provide your consent to proceed";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);
    // Simulate API request
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
      setFormData({
        firstName: "",
        lastName: "",
        email: "",
        phone: "",
        loanType: "",
        state: "",
        city: "",
        pinCode: "",
        employmentStatus: "Salaried",
        message: "",
        consent: false,
      });
      setCities([]);
    }, 1500);
  };

  return (
    <div className="flex-1 bg-white text-charcoal">
      {/* 1. Page Header Banner */}
      <section className="relative w-full h-[300px] sm:h-[400px] overflow-hidden flex items-center bg-black">
        <div className="absolute inset-0 z-0">
          <img
            src="/assets/static/media/contactImage.e6716affe5243355321e.jpg"
            alt="Contact Us Banner"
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
              Get In Touch
            </span>
            <h1 className="font-display text-4xl sm:text-5xl font-black text-white leading-none">
              Contact Us
            </h1>
            <div className="flex items-center space-x-2 text-zinc-300 font-semibold text-xs sm:text-sm">
              <Link href="/" className="hover:text-primary transition-colors">
                Home
              </Link>
              <span>&gt;</span>
              <span className="text-white">Contact</span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 2. Main Contact Form & Details Section */}
      <section className="py-20 bg-zinc-50 border-b border-zinc-150">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
            {/* Form Column */}
            <div className="lg:col-span-8 bg-white border border-zinc-200 rounded-3xl p-6 sm:p-10 shadow-sm relative overflow-hidden flex flex-col justify-between">
              {isSuccess ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex flex-col items-center justify-center text-center py-20 space-y-6"
                >
                  <div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                    <CheckCircle className="w-12 h-12" />
                  </div>
                  <div className="space-y-2">
                    <h3 className="font-display text-2xl font-extrabold text-charcoal">
                      Thank You For Contacting Us!
                    </h3>
                    <p className="text-zinc-500 text-sm sm:text-base max-w-md mx-auto">
                      Your eligibility request and enquiry has been successfully logged. Our credit team will review your application and contact you shortly.
                    </p>
                  </div>
                  <button
                    onClick={() => setIsSuccess(false)}
                    className="px-6 py-3 bg-primary hover:bg-primary-hover text-white font-bold rounded-xl shadow-md transition-premium"
                  >
                    Send Another Message
                  </button>
                </motion.div>
              ) : (
                <div className="space-y-8 text-left">
                  <div className="space-y-2">
                    <h3 className="font-display text-2xl font-extrabold text-charcoal">
                      Please fill this form to contact with us.
                    </h3>
                    <p className="text-zinc-500 text-sm">
                      Fields marked with <span className="text-red-500">*</span> are mandatory.
                    </p>
                  </div>

                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      <div className="space-y-1">
                        <label className="text-xs font-bold uppercase tracking-wider text-zinc-500">
                          First Name <span className="text-red-500">*</span>
                        </label>
                        <input
                          type="text"
                          name="firstName"
                          value={formData.firstName}
                          onChange={handleInputChange}
                          placeholder="Enter first name"
                          className={`w-full px-4 py-3 bg-zinc-50 border ${
                            errors.firstName ? "border-red-500" : "border-zinc-200"
                          } rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all text-sm`}
                        />
                        {errors.firstName && (
                          <p className="text-red-500 text-xs font-semibold">{errors.firstName}</p>
                        )}
                      </div>

                      <div className="space-y-1">
                        <label className="text-xs font-bold uppercase tracking-wider text-zinc-500">
                          Last Name
                        </label>
                        <input
                          type="text"
                          name="lastName"
                          value={formData.lastName}
                          onChange={handleInputChange}
                          placeholder="Enter last name"
                          className="w-full px-4 py-3 bg-zinc-50 border border-zinc-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all text-sm"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      <div className="space-y-1">
                        <label className="text-xs font-bold uppercase tracking-wider text-zinc-500">
                          Email Address <span className="text-red-500">*</span>
                        </label>
                        <input
                          type="email"
                          name="email"
                          value={formData.email}
                          onChange={handleInputChange}
                          placeholder="Enter email address"
                          className={`w-full px-4 py-3 bg-zinc-50 border ${
                            errors.email ? "border-red-500" : "border-zinc-200"
                          } rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all text-sm`}
                        />
                        {errors.email && (
                          <p className="text-red-500 text-xs font-semibold">{errors.email}</p>
                        )}
                      </div>

                      <div className="space-y-1">
                        <label className="text-xs font-bold uppercase tracking-wider text-zinc-500">
                          Contact Number <span className="text-red-500">*</span>
                        </label>
                        <input
                          type="tel"
                          name="phone"
                          value={formData.phone}
                          onChange={handleInputChange}
                          placeholder="Enter 10-digit mobile number"
                          className={`w-full px-4 py-3 bg-zinc-50 border ${
                            errors.phone ? "border-red-500" : "border-zinc-200"
                          } rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all text-sm`}
                        />
                        {errors.phone && (
                          <p className="text-red-500 text-xs font-semibold">{errors.phone}</p>
                        )}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      <div className="space-y-1">
                        <label className="text-xs font-bold uppercase tracking-wider text-zinc-500">
                          Type of Loan <span className="text-red-500">*</span>
                        </label>
                        <select
                          name="loanType"
                          value={formData.loanType}
                          onChange={handleInputChange}
                          className={`w-full px-4 py-3 bg-zinc-50 border ${
                            errors.loanType ? "border-red-500" : "border-zinc-200"
                          } rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all text-sm`}
                        >
                          <option value="">Select a loan type</option>
                          <option value="Travel Loan">Travel Loan</option>
                          <option value="Healthcare Loan">Healthcare Loan</option>
                          <option value="Education Loan">Education Loan</option>
                          <option value="Loan Against Mutual Funds">Loan Against Mutual Funds</option>
                          <option value="Personal Loan">Personal Loan</option>
                        </select>
                        {errors.loanType && (
                          <p className="text-red-500 text-xs font-semibold">{errors.loanType}</p>
                        )}
                      </div>

                      <div className="space-y-1">
                        <label className="text-xs font-bold uppercase tracking-wider text-zinc-500">
                          Country
                        </label>
                        <select
                          disabled
                          className="w-full px-4 py-3 bg-zinc-100 border border-zinc-200 text-zinc-500 rounded-xl focus:outline-none text-sm cursor-not-allowed"
                        >
                          <option>India</option>
                        </select>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                      <div className="space-y-1">
                        <label className="text-xs font-bold uppercase tracking-wider text-zinc-500">
                          State <span className="text-red-500">*</span>
                        </label>
                        <select
                          name="state"
                          value={formData.state}
                          onChange={handleStateChange}
                          className={`w-full px-4 py-3 bg-zinc-50 border ${
                            errors.state ? "border-red-500" : "border-zinc-200"
                          } rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all text-sm`}
                        >
                          <option value="">Select a state</option>
                          {Object.keys(stateCities).map((s) => (
                            <option key={s} value={s}>
                              {s}
                            </option>
                          ))}
                        </select>
                        {errors.state && (
                          <p className="text-red-500 text-xs font-semibold">{errors.state}</p>
                        )}
                      </div>

                      <div className="space-y-1">
                        <label className="text-xs font-bold uppercase tracking-wider text-zinc-500">
                          City <span className="text-red-500">*</span>
                        </label>
                        <select
                          name="city"
                          value={formData.city}
                          onChange={handleInputChange}
                          disabled={!formData.state}
                          className={`w-full px-4 py-3 bg-zinc-50 border ${
                            errors.city ? "border-red-500" : "border-zinc-200"
                          } rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all text-sm ${
                            !formData.state ? "opacity-50 cursor-not-allowed" : ""
                          }`}
                        >
                          <option value="">Select a city</option>
                          {cities.map((c) => (
                            <option key={c} value={c}>
                              {c}
                            </option>
                          ))}
                        </select>
                        {errors.city && (
                          <p className="text-red-500 text-xs font-semibold">{errors.city}</p>
                        )}
                      </div>

                      <div className="space-y-1">
                        <label className="text-xs font-bold uppercase tracking-wider text-zinc-500">
                          Pin Code <span className="text-red-500">*</span>
                        </label>
                        <input
                          type="text"
                          name="pinCode"
                          maxLength={6}
                          value={formData.pinCode}
                          onChange={handleInputChange}
                          placeholder="Pin code"
                          className={`w-full px-4 py-3 bg-zinc-50 border ${
                            errors.pinCode ? "border-red-500" : "border-zinc-200"
                          } rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all text-sm`}
                        />
                        {errors.pinCode && (
                          <p className="text-red-500 text-xs font-semibold">{errors.pinCode}</p>
                        )}
                      </div>
                    </div>

                    <div className="space-y-2">
                      <label className="text-xs font-bold uppercase tracking-wider text-zinc-500 block">
                        Employment Type
                      </label>
                      <div className="flex space-x-6">
                        <label className="flex items-center space-x-2 text-sm font-semibold cursor-pointer">
                          <input
                            type="radio"
                            name="employmentStatus"
                            value="Salaried"
                            checked={formData.employmentStatus === "Salaried"}
                            onChange={handleInputChange}
                            className="w-4 h-4 text-primary focus:ring-primary/20 border-zinc-300"
                          />
                          <span>Salaried</span>
                        </label>
                        <label className="flex items-center space-x-2 text-sm font-semibold cursor-pointer">
                          <input
                            type="radio"
                            name="employmentStatus"
                            value="Self Business"
                            checked={formData.employmentStatus === "Self Business"}
                            onChange={handleInputChange}
                            className="w-4 h-4 text-primary focus:ring-primary/20 border-zinc-300"
                          />
                          <span>Self Business</span>
                        </label>
                      </div>
                    </div>

                    <div className="space-y-1">
                      <label className="text-xs font-bold uppercase tracking-wider text-zinc-500">
                        Your Message
                      </label>
                      <textarea
                        name="message"
                        value={formData.message}
                        onChange={handleInputChange}
                        rows={4}
                        placeholder="Tell us about your loan needs..."
                        className="w-full px-4 py-3 bg-zinc-50 border border-zinc-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all text-sm"
                      />
                    </div>

                    <div className="space-y-1">
                      <label className="flex items-start space-x-3 cursor-pointer">
                        <input
                          type="checkbox"
                          name="consent"
                          checked={formData.consent}
                          onChange={handleCheckboxChange}
                          className="mt-1 w-4 h-4 text-primary rounded border-zinc-300 focus:ring-primary/20"
                        />
                        <span className="text-xs text-zinc-500 leading-tight">
                          I give consent to the company to evaluate my eligibility for the proposed
                          loan and company or its associates may contact me in this regard. <span className="text-red-500">*</span>
                        </span>
                      </label>
                      {errors.consent && (
                        <p className="text-red-500 text-xs font-semibold mt-1">{errors.consent}</p>
                      )}
                    </div>

                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full flex items-center justify-center space-x-2 py-4 bg-primary hover:bg-primary-hover text-white font-bold rounded-xl shadow-lg hover:shadow-primary/20 transition-premium cursor-pointer disabled:opacity-75 disabled:cursor-not-allowed"
                    >
                      {isSubmitting ? (
                        <span>Submitting Application...</span>
                      ) : (
                        <>
                          <Send className="w-4 h-4" />
                          <span>Submit Details</span>
                        </>
                      )}
                    </button>
                  </form>
                </div>
              )}
            </div>

            {/* Info Column */}
            <div className="lg:col-span-4 bg-obsidian text-white rounded-3xl p-8 sm:p-10 shadow-sm flex flex-col justify-between space-y-12">
              <div className="space-y-8 text-left">
                <div className="space-y-2">
                  <span className="text-xs uppercase font-extrabold tracking-widest text-primary">
                    Contact Information
                  </span>
                  <h3 className="font-display text-2xl sm:text-3xl font-black">
                    Get in Touch
                  </h3>
                  <p className="text-zinc-400 text-sm">
                    Have questions about our credit pipeline or need help? Reach out directly.
                  </p>
                </div>

                <div className="space-y-6">
                  {/* Address */}
                  <div className="flex items-start space-x-4">
                    <div className="w-10 h-10 rounded-xl bg-zinc-800 flex items-center justify-center flex-shrink-0 text-primary">
                      <MapPin className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="text-xs uppercase font-extrabold tracking-wider text-zinc-400">
                        Corporate Headquarter
                      </h4>
                      <p className="text-sm font-semibold mt-1 text-zinc-200">
                        FL.No.P1 -004, Pentagon, Magarpatta City, Pune, MH, India, 411028
                      </p>
                    </div>
                  </div>

                  {/* Email */}
                  <div className="flex items-start space-x-4">
                    <div className="w-10 h-10 rounded-xl bg-zinc-800 flex items-center justify-center flex-shrink-0 text-primary">
                      <Mail className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="text-xs uppercase font-extrabold tracking-wider text-zinc-400">
                        Email Address
                      </h4>
                      <a
                        href="mailto:customercare@grownetfinance.com"
                        className="text-sm font-semibold mt-1 block hover:text-primary transition-colors text-zinc-200"
                      >
                        customercare@grownetfinance.com
                      </a>
                    </div>
                  </div>

                  {/* Phone */}
                  <div className="flex items-start space-x-4">
                    <div className="w-10 h-10 rounded-xl bg-zinc-800 flex items-center justify-center flex-shrink-0 text-primary">
                      <Phone className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="text-xs uppercase font-extrabold tracking-wider text-zinc-400">
                        Phone &amp; Call Center
                      </h4>
                      <a
                        href="tel:+918484969919"
                        className="text-sm font-semibold mt-1 block hover:text-primary transition-colors text-zinc-200"
                      >
                        +91 8484969919
                      </a>
                    </div>
                  </div>
                </div>
              </div>

              {/* Social Channels */}
              <div className="space-y-4 text-left border-t border-zinc-800 pt-8">
                <h4 className="text-xs uppercase font-extrabold tracking-wider text-zinc-400">
                  Connect on Social Channels
                </h4>
                <div className="flex space-x-3">
                  <a
                    href="https://www.facebook.com/people/Grownet-Finance/61555717733460/"
                    target="_blank"
                    rel="noreferrer"
                    className="w-10 h-10 rounded-xl bg-zinc-800 hover:bg-primary flex items-center justify-center text-zinc-300 hover:text-white transition-all shadow-md"
                  >
                    <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                      <path d="M22 12c0-5.52-4.48-10-10-10S2 6.48 2 12c0 4.84 3.44 8.87 8 9.8V15H8v-3h2V9.5C10 7.57 11.57 6 13.5 6H16v3h-2c-.55 0-1 .45-1 1v2h3v3h-3v6.8c4.56-.93 8-4.96 8-9.8z" />
                    </svg>
                  </a>
                  <a
                    href="https://twitter.com/grownetfinance"
                    target="_blank"
                    rel="noreferrer"
                    className="w-10 h-10 rounded-xl bg-zinc-800 hover:bg-primary flex items-center justify-center text-zinc-300 hover:text-white transition-all shadow-md"
                  >
                    <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                    </svg>
                  </a>
                  <a
                    href="https://www.instagram.com/grownetfinance/"
                    target="_blank"
                    rel="noreferrer"
                    className="w-10 h-10 rounded-xl bg-zinc-800 hover:bg-primary flex items-center justify-center text-zinc-300 hover:text-white transition-all shadow-md"
                  >
                    <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.051.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881z" />
                    </svg>
                  </a>
                  <a
                    href="https://www.linkedin.com/company/grownet-finance/"
                    target="_blank"
                    rel="noreferrer"
                    className="w-10 h-10 rounded-xl bg-zinc-800 hover:bg-primary flex items-center justify-center text-zinc-300 hover:text-white transition-all shadow-md"
                  >
                    <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                      <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
                    </svg>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Jurisdictional Office Support Cards */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
            <span className="text-xs uppercase font-extrabold tracking-widest text-primary px-3 py-1 bg-primary/10 rounded-full">
              Regional Operations
            </span>
            <h2 className="font-display text-3xl font-extrabold text-charcoal">
              We’d love to hear from you
            </h2>
            <p className="text-zinc-500 text-sm">
              We provide local credit pipelines and customer support in our active regional jurisdictions.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                state: "Maharashtra",
                icon: "/assets/external/api_grownetfinance_com/uploads/media/LfKeW5jSHcOKEsIeOAea_1701341181.svg",
              },
              {
                state: "Delhi NCR",
                icon: "/assets/external/api_grownetfinance_com/uploads/media/JtwUHnPp3HS1fAPyFwFH_1701341228.svg",
              },
              {
                state: "Gujarat",
                icon: "/assets/external/api_grownetfinance_com/uploads/media/b3DnE8jTcGVoL2OSoVL1_1701341259.svg",
              },
              {
                state: "Karnataka",
                icon: "/assets/external/api_grownetfinance_com/uploads/media/VNSeNlbpbJKtmTY1SVxf_1701341292.svg",
              },
            ].map((office) => (
              <div
                key={office.state}
                className="bg-zinc-50 border border-zinc-200 hover:border-primary/20 rounded-2xl p-6 text-center space-y-4 hover:shadow-lg transition-premium"
              >
                <div className="w-16 h-16 rounded-2xl bg-white border border-zinc-150 flex items-center justify-center mx-auto shadow-sm">
                  <img
                    src={office.icon}
                    alt={office.state}
                    className="w-10 h-10 object-contain"
                  />
                </div>
                <div className="space-y-1">
                  <h4 className="text-base font-extrabold text-charcoal">{office.state}</h4>
                  <p className="text-xs text-zinc-500 font-semibold">Jurisdiction Active</p>
                </div>
                <a
                  href="mailto:customercare@grownetfinance.com"
                  className="text-xs font-bold text-primary hover:text-primary-hover block"
                >
                  customercare@grownetfinance.com
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Map Section */}
      <section className="relative w-full h-[450px] bg-zinc-100 overflow-hidden border-t border-zinc-200">
        <iframe
          title="Google Maps"
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d4694.693880501077!2d73.92380867519152!3d18.513442282578698!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bc2c16c31233d0d%3A0x32b520199108351d!2sPentagon%201!5e1!3m2!1sen!2sin!4v1738219056445!5m2!1sen!2sin"
          width="100%"
          height="100%"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          className="border-0 filter grayscale"
        />
      </section>
    </div>
  );
}
