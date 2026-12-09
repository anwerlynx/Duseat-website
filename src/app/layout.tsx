import type { Metadata } from "next";
import { Inter } from "next/font/google";
import localFont from "next/font/local";
import { SmoothScrollProvider } from "@/components/SmoothScrollProvider";
import { ScrollToTopButton } from "@/components/ScrollToTopButton";
import { ProgressiveViewportBlur } from "@/components/ProgressiveViewportBlur";
import { ThemeProvider } from "@/components/ThemeProvider";
import { FloatingThemeToggle } from "@/components/ThemeToggleButton";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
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
  metadataBase: new URL("https://duseat.com"),
  title: "Duseat | Real Estate Investment Platform Connecting Investors & Experts",
  description:
    "Duseat connects global property investors with top-rated UAE real estate agents who compete to deliver the best investment opportunities in Dubai and across the UAE.",
  icons: {
    icon: [
      { url: "/svg/logo-duseat-mark.svg", type: "image/svg+xml" },
      { url: "/images/duseat/logo.png", type: "image/png" },
    ],
    apple: "/images/duseat/logo.png",
  },
  openGraph: {
    title: "Duseat | Smart Investment Opportunities in the UAE",
    description:
      "Duseat connects global property investors with verified UAE real estate agents. Free for investors, zero spam, tailored offers in 1–3 hours.",
    images: [{ url: "/images/duseat/logo.png", width: 512, height: 512 }],
  },
};

const THEME_INIT_SCRIPT = `(function(){try{var t=localStorage.getItem('duseat-theme');if(t==='dark'){document.documentElement.classList.add('dark');document.documentElement.dataset.theme='dark';}else{document.documentElement.classList.remove('dark');document.documentElement.dataset.theme='light';}}catch(e){}})();`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${inter.variable} ${alsHauss.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
      </head>
      <body className="font-sans antialiased selection:bg-[#00C2CB]/20 selection:text-[#00A7AF]">
        <ThemeProvider>
          <SmoothScrollProvider>
            {children}
            <ProgressiveViewportBlur />
            <FloatingThemeToggle />
            <ScrollToTopButton />
          </SmoothScrollProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
