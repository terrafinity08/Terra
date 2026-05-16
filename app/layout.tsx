import type { Metadata } from "next";
import { Geist } from "next/font/google";
import "./globals.css";

const geist = Geist({
  variable: "--font-geist",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Terrafinity — Living Art Terrariums",
  description:
    "Handcrafted luxury terrariums that bring the ancient rainforest into your space. Each piece is a living sculpture, designed to evolve and breathe with time.",
  keywords: ["terrarium", "luxury", "living art", "rainforest", "botanical"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${geist.variable} scroll-smooth`}>
      <body className="min-h-screen antialiased">{children}</body>
    </html>
  );
}
