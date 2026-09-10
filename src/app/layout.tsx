import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { site, contactDetails } from "@/lib/site";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { BookingProvider } from "@/components/booking-provider";
import { Icon } from "@/components/icons";
import { JsonLd } from "@/components/json-ld";
import { businessSchema, websiteSchema } from "@/lib/seo";

const manrope = localFont({
  src: "../../node_modules/@fontsource-variable/manrope/files/manrope-latin-wght-normal.woff2",
  variable: "--font-manrope",
  display: "swap",
  weight: "200 800",
  adjustFontFallback: "Arial",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "Smart Care | Home Appliance Repair & Service",
    template: "%s | Smart Care",
  },
  description: site.description,
  applicationName: "Smart Care",
  robots: {
    index: site.indexable,
    follow: site.indexable,
    ...(site.indexable
      ? {
          googleBot: {
            index: true,
            follow: true,
            "max-image-preview": "large" as const,
            "max-snippet": -1,
            "max-video-preview": -1,
          },
        }
      : {}),
  },
  ...(process.env.GOOGLE_SITE_VERIFICATION
    ? { verification: { google: process.env.GOOGLE_SITE_VERIFICATION } }
    : {}),
};
export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#1155aa",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-IN" className={manrope.variable}>
      <body>
        <JsonLd data={businessSchema()} />
        <JsonLd data={websiteSchema()} />
        <a className="skip-link" href="#main">
          Skip to content
        </a>
        <BookingProvider contact={contactDetails}>
          <Header city={site.city} phone={site.phone} />
          <main id="main">{children}</main>
          <Footer />
          {site.whatsapp && (
            <a
              className="floating-whatsapp"
              href={`https://wa.me/${site.whatsapp}?text=${encodeURIComponent("Hello Smart Care, I need help with a home appliance.")}`}
              target="_blank"
              rel="noreferrer"
              aria-label="Chat with Smart Care on WhatsApp"
            >
              <Icon name="chat" size={24} />
              <span>Let’s talk</span>
            </a>
          )}
        </BookingProvider>
      </body>
    </html>
  );
}
