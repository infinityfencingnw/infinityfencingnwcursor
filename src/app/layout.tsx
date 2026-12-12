import type { Metadata, Viewport } from "next";
import { Archivo, Inter } from "next/font/google";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { JsonLd } from "@/components/json-ld";
import { Toaster } from "@/components/ui/sonner";
import { localBusinessSchema, websiteSchema } from "@/lib/schema";
import { site } from "@/lib/site";
import "./globals.css";

const inter = Inter({ variable: "--font-inter", subsets: ["latin"], display: "swap" });
const archivo = Archivo({
  variable: "--font-archivo",
  subsets: ["latin"],
  display: "swap",
  axes: ["wdth"],
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "Fence Contractor in Poulsbo & Kitsap County, WA | Infinity Fencing NW",
    template: "%s | Infinity Fencing NW",
  },
  description: site.description,
  applicationName: site.name,
  keywords: [
    "fence contractor Kitsap County",
    "fence company Poulsbo WA",
    "Infinity Fencing North West LLC",
    "fence installation Silverdale",
    "fence builder Bremerton",
    "Bainbridge Island fence",
    "wood fence metal posts",
    "cedar privacy fence",
    "horizontal privacy fence",
    "framed hog panel fencing",
    "chain link fence installation",
    "vinyl fence installer",
    "security fencing Kitsap",
    "temporary fencing Kitsap County",
    "veteran owned fence company",
  ],
  authors: [{ name: site.name, url: site.url }],
  creator: site.name,
  publisher: site.name,
  alternates: { canonical: "/" },
  formatDetection: { telephone: true, email: true, address: true },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "/",
    siteName: site.name,
    title: "Infinity Fencing NW | Nice fences. Nice people.",
    description: site.description,
  },
  twitter: {
    card: "summary_large_image",
    title: "Infinity Fencing NW | Nice fences. Nice people.",
    description: site.description,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
  },
  category: "Home improvement",
  other: {
    "geo.region": "US-WA",
    "geo.placename": "Poulsbo",
    "geo.position": `${site.geo.lat};${site.geo.lng}`,
    ICBM: `${site.geo.lat}, ${site.geo.lng}`,
  },
};

export const viewport: Viewport = {
  themeColor: "#1d3a2b",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en-US" className={`${inter.variable} ${archivo.variable} antialiased`}>
      <body className="flex min-h-svh flex-col">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:rounded-md focus:bg-primary focus:px-4 focus:py-2 focus:text-primary-foreground"
        >
          Skip to content
        </a>
        <JsonLd data={[localBusinessSchema(), websiteSchema()]} />
        <SiteHeader />
        <main id="main" className="flex-1">
          {children}
        </main>
        <SiteFooter />
        <Toaster position="top-center" />
      </body>
    </html>
  );
}
