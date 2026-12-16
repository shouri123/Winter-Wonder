import type { Metadata } from "next";
import { JourneyExperience } from "@/features/progress/JourneyExperience";

export const metadata: Metadata = {
  title: "My Christmas Journey",
  description:
    "View your North Pole Elf Rank, Wonderland XP, achievement badges, Today's Christmas Challenge presents, and station progress stored privately on this device.",
};

export default function JourneyPage() {
  return <JourneyExperience />;
}
