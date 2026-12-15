import type { Metadata } from "next";
import { GoodDeedsExperience } from "@/features/deeds/GoodDeedsExperience";

export const metadata: Metadata = {
  title: "Good Deeds",
  description:
    "Explore winter kindness ideas, log your personal good deeds on this device, and brighten seasonal ornament milestones.",
};

export default function GoodDeedsPage() {
  return <GoodDeedsExperience />;
}
