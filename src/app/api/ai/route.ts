import { createClient } from "@/lib/supabase/server";
import { NextResponse } from "next/server";
import { z } from "zod";
import {
  generateItemDescription,
  improveQuoteText,
  generateFollowUpMessage,
  structureRequirements,
} from "@/lib/ai/gemini";

const requestSchema = z.object({
  action: z.enum([
    "generate_description",
    "improve_text",
    "generate_followup",
    "structure_requirements",
  ]),
  input: z.string().min(1).max(5000),
  context: z.string().max(2000).optional(),
  tone: z.enum(["formal", "friendly", "concise"]).optional(),
  // For follow-up generation
  customerName: z.string().optional(),
  quoteNumber: z.string().optional(),
  quoteTotal: z.string().optional(),
  attemptNumber: z.number().optional(),
  businessName: z.string().optional(),
  locale: z.string().optional().default("en"),
});

/**
 * AI API Route
 * Handles all AI-assisted text generation for quotes.
 * Server-side only — Gemini API key is never exposed to the client.
 */
export async function POST(request: Request) {
  // Protect against third-party cross-origin bot abuse
  const origin = request.headers.get("origin") || request.headers.get("referer");
  const host = request.headers.get("host");

  if (process.env.NODE_ENV === "production" && origin && host) {
    try {
      const originHost = new URL(origin).host;
      if (originHost !== host) {
        return NextResponse.json({ error: "Forbidden: Cross-origin request" }, { status: 403 });
      }
    } catch {}
  }

  // Parse and validate request
  let body;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  const validated = requestSchema.safeParse(body);
  if (!validated.success) {
    return NextResponse.json(
      { error: validated.error.issues[0]?.message || "Validation failed" },
      { status: 400 }
    );
  }

  const { action, input, context, tone, locale } = validated.data;

  // Actions requiring authentication (e.g. sending automated followups)
  const requiresAuth = action === "generate_followup";

  if (requiresAuth) {
    const supabase = await createClient();
    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }
  }

  try {
    let result: unknown;

    switch (action) {
      case "generate_description":
        result = await generateItemDescription(input, context, locale);
        break;

      case "improve_text":
        result = await improveQuoteText(input, tone ?? "formal", locale);
        break;

      case "generate_followup":
        result = await generateFollowUpMessage(
          validated.data.customerName ?? "Customer",
          validated.data.quoteNumber ?? "QF-0001",
          validated.data.quoteTotal ?? "₹0",
          validated.data.attemptNumber ?? 1,
          validated.data.businessName ?? "Business",
          locale
        );
        break;

      case "structure_requirements":
        result = await structureRequirements(input, locale);
        break;

      default:
        return NextResponse.json(
          { error: "Unknown action" },
          { status: 400 }
        );
    }

    return NextResponse.json({ success: true, data: result });
  } catch (err) {
    console.error("[AI Route] Error:", err);
    return NextResponse.json(
      { error: "AI generation failed. Please try again." },
      { status: 500 }
    );
  }
}
