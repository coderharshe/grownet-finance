"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Mail, Phone, MapPin, Send, MessageSquare } from "lucide-react";

export default function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      setSubscribed(true);
      setEmail("");
      setTimeout(() => setSubscribed(false), 5000);
    }
  };

  const services = [
    { name: "Travel Loan", href: "/services/travel-loan" },
    { name: "Education Loan", href: "/services/education-loan" },
    { name: "Healthcare Loan", href: "/services/healthcare-loan" },
    { name: "Loan Against Mutual Funds", href: "/services/loan-against-mutual-funds" },
    { name: "Personal Loan", href: "/services/personal-loan" },
  ];

  const information = [
    { name: "Home", href: "/" },
    { name: "About Us", href: "/about" },
    { name: "How It Works", href: "/how-it-works" },
    { name: "Careers", href: "/career" },
    { name: "Contact Us", href: "/contact" },
  ];

  const tools = [
    { name: "Compound Interest Calculator", href: "/financial-tools/compound-interest-calculator" },
    { name: "Loan Prepayment Calculator", href: "/financial-tools/loan-prepayment-calculator" },
    { name: "Check Your Eligibility", href: "/contact" },
  ];

  const support = [
    { name: "Terms & Conditions", href: "/terms-and-condition" },
    { name: "Privacy Policy", href: "/privacy-policy" },
    { name: "Help Center", href: "/help-center" },
  ];

  const socials = [
    {
      name: "Facebook",
      href: "https://www.facebook.com/people/Grownet-Finance/61555717733460/",
      icon: "/assets/static/media/facebook.6824f7c1c1d0492fd478916632b10868.svg",
    },
    {
      name: "Twitter",
      href: "https://twitter.com/grownetfinance",
      icon: "/assets/static/media/icons-x.6ae39b28f1c6164177278f9f9474b2eb.svg",
    },
    {
      name: "Instagram",
      href: "https://www.instagram.com/grownetfinance/",
      icon: "/assets/static/media/instragarm.69c5aa14b528e85964727593b5a23e6b.svg",
    },
    {
      name: "LinkedIn",
      href: "https://www.linkedin.com/company/grownet-finance/",
      icon: "/assets/static/media/linkedin.e8c7f9684c03dde999af605af7ebf597.svg",
    },
  ];

  return (
    <footer className="footer-gradient bg-obsidian text-zinc-300 pt-16 pb-8 border-t border-zinc-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Top: Newsletter & WhatsApp hooks */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pb-12 border-b border-zinc-800">
          
          {/* Newsletter Form */}
          <div className="lg:col-span-7 pr-0 lg:pr-8">
            <h4 className="text-xl font-bold text-white mb-2">Subscribe To Our Newsletter</h4>
            <p className="text-zinc-400 text-sm mb-4">
              We will create your personal account in which you can track changes in your rating and get premium finance tips.
            </p>
            <form onSubmit={handleSubscribe} className="relative max-w-md">
              <div className="flex rounded-lg overflow-hidden border border-zinc-700 focus-within:border-primary transition-premium">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter Your Email"
                  required
                  className="w-full px-4 py-3 bg-zinc-900 text-white placeholder-zinc-500 focus:outline-none text-sm"
                />
                <button
                  type="submit"
                  className="bg-primary hover:bg-primary-hover text-white font-semibold text-sm px-6 flex items-center gap-1.5 transition-premium"
                >
                  <Send className="w-4 h-4" /> Subscribe
                </button>
              </div>
              {subscribed && (
                <p className="absolute left-0 -bottom-6 text-xs text-primary font-medium animate-pulse">
                  Thank you! You have subscribed successfully.
                </p>
              )}
            </form>
          </div>

          {/* WhatsApp Direct Apply */}
          <div className="lg:col-span-5 flex items-start gap-4 bg-zinc-900/60 border border-zinc-800/80 rounded-2xl p-5">
            <img
              src="/assets/static/media/whatsappIcon.03e924da728274fa9bd60ef78859db4b.svg"
              alt="WhatsApp Icon"
              className="w-12 h-12 flex-shrink-0 animate-bounce"
            />
            <div>
              <h4 className="text-lg font-bold text-white mb-1">Apply Using WhatsApp</h4>
              <p className="text-zinc-400 text-xs mb-3">
                Simple, reliable, private messaging and calling for free*, available all over India.
              </p>
              <a
                href="https://wa.me/918484969919?text=Hi!%20I'm%20interested%20in%20Grownet%20Finance%20loans."
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary hover:text-white transition-premium bg-mint/10 hover:bg-primary px-3 py-1.5 rounded-lg border border-primary/20"
              >
                <MessageSquare className="w-3.5 h-3.5" /> Chat &amp; Apply Now
              </a>
            </div>
          </div>

        </div>

        {/* Middle: Corporate Maps & Navigation Columns */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 py-12">
          
          {/* Column 1: Brand & Contact Info */}
          <div className="lg:col-span-4 space-y-6">
            <Link href="/" className="inline-block">
              <img
                src="/assets/static/media/logo-white.1e6492cc740bff2f78a091f4de96ed12.svg"
                alt="Grownet Finance White"
                className="h-12 w-auto"
              />
            </Link>
            <p className="text-zinc-400 text-sm leading-relaxed">
              Top learning experiences and financial trust that empower growth and create more opportunities in the world.
            </p>

            {/* Direct Contact Blocks */}
            <div className="space-y-3.5 text-sm">
              <div className="flex items-start gap-3">
                <img
                  src="/assets/external/api_grownetfinance_com/uploads/media/0blvHkYR1pj7ZhgBZJgN_1701696469.svg"
                  alt="Map Pin Icon"
                  className="w-5 h-5 flex-shrink-0 mt-0.5"
                />
                <p className="text-zinc-300">
                  <strong className="text-white block mb-0.5">Address:</strong>
                  FL.No.P1 -004, Pentagon, Magarpatta city, Pune, MH, India, 411028
                </p>
              </div>

              <div className="flex items-center gap-3">
                <img
                  src="/assets/external/api_grownetfinance_com/uploads/media/bHw91N31KvmScpzH2Xhu_1701696469.svg"
                  alt="Mail Icon"
                  className="w-5 h-5 flex-shrink-0"
                />
                <p className="text-zinc-300">
                  <strong className="text-white">Email: </strong>
                  <a href="mailto:customercare@grownetfinance.com" className="hover:text-primary transition-premium underline decoration-zinc-700">
                    customercare@grownetfinance.com
                  </a>
                </p>
              </div>

              <div className="flex items-center gap-3">
                <img
                  src="/assets/external/api_grownetfinance_com/uploads/media/asoc1q4ckTBMVX1bkfg5_1701696469.svg"
                  alt="Phone Icon"
                  className="w-5 h-5 flex-shrink-0"
                />
                <p className="text-zinc-300">
                  <strong className="text-white">Call Us: </strong>
                  <a href="tel:+918484969919" className="hover:text-primary transition-premium">
                    +91 8484969919
                  </a>
                </p>
              </div>
            </div>

            {/* Social Icons */}
            <div className="flex items-center gap-3 pt-2">
              {socials.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noreferrer"
                  className="w-9 h-9 rounded-lg bg-zinc-900 border border-zinc-800 flex items-center justify-center hover:bg-primary/20 hover:border-primary transition-premium"
                  aria-label={social.name}
                >
                  <img src={social.icon} alt={social.name} className="w-4 h-4 invert opacity-70 hover:opacity-100 transition-opacity" />
                </a>
              ))}
            </div>
          </div>

          {/* Column 2: Information */}
          <div className="lg:col-span-2 md:pl-4">
            <h4 className="text-white font-bold text-sm uppercase tracking-wider mb-5">Information</h4>
            <ul className="space-y-3 text-sm">
              {information.map((item) => (
                <li key={item.name}>
                  <Link href={item.href} className="hover:text-primary transition-premium text-zinc-400 font-medium">
                    {item.name}
                  </Link>
                </li>
              ))}
              <li>
                <a href="https://los.grownetfinance.com/login" className="hover:text-primary transition-premium text-zinc-400 font-medium">
                  Get Appointment
                </a>
              </li>
            </ul>
          </div>

          {/* Column 3: Services */}
          <div className="lg:col-span-2">
            <h4 className="text-white font-bold text-sm uppercase tracking-wider mb-5">Services</h4>
            <ul className="space-y-3 text-sm">
              {services.map((item) => (
                <li key={item.name}>
                  <Link href={item.href} className="hover:text-primary transition-premium text-zinc-400 font-medium">
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Financial Tools */}
          <div className="lg:col-span-2">
            <h4 className="text-white font-bold text-sm uppercase tracking-wider mb-5">Financial Tools</h4>
            <ul className="space-y-3 text-sm">
              {tools.map((item) => (
                <li key={item.name}>
                  <Link href={item.href} className="hover:text-primary transition-premium text-zinc-400 font-medium">
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 5: Support */}
          <div className="lg:col-span-2">
            <h4 className="text-white font-bold text-sm uppercase tracking-wider mb-5">Support</h4>
            <ul className="space-y-3 text-sm">
              {support.map((item) => (
                <li key={item.name}>
                  <Link href={item.href} className="hover:text-primary transition-premium text-zinc-400 font-medium">
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

        </div>

        {/* Bottom: Divider & Copyright Info */}
        <div className="border-t border-zinc-800/80 pt-6 flex flex-col md:flex-row items-center justify-between text-xs text-zinc-500 gap-4">
          <p>
            Copyright &amp; License © 2026 - Grownet Finance Pvt Ltd. All rights reserved. Registered RBI NBFC Entity.
          </p>
          <div className="flex gap-4">
            <Link href="/privacy-policy" className="hover:text-zinc-300">Privacy Policy</Link>
            <span>•</span>
            <Link href="/terms-and-condition" className="hover:text-zinc-300">Terms &amp; Conditions</Link>
          </div>
        </div>

      </div>
    </footer>
  );
}
