import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Inter, JetBrains_Mono } from "next/font/google";
import { SmoothScrollProvider } from "@/components/providers/SmoothScrollProvider";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "600"],
  style: ["normal", "italic"],
  variable: "--font-serif",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#050505",
  colorScheme: "dark",
};

export const metadata: Metadata = {
  title: "Michael Jackson (1958 - 2009) | The Boy Behind the Spotlight",
  description:
    "An intimate, minimalist digital exhibition reflecting the artistry, vulnerability, and humanitarian legacy of Michael Jackson.",
  openGraph: {
    title: "Michael Jackson (1958 - 2009) | The Boy Behind the Spotlight",
    description:
      "A nocturnal digital monograph tracing the journey from 2300 Jackson Street to global humanitarian icon.",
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
      className={`${cormorant.variable} ${inter.variable} ${jetbrainsMono.variable}`}
    >
      <body className="bg-[#050505] font-sans text-[#edeae2] selection:bg-[#c6a15b]/30 selection:text-[#edeae2]">
        <a
          href="#prologue"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[70] focus:border focus:border-[#c6a15b] focus:bg-[#050505] focus:px-4 focus:py-2 focus:font-mono focus:text-xs focus:tracking-widest focus:text-[#edeae2] focus:uppercase"
        >
          Skip to Exhibition
        </a>
        <SmoothScrollProvider>{children}</SmoothScrollProvider>
      </body>
    </html>
  );
}
