import type { Metadata } from "next";
import { Inter, Outfit } from "next/font/google";
import "./globals.css";
import SmoothScrollProvider from "@/components/providers/SmoothScrollProvider";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});

const outfit = Outfit({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-outfit",
});

export const metadata: Metadata = {
  title: "Aryan | Creative Developer & Designer",
  description:
    "Portfolio of Aryan — a creative developer specializing in immersive web experiences, WebGL, and full-stack development.",
  keywords: [
    "developer",
    "portfolio",
    "creative",
    "react",
    "next.js",
    "webgl",
    "design",
  ],
  openGraph: {
    title: "Aryan | Creative Developer & Designer",
    description:
      "Portfolio of Aryan — a creative developer specializing in immersive web experiences.",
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
      className={`${inter.variable} ${outfit.variable} antialiased dark`}
    >
      <body className="min-h-screen bg-black text-white overflow-x-hidden">
        <SmoothScrollProvider>{children}</SmoothScrollProvider>
      </body>
    </html>
  );
}
