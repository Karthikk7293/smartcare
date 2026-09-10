import Link from "next/link";
import { pageMetadata } from "@/lib/seo";
import { site } from "@/lib/site";
export const metadata = pageMetadata(
  "Privacy Notice",
  "How Smart Care handles information you share through the website and service request form.",
  "/privacy",
);
export default function PrivacyPage() {
  return (
    <article className="container legal-page">
      <p className="eyebrow">YOUR INFORMATION, WITH CARE</p>
      <h1>Privacy notice</h1>
      <p>
        This notice describes how this Smart Care website handles information
        you choose to share.
      </p>
      <h2>Service requests</h2>
      <p>
        The booking form asks for your name, phone number, appliance, service
        area, optional preferred date and a description of the issue. We use
        those details to respond, assess service availability and arrange a
        visit. Please avoid including payment details or other sensitive
        information.
      </p>
      <h2>Where your request goes</h2>
      <p>
        When online booking is available, your request is sent securely to Smart
        Care’s configured booking system. If you choose WhatsApp, the details
        you enter are placed in a message that you review and send through
        WhatsApp. A request does not automatically confirm an appointment.
      </p>
      <h2>Instagram videos</h2>
      <p>
        When the Instagram feed is connected, video thumbnails may load from
        Meta’s servers. Playing a video loads media from Meta. Instagram and
        WhatsApp links open third-party services, which handle information under
        their own privacy policies.
      </p>
      <h2>Website operation</h2>
      <p>
        This website does not include advertising trackers or nonessential
        analytics by default. Hosting providers may process technical request
        data to operate and secure the service. Booking requests are subject to
        abuse prevention, which may use a hashed network address and short-lived
        request counters.
      </p>
      <h2>Your information and questions</h2>
      <p>
        Contact Smart Care to ask about the information you submitted, request a
        correction or request deletion, subject to any recordkeeping
        requirements that apply to a completed service.
      </p>
      {site.email ? (
        <p>
          Email: <a href={`mailto:${site.email}`}>{site.email}</a>
        </p>
      ) : (
        <p>
          Available contact options are listed on our{" "}
          <Link href="/contact">contact page</Link>. Online requests remain
          unavailable until a contact and delivery method is configured.
        </p>
      )}
    </article>
  );
}
