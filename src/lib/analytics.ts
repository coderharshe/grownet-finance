/**
 * Analytics utility for Google Analytics 4 event tracking.
 * All events are no-ops in environments where gtag is not loaded (SSR, test).
 */

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
    dataLayer?: unknown[];
  }
}

type GtagEvent = {
  event_category?: string;
  event_label?: string;
  value?: number;
  [key: string]: unknown;
};

function gtag(command: string, ...args: unknown[]): void {
  if (typeof window !== "undefined" && typeof window.gtag === "function") {
    window.gtag(command, ...args);
  }
}

export const Analytics = {
  /** Track a custom GA4 event */
  event(action: string, params?: GtagEvent): void {
    gtag("event", action, params);
  },

  /** User clicked any "Apply Now" CTA */
  applyNowClick(source: string): void {
    this.event("apply_now_click", {
      event_category: "CTA",
      event_label: source,
    });
  },

  /** User selected a loan type (apply funnel or eligibility checker) */
  loanTypeSelected(loanType: string, source: "eligibility_checker" | "apply_form"): void {
    this.event("loan_type_selected", {
      event_category: "Funnel",
      event_label: loanType,
      source,
    });
  },

  /** Eligibility checker submitted */
  eligibilityChecked(loanType: string, eligible: boolean): void {
    this.event("eligibility_checked", {
      event_category: "Engagement",
      event_label: loanType,
      eligible,
    });
  },

  /** Apply form step completed */
  applyFormStep(stepNumber: number, stepName: string): void {
    this.event("apply_form_step", {
      event_category: "Apply Funnel",
      event_label: stepName,
      step_number: stepNumber,
    });
  },

  /** Apply form submitted (final step) */
  applyFormSubmitted(loanType: string): void {
    this.event("apply_form_submitted", {
      event_category: "Apply Funnel",
      event_label: loanType,
    });
  },

  /** EMI calculator used */
  emiCalculated(loanType: string, amount: number, tenure: number): void {
    this.event("emi_calculated", {
      event_category: "Tools",
      event_label: loanType,
      loan_amount: amount,
      tenure_months: tenure,
    });
  },

  /** WhatsApp CTA clicked */
  whatsappClick(source: string): void {
    this.event("whatsapp_click", {
      event_category: "Contact",
      event_label: source,
    });
  },

  /** Phone CTA clicked */
  phoneClick(source: string): void {
    this.event("phone_click", {
      event_category: "Contact",
      event_label: source,
    });
  },

  /** Login option selected */
  loginClick(type: "customer" | "partner"): void {
    this.event("login_click", {
      event_category: "Auth",
      event_label: type,
    });
  },
};
