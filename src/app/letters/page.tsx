import type { Metadata } from "next";
import { LettersStudio } from "@/features/letters/LettersStudio";

export const metadata: Metadata = {
  title: "Letters to Santa",
  description:
    "Compose a seasonal Letter to Santa on warm cream stationery with live envelope preview and local device saving.",
};

export default function LettersPage() {
  return <LettersStudio />;
}
