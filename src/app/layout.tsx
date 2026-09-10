import type { Metadata, Viewport } from "next";
import "@fontsource-variable/manrope";
import "./globals.css";
import { site, contactDetails } from "@/lib/site";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { BookingProvider } from "@/components/booking-provider";
import { Icon } from "@/components/icons";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "Smart Care | Home Appliance Repair & Service",
    template: "%s | Smart Care",
  },
  description: site.description,
  applicationName: "Smart Care",
  robots: { index: site.indexable, follow: site.indexable },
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
    <html lang="en">
      <body>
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
