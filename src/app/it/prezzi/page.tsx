import LocalizedPricingPage, { generateMetadata as baseMetadata } from "@/app/[locale]/pricing/page";
import type { Metadata } from "next";

export async function generateMetadata(): Promise<Metadata> {
  return baseMetadata({ params: Promise.resolve({ locale: "it" }) });
}

export default function ItalianPrezziPage() {
  return <LocalizedPricingPage params={Promise.resolve({ locale: "it" })} />;
}
