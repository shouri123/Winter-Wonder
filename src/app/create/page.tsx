import type { Metadata } from "next";
import { CreateStudioHub } from "@/features/create/CreateStudioHub";

export const metadata: Metadata = {
  title: "Create Studio",
  description:
    "Build a custom glass snow globe, relax beside the Cozy Christmas Fireplace, and open Christmas Card, Letters to Santa, and Wish List studios.",
};

export default function CreatePage() {
  return <CreateStudioHub />;
}
