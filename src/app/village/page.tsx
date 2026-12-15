import type { Metadata } from "next";
import { VillageExperience } from "@/features/village/VillageExperience";

export const metadata: Metadata = {
  title: "Santa's Village",
  description:
    "Explore Santa's Village on an interactive illustrated North Pole map featuring Elf Quarters, Santa's Workshop, Reindeer Barn, Gift Factory, and Santa's House.",
};

export default function VillagePage() {
  return <VillageExperience />;
}
