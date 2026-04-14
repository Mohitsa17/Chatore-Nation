import type { Metadata } from "next";
import { Inter, Poppins } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FloatingWidgets from "@/components/FloatingWidgets";
import LoadingScreen from "@/components/LoadingScreen";
import CustomCursor from "@/components/CustomCursor";
import Script from "next/script";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "ChatoreNation | Ghar Jaisa Khana",
  description: "Pure vegetarian home-cooked Indian thali meals — fresh, hygienic, and made with love. Trusted by students & working professionals in the city.",
  keywords: "mess in India, bhojanalaya, Indian home food, tiffin service, monthly meal plan, pure veg mess, ghar ka khana, meal delivery",
  icons: {
    icon: "data:image/svg+xml,<svg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 100 100%22><text y=%22.9em%22 font-size=%2290%22>🍛</text></svg>"
  },
  openGraph: {
    title: "ChatoreNation | Ghar Jaisa Khana",
    description: "Pure vegetarian home-cooked Indian thali meals — fresh, hygienic, and made with love.",
    type: "website",
    locale: "en_IN",
    siteName: "ChatoreNation",
    images: [{ url: "https://chatorenation.in/og-image.jpg", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "ChatoreNation | Ghar Jaisa Khana",
    description: "Pure vegetarian home-cooked Indian thali meals.",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "name": "ChatoreNation",
  "image": "https://chatorenation.in/logo.png",
  "description": "Pure vegetarian home-cooked Indian thali meals — fresh, hygienic, and made with love.",
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "123 Khaana Gali, Foodie Hub Zone",
    "addressLocality": "New Delhi",
    "addressRegion": "Delhi",
    "postalCode": "110001",
    "addressCountry": "IN"
  },
  "priceRange": "$$",
  "telephone": "+919876543210"
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${poppins.variable} h-full antialiased scroll-smooth`}
    >
      <body className="min-h-full flex flex-col font-inter text-zinc-900 bg-[#FFFBF5]">
        <Script
          id="local-business-schema"
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <LoadingScreen />
        <Navbar />
        {children}
        <Footer />
        <FloatingWidgets />
        <CustomCursor />
      </body>
    </html>
  );
}
