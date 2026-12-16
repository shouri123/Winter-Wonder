import type { Metadata } from "next";
import { HistoryExperience } from "@/features/history/HistoryExperience";

export const metadata: Metadata = {
  title: "Christmas History",
  description:
    "Explore five turning points in the Christmas Timeline Time Machine and trace the five-stage Evolution of Santa Claus.",
};

export default function HistoryPage() {
  return <HistoryExperience />;
}
