import Link from "next/link";
import { Icon } from "@/components/icons";
export default function NotFound() {
  return (
    <section className="container not-found">
      <span className="step-icon">
        <Icon name="wrench" size={33} />
      </span>
      <p className="eyebrow">404 · A LITTLE DETOUR</p>
      <h1>
        This page needs
        <br />a different address.
      </h1>
      <p>Let’s get you back to somewhere more useful.</p>
      <Link href="/" className="button button-primary">
        Back to home <Icon name="arrow" />
      </Link>
    </section>
  );
}
