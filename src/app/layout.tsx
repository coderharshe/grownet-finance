import React from "react";
import type { Metadata } from "next";
import { Poppins, Cantora_One } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import MarqueeAlert from "@/components/MarqueeAlert";
import PopupBanner from "@/components/PopupBanner";
import FloatingCTA from "@/components/FloatingCTA";
import Breadcrumb from "@/components/Breadcrumb";

const poppins = Poppins({
  weight: ["300", "400", "500", "600", "700", "800"],
  subsets: ["latin"],
  variable: "--font-poppins",
  display: "swap",
});

const cantoraOne = Cantora_One({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-cantora",
  display: "swap",
});

const BASE_URL = "https://www.grownetfinance.com";

export const metadata: Metadata = {
  metadataBase: new URL(BASE_URL),
  title: {
    default: "Grownet Finance — Quick Travel, Education & Mutual Fund Loans",
    template: "%s | Grownet Finance",
  },
  description:
    "RBI-NBFC registered digital lender offering personal loans, travel loans, education loans, healthcare loans and loans against mutual funds with quick approval, transparent pricing and zero hidden charges.",
  keywords: [
    "Travel Loan", "Education Loan", "Healthcare Loan",
    "Loan Against Mutual Funds", "LAMF", "Personal Loan",
    "RBI NBFC", "Digital Loan India", "Quick Loan", "Online Loan India",
  ],
  authors: [{ name: "Grownet Finance", url: BASE_URL }],
  creator: "Grownet Finance",
  publisher: "Grownet Finance",
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true },
  },
  alternates: {
    canonical: BASE_URL,
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: BASE_URL,
    siteName: "Grownet Finance",
    title: "Grownet Finance — Quick Digital Loans India",
    description:
      "Apply for travel, education, healthcare or personal loans online. RBI-NBFC regulated, zero hidden fees, 24-hour approval.",
    images: [
      {
        url: "/assets/static/media/logo.7227d59b1d3ca2f4f4520745cf7e08a9.svg",
        width: 1200,
        height: 630,
        alt: "Grownet Finance",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Grownet Finance — Quick Digital Loans India",
    description:
      "Apply for travel, education, healthcare or personal loans online. RBI-NBFC regulated, zero hidden fees.",
    images: ["/assets/static/media/logo.7227d59b1d3ca2f4f4520745cf7e08a9.svg"],
  },
};

/** JSON-LD Structured Data */
const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "FinancialService",
  name: "Grownet Finance",
  url: BASE_URL,
  logo: `${BASE_URL}/assets/static/media/logo.7227d59b1d3ca2f4f4520745cf7e08a9.svg`,
  description:
    "RBI-NBFC registered digital lender providing personal, travel, education, healthcare loans and loans against mutual funds in India.",
  address: {
    "@type": "PostalAddress",
    streetAddress: "FL.No.P1-004, Pentagon, Magarpatta City",
    addressLocality: "Pune",
    addressRegion: "Maharashtra",
    postalCode: "411028",
    addressCountry: "IN",
  },
  contactPoint: [
    {
      "@type": "ContactPoint",
      telephone: "+91-8484969919",
      contactType: "customer service",
      areaServed: "IN",
      availableLanguage: ["English", "Hindi"],
    },
  ],
};

const loanSchema = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  name: "Grownet Finance Loan Products",
  itemListElement: [
    { "@type": "LoanOrCredit", name: "Personal Loan", amount: { "@type": "MonetaryAmount", minValue: 50000, maxValue: 2500000, currency: "INR" } },
    { "@type": "LoanOrCredit", name: "Travel Loan", amount: { "@type": "MonetaryAmount", minValue: 30000, maxValue: 1000000, currency: "INR" } },
    { "@type": "LoanOrCredit", name: "Education Loan", amount: { "@type": "MonetaryAmount", minValue: 50000, maxValue: 2000000, currency: "INR" } },
    { "@type": "LoanOrCredit", name: "Healthcare Loan", amount: { "@type": "MonetaryAmount", minValue: 10000, maxValue: 1500000, currency: "INR" } },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en-IN"
      className={`${poppins.variable} ${cantoraOne.variable} h-full antialiased`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(loanSchema) }}
        />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body className="min-h-full flex flex-col font-sans text-charcoal bg-white">
        <MarqueeAlert />
        <Header />
        <Breadcrumb />
        <main id="main-content" className="flex-1 flex flex-col">
          {children}
        </main>
        <Footer />
        <PopupBanner />
        <FloatingCTA />
      </body>
    </html>
  );
}
