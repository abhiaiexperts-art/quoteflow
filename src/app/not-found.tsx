import Link from "next/link";
import { 
  FileQuestion, 
  ArrowRight, 
  Home, 
  Sparkles, 
  FileText, 
  LifeBuoy, 
  Compass
} from "lucide-react";
import { MarketingNavbar } from "@/components/navigation/marketing-navbar";
import { MarketingFooter } from "@/components/navigation/marketing-footer";

export default function NotFound() {
  const quickLinks = [
    {
      title: "Free Quote Maker",
      desc: "Create and calculate professional quotes instantly with AI",
      href: "/#quote-maker",
      icon: Sparkles,
    },
    {
      title: "Quotation Templates",
      desc: "Browse business, freelance, and service proposal layouts",
      href: "/templates",
      icon: FileText,
    },
    {
      title: "Features & Automation",
      desc: "Explore automated email reminders and quote tracking",
      href: "/features",
      icon: Compass,
    },
    {
      title: "Help & Support",
      desc: "Get in touch with our team or browse self-service FAQs",
      href: "/contact",
      icon: LifeBuoy,
    },
  ];

  return (
    <div className="min-h-screen bg-[var(--color-canvas)] text-[var(--color-body)] flex flex-col transition-colors">
      <MarketingNavbar createQuoteHref="/#quote-maker" />

      <main className="flex-1 flex flex-col justify-center px-6 lg:px-8 py-20 max-w-4xl mx-auto w-full text-center">
        {/* Error Badge */}
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[var(--color-surface-card)] border border-[var(--color-hairline)] text-xs font-semibold text-[var(--color-primary)] mx-auto mb-6 shadow-xs">
          <FileQuestion className="w-4 h-4 text-[var(--color-primary)]" />
          <span>Error 404 • Page Not Found</span>
        </div>

        {/* Big Stylized 404 Display */}
        <div className="relative select-none">
          <span className="text-7xl sm:text-9xl font-extrabold text-[var(--color-hairline)]/80 tracking-widest font-[family-name:var(--font-cormorant)] block">
            404
          </span>
          <h1 className="text-3xl sm:text-5xl font-bold tracking-tight text-[var(--color-ink)] font-[family-name:var(--font-cormorant)] mt-[-2.5rem] sm:mt-[-3.5rem] relative z-10 text-balance">
            This proposal seems to have vanished.
          </h1>
        </div>

        <p className="mt-5 text-sm sm:text-base text-[var(--color-muted)] max-w-lg mx-auto leading-relaxed">
          The link you followed might be outdated, the quotation may have expired, or the URL address was entered incorrectly.
        </p>

        {/* Primary Call to Action Buttons */}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5">
          <Link
            href="/"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-[var(--radius-md)] bg-[var(--color-primary)] text-white text-xs sm:text-sm font-semibold hover:bg-[var(--color-primary-hover)] transition-all shadow-xs"
          >
            <Home className="w-4 h-4" />
            <span>Return to Home</span>
          </Link>

          <Link
            href="/#quote-maker"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-[var(--radius-md)] bg-[var(--color-surface-card)] border border-[var(--color-hairline)] text-xs sm:text-sm font-semibold text-[var(--color-ink)] hover:bg-[var(--color-surface-soft)] transition-colors"
          >
            <Sparkles className="w-4 h-4 text-[var(--color-primary)]" />
            <span>Open Quote Maker</span>
          </Link>
        </div>

        {/* Helpful Alternatives Grid */}
        <div className="mt-16 text-left border-t border-[var(--color-hairline)] pt-12">
          <p className="text-xs font-bold uppercase tracking-wider text-[var(--color-muted)] mb-5 text-center">
            Or explore these popular destinations
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {quickLinks.map((item, idx) => {
              const Icon = item.icon;
              return (
                <Link
                  key={idx}
                  href={item.href}
                  className="p-4 rounded-xl border border-[var(--color-hairline)] bg-[var(--color-surface-card)] hover:border-[var(--color-primary)]/40 hover:bg-[var(--color-surface-soft)]/50 transition-all flex items-start gap-3.5 group shadow-xs"
                >
                  <div className="w-9 h-9 rounded-lg bg-[var(--color-surface-soft)] text-[var(--color-primary)] flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                    <Icon className="w-4 h-4" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-xs sm:text-sm font-bold text-[var(--color-ink)] group-hover:text-[var(--color-primary)] transition-colors flex items-center justify-between">
                      <span>{item.title}</span>
                      <ArrowRight className="w-3.5 h-3.5 opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all text-[var(--color-primary)]" />
                    </p>
                    <p className="text-[11px] sm:text-xs text-[var(--color-muted)] mt-0.5 line-clamp-1">
                      {item.desc}
                    </p>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </main>

      <MarketingFooter />
    </div>
  );
}
