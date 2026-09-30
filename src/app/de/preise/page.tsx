import LocalizedPricingPage, { generateMetadata as baseMetadata } from "@/app/[locale]/pricing/page";
import type { Metadata } from "next";

export async function generateMetadata(): Promise<Metadata> {
  return baseMetadata({ params: Promise.resolve({ locale: "de" }) });
}

export default function GermanPreisePage() {
  return <LocalizedPricingPage params={Promise.resolve({ locale: "de" })} />;
}
