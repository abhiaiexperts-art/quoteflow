"use client";

import { useState } from "react";
import { Send, CheckCircle2, AlertCircle, Loader2 } from "lucide-react";

export function ContactForm() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    topic: "general",
    subject: "",
    message: "",
  });

  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("loading");
    setErrorMessage("");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || "Failed to send your message. Please try again.");
      }

      setStatus("success");
      setFormData({
        name: "",
        email: "",
        topic: "general",
        subject: "",
        message: "",
      });
    } catch (err: any) {
      setStatus("error");
      setErrorMessage(err.message || "An unexpected error occurred. Please email support@quoteflow.com directly.");
    }
  };

  if (status === "success") {
    return (
      <div className="p-8 sm:p-10 rounded-2xl bg-[var(--color-surface-card)] border border-emerald-200 dark:border-emerald-800/60 shadow-xs text-center space-y-4">
        <div className="w-12 h-12 rounded-full bg-emerald-100 dark:bg-emerald-950/50 text-emerald-600 dark:text-emerald-400 mx-auto flex items-center justify-center">
          <CheckCircle2 className="w-6 h-6" />
        </div>
        <h3 className="text-xl font-bold text-[var(--color-ink)]">
          Message Sent Successfully!
        </h3>
        <p className="text-xs sm:text-sm text-[var(--color-body)] max-w-md mx-auto leading-relaxed">
          Thank you for reaching out to QuoteFlow. A member of our support team has received your inquiry and will follow up with you within 24 business hours.
        </p>
        <button
          type="button"
          onClick={() => setStatus("idle")}
          className="mt-2 inline-flex items-center justify-center px-5 py-2.5 rounded-lg border border-[var(--color-hairline)] text-xs font-semibold text-[var(--color-ink)] hover:bg-[var(--color-surface-soft)] transition-colors"
        >
          Send Another Message
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="p-6 sm:p-8 rounded-2xl bg-[var(--color-surface-card)] border border-[var(--color-hairline)] shadow-xs space-y-5"
    >
      <div className="space-y-1">
        <h3 className="text-lg font-bold text-[var(--color-ink)]">
          Send Us a Direct Message
        </h3>
        <p className="text-xs text-[var(--color-muted)]">
          Fill out the form below and we will get back to you promptly.
        </p>
      </div>

      {status === "error" && (
        <div className="p-3.5 rounded-xl bg-red-50 dark:bg-red-950/40 border border-red-200 dark:border-red-900 text-xs text-red-700 dark:text-red-300 flex items-start gap-2.5">
          <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
          <span>{errorMessage}</span>
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="space-y-1.5">
          <label htmlFor="contact-name" className="text-xs font-semibold text-[var(--color-ink)]">
            Your Name <span className="text-[var(--color-primary)]">*</span>
          </label>
          <input
            id="contact-name"
            type="text"
            required
            placeholder="Jane Doe"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            className="w-full h-10 px-3 rounded-lg border border-[var(--color-hairline)] bg-[var(--color-canvas)] text-xs text-[var(--color-ink)] placeholder:text-[var(--color-muted-soft)] focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)]/40 focus:border-[var(--color-primary)] transition-all"
          />
        </div>

        <div className="space-y-1.5">
          <label htmlFor="contact-email" className="text-xs font-semibold text-[var(--color-ink)]">
            Work Email <span className="text-[var(--color-primary)]">*</span>
          </label>
          <input
            id="contact-email"
            type="email"
            required
            placeholder="jane@company.com"
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            className="w-full h-10 px-3 rounded-lg border border-[var(--color-hairline)] bg-[var(--color-canvas)] text-xs text-[var(--color-ink)] placeholder:text-[var(--color-muted-soft)] focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)]/40 focus:border-[var(--color-primary)] transition-all"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="space-y-1.5">
          <label htmlFor="contact-topic" className="text-xs font-semibold text-[var(--color-ink)]">
            Inquiry Topic <span className="text-[var(--color-primary)]">*</span>
          </label>
          <select
            id="contact-topic"
            value={formData.topic}
            onChange={(e) => setFormData({ ...formData, topic: e.target.value })}
            className="w-full h-10 px-3 rounded-lg border border-[var(--color-hairline)] bg-[var(--color-canvas)] text-xs text-[var(--color-ink)] focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)]/40 focus:border-[var(--color-primary)] transition-all"
          >
            <option value="general">General Question</option>
            <option value="product">Product Feature & Feedback</option>
            <option value="billing">Pricing & Billing Assistance</option>
            <option value="technical">Technical Support / Bug Report</option>
            <option value="enterprise">Agency / High-Volume Team</option>
          </select>
        </div>

        <div className="space-y-1.5">
          <label htmlFor="contact-subject" className="text-xs font-semibold text-[var(--color-ink)]">
            Subject <span className="text-[var(--color-primary)]">*</span>
          </label>
          <input
            id="contact-subject"
            type="text"
            required
            placeholder="How can we help?"
            value={formData.subject}
            onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
            className="w-full h-10 px-3 rounded-lg border border-[var(--color-hairline)] bg-[var(--color-canvas)] text-xs text-[var(--color-ink)] placeholder:text-[var(--color-muted-soft)] focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)]/40 focus:border-[var(--color-primary)] transition-all"
          />
        </div>
      </div>

      <div className="space-y-1.5">
        <label htmlFor="contact-message" className="text-xs font-semibold text-[var(--color-ink)]">
          Your Message <span className="text-[var(--color-primary)]">*</span>
        </label>
        <textarea
          id="contact-message"
          required
          rows={5}
          placeholder="Please describe your question, workflow needs, or issue in detail..."
          value={formData.message}
          onChange={(e) => setFormData({ ...formData, message: e.target.value })}
          className="w-full p-3 rounded-lg border border-[var(--color-hairline)] bg-[var(--color-canvas)] text-xs text-[var(--color-ink)] placeholder:text-[var(--color-muted-soft)] focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)]/40 focus:border-[var(--color-primary)] transition-all resize-y"
        />
      </div>

      <button
        type="submit"
        disabled={status === "loading"}
        className="w-full h-11 rounded-lg bg-[var(--color-primary)] text-white text-xs font-semibold hover:bg-[var(--color-primary-hover)] disabled:opacity-70 disabled:cursor-not-allowed transition-all duration-150 flex items-center justify-center gap-2 shadow-xs"
      >
        {status === "loading" ? (
          <>
            <Loader2 className="w-4 h-4 animate-spin" />
            <span>Sending Message...</span>
          </>
        ) : (
          <>
            <Send className="w-3.5 h-3.5" />
            <span>Send Message</span>
          </>
        )}
      </button>

      <p className="text-[11px] text-center text-[var(--color-muted-soft)]">
        By submitting, you agree to our <a href="/privacy" className="text-[var(--color-primary)] hover:underline">Privacy Policy</a> and <a href="/terms" className="text-[var(--color-primary)] hover:underline">Terms of Service</a>.
      </p>
    </form>
  );
}
