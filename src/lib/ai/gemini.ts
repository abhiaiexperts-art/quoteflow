import { GoogleGenerativeAI } from "@google/generative-ai";

/**
 * Gemini AI Service with Multilingual Support
 *
 * All Gemini AI calls go through this service.
 * Supports explicit language instructions for:
 * - English (en)
 * - Spanish (es)
 * - German (de)
 * - Brazilian Portuguese (pt-BR)
 * - French (fr)
 * - Italian (it)
 *
 * IMPORTANT: Server-side only. Never expose GEMINI_API_KEY to client components.
 */

function getModel() {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return null;
  }
  const client = new GoogleGenerativeAI(apiKey);
  return client.getGenerativeModel({ model: "gemini-3.8-flash" });
}

/**
 * Returns explicit, professional language instructions for the LLM prompt.
 */
function getLanguageInstruction(locale: string = "en"): string {
  const loc = locale.toLowerCase();
  if (loc.startsWith("es")) {
    return `\nLanguage instruction: Generate the requested content entirely in natural, professional Spanish. Use authentic commercial terminology (e.g. 'presupuesto', 'precio unitario', 'impuestos', 'plazo de entrega'). Avoid literal translations from English.`;
  }
  if (loc.startsWith("de")) {
    return `\nLanguage instruction: Generate the requested content entirely in natural, professional German. Use authentic commercial terminology (e.g. 'Angebot', 'Einzelpreis', 'MwSt.', 'Zwischensumme', 'Gültigkeitsdauer'). Avoid literal translations from English.`;
  }
  if (loc.startsWith("pt")) {
    return `\nLanguage instruction: Generate the requested content entirely in natural Brazilian Portuguese. Use authentic commercial terminology (e.g. 'orçamento', 'preço unitário', 'impostos', 'prazo de entrega'). Avoid literal translations from English.`;
  }
  if (loc.startsWith("fr")) {
    return `\nLanguage instruction: Generate the requested content entirely in natural, professional French. Use authentic commercial terminology (e.g. 'devis', 'prix unitaire HT', 'TVA', 'délai d\'exécution'). Avoid literal translations from English.`;
  }
  if (loc.startsWith("it")) {
    return `\nLanguage instruction: Generate the requested content entirely in natural, professional Italian. Use authentic commercial terminology (e.g. 'preventivo', 'prezzo unitario', 'IVA', 'condizioni di fornitura'). Avoid literal translations from English.`;
  }
  return `\nLanguage instruction: Generate the requested content in clear, professional English.`;
}

/**
 * Fallback line item descriptions by locale
 */
function getFallbackItemDescription(itemName: string, locale: string = "en"): string {
  const loc = locale.toLowerCase();
  if (loc.startsWith("es")) {
    return `Ejecución y entrega profesional de ${itemName}. Incluye análisis de requisitos, desarrollo con altos estándares de calidad, revisión técnica y entrega final al cliente.`;
  }
  if (loc.startsWith("de")) {
    return `Professionelle Ausführung und Bereitstellung von ${itemName}. Umfasst vollständige Bedarfsanalyse, fachgerechte Umsetzung, Qualitätssicherung und Kundenübergabe.`;
  }
  if (loc.startsWith("pt")) {
    return `Execução e entrega profissional de ${itemName}. O escopo inclui levantamento completo de requisitos, implementação em alto padrão de qualidade e entrega ao cliente.`;
  }
  if (loc.startsWith("fr")) {
    return `Réalisation et fourniture professionnelle de : ${itemName}. La prestation comprend l'analyse des besoins, la mise en œuvre selon les standards de qualité et la livraison au client.`;
  }
  if (loc.startsWith("it")) {
    return `Esecuzione e fornitura professionale di ${itemName}. Include analisi preliminare dei requisiti, realizzazione a regola d'arte, controllo qualità e consegna al cliente.`;
  }
  return `Professional execution and delivery of ${itemName}. Scope includes complete requirements analysis, high-standard implementation, quality assurance review, and client handover.`;
}

