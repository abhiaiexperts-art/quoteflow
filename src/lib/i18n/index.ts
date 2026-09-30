export * from "./config";
export * from "./dictionaries";
export * from "./context";
export * from "./slugs";
export * from "./hreflang";
export * from "./studio-translations";

import { normalizeLocale, type Locale } from "./config";
import { getMessages } from "./dictionaries";

export type SupportedLocale = Locale;

/**
 * Convenient shorthand function returning printable document labels and helper functions for a given locale.
 */
export function getTranslation(loc?: string | null) {
  const locale = normalizeLocale(loc);
  const m = getMessages(locale);

  return {
    locale,
    // PDF / Quotation Document Labels
    quotation: m.pdf.quotation,
    date: m.pdf.date,
    validUntil: m.pdf.validUntil,
    preparedFor: m.pdf.preparedFor,
    itemDescription: m.pdf.itemDescription,
    quantity: m.pdf.qty,
    qty: m.pdf.qty,
    unit: m.common.loading === "Loading..." ? "Unit" : (locale === "ja" ? "個/式" : locale === "es" ? "Unidad" : locale === "de" ? "Einheit" : locale === "fr" ? "Unité" : locale === "it" ? "Unità" : locale === "pt-BR" ? "Unidade" : "Unit"),
    unitPrice: m.pdf.unitPrice,
    discount: m.pdf.discount,
    amount: m.pdf.amount,
    subtotal: m.pdf.subtotal,
    tax: m.pdf.tax,
    cgst: "CGST",
    sgst: "SGST",
    igst: "IGST",
    totalAmount: m.pdf.totalAmount,
    paymentTerms: m.pdf.paymentTerms,
    notes: m.pdf.notes,
    termsAndConditions: m.pdf.termsAndConditions,
    digitalSignature: m.pdf.digitalSignature,
    // Common Action Labels
    save: m.common.save,
    cancel: m.common.cancel,
    delete: m.common.delete,
    edit: m.common.edit,
    send: m.quotes.sendToClient,
    sendToClient: m.quotes.sendToClient,
    print: m.common.print,
    download: m.common.download,
    downloadPdf: m.quotes.printPdf,
    back: m.common.back,
  };
}
