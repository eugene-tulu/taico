import type { Metadata } from "next";
import { Fraunces, Inter } from "next/font/google";
import { Header, Footer } from "@/components/chrome";
import { site } from "@/lib/site";
import "./globals.css";

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "TAICO Events Ltd — Corporate Events, Branding & Brand Activations in Kenya",
  description:
    "TAICO Events Ltd is a premium event and brand experience company in Nairobi, Kenya. Corporate events, branding & merchandise, social celebrations, and décor & styling — serving clients nationwide.",
  openGraph: {
    title: "TAICO Events Ltd — Events, Activations & Branding in Kenya",
    description:
      "Corporate events, branding & merchandise, social celebrations, and décor & styling from Nairobi, Kenya.",
    siteName: "TAICO Events Ltd",
    locale: "en_KE",
    type: "website",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: "TAICO Events Ltd",
  description:
    "Premium event and brand experience company in Nairobi, Kenya — corporate events, branding and merchandise, social celebrations, décor and styling.",
  telephone: "+254724357484",
  email: site.email,
  address: {
    "@type": "PostalAddress",
    streetAddress: "Elizaphan Plaza, Ruaka, Behind Quickmart, 3rd Floor",
    addressLocality: "Nairobi",
    addressCountry: "KE",
  },
  areaServed: "Kenya",
  sameAs: [site.instagram, site.facebook, site.tiktok],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${fraunces.variable} ${inter.variable} antialiased`}>
      <body className="flex min-h-screen flex-col bg-cream font-sans text-ink">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
