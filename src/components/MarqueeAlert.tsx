"use client";

import React from "react";
import { MapPin } from "lucide-react";

export default function MarqueeAlert() {
  return (
    <div className="relative w-full bg-mint text-charcoal border-b border-primary/10 overflow-hidden py-2.5 z-40">
      <div className="flex whitespace-nowrap items-center select-none">
        {/* We duplicate the text to ensure continuous flow without gaps */}
        <div className="inline-flex animate-marquee gap-8 items-center text-sm font-semibold tracking-wide">
          <span className="flex items-center gap-2">
            <MapPin className="w-4 h-4 text-primary animate-pulse" />
            We are live in Delhi NCR, Gujarat, Karnataka and Maharashtra.
          </span>
          <span className="text-primary">•</span>
          <span className="flex items-center gap-2">
            <MapPin className="w-4 h-4 text-primary animate-pulse" />
            Grownet Finance - Empowering your aspirations with secure and flexible credit.
          </span>
          <span className="text-primary">•</span>
          <span className="flex items-center gap-2">
            <MapPin className="w-4 h-4 text-primary animate-pulse" />
            Quick digital processing with minimal documentation.
          </span>
          <span className="text-primary">•</span>
        </div>
        
        <div className="inline-flex animate-marquee gap-8 items-center text-sm font-semibold tracking-wide" aria-hidden="true">
          <span className="flex items-center gap-2">
            <MapPin className="w-4 h-4 text-primary animate-pulse" />
            We are live in Delhi NCR, Gujarat, Karnataka and Maharashtra.
          </span>
          <span className="text-primary">•</span>
          <span className="flex items-center gap-2">
            <MapPin className="w-4 h-4 text-primary animate-pulse" />
            Grownet Finance - Empowering your aspirations with secure and flexible credit.
          </span>
          <span className="text-primary">•</span>
          <span className="flex items-center gap-2">
            <MapPin className="w-4 h-4 text-primary animate-pulse" />
            Quick digital processing with minimal documentation.
          </span>
          <span className="text-primary">•</span>
        </div>

        <div className="inline-flex animate-marquee gap-8 items-center text-sm font-semibold tracking-wide" aria-hidden="true">
          <span className="flex items-center gap-2">
            <MapPin className="w-4 h-4 text-primary animate-pulse" />
            We are live in Delhi NCR, Gujarat, Karnataka and Maharashtra.
          </span>
          <span className="text-primary">•</span>
          <span className="flex items-center gap-2">
            <MapPin className="w-4 h-4 text-primary animate-pulse" />
            Grownet Finance - Empowering your aspirations with secure and flexible credit.
          </span>
          <span className="text-primary">•</span>
          <span className="flex items-center gap-2">
            <MapPin className="w-4 h-4 text-primary animate-pulse" />
            Quick digital processing with minimal documentation.
          </span>
          <span className="text-primary">•</span>
        </div>
      </div>
    </div>
  );
}
