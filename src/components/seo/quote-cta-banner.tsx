import React from "react";
import Link from "next/link";
import { ArrowRight, Sparkles, ShieldCheck, Check } from "lucide-react";

interface QuoteCtaBannerProps {
  title?: string;
  description?: string;
  primaryButtonText?: string;
  primaryButtonHref?: string;
  secondaryButtonText?: string;
  secondaryButtonHref?: string;
  highlightBadge?: string;
  features?: string[];
  className?: string;
}

export function QuoteCtaBanner({
  title = "Ready to create your next quotation for free?",
  description = "Join thousands of businesses who use QuoteFlow to draft professional quotes with AI, calculate multi-currency totals, and close proposals faster.",
  primaryButtonText = "Create a Quote for Free",
  primaryButtonHref = "/free-quotation-software#quote-maker",
  secondaryButtonText = "View Pricing & Features",
  secondaryButtonHref = "/pricing",
  highlightBadge = "Free Plan Available • No Upfront Card Needed",
  features = [
    "Unlimited quote drafts in Quote Maker",
    "Instant AI item description generator",
    "GST, VAT & multi-currency calculations",
    "Zero commitment to start",
  ],
  className = "",
}: QuoteCtaBannerProps) {
  return (
    <section className={`py-16 px-4 sm:px-6 lg:px-8 ${className}`}>
      <div className="max-w-5xl mx-auto rounded-3xl bg-[var(--color-primary)] text-[var(--color-on-primary)] p-8 sm:p-12 lg:p-16 text-center shadow-xl relative overflow-hidden">
        {/* Subtle background glow */}
        <div
          aria-hidden="true"
          className="absolute -top-24 -right-24 w-96 h-96 bg-white/10 rounded-full blur-3xl pointer-events-none"
        />

        <div className="relative z-10 max-w-3xl mx-auto space-y-6">
          {highlightBadge && (
            <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-white/15 text-white text-xs font-semibold uppercase tracking-wider backdrop-blur-xs">
              <Sparkles className="w-3.5 h-3.5" />
              {highlightBadge}
            </span>
          )}

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white leading-tight">
            {title}
          </h2>

          <p className="text-base sm:text-lg text-white/85 max-w-2xl mx-auto leading-relaxed">
            {description}
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4 pt-2">
            <Link
              href={primaryButtonHref}
              className="inline-flex items-center justify-center gap-2 h-12 w-full sm:w-auto px-8 rounded-[var(--radius-md)] bg-white text-[var(--color-primary)] text-sm font-semibold hover:bg-[var(--color-canvas)] transition-all shadow-md"
            >
              <span>{primaryButtonText}</span>
              <ArrowRight className="w-4 h-4" />
            </Link>

            {secondaryButtonHref && (
              <Link
                href={secondaryButtonHref}
                className="inline-flex items-center justify-center h-12 w-full sm:w-auto px-7 rounded-[var(--radius-md)] bg-white/15 text-white text-sm font-semibold hover:bg-white/25 transition-all border border-white/20"
              >
                {secondaryButtonText}
              </Link>
            )}
          </div>

          {features.length > 0 && (
            <div className="pt-6 border-t border-white/20 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs text-white/90">
              {features.map((item) => (
                <div key={item} className="flex items-center gap-1.5">
                  <Check className="w-3.5 h-3.5 text-white shrink-0" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
