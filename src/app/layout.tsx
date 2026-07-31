import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import ErrorBoundary from "@/components/ErrorBoundary";
import MotionProvider from "@/components/MotionProvider";

const inter = Inter({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const interMono = Inter({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "NativeFlow — Decentralized Subscription Protocol",
  description:
    "NativeFlow is a decentralized subscription protocol on Stellar. Subscribe, manage payments, and automate recurring charges with smart contracts on Soroban.",
  keywords: [
    "NativeFlow",
    "Stellar",
    "Soroban",
    "decentralized subscriptions",
    "Web3 payments",
    "DeFi",
    "recurring payments",
  ],
  openGraph: {
    title: "NativeFlow — Decentralized Subscription Protocol",
    description:
      "Subscribe and manage recurring payments on the Stellar network with NativeFlow.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${interMono.variable} h-full antialiased dark`}>
      <body className="min-h-full flex flex-col bg-background text-foreground">
        <ErrorBoundary>
          <MotionProvider>{children}</MotionProvider>
        </ErrorBoundary>
      </body>
    </html>
  );
}
