import LocalizedFeaturesPage, { generateMetadata as baseMetadata } from "@/app/[locale]/features/page";
import type { Metadata } from "next";

export async function generateMetadata(): Promise<Metadata> {
  return baseMetadata({ params: Promise.resolve({ locale: "de" }) });
}

export default function GermanFunktionenPage() {
  return <LocalizedFeaturesPage params={Promise.resolve({ locale: "de" })} />;
}
