import type { Metadata } from "next";
import React from "react";

export const metadata: Metadata = {
  title: "Apply for a Loan — Grownet Finance",
  description:
    "Apply for a personal, travel, education, healthcare loan or loan against mutual funds in minutes. 100% digital, no paperwork, no credit score impact to check eligibility.",
  keywords: "Apply loan online, quick loan India, digital loan application, personal loan apply, education loan apply",
  openGraph: {
    title: "Apply for a Loan — Grownet Finance",
    description:
      "Start your loan application in minutes. 100% online, transparent pricing, instant eligibility check.",
    type: "website",
  },
};

export default function ApplyLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
