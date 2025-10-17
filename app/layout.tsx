import type { Metadata } from "next";
import { Providers } from "./providers";
import "./globals.css";

export const metadata: Metadata = {
  title: "Froggy Runner - Leap, Bet, Cash Out",
  description: "An addictive high-stakes 2D runner game on Abstract L2 with ETH betting and AGW integration",
  keywords: ["Web3", "Gaming", "Abstract", "ETH", "Betting", "Runner Game"],
  openGraph: {
    title: "Froggy Runner",
    description: "Leap, bet, and cash out in an addictive high-stakes 2D runner",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="bg-gray-900 text-white antialiased">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
