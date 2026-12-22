import Link from "next/link";
import { site, instagramUrl, fullLocationLabel } from "@/lib/site";
import { services } from "@/lib/content";
import { serviceContent } from "@/lib/service-content";
import { Logo } from "./logo";
import { Icon } from "./icons";
import { BookButton } from "./booking-provider";
export function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-main">
          <div className="footer-brand">
            <Logo light />
            <p>Home appliance repair and service in {fullLocationLabel}.</p>
            <div className="social-links">
              {instagramUrl && (
                <a
                  href={instagramUrl}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Smart Care on Instagram"
                >
                  <Icon name="instagram" />
                </a>
              )}
              {site.whatsapp && (
                <a
                  href={`https://wa.me/${site.whatsapp}`}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Chat on WhatsApp"
                >
                  <Icon name="chat" />
                </a>
              )}
              <span className="footer-tag">
                <Icon name="heart" size={14} /> Made for happier homes
              </span>
            </div>
          </div>
          <div>
            <h3>Our services</h3>
            {services.map((s) => (
              <Link href={`/services/${s.slug}`} key={s.slug}>
                {serviceContent[s.slug].linkLabel}
              </Link>
            ))}
          </div>
          <div>
            <h3>A little more about us</h3>
            <Link href="/about">The Smart Care way</Link>
            <Link href="/how-we-work">How we work</Link>
            <Link href="/our-work">Our work & stories</Link>
            <Link href="/guides">Appliance care guides</Link>
            <Link href="/service-areas">Our service area</Link>
            <Link href="/how-we-work#faq">Frequently asked questions</Link>
            <Link href="/contact">Get in touch</Link>
          </div>
          <div className="footer-contact">
            <h3>Let’s get things working.</h3>
            <p>
              From a little hiccup to a bigger repair,
              <br />
              we’re here to help.
            </p>
            {site.phone && (
              <a href={`tel:${site.phone.replace(/[^+\d]/g, "")}`}>
                <Icon name="phone" size={16} />
                {site.phone}
              </a>
            )}
            {site.email && (
              <a href={`mailto:${site.email}`}>
                <Icon name="mail" size={16} />
                {site.email}
              </a>
            )}
            <BookButton className="button button-soft">
              Book a service <Icon name="diagonal" size={17} />
            </BookButton>
          </div>
        </div>
        <div className="footer-bottom">
          <span>
            © {new Date().getFullYear()} Smart Care. All rights reserved.
          </span>
          <span>
            <Link href="/privacy">Privacy notice</Link>
            <Link href="/terms">Service information</Link>
          </span>
          <span>Smart service. Better care.</span>
        </div>
      </div>
    </footer>
  );
}
