import type { Metadata, Viewport } from "next";
import { Fraunces, Inter } from "next/font/google";
import { business } from "@/config/business";
import { Header } from "@/components/Header/Header";
import { MobileBookingBar } from "@/components/Header/MobileBookingBar";
import { Footer } from "@/components/Footer/Footer";
import { buildLocalBusinessSchema } from "@/lib/structuredData";
import { cn } from "@/lib/utils";
import "./globals.css";

const fontBody = Inter({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

const fontDisplay = Fraunces({
  subsets: ["latin"],
  weight: ["500", "600"],
  style: ["normal", "italic"],
  variable: "--font-display",
  display: "swap",
});

const siteUrl = business.siteUrl ?? "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${business.businessName} | ${business.city}, ${business.state}`,
    template: `%s | ${business.businessName}`,
  },
  description: business.description,
  keywords: business.seoKeywords ?? [business.businessName, business.city],
  openGraph: {
    type: "website",
    siteName: business.businessName,
    title: business.businessName,
    description: business.description,
    url: siteUrl,
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: business.businessName,
    description: business.description,
  },
  alternates: {
    canonical: siteUrl,
  },
  robots: business.previewMode
    ? { index: false, follow: false }
    : { index: true, follow: true },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: business.brandColors.background ?? "#0c0b0a",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const schema = buildLocalBusinessSchema(business);
  const { primary, primaryForeground, accent, background, foreground, surface } = business.brandColors;

  return (
    <html
      lang="en"
      className={cn(fontBody.variable, fontDisplay.variable)}
      style={
        {
          "--primary": primary,
          ...(primaryForeground && { "--primary-foreground": primaryForeground }),
          ...(accent && { "--accent": accent }),
          ...(background && { "--background": background }),
          ...(foreground && { "--foreground": foreground }),
          ...(surface && { "--surface": surface }),
        } as React.CSSProperties
      }
    >
      <body className="antialiased">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
        <Header business={business} />
        {children}
        <Footer business={business} />
        <MobileBookingBar business={business} />
      </body>
    </html>
  );
}
