import LocalizedFeaturesPage, { generateMetadata as baseMetadata } from "@/app/[locale]/features/page";
import type { Metadata } from "next";

export async function generateMetadata(): Promise<Metadata> {
  return baseMetadata({ params: Promise.resolve({ locale: "ja" }) });
}

export default function JapaneseKinoPage() {
  return <LocalizedFeaturesPage params={Promise.resolve({ locale: "ja" })} />;
}
