import LocalizedPricingPage, { generateMetadata as baseMetadata } from "@/app/[locale]/pricing/page";
import type { Metadata } from "next";

export async function generateMetadata(): Promise<Metadata> {
  return baseMetadata({ params: Promise.resolve({ locale: "fr" }) });
}

export default function FrenchTarifsPage() {
  return <LocalizedPricingPage params={Promise.resolve({ locale: "fr" })} />;
}
