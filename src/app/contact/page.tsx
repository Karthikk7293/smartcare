import Link from "next/link";
import { BookButton } from "@/components/booking-provider";
import { Icon } from "@/components/icons";
import { FaqSection } from "@/components/sections";
import {
  site,
  instagramUrl,
  fullLocationLabel,
  locationLabel,
} from "@/lib/site";
import { pageMetadata } from "@/lib/seo";
export const metadata = pageMetadata(
  `Contact Smart Care in ${site.city}`,
  `Contact Smart Care in ${locationLabel}. Request an appliance repair, check service availability and share your appliance model and fault details.`,
  "/contact",
);
export default function ContactPage() {
  const hasContact = Boolean(site.phone || site.whatsapp || site.email);
  return (
    <>
      <section className="page-intro container">
        <p className="eyebrow">A CONVERSATION IS A GOOD START</p>
        <h1>
          Let’s get things
          <br />
          working again.
        </h1>
        <p>
          Appliance repair enquiries in {fullLocationLabel}.
          <br />
          Tell us what’s happening. We’re here to help.
        </p>
      </section>
      <section className="container contact-grid">
        <div className="contact-book">
          <span className="step-icon">
            <Icon name="calendar" size={28} />
          </span>
          <h2>
            A little help,
            <br />
            at your doorstep.
          </h2>
          <p>
            Choose your appliance, tell us what’s wrong, and share a time that
            suits you. We’ll contact you to confirm the details.
          </p>
          <BookButton>
            Request a service <Icon name="diagonal" size={18} />
          </BookButton>
          <small>Visits are subject to service area and availability.</small>
        </div>
        <div className="contact-options">
          {site.phone && (
            <a
              href={`tel:${site.phone.replace(/[^+\d]/g, "")}`}
              className="contact-option"
            >
              <Icon name="phone" size={25} />
              <div>
                <h3>Give us a call</h3>
                <p>{site.phone}</p>
              </div>
              <Icon name="diagonal" />
            </a>
          )}
          {site.whatsapp && (
            <a
              href={`https://wa.me/${site.whatsapp}`}
              target="_blank"
              rel="noreferrer"
              className="contact-option"
            >
              <Icon name="chat" size={25} />
              <div>
                <h3>Say hello on WhatsApp</h3>
                <p>Share your appliance details or a photo.</p>
              </div>
              <Icon name="diagonal" />
            </a>
          )}
          {site.email && (
            <a href={`mailto:${site.email}`} className="contact-option">
              <Icon name="mail" size={25} />
              <div>
                <h3>Drop us a note</h3>
                <p>{site.email}</p>
              </div>
              <Icon name="diagonal" />
            </a>
          )}
          {!hasContact && (
            <div className="contact-option">
              <Icon name="chat" size={28} />
              <div>
                <h3>We’re getting ready to say hello.</h3>
                <p>
                  Our contact and online booking details will be available here
                  soon.
                </p>
              </div>
            </div>
          )}
          {instagramUrl && (
            <a
              href={instagramUrl}
              target="_blank"
              rel="noreferrer"
              className="contact-option"
            >
              <Icon name="instagram" size={25} />
              <div>
                <h3>A little more of Smart Care</h3>
                <p>@{site.instagram}</p>
              </div>
              <Icon name="diagonal" />
            </a>
          )}
          <div className="contact-location">
            <Icon name="pin" size={26} />
            <h3>
              {site.city ? `At home in ${site.city}.` : "Care, closer to home."}
            </h3>
            <p>
              {site.areas.length
                ? `Serving ${site.areas.join(", ")}.`
                : "Share your area when you request a service. We’ll confirm doorstep service availability."}
            </p>
            <Link href="/service-areas" className="text-link">
              Check service coverage <Icon name="arrow" size={17} />
            </Link>
            {site.street && (
              <p>
                {[site.street, site.city, site.region, site.postalCode]
                  .filter(Boolean)
                  .join(", ")}
              </p>
            )}
            {site.hours && (
              <p className="hours">
                <Icon name="clock" size={16} />
                {site.hours}
              </p>
            )}
            {site.mapUrl && (
              <a
                className="text-link"
                href={site.mapUrl}
                target="_blank"
                rel="noreferrer"
              >
                Find us on the map <Icon name="diagonal" size={17} />
              </a>
            )}
            {site.googleProfile && (
              <a
                className="text-link"
                href={site.googleProfile}
                target="_blank"
                rel="noreferrer"
              >
                Smart Care on Google <Icon name="diagonal" size={17} />
              </a>
            )}
          </div>
        </div>
      </section>
      <FaqSection />
    </>
  );
}
