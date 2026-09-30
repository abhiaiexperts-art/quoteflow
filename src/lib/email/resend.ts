import { Resend } from "resend";

/**
 * Resend Email Service
 *
 * All email sending goes through this module.
 * IMPORTANT: Server-side only. Never import in client components.
 */

function getClient(): Resend {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    throw new Error("RESEND_API_KEY is not set in environment variables");
  }
  return new Resend(apiKey);
}

export interface SendEmailOptions {
  to: string | string[];
  subject: string;
  html: string;
  from?: string;
  replyTo?: string;
}

/**
 * Send a transactional email via Resend.
 * Returns the Resend message ID on success.
 */
export async function sendEmail(options: SendEmailOptions): Promise<{
  success: boolean;
  messageId?: string;
  error?: string;
}> {
  const resend = getClient();
  const defaultFrom = process.env.RESEND_FROM_EMAIL ?? "QuoteFlow <onboarding@resend.dev>";
  const fromAddress = options.from ?? defaultFrom;

  try {
    let { data, error } = await resend.emails.send({
      from: fromAddress,
      to: Array.isArray(options.to) ? options.to : [options.to],
      subject: options.subject,
      html: options.html,
      replyTo: options.replyTo,
    });

    // If custom domain is not verified, retry with default onboarding@resend.dev testing domain
    if (error && (error.message?.includes("domain is not verified") || error.name === "validation_error")) {
      console.warn("[Email] Custom domain unverified, falling back to onboarding@resend.dev sandbox:", error.message);
      const retryResult = await resend.emails.send({
        from: "QuoteFlow <onboarding@resend.dev>",
        to: Array.isArray(options.to) ? options.to : [options.to],
        subject: options.subject,
        html: options.html,
        replyTo: options.replyTo,
      });
      data = retryResult.data;
      error = retryResult.error;
    }

    if (error) {
      console.error("[Email] Send failed:", error);
      return { success: false, error: error.message };
    }

    return { success: true, messageId: data?.id };
  } catch (err) {
    console.error("[Email] Unexpected error:", err);
    return {
      success: false,
      error: err instanceof Error ? err.message : "Unknown error",
    };
  }
}

import { normalizeLocale, type Locale } from "@/lib/i18n/config";
import { getMessages, interpolate } from "@/lib/i18n/dictionaries";

/**
 * Generate the HTML for a quote email in the recipient's preferred language.
 */
export function renderQuoteEmail(params: {
  customerName: string;
  businessName: string;
  quoteNumber: string;
  quoteTotal: string;
  viewUrl: string;
  message?: string;
  locale?: Locale | string;
}): string {
  const loc = normalizeLocale(params.locale);
  const msg = getMessages(loc);

  const titleText = `${msg.pdf.quotation} ${params.quoteNumber}`;
  const fromText = `${msg.common.or === "oder" ? "von" : msg.common.or === "ou" ? "de" : msg.common.or === "o" ? "de" : "from"} ${params.businessName}`;
  const greetingText = interpolate(msg.emails.quoteEmailGreeting, { customerName: params.customerName });
  const bodyText = interpolate(msg.emails.quoteEmailBody, {
    quoteNumber: params.quoteNumber,
    quoteTotal: params.quoteTotal,
    businessName: params.businessName,
  });
  const ctaText = msg.emails.quoteEmailCta;
  const footerText = interpolate(msg.emails.quoteEmailFooter, { businessName: params.businessName });

  return `
<!DOCTYPE html>
<html lang="${loc}">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${titleText}</title>
</head>
<body style="margin: 0; padding: 0; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; background-color: #faf9f5; color: #3d3d3a;">
  <table role="presentation" cellpadding="0" cellspacing="0" width="100%" style="max-width: 600px; margin: 0 auto; padding: 40px 20px;">
    <tr>
      <td style="background-color: #ffffff; border-radius: 12px; padding: 40px; border: 1px solid #e6dfd8;">
        <h1 style="margin: 0 0 8px; font-size: 24px; font-weight: 600; color: #141413;">
          ${titleText}
        </h1>
        <p style="margin: 0 0 24px; font-size: 14px; color: #6c6a64;">
          ${fromText}
        </p>
        
        <p style="margin: 0 0 16px; font-size: 16px; line-height: 1.55;">
          ${greetingText}
        </p>
        
        ${params.message ? `<p style="margin: 0 0 16px; font-size: 16px; line-height: 1.55;">${params.message}</p>` : ""}
        
        <p style="margin: 0 0 24px; font-size: 16px; line-height: 1.55;">
          ${bodyText}
        </p>
        
        <table role="presentation" cellpadding="0" cellspacing="0" width="100%">
          <tr>
            <td align="center" style="padding: 8px 0;">
              <a href="${params.viewUrl}" style="display: inline-block; background-color: #cc785c; color: #ffffff; text-decoration: none; font-size: 14px; font-weight: 500; padding: 12px 32px; border-radius: 8px;">
                ${ctaText}
              </a>
            </td>
          </tr>
        </table>
        
        <hr style="margin: 32px 0; border: none; border-top: 1px solid #e6dfd8;">
        
        <p style="margin: 0; font-size: 13px; color: #8e8b82; text-align: center;">
          ${footerText}
        </p>
      </td>
    </tr>
  </table>
</body>
</html>`.trim();
}

