"use client";

import { useEffect } from "react";
import { AlertOctagon, RotateCcw, Home } from "lucide-react";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("[QuoteFlow Critical Root Error]:", error);
  }, [error]);

  return (
    <html lang="en">
      <body className="min-h-screen bg-[#faf9f5] dark:bg-[#141312] text-[#252523] dark:text-[#ede6da] flex flex-col items-center justify-center p-6 antialiased font-sans">
        <div className="max-w-md w-full p-8 rounded-2xl bg-white dark:bg-[#1c1b18] border border-[#e6dfd8] dark:border-[#33302c] shadow-lg text-center space-y-6">
          <div className="w-12 h-12 rounded-full bg-red-50 dark:bg-red-950/50 text-red-600 dark:text-red-400 mx-auto flex items-center justify-center">
            <AlertOctagon className="w-6 h-6" />
          </div>

          <div className="space-y-2">
            <h1 className="text-2xl font-bold tracking-tight text-[#141413] dark:text-[#faf9f5]">
              Critical System Error
            </h1>
            <p className="text-xs text-[#6c6a64] dark:text-[#a09d96] leading-relaxed">
              A foundational layout error occurred while initializing QuoteFlow. We apologize for the interruption.
            </p>
          </div>

          {error?.digest && (
            <div className="p-2.5 rounded-lg bg-[#f5f0e8] dark:bg-[#252320] text-[11px] font-mono text-[#6c6a64] dark:text-[#a09d96] truncate">
              Incident ID: {error.digest}
            </div>
          )}

          <div className="flex flex-col sm:flex-row items-center gap-3 pt-2">
            <button
              onClick={() => reset()}
              className="w-full sm:w-1/2 h-10 rounded-lg bg-[#cc785c] hover:bg-[#b56348] text-white text-xs font-semibold flex items-center justify-center gap-2 transition-colors cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" />
              <span>Retry Load</span>
            </button>

            <a
              href="/"
              className="w-full sm:w-1/2 h-10 rounded-lg border border-[#e6dfd8] dark:border-[#33302c] text-xs font-semibold text-[#141413] dark:text-[#faf9f5] hover:bg-[#f5f0e8] dark:hover:bg-[#252320] flex items-center justify-center gap-2 transition-colors"
            >
              <Home className="w-4 h-4" />
              <span>Go to Home</span>
            </a>
          </div>
        </div>
      </body>
    </html>
  );
}
