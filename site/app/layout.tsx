import type { Metadata } from "next";
import { Caveat, Outfit, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const caveat = Caveat({
  subsets: ["latin"],
  variable: "--font-caveat",
  display: "swap",
});

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
  display: "swap",
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "openboard — A whiteboard Claude can see",
  description:
    "Share a real-time Excalidraw canvas with Claude Code. One command. No signup. No API keys.",
  openGraph: {
    title: "openboard — A whiteboard Claude can see",
    description:
      "Share a real-time Excalidraw canvas with Claude Code. One command. No signup.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "openboard — A whiteboard Claude can see",
    description:
      "Share a real-time Excalidraw canvas with Claude Code. One command. No signup.",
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
      className={`${caveat.variable} ${outfit.variable} ${jetbrains.variable}`}
    >
      <body>{children}</body>
    </html>
  );
}
