"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Logo } from "./logo";
import { Icon } from "./icons";
import { BookButton } from "./booking-provider";
const links = [
  { href: "/services", label: "Our services" },
  { href: "/how-we-work", label: "How we work" },
  { href: "/about", label: "Why Smart Care" },
  { href: "/our-work", label: "Our work" },
  { href: "/contact", label: "Contact" },
];
export function Header({ city, phone }: { city: string; phone: string }) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  return (
    <>
      <div className="topbar">
        <div className="container topbar-inner">
          <span>
            <span className="status-dot" /> A little care. A happier home.
          </span>
          <span>
            <Icon name="pin" size={13} />
            {city
              ? `At your doorstep in ${city}`
              : "Home appliance repair & service"}
          </span>
        </div>
      </div>
      <header className="header">
        <div className="container header-inner">
          <Logo />
          <nav className="desktop-nav" aria-label="Main navigation">
            {links.map((l) => (
              <Link
                href={l.href}
                key={l.href}
                className={pathname.startsWith(l.href) ? "active" : ""}
              >
                {l.label}
              </Link>
            ))}
          </nav>
          <div className="header-actions">
            {phone && (
              <a
                className="header-phone"
                href={`tel:${phone.replace(/[^+\d]/g, "")}`}
                aria-label={`Call Smart Care on ${phone}`}
              >
                <Icon name="phone" size={19} />
              </a>
            )}
            <BookButton />
            <button
              className="icon-button mobile-toggle"
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              aria-controls="mobile-navigation"
              onClick={() => setOpen(!open)}
            >
              <Icon name={open ? "close" : "menu"} />
            </button>
          </div>
        </div>
        {open && (
          <nav
            id="mobile-navigation"
            className="mobile-nav"
            aria-label="Mobile navigation"
          >
            {links.map((l) => (
              <Link key={l.href} href={l.href} onClick={() => setOpen(false)}>
                {l.label}
                <Icon name="diagonal" size={16} />
              </Link>
            ))}
          </nav>
        )}
      </header>
    </>
  );
}
