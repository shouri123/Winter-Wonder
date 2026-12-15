import type { Metadata } from "next";
import { WishListManager } from "@/features/wishlist/WishListManager";

export const metadata: Metadata = {
  title: "Christmas Wish List",
  description:
    "Create, edit, filter, and organize your personal Christmas Wish List privately on this device.",
};

export default function WishListPage() {
  return <WishListManager />;
}
