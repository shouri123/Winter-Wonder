import type { Metadata } from "next";
import { TrackSantaExperience } from "@/features/tracker/TrackSantaExperience";

export const metadata: Metadata = {
  title: "Track Santa — Demo Route Preview",
  description:
    "Explore Santa's sample demonstration holiday route across time zones alongside a live local Christmas countdown.",
};

export default function TrackSantaPage() {
  return <TrackSantaExperience />;
}