/**
 * Generate the HTML for a follow-up email in the recipient's preferred language.
 */
export function renderFollowUpEmail(params: {
  customerName: string;
  businessName: string;
  quoteNumber: string;
  quoteTotal: string;
  viewUrl: string;
  body: string;
  followUpNumber: number;
  locale?: Locale | string;
}): string {
  const loc = normalizeLocale(params.locale);
  const msg = getMessages(loc);

  const followUpLabel = `${msg.followups.title} #${params.followUpNumber}`;
  const headingText = `Re: ${msg.pdf.quotation} ${params.quoteNumber}`;
  const greetingText = interpolate(msg.emails.followUpGreeting, { customerName: params.customerName });
  const ctaText = msg.emails.quoteEmailCta;
  const footerText = interpolate(msg.emails.followUpFooter, { businessName: params.businessName });

  return `
<!DOCTYPE html>
<html lang="${loc}">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${followUpLabel}: ${params.quoteNumber}</title>
</head>
<body style="margin: 0; padding: 0; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; background-color: #faf9f5; color: #3d3d3a;">
  <table role="presentation" cellpadding="0" cellspacing="0" width="100%" style="max-width: 600px; margin: 0 auto; padding: 40px 20px;">
    <tr>
      <td style="background-color: #ffffff; border-radius: 12px; padding: 40px; border: 1px solid #e6dfd8;">
        <p style="margin: 0 0 4px; font-size: 12px; font-weight: 500; color: #8e8b82; letter-spacing: 0.1em; text-transform: uppercase;">
          ${followUpLabel}
        </p>
        <h1 style="margin: 0 0 24px; font-size: 20px; font-weight: 600; color: #141413;">
          ${headingText}
        </h1>
        
        <p style="margin: 0 0 16px; font-size: 16px; line-height: 1.55;">
          ${greetingText}
        </p>
        
        <p style="margin: 0 0 24px; font-size: 16px; line-height: 1.55; white-space: pre-wrap;">
${params.body}
        </p>
        
        <table role="presentation" cellpadding="0" cellspacing="0" width="100%">
          <tr>
            <td align="center" style="padding: 8px 0;">
              <a href="${params.viewUrl}" style="display: inline-block; background-color: #cc785c; color: #ffffff; text-decoration: none; font-size: 14px; font-weight: 500; padding: 12px 32px; border-radius: 8px;">
                ${ctaText}
              </a>
            </td>
          </tr>
        </table>
        
        <hr style="margin: 32px 0; border: none; border-top: 1px solid #e6dfd8;">
        
        <p style="margin: 0; font-size: 13px; color: #8e8b82; text-align: center;">
          ${footerText}
        </p>
      </td>
    </tr>
  </table>
</body>
</html>`.trim();
}