/**
 * Generate a professional description for a quote line item in the target language.
 */
export async function generateItemDescription(
  itemName: string,
  context?: string,
  locale: string = "en"
): Promise<string> {
  const model = getModel();

  if (!model) {
    return getFallbackItemDescription(itemName, locale);
  }

  const prompt = `You are a professional business quote and proposal writer. Generate a clear, concise, and professional description for a quote line item.

Item: ${itemName}
${context ? `Context: ${context}` : ""}
${getLanguageInstruction(locale)}

Requirements:
- Keep it under 150 words
- Be specific, professional, and clear
- Focus on what the customer receives
- Avoid marketing fluff
- Return ONLY the description text, no formatting or labels.`;

  try {
    const result = await model.generateContent(prompt);
    return result.response.text().trim();
  } catch (err) {
    console.warn("[Gemini] API error in generateItemDescription, using localized fallback:", err);
    return getFallbackItemDescription(itemName, locale);
  }
}

/**
 * Improve existing quote text to be more professional in the target language.
 */
export async function improveQuoteText(
  text: string,
  tone: "formal" | "friendly" | "concise" = "formal",
  locale: string = "en"
): Promise<string> {
  const model = getModel();
  if (!model) {
    return text.trim();
  }

  const toneGuide = {
    formal: "professional and formal business tone",
    friendly: "warm but professional tone",
    concise: "brief and to-the-point, removing unnecessary words",
  };

  const prompt = `You are a professional business writing editor. Improve the following quote text to have a ${toneGuide[tone]}.
${getLanguageInstruction(locale)}

Original text:
"""
${text}
"""

Requirements:
- Maintain the original meaning
- Fix grammar and spelling
- Improve clarity and flow
- Keep it professional
- Don't add unsupported information that wasn't in the original

Return ONLY the improved text, no formatting or labels.`;

  try {
    const result = await model.generateContent(prompt);
    return result.response.text().trim();
  } catch (err) {
    console.warn("[Gemini] API error in improveQuoteText, returning original text:", err);
    return text.trim();
  }
}

/**
 * Generate a follow-up email message for a quote in the target language.
 */
