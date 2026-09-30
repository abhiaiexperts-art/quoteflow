import LocalizedFeaturesPage, { generateMetadata as baseMetadata } from "@/app/[locale]/features/page";
import type { Metadata } from "next";

export async function generateMetadata(): Promise<Metadata> {
  return baseMetadata({ params: Promise.resolve({ locale: "fr" }) });
}

export default function FrenchFonctionnalitesPage() {
  return <LocalizedFeaturesPage params={Promise.resolve({ locale: "fr" })} />;
}
