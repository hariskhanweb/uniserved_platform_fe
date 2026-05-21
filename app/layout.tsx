import type { Metadata } from "next";
import { Fraunces, JetBrains_Mono, Manrope } from "next/font/google";
import "./globals.css";

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
  display: "swap",
});

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Uniserved — India's Field Services Backbone",
  description:
    "India's largest tech services aggregator. 780+ districts, 98% pin code coverage, 500K+ tickets delivered for OEMs, systems integrators and service providers.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${manrope.variable} ${jetbrainsMono.variable} ${fraunces.variable}`}
      data-palette="saffron"
      data-theme="light"
      data-hero="default"
      data-fonts="manrope"
      suppressHydrationWarning
    >
      <body className="antialiased">{children}</body>
    </html>
  );
}
