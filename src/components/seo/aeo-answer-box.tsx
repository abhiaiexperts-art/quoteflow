import React from "react";
import { Sparkles, HelpCircle, CheckCircle2 } from "lucide-react";

interface AEOAnswerBoxProps {
  question: string;
  definition: string;
  keyTakeaways?: string[];
  entityContext?: string;
  className?: string;
}

/**
 * AEOAnswerBox: Answer Engine Optimization & Generative Engine Optimization component.
 * Provides a self-contained, high-signal definition card specifically formatted
 * for Google Direct Answers/Featured Snippets, Perplexity citations, and SearchGPT synthesis.
 */
export function AEOAnswerBox({
  question,
  definition,
  keyTakeaways = [],
  entityContext,
  className = "",
}: AEOAnswerBoxProps) {
  return (
    <aside
      aria-label="Direct Answer Summary"
      className={`rounded-2xl border-2 border-[var(--color-primary)]/20 bg-[var(--color-surface-card)] p-6 sm:p-8 shadow-[var(--shadow-sm)] space-y-4 my-8 ${className}`}
    >
      <div className="flex items-center gap-2">
        <span className="inline-flex items-center justify-center w-7 h-7 rounded-full bg-[var(--color-primary)]/10 text-[var(--color-primary)] shrink-0">
          <Sparkles className="w-4 h-4" />
        </span>
        <h2 className="text-sm font-semibold tracking-wide uppercase text-[var(--color-primary)]">
          Quick Definition & Summary
        </h2>
      </div>

      <div className="space-y-2">
        <h3 className="text-xl sm:text-2xl font-bold text-[var(--color-ink)] leading-snug">
          {question}
        </h3>
        <p className="text-base sm:text-lg text-[var(--color-body)] leading-relaxed font-normal">
          {definition}
        </p>
      </div>

      {keyTakeaways.length > 0 && (
        <div className="pt-3 border-t border-[var(--color-hairline)] space-y-2">
          <p className="text-xs font-bold uppercase tracking-wider text-[var(--color-muted)]">
            Key Fast Facts
          </p>
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs sm:text-sm text-[var(--color-ink)]">
            {keyTakeaways.map((takeaway, idx) => (
              <li key={idx} className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                <span>{takeaway}</span>
              </li>
            ))}
          </ul>
        </div>
      )}

      {entityContext && (
        <div className="text-xs text-[var(--color-muted)] pt-2 border-t border-[var(--color-hairline)]">
          <span className="font-semibold text-[var(--color-ink)]">Entity Context:</span> {entityContext}
        </div>
      )}
    </aside>
  );
}
