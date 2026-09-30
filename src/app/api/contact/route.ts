import { NextResponse } from "next/server";
import { z } from "zod";

const contactSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters").max(100),
  email: z.string().email("Please enter a valid email address"),
  topic: z.enum([
    "general",
    "product",
    "billing",
    "technical",
    "enterprise",
  ]),
  subject: z.string().min(3, "Subject must be at least 3 characters").max(200),
  message: z.string().min(10, "Message must be at least 10 characters").max(4000),
});

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const result = contactSchema.safeParse(body);

    if (!result.success) {
      return NextResponse.json(
        { error: "Invalid form input", details: result.error.flatten() },
        { status: 400 }
      );
    }

    const { name, email, topic, subject, message } = result.data;

    // Log the contact inquiry for server observability
    console.log(`[QuoteFlow Contact] Received inquiry from ${name} <${email}> [Topic: ${topic}]: ${subject}`);

    // If Resend is configured, we could dispatch an email alert
    const resendApiKey = process.env.RESEND_API_KEY;
    if (resendApiKey) {
      try {
        const { Resend } = await import("resend");
        const resend = new Resend(resendApiKey);
        await resend.emails.send({
          from: "QuoteFlow Support <support@quoteflow.com>",
          to: "support@quoteflow.com",
          replyTo: email,
          subject: `[QuoteFlow Contact: ${topic.toUpperCase()}] ${subject}`,
          text: `From: ${name} (${email})\nTopic: ${topic}\n\nMessage:\n${message}`,
        });
      } catch (emailErr) {
        console.warn("[QuoteFlow Contact] Email notification delivery skipped:", emailErr);
      }
    }

    return NextResponse.json({
      success: true,
      message: "Thank you for reaching out! Our team has received your message and will respond within 24 business hours.",
    });
  } catch (error) {
    console.error("[QuoteFlow Contact] Error processing contact form:", error);
    return NextResponse.json(
      { error: "Internal server error. Please try again or email support@quoteflow.com directly." },
      { status: 500 }
    );
  }
}
