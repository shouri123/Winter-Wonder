import type { Metadata } from "next";
import localFont from "next/font/local";
import { Playfair_Display } from "next/font/google";
import "./globals.css";
import { AppShell } from "@/components/layout/AppShell";

const playfairDisplay = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-playfair-display",
  display: "swap",
});

const instrumentSerif = localFont({
  src: [
    {
      path: "../../node_modules/@fontsource/instrument-serif/files/instrument-serif-latin-400-normal.woff2",
      weight: "400",
      style: "normal",
    },
    {
      path: "../../node_modules/@fontsource/instrument-serif/files/instrument-serif-latin-400-italic.woff2",
      weight: "400",
      style: "italic",
    },
  ],
  variable: "--font-instrument-serif",
  display: "swap",
});

const dmSans = localFont({
  src: [
    {
      path: "../../node_modules/@fontsource/dm-sans/files/dm-sans-latin-400-normal.woff2",
      weight: "400",
      style: "normal",
    },
    {
      path: "../../node_modules/@fontsource/dm-sans/files/dm-sans-latin-500-normal.woff2",
      weight: "500",
      style: "normal",
    },
    {
      path: "../../node_modules/@fontsource/dm-sans/files/dm-sans-latin-600-normal.woff2",
      weight: "600",
      style: "normal",
    },
    {
      path: "../../node_modules/@fontsource/dm-sans/files/dm-sans-latin-700-normal.woff2",
      weight: "700",
      style: "normal",
    },
  ],
  variable: "--font-dm-sans",
  display: "swap",
});

const ibmPlexMono = localFont({
  src: [
    {
      path: "../../node_modules/@fontsource/ibm-plex-mono/files/ibm-plex-mono-latin-400-normal.woff2",
      weight: "400",
      style: "normal",
    },
    {
      path: "../../node_modules/@fontsource/ibm-plex-mono/files/ibm-plex-mono-latin-500-normal.woff2",
      weight: "500",
      style: "normal",
    },
  ],
  variable: "--font-ibm-plex-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL ??
      "https://winter-wonder.chakrabortyshouri.workers.dev"
  ),
  title: {
    default: "North Pole — Winter Wonder 2026 | Believe in the Magic",
    template: "%s | North Pole",
  },
  description:
    "Explore Santa's Village, build your personal Christmas Wish List, track Good Deeds, write a Letter to Santa, and follow the North Pole holiday route.",
  openGraph: {
    title: "North Pole — Winter Wonder 2026",
    description:
      "A white-first Christmas Wonderland with Santa's Village, Wish List, Good Deeds, Letters to Santa, and Track Santa.",
    type: "website",
    images: [
      {
        url: "/images/og-winter-wonder.jpg",
        width: 1200,
        height: 630,
        alt: "Crystal Christmas snowglobe holding a glowing snowy North Pole village",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "North Pole — Winter Wonder 2026",
    description:
      "Explore Santa's Village, play workshop mini-games, write a Letter to Santa, and track Good Deeds.",
    images: ["/images/og-winter-wonder.jpg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${instrumentSerif.variable} ${playfairDisplay.variable} ${dmSans.variable} ${ibmPlexMono.variable}`}
    >
      <body className="min-h-screen bg-[var(--color-page)] text-[var(--color-ink)] antialiased">
        <AppShell>{children}</AppShell>
      </body>
    </html>
  );
}
