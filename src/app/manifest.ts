import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Winter Wonder — Interactive Christmas Wonderland",
    short_name: "Winter Wonder",
    description:
      "Explore Santa's Village, play Christmas mini-games, learn global holiday traditions, build snow globes, write letters to Santa, and track your Wish List and Good Deeds.",
    start_url: "/",
    display: "standalone",
    background_color: "#FFFEFA",
    theme_color: "#145334",
    icons: [
      {
        src: "/icon.svg",
        sizes: "any",
        type: "image/svg+xml",
      },
    ],
  };
}
