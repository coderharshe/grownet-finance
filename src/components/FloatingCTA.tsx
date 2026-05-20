"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Phone, X, MessageCircle, ArrowRight } from "lucide-react";
import Link from "next/link";
import { Analytics } from "@/lib/analytics";

const PHONE_NUMBER = "+918484969919";
const WHATSAPP_LINK =
  "https://wa.me/918484969919?text=Hi!%20I'm%20interested%20in%20a%20loan%20from%20Grownet%20Finance.%20Please%20help%20me%20with%20details.";
const PHONE_LINK = `tel:${PHONE_NUMBER}`;

const buttonVariants = {
  hidden: { opacity: 0, scale: 0.5, y: 20 },
  visible: (i: number) => ({
    opacity: 1, scale: 1, y: 0,
    transition: { type: "spring" as const, damping: 18, stiffness: 260, delay: i * 0.07 },
  }),
  exit: (i: number) => ({
    opacity: 0, scale: 0.4, y: 20,
    transition: { duration: 0.15, delay: i * 0.04 },
  }),
};

export default function FloatingCTA() {
  const [open, setOpen] = useState(false);

  const actions = [
    {
      id: "apply",
      label: "Apply Now",
      sublabel: "Quick & easy",
      href: "/apply",
      icon: <ArrowRight className="w-5 h-5" />,
      bg: "bg-primary",
      hover: "hover:bg-primary-hover",
      shadow: "shadow-primary/40",
      ring: "ring-primary/30",
      isLink: true,
      onClick: () => { setOpen(false); Analytics.applyNowClick("floating_cta"); },
    },
    {
      id: "call",
      label: "Call Us",
      sublabel: PHONE_NUMBER,
      href: PHONE_LINK,
      icon: <Phone className="w-5 h-5" />,
      bg: "bg-zinc-700",
      hover: "hover:bg-zinc-800",
      shadow: "shadow-zinc-700/40",
      ring: "ring-zinc-700/30",
      onClick: () => { setOpen(false); Analytics.phoneClick("floating_cta"); },
    },
    {
      id: "whatsapp",
      label: "WhatsApp",
      sublabel: "Chat with us",
      href: WHATSAPP_LINK,
      icon: (
        <svg viewBox="0 0 32 32" className="w-5 h-5 fill-white" aria-hidden="true">
          <path d="M16.004 2C8.28 2 2 8.28 2 16.004c0 2.463.643 4.883 1.867 7.02L2 30l7.18-1.88A13.94 13.94 0 0016.004 30C23.72 30 30 23.72 30 16.004 30 8.28 23.72 2 16.004 2zm0 25.5a11.44 11.44 0 01-5.828-1.596l-.418-.248-4.262 1.117 1.138-4.149-.272-.432A11.5 11.5 0 1116.004 27.5zm6.32-8.614c-.346-.173-2.05-1.012-2.369-1.127-.318-.116-.55-.173-.78.173-.231.346-.895 1.127-1.096 1.358-.202.231-.405.26-.75.087-.347-.173-1.465-.54-2.79-1.722-1.03-.92-1.727-2.056-1.929-2.402-.202-.346-.021-.533.152-.705.156-.155.346-.405.52-.607.173-.202.23-.346.346-.577.116-.231.058-.434-.029-.607-.087-.173-.78-1.88-1.07-2.574-.28-.675-.566-.584-.78-.594l-.665-.012c-.231 0-.607.087-.924.433-.317.347-1.213 1.185-1.213 2.89 0 1.705 1.243 3.352 1.416 3.583.173.231 2.45 3.74 5.934 5.245.83.357 1.477.57 1.982.73.833.264 1.591.227 2.19.137.668-.1 2.05-.839 2.34-1.648.29-.81.29-1.502.203-1.648-.086-.145-.317-.231-.664-.404z" />
        </svg>
      ),
      bg: "bg-[#25d366]",
      hover: "hover:bg-[#1fb855]",
      shadow: "shadow-[#25d366]/40",
      ring: "ring-[#25d366]/30",
      external: true,
      onClick: () => { setOpen(false); Analytics.whatsappClick("floating_cta"); },
    },
  ];

  return (
    <div className="fixed bottom-6 right-5 z-50 flex flex-col items-end gap-3" aria-label="Quick contact options">
      {/* Expanded action buttons */}
      <AnimatePresence>
        {open &&
          actions.map((action, i) => {
            const className = `
              group flex items-center gap-3 pl-4 pr-3 py-2.5 min-h-[44px]
              ${action.bg} ${action.hover}
              rounded-full shadow-xl ring-4 ${action.ring}
              text-white transition-all duration-200
              hover:scale-105 active:scale-95
            `;
            const content = (
              <>
                <span className="flex flex-col leading-tight">
                  <span className="text-xs font-extrabold tracking-wide whitespace-nowrap">{action.label}</span>
                  <span className="text-[10px] opacity-75 font-medium whitespace-nowrap">{action.sublabel}</span>
                </span>
                <span className="w-9 h-9 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center flex-shrink-0 group-hover:bg-white/30 transition-colors">
                  {action.icon}
                </span>
              </>
            );

            if (action.isLink) {
              return (
                <motion.div key={action.id} custom={actions.length - 1 - i} variants={buttonVariants} initial="hidden" animate="visible" exit="exit">
                  <Link href={action.href} onClick={action.onClick} className={className}>
                    {content}
                  </Link>
                </motion.div>
              );
            }

            return (
              <motion.a
                key={action.id}
                href={action.href}
                target={action.external ? "_blank" : undefined}
                rel={action.external ? "noopener noreferrer" : undefined}
                custom={actions.length - 1 - i}
                variants={buttonVariants}
                initial="hidden"
                animate="visible"
                exit="exit"
                onClick={action.onClick}
                className={className}
              >
                {content}
              </motion.a>
            );
          })}
      </AnimatePresence>

      {/* Main toggle */}
      <motion.button
        onClick={() => setOpen((prev) => !prev)}
        aria-label={open ? "Close contact options" : "Open contact options"}
        aria-expanded={open}
        whileTap={{ scale: 0.9 }}
        className={`
          relative w-14 h-14 rounded-full flex items-center justify-center
          shadow-2xl transition-all duration-300
          ${open ? "bg-zinc-700 hover:bg-zinc-800 ring-4 ring-zinc-700/30" : "bg-primary hover:bg-primary-hover ring-4 ring-primary/30"}
          text-white
        `}
      >
        {!open && <span className="absolute inset-0 rounded-full bg-primary/50 animate-ping opacity-60" />}
        <AnimatePresence mode="wait" initial={false}>
          {open ? (
            <motion.span key="close" initial={{ rotate: -90, opacity: 0, scale: 0.5 }} animate={{ rotate: 0, opacity: 1, scale: 1 }} exit={{ rotate: 90, opacity: 0, scale: 0.5 }} transition={{ duration: 0.2 }}>
              <X className="w-6 h-6" />
            </motion.span>
          ) : (
            <motion.span key="open" initial={{ rotate: 90, opacity: 0, scale: 0.5 }} animate={{ rotate: 0, opacity: 1, scale: 1 }} exit={{ rotate: -90, opacity: 0, scale: 0.5 }} transition={{ duration: 0.2 }}>
              <MessageCircle className="w-6 h-6" />
            </motion.span>
          )}
        </AnimatePresence>
      </motion.button>
    </div>
  );
}
