import type { Metadata } from "next";
import { Inter } from "next/font/google";
import localFont from "next/font/local";
import "./globals.css";

const inter = Inter({
  subsets: ["latin", "cyrillic"],
  weight: ["400", "500", "600", "700", "900"],
  variable: "--font-inter",
  display: "swap",
});

const alsHauss = localFont({
  src: "../../public/fonts/ALSHauss-Medium.ttf",
  weight: "400",
  style: "normal",
  variable: "--font-als-hauss",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://fintap.framer.website"),
  title: "FinTap - Mobile App Landing Page",
  description: "All-in-one finance app for your money",
  icons: {
    icon: "/images/favicon.png",
    apple: "/images/favicon.png",
  },
  openGraph: {
    title: "FinTap - Mobile App Landing Page",
    description: "All-in-one finance app for your money",
    images: [{ url: "/images/og-social-preview.png", width: 1200, height: 630 }],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${alsHauss.variable}`}>
      <body className="font-sans antialiased selection:bg-[#0888FF]/20 selection:text-[#0888FF]">
        {children}
      </body>
    </html>
  );
}
