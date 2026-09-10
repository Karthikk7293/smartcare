import { pageMetadata } from "@/lib/seo";
export const metadata = pageMetadata(
  "Service Information",
  "What to expect when requesting an appliance assessment or repair from Smart Care.",
  "/terms",
);
export default function TermsPage() {
  return (
    <article className="container legal-page">
      <p className="eyebrow">KEEPING THINGS CLEAR</p>
      <h1>Service information</h1>
      <p>Here’s what to expect when you request help from Smart Care.</p>
      <h2>Requests and appointments</h2>
      <p>
        Submitting a request or sending a WhatsApp message asks our team to
        contact you. Your preferred date is a request, and the visit is
        confirmed only when the team agrees the service area, time and relevant
        details with you.
      </p>
      <h2>Assessments and estimates</h2>
      <p>
        Repair options depend on the appliance, its condition, the fault and
        parts availability. Any applicable visit or inspection charge should be
        confirmed before the visit. The proposed repair and estimate are
        explained for your approval before work starts.
      </p>
      <h2>Parts and warranty</h2>
      <p>
        Parts availability, repair times and any warranty coverage vary by job.
        Ask the team to record the agreed parts, price, warranty duration and
        any exclusions in your estimate or service receipt. This website does
        not promise a universal repair warranty or a fixed completion time.
      </p>
      <h2>Changes to your request</h2>
      <p>
        If you need to change or cancel a visit, contact the team as soon as
        possible using the channel used to confirm your appointment. Any
        applicable charges should be explained before you agree to the service.
      </p>
      <h2>Independent service</h2>
      <p>
        Smart Care is an independent appliance service provider. References to
        appliance brands do not imply manufacturer authorisation or affiliation.
        Check your manufacturer’s warranty terms before arranging third-party
        repairs.
      </p>
      <h2>Care guides</h2>
      <p>
        Our guides provide general routine care suggestions. Follow the
        instructions for your appliance model and use a qualified technician for
        internal electrical, refrigerant or other specialist repairs.
      </p>
    </article>
  );
}