export async function generateFollowUpMessage(
  customerName: string,
  quoteNumber: string,
  quoteTotal: string,
  attemptNumber: number,
  businessName: string,
  locale: string = "en"
): Promise<{ subject: string; body: string }> {
  const loc = locale.toLowerCase();

  const getFallback = () => {
    if (loc.startsWith("es")) {
      return {
        subject: `Seguimiento del Presupuesto ${quoteNumber} de ${businessName}`,
        body: `Hola ${customerName},\n\nEspero que se encuentre bien. Le escribo para hacer seguimiento del presupuesto ${quoteNumber} por un importe de ${quoteTotal} enviado recientemente. No dude en consultarnos cualquier duda o indicarnos si desea proceder.\n\nAtentamente,\n${businessName}`,
      };
    }
    if (loc.startsWith("de")) {
      return {
        subject: `Nachfrage zu Angebot ${quoteNumber} von ${businessName}`,
        body: `Hallo ${customerName},\n\nich hoffe, es geht Ihnen gut. Ich möchte mich kurz bezüglich unseres Angebots ${quoteNumber} über ${quoteTotal} erkundigen. Bitte lassen Sie uns wissen, falls Sie Fragen haben oder den Auftrag freigeben möchten.\n\nMit freundlichen Grüßen,\n${businessName}`,
      };
    }
    if (loc.startsWith("pt")) {
      return {
        subject: `Acompanhamento do Orçamento ${quoteNumber} de ${businessName}`,
        body: `Olá ${customerName},\n\nTudo bem? Gostaria de saber se você teve a oportunidade de avaliar o orçamento ${quoteNumber} no valor de ${quoteTotal}. Estamos à disposição para tirar qualquer dúvida e dar andamento ao projeto.\n\nAtenciosamente,\n${businessName}`,
      };
    }
    if (loc.startsWith("fr")) {
      return {
        subject: `Relance concernant le devis ${quoteNumber} de ${businessName}`,
        body: `Bonjour ${customerName},\n\nJ'espère que vous allez bien. Je me permets de vous contacter au sujet du devis ${quoteNumber} d'un montant de ${quoteTotal} envoyé récemment. N'hésitez pas si vous avez la moindre question ou si vous souhaitez valider la proposition.\n\nBien cordialement,\n${businessName}`,
      };
    }
    if (loc.startsWith("it")) {
      return {
        subject: `Promemoria relativo al Preventivo ${quoteNumber} da ${businessName}`,
        body: `Gentile ${customerName},\n\nLe scrivo per un breve aggiornamento in merito al preventivo ${quoteNumber} di importo ${quoteTotal} inviato nei giorni scorsi. Rimaniamo a disposizione per qualsiasi chiarimento o per procedere con l'incarico.\n\nCordiali saluti,\n${businessName}`,
      };
    }
    return {
      subject: `Following up on Quotation ${quoteNumber} from ${businessName}`,
      body: `Hi ${customerName},\n\nI hope this email finds you well. I wanted to follow up on quotation ${quoteNumber} for ${quoteTotal} sent earlier. Please let us know if you have any questions or would like to proceed.\n\nBest regards,\n${businessName}`,
    };
  };

  const model = getModel();
  if (!model) {
    return getFallback();
  }

  const urgency =
    attemptNumber === 1
      ? "gentle and friendly reminder"
      : "polite but slightly more urgent follow-up";

  const prompt = `You are writing a ${urgency} email about a business quotation.
${getLanguageInstruction(locale)}

Details:
- Customer name: ${customerName}
- Quote number: ${quoteNumber}
- Quote total: ${quoteTotal}
- Business name: ${businessName}
- This is follow-up #${attemptNumber}

Requirements:
- Be professional, polite, and courteous
- Reference the quote number and amount
- If follow-up #1: gentle check-in, ask if they have questions
- If follow-up #2: slightly more urgent, mention quote validity if applicable
- Keep it under 100 words for the body
- Return a valid JSON object with "subject" and "body" keys. Plain text only in the body.`;

  try {
    const result = await model.generateContent(prompt);
    const responseText = result.response.text().trim();
    const cleaned = responseText
      .replace(/```json\n?/g, "")
      .replace(/```\n?/g, "")
      .trim();
    return JSON.parse(cleaned);
  } catch (err) {
    console.warn("[Gemini] API error in generateFollowUpMessage, using localized fallback:", err);
    return getFallback();
  }
}

/**
 * Convert rough customer requirements into structured quote information in the target language.
 */
export async function structureRequirements(
  rawText: string,
  locale: string = "en"
): Promise<Array<{ description: string; quantity: number; unit_price: number }>> {
  const model = getModel();
  if (!model) {
    return [{ description: rawText.trim(), quantity: 1, unit_price: 0 }];
  }

  const prompt = `You are an expert business analyst and quote estimator. Convert the following customer requirements into structured quote line items.
${getLanguageInstruction(locale)}

Customer requirements:
"""
${rawText}
"""

Return a JSON array where each item has:
- "description": clear, professional description of the deliverable in the requested language
- "quantity": estimated quantity (number, default 1)
- "unit_price": estimated unit price (number, use 0 if you can't estimate)

Return ONLY the JSON array, no other text.`;

  try {
    const result = await model.generateContent(prompt);
    const responseText = result.response.text().trim();
    const cleaned = responseText
      .replace(/```json\n?/g, "")
      .replace(/```\n?/g, "")
      .trim();
    return JSON.parse(cleaned);
  } catch (err) {
    console.warn("[Gemini] API error in structureRequirements:", err);
    return [{ description: rawText.trim(), quantity: 1, unit_price: 0 }];
  }
}
