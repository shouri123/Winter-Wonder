import type { Metadata } from "next";
import { AroundWorldExperience } from "@/features/world/AroundWorldExperience";

export const metadata: Metadata = {
  title: "Christmas Around the World",
  description:
    "Explore winter traditions, seasonal dishes, and festive customs across Germany, Japan, Mexico, Sweden, the Philippines, and India, and stamp your Explorer Passport.",
};

export default function AroundTheWorldPage() {
  return <AroundWorldExperience />;
}
