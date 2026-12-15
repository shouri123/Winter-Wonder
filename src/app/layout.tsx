import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { AppShell } from "@/components/layout/AppShell";

const sofiaSansExtraCondensed = localFont({
  src: [
    {
      path: "../../node_modules/@fontsource/sofia-sans-extra-condensed/files/sofia-sans-extra-condensed-latin-800-normal.woff2",
      weight: "800",
      style: "normal",
    },
  ],
  variable: "--font-sofia-condensed",
  display: "swap",
});

const sofiaSans = localFont({
  src: [
    {
      path: "../../node_modules/@fontsource/sofia-sans/files/sofia-sans-latin-400-normal.woff2",
      weight: "400",
      style: "normal",
    },
    {
      path: "../../node_modules/@fontsource/sofia-sans/files/sofia-sans-latin-600-normal.woff2",
      weight: "600",
      style: "normal",
    },
    {
      path: "../../node_modules/@fontsource/sofia-sans/files/sofia-sans-latin-700-normal.woff2",
      weight: "700",
      style: "normal",
    },
  ],
  variable: "--font-sofia",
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
  metadataBase: new URL("https://christmas-theme-website.vercel.app"),
  title: {
    default: "North Pole — Starlight Gift Catcher & Winter Workshop",
    template: "%s | North Pole",
  },
  description:
    "Play Starlight Gift Catcher, answer winter lore trivia, read six regional Christmas traditions, and design a printable greeting card.",
  openGraph: {
    title: "North Pole — Starlight Gift Catcher & Winter Workshop",
    description:
      "Play Starlight Gift Catcher in ten seconds, read six regional traditions, and export a 4:5 holiday card.",
    type: "website",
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
      className={`${sofiaSansExtraCondensed.variable} ${sofiaSans.variable} ${ibmPlexMono.variable}`}
    >
      <body className="min-h-screen bg-[var(--ground)] text-[var(--ink)] antialiased">
        <AppShell>{children}</AppShell>
      </body>
    </html>
  );
}
