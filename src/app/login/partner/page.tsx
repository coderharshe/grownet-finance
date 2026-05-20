import type { Metadata } from "next";
import { Briefcase, ShieldCheck, ArrowRight, PhoneCall, Mail, BarChart3, Users, FileText, TrendingUp } from "lucide-react";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Partner Login — Grownet Finance DSA Portal",
  description: "Log in to the Grownet Finance partner portal. Track referrals, commissions, and client loan statuses in real time. Exclusively for DSA and business partners.",
  robots: { index: false, follow: false },
};

const partnerBenefits = [
  { icon: <BarChart3 className="w-5 h-5" />, title: "Real-Time Dashboard", desc: "Live tracking of all referred loans and payout status." },
  { icon: <Users className="w-5 h-5" />, title: "Client Management", desc: "View and manage your entire client portfolio in one place." },
  { icon: <TrendingUp className="w-5 h-5" />, title: "Commission Reports", desc: "Detailed earning breakdowns and payout schedules." },
  { icon: <FileText className="w-5 h-5" />, title: "Loan Status Tracking", desc: "Monitor every stage from application to disbursement." },
];

export default function PartnerLoginPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-zinc-50 via-white to-amber-50/30 flex items-center justify-center px-4 py-16">
      <div className="w-full max-w-5xl">

        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-xs text-zinc-400 mb-8" aria-label="Breadcrumb">
          <Link href="/" className="hover:text-primary transition-colors">Home</Link>
          <span>/</span>
          <span className="text-zinc-600 font-medium">Partner Login</span>
        </nav>

        <div className="grid lg:grid-cols-2 gap-10 items-center">

          {/* Left — Info Panel */}
          <div className="space-y-8">
            <div>
              <span className="inline-flex items-center gap-1.5 text-xs font-bold text-secondary px-3 py-1 bg-secondary/10 rounded-full mb-4">
                <Briefcase className="w-3.5 h-3.5" /> DSA & Business Partner Portal
              </span>
              <h1 className="text-3xl sm:text-4xl font-black text-charcoal leading-tight">
                Welcome back,<br />
                <span className="text-secondary">Partner.</span>
              </h1>
              <p className="mt-3 text-base text-zinc-500 leading-relaxed">
                Access your dedicated dashboard to track referrals, monitor loan statuses, and manage your commission earnings in real time.
              </p>
            </div>

            {/* Benefits */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {partnerBenefits.map((b) => (
                <div key={b.title} className="flex items-start gap-3 p-4 bg-white rounded-xl border border-zinc-100 shadow-sm">
                  <span className="w-9 h-9 rounded-lg bg-secondary/10 text-secondary flex items-center justify-center flex-shrink-0">
                    {b.icon}
                  </span>
                  <div>
                    <p className="text-sm font-bold text-charcoal">{b.title}</p>
                    <p className="text-xs text-zinc-400 mt-0.5 leading-relaxed">{b.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Not a partner */}
            <div className="p-4 rounded-xl bg-amber-50 border border-amber-100">
              <p className="text-sm text-amber-800 font-semibold">Not a partner yet?</p>
              <p className="text-xs text-amber-700 mt-1">
                Join our DSA network and start earning competitive referral commissions.{" "}
                <Link href="/contact" className="underline font-bold hover:text-amber-900">
                  Contact us to register →
                </Link>
              </p>
            </div>
          </div>

          {/* Right — Login Card */}
          <div className="bg-white rounded-3xl border border-zinc-100 shadow-xl p-8 sm:p-10">
            <div className="flex items-center gap-3 mb-8">
              <div className="w-12 h-12 rounded-2xl bg-secondary/10 text-secondary flex items-center justify-center">
                <Briefcase className="w-6 h-6" />
              </div>
              <div>
                <h2 className="text-xl font-black text-charcoal">Partner Sign In</h2>
                <p className="text-xs text-zinc-400">Authorized access only</p>
              </div>
            </div>

            <form
              id="partner-login-form"
              action="https://los.grownetfinance.com/partner-login"
              method="GET"
              target="_blank"
              className="space-y-5"
            >
              <div>
                <label htmlFor="partner-email" className="block text-xs font-semibold text-zinc-600 mb-1.5">
                  Partner Email / ID
                </label>
                <input
                  id="partner-email"
                  type="email"
                  autoComplete="email"
                  placeholder="partner@example.com"
                  className="w-full px-4 py-3 rounded-xl border border-zinc-200 text-sm text-charcoal focus:outline-none focus:ring-2 focus:ring-secondary/30 focus:border-secondary transition-colors"
                />
              </div>
              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <label htmlFor="partner-password" className="block text-xs font-semibold text-zinc-600">
                    Password
                  </label>
                  <a href="https://los.grownetfinance.com/forgot-password" target="_blank" rel="noreferrer" className="text-xs text-secondary hover:underline font-medium">
                    Forgot password?
                  </a>
                </div>
                <input
                  id="partner-password"
                  type="password"
                  autoComplete="current-password"
                  placeholder="••••••••"
                  className="w-full px-4 py-3 rounded-xl border border-zinc-200 text-sm text-charcoal focus:outline-none focus:ring-2 focus:ring-secondary/30 focus:border-secondary transition-colors"
                />
              </div>

              <a
                href="https://los.grownetfinance.com/partner-login"
                target="_blank"
                rel="noreferrer"
                id="partner-login-submit"
                className="flex items-center justify-center gap-2 w-full py-3.5 px-6 rounded-xl bg-secondary hover:bg-secondary-hover text-white font-bold text-sm shadow-md transition-premium active:scale-95"
              >
                Access Partner Portal <ArrowRight className="w-4 h-4" />
              </a>
            </form>

            {/* Divider */}
            <div className="relative my-7">
              <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-zinc-100" /></div>
              <span className="relative flex justify-center text-xs text-zinc-400 bg-white px-3">Are you a customer?</span>
            </div>

            <a
              href="https://los.grownetfinance.com/customer-login"
              target="_blank"
              rel="noreferrer"
              className="flex items-center justify-center gap-2 w-full py-3 px-6 rounded-xl border border-zinc-200 text-charcoal font-semibold text-sm hover:border-primary/40 hover:text-primary hover:bg-primary/5 transition-premium"
            >
              Switch to Customer Login
            </a>

            {/* Trust badges */}
            <div className="mt-8 pt-6 border-t border-zinc-50 flex items-center gap-2 text-zinc-400">
              <ShieldCheck className="w-4 h-4 text-primary flex-shrink-0" />
              <p className="text-[11px]">Secured with bank-grade encryption · RBI-NBFC compliant portal</p>
            </div>
          </div>
        </div>

        {/* Support footer */}
        <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-6 text-sm text-zinc-400">
          <a href="tel:+918484969919" className="flex items-center gap-2 hover:text-primary transition-colors">
            <PhoneCall className="w-4 h-4" /> +91 8484969919
          </a>
          <a href="mailto:partners@grownetfinance.com" className="flex items-center gap-2 hover:text-primary transition-colors">
            <Mail className="w-4 h-4" /> partners@grownetfinance.com
          </a>
        </div>
      </div>
    </div>
  );
}
