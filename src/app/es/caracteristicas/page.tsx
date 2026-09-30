import LocalizedFeaturesPage, { generateMetadata as baseMetadata } from "@/app/[locale]/features/page";
import type { Metadata } from "next";

export async function generateMetadata(): Promise<Metadata> {
  return baseMetadata({ params: Promise.resolve({ locale: "es" }) });
}

export default function SpanishCaracteristicasPage() {
  return <LocalizedFeaturesPage params={Promise.resolve({ locale: "es" })} />;
}
