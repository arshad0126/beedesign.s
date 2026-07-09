import type { Metadata } from "next";
import { Cormorant_Garamond, Outfit } from "next/font/google";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  variable: "--font-serif",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  style: ["normal", "italic"],
});

const outfit = Outfit({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
});

export const metadata: Metadata = {
  title: {
    default: "Bee Design | Premium Women's Fashion Studio",
    template: "%s | Bee Design",
  },
  description: "A luxury women's fashion studio dedicated to discovery, personalization, craftsmanship, and bespoke outfit creation.",
  metadataBase: new URL("https://bee-design.studio"),
  openGraph: {
    title: "Bee Design | Premium Women's Fashion Studio",
    description: "Discover, customize, and create premium outfits designed to represent your personality.",
    url: "https://bee-design.studio",
    siteName: "Bee Design",
    locale: "en_US",
    type: "website",
  },
  robots: {
    index: true,
    follow: true,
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
      className={`${cormorant.variable} ${outfit.variable} h-full antialiased scroll-smooth`}
    >
      <body className="min-h-full flex flex-col bg-luxury-ivory text-luxury-charcoal selection:bg-luxury-gold selection:text-luxury-ivory">
        {children}
      </body>
    </html>
  );
}
