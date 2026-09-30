"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ChevronDown, HelpCircle, ArrowRight } from "lucide-react";
import { SchemaOrg, buildFAQSchema } from "./schema-org";

export interface FAQItem {
  question: string;
  answer: string;
  category?: string;
}

export const DEFAULT_FAQS: FAQItem[] = [
  {
    category: "Commercial / Product Intent",
    question: "What is free quotation software?",
    answer:
      "Free quotation software is a digital tool that enables businesses to create, customize, and calculate professional sales quotes without purchasing expensive desktop licenses. Instead of manually formatting spreadsheets in Excel or documents in Word, users enter client information, line items, and pricing to generate accurate proposals. Platforms like QuoteFlow automate mathematical subtotals, tax calculations, and currency formatting to help businesses deliver clear price quotes to prospective clients.",
  },
  {
    category: "Commercial / Product Intent",
    question: "Is QuoteFlow free to use?",
    answer:
      "Yes, QuoteFlow provides a free Starter plan that allows businesses to create unlimited quotation drafts, calculate taxes, and preview proposals online without a credit card. Users can add clients, configure line items with custom units, and view live totals at zero cost. For businesses requiring watermark-free PDF exports, direct email dispatch, and client view tracking, QuoteFlow offers an optional Pro subscription.",
  },
  {
    category: "Commercial / Product Intent",
    question: "What is the difference between a quote generator and quotation software?",
    answer:
      "A quote generator is typically a single-page web utility designed for quick, one-off document creation without saving customer records or history. In contrast, quotation software is a broader workflow application that stores client details, organizes draft proposals, tracks document statuses, and supports ongoing customer follow-ups. While generators produce instant documents, quotation software helps businesses systematically manage their entire sales quotation cycle.",
  },
  {
    category: "Informational Intent",
    question: "How do I create a professional quotation online?",
    answer:
      "To create a professional quotation online, start by entering your business contact details and your client's information. Next, add itemized line descriptions with clear quantities, unit rates, applicable discounts, and sales taxes such as GST or VAT. Finally, specify payment terms, project scope, and an expiry date before generating a clean preview or downloadable PDF to send to the client.",
  },
  {
    category: "Informational Intent",
    question: "What should a professional quotation include?",
    answer:
      "A professional quotation must include your company name and contact details, client information, a unique quote number, and issue and expiry dates. It should clearly itemize goods or services with descriptions, unit prices, quantities, applicable taxes, and the total payable sum. Including explicit payment terms, project timelines, and acceptance instructions ensures legal clarity and prevents misunderstandings before work begins.",
  },
  {
    category: "Commercial / Product Intent",
    question: "Can I create professional quotes without using Excel or Word?",
    answer:
      "Yes, online quotation software replaces manual Word documents and Excel spreadsheets with purpose-built templates and automated pricing logic. Unlike spreadsheets, quotation software eliminates manual formula errors, prevents accidental layout breakage, and automatically formats totals, discounts, and regional taxes. It enables businesses to produce clean, consistently branded proposals in minutes from any web browser without maintaining complex file folders.",
  },
  {
    category: "Commercial / Product Intent",
    question: "Can quotation software generate downloadable PDF quotes?",
    answer:
      "Yes, modern quotation software converts online proposals into standardized, print-ready PDF documents with consistent typography and formatting. PDF quotes ensure that formatting, itemized tables, and pricing remain locked and tamper-resistant across all desktop and mobile devices. In QuoteFlow, users can generate structured quotation previews online and export official, professional PDF files directly for client review or archiving.",
  },
  {
    category: "Informational Intent",
    question: "How do I send a quotation to a customer?",
    answer:
      "You can send a quotation to a customer either by exporting a professional PDF document attached to an email or by sharing a direct, secure web link. Sending a digital quote link allows clients to review the proposal on any mobile or desktop device instantly. Using quotation software also allows businesses to verify delivery and track when clients open the document.",
  },
  {
    category: "Informational Intent",
    question: "How long should a business quotation remain valid?",
    answer:
      "A business quotation should typically remain valid for 14 to 30 days from the date of issue. Setting an explicit validity period protects your business against fluctuating supplier costs, material price increases, and shifting scheduling availability. It also creates a structured timeline that encourages prospective clients to review the proposal and make purchasing decisions promptly.",
  },
  {
    category: "Informational Intent",
    question: "How should businesses follow up after sending a quotation?",
    answer:
      "Businesses should follow up three to five business days after sending a quotation if the customer has not responded. A professional follow-up email should reference the quote number, confirm receipt, offer to answer scope or pricing questions, and highlight project availability. With quotation tracking tools, you can schedule follow-ups right after receiving a notification that the client viewed your quote.",
  },
  {
    category: "Informational Intent",
    question: "What is the difference between a quotation and an invoice?",
    answer:
      "A quotation is sent before an agreement is finalized to propose estimated costs and work scope for customer approval. An invoice is issued after work is completed or at agreed project milestones to request legally binding payment. While a quotation can be negotiated and revised, an invoice represents a finalized financial obligation and an accounting record.",
  },
  {
    category: "Informational Intent",
    question: "What is the difference between a quote and an estimate?",
    answer:
      "A quotation is a fixed, legally binding price commitment that cannot change once accepted by the client within its validity window. An estimate is an educated price approximation that may adjust if the project scope, required hours, or material expenses change during execution. Businesses use quotes for well-defined scopes and estimates when project requirements remain uncertain.",
  },
  {
    category: "Audience-Specific Intent",
    question: "Is quotation software suitable for small businesses?",
    answer:
      "Yes, quotation software helps small businesses respond to customer inquiries faster, eliminate calculation mistakes, and present a polished brand image. Small businesses often lack dedicated administrative staff, making automated line-item calculations, reusable client profiles, and quick proposal generation critical for saving time. Using a standardized system ensures small business quotes look as credible as those from larger enterprises.",
  },
  {
    category: "Audience-Specific Intent",
    question: "How does quotation software benefit freelancers and independent contractors?",
    answer:
      "Quotation software benefits freelancers and contractors by turning billable rates, project deliverables, and milestones into clear, formal contracts before commencing work. It prevents scope creep by establishing written boundaries on deliverables and agreed revisions. Contractors can quickly generate itemized equipment, labor, and material breakdowns, helping them secure client sign-off and reduce payment disputes upon project delivery.",
  },
  {
    category: "Commercial / Product Intent",
    question: "Can quotation software calculate taxes and item discounts automatically?",
    answer:
      "Yes, quotation software automatically calculates percentage or fixed line-item discounts, subtotal sums, and regional sales taxes such as GST, VAT, or local sales tax. By computing tax brackets and discounted rates in real time, the software prevents human arithmetic errors common in manual spreadsheets. This ensures clients receive transparent, mathematically verified cost breakdowns with every quote.",
  },
];

