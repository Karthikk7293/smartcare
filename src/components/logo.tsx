import Link from "next/link";
import Image from "next/image";
export function Logo({ light = false }: { light?: boolean }) {
  return (
    <Link
      href="/"
      className={`logo ${light ? "logo-light" : ""}`}
      aria-label="Smart Care home"
    >
      <span className="brand-logo-window">
        <Image
          src="/brand/smart-care-logo.png"
          alt="Smart Care — Smart service. Better care."
          width={1254}
          height={1254}
          sizes="(max-width: 760px) 156px, 224px"
          priority={!light}
          className="brand-logo-image"
        />
      </span>
    </Link>
  );
}
