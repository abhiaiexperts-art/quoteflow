import FreeQuotationSoftwarePage, { metadata as baseMetadata } from "@/app/free-quotation-software/page";
import { buildInternationalMetadata } from "@/lib/i18n/hreflang";
import type { Metadata } from "next";

export const metadata: Metadata = {
  ...baseMetadata,
  ...buildInternationalMetadata({
    conceptKey: "free-quotation-software",
    currentLocale: "en",
    canonicalPath: "/en/free-quotation-software",
  }).alternates,
};

export default FreeQuotationSoftwarePage;
