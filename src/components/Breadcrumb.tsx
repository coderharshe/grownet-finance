"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronRight, Home } from "lucide-react";

interface Crumb {
  label: string;
  href: string;
}

const ROUTE_LABELS: Record<string, string> = {
  services: "Loans",
  "travel-loan": "Travel Loan",
  "education-loan": "Education Loan",
  "healthcare-loan": "Healthcare Loan",
  "loan-against-mutual-funds": "Loan Against Mutual Funds",
  "personal-loan": "Personal Loan",
  "financial-tools": "Calculators",
  "compound-interest-calculator": "Compound Interest",
  "loan-prepayment-calculator": "Loan Prepayment",
  "emi-calculator": "EMI Calculator",
  about: "About Us",
  contact: "Contact",
  career: "Careers",
  "how-it-works": "How It Works",
  apply: "Apply Now",
  login: "Login",
  customer: "Customer Login",
  partner: "Partner Login",
  "help-center": "Help Center",
  "privacy-policy": "Privacy Policy",
  "terms-and-condition": "Terms & Conditions",
};

export default function Breadcrumb() {
  const pathname = usePathname();

  if (pathname === "/") return null;

  const segments = pathname.split("/").filter(Boolean);

  const crumbs: Crumb[] = [{ label: "Home", href: "/" }];
  let accumulated = "";

  for (const segment of segments) {
    accumulated += `/${segment}`;
    crumbs.push({
      label: ROUTE_LABELS[segment] ?? segment.replace(/-/g, " ").replace(/\b\w/g, (c) => c.toUpperCase()),
      href: accumulated,
    });
  }

  return (
    <nav aria-label="Breadcrumb" className="bg-zinc-50 border-b border-zinc-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2.5">
        <ol className="flex flex-wrap items-center gap-1 text-xs sm:text-sm text-zinc-500">
          {crumbs.map((crumb, idx) => {
            const isLast = idx === crumbs.length - 1;
            return (
              <li key={crumb.href} className="flex items-center gap-1">
                {idx === 0 && <Home className="w-3.5 h-3.5 text-zinc-400 flex-shrink-0" />}
                {isLast ? (
                  <span className="font-semibold text-primary" aria-current="page">
                    {crumb.label}
                  </span>
                ) : (
                  <Link
                    href={crumb.href}
                    className="hover:text-primary transition-colors font-medium"
                  >
                    {crumb.label}
                  </Link>
                )}
                {!isLast && <ChevronRight className="w-3.5 h-3.5 text-zinc-300 flex-shrink-0" />}
              </li>
            );
          })}
        </ol>
      </div>
    </nav>
  );
}