interface FAQSectionProps {
  title?: string;
  description?: string;
  faqs?: FAQItem[];
  showCta?: boolean;
  ctaText?: string;
  ctaHref?: string;
  className?: string;
}

export function FAQSection({
  title = "Frequently Asked Questions About Quotation Software",
  description = "Find clear, direct answers about creating professional quotations, pricing calculations, delivery methods, and quotation workflow management.",
  faqs = DEFAULT_FAQS,
  showCta = true,
  ctaText = "Ready to create your next quotation? Try QuoteFlow free",
  ctaHref = "#quote-maker",
  className = "",
}: FAQSectionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggle = (idx: number) => {
    setOpenIndex(openIndex === idx ? null : idx);
  };

  return (
    <section
      className={`py-16 sm:py-20 bg-[var(--color-surface-sunken)]/40 ${className}`}
      aria-labelledby="faq-heading"
    >
      {/* 100% Synchronized Schema.org FAQPage JSON-LD */}
      <SchemaOrg schema={buildFAQSchema(faqs)} />

      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        {/* Header Section */}
        <div className="text-center max-w-2xl mx-auto mb-12 space-y-3">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[var(--color-primary)]/10 text-[var(--color-primary)] text-xs font-semibold uppercase tracking-wider">
            <HelpCircle className="w-3.5 h-3.5" />
            Knowledge Base & Quotation Guide
          </span>
          <h2
            id="faq-heading"
            className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-[var(--color-ink)]"
          >
            {title}
          </h2>
          {description && (
            <p className="text-sm sm:text-base text-[var(--color-body)] leading-relaxed">
              {description}
            </p>
          )}
        </div>

        {/* Accessible Accordion List */}
        <div className="space-y-3.5" role="region" aria-label="FAQ Accordion">
          {faqs.map((faq, idx) => {
            const isOpen = openIndex === idx;
            const contentId = `faq-answer-${idx}`;
            const headerId = `faq-question-${idx}`;

            return (
              <div
                key={faq.question}
                className="rounded-xl border border-[var(--color-hairline)] bg-[var(--color-surface-card)] transition-colors shadow-xs overflow-hidden"
              >
                <h3>
                  <button
                    id={headerId}
                    type="button"
                    onClick={() => toggle(idx)}
                    aria-expanded={isOpen}
                    aria-controls={contentId}
                    className="w-full text-left px-5 sm:px-6 py-4.5 flex items-center justify-between gap-4 focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)]/40 rounded-xl"
                  >
                    <span className="text-sm sm:text-base font-semibold text-[var(--color-ink)] leading-snug">
                      {faq.question}
                    </span>
                    <ChevronDown
                      className={`w-4 h-4 text-[var(--color-muted)] shrink-0 transition-transform duration-200 ${
                        isOpen ? "rotate-180 text-[var(--color-primary)]" : ""
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                </h3>
                {isOpen && (
                  <div
                    id={contentId}
                    role="region"
                    aria-labelledby={headerId}
                    className="px-5 sm:px-6 pb-5 pt-1 text-sm text-[var(--color-body)] leading-relaxed border-t border-[var(--color-hairline)]/50"
                  >
                    <p>{faq.answer}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Optional Subtle Conversion CTA */}
        {showCta && (
          <div className="mt-12 pt-8 border-t border-[var(--color-hairline)] text-center flex flex-col sm:flex-row items-center justify-center gap-4">
            <span className="text-sm text-[var(--color-muted)]">
              {ctaText}
            </span>
            <Link
              href={ctaHref}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[var(--color-primary)] text-white text-sm font-medium hover:bg-[var(--color-primary)]/90 transition-colors shadow-xs"
            >
              Start Quoting Free
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}
