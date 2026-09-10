"use client";

import {
  createContext,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
  type FormEvent,
} from "react";
import Link from "next/link";
import { services } from "@/lib/content";
import { bookingSchema } from "@/lib/booking-validation";
import type { ContactDetails } from "@/lib/site";
import { Icon } from "./icons";

const BookingContext = createContext<(service?: string) => void>(() => {});
export function BookButton({
  children = (
    <>
      Book a service <Icon name="diagonal" size={18} />
    </>
  ),
  service,
  className = "button button-primary",
}: {
  children?: ReactNode;
  service?: string;
  className?: string;
}) {
  const open = useContext(BookingContext);
  return (
    <button className={className} onClick={() => open(service)}>
      {children}
    </button>
  );
}

export function BookingProvider({
  children,
  contact,
}: {
  children: ReactNode;
  contact: ContactDetails;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const form = useRef<HTMLFormElement>(null);
  const trigger = useRef<HTMLElement | null>(null);
  const requestId = useRef("");
  const [selected, setSelected] = useState("");
  const [pending, setPending] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [whatsappDraft, setWhatsappDraft] = useState("");
  const [today, setToday] = useState("");

  function close() {
    dialog.current?.close();
    document.body.style.overflow = "";
    trigger.current?.focus();
  }
  function open(service = "") {
    trigger.current = document.activeElement as HTMLElement;
    requestId.current = crypto.randomUUID();
    form.current?.reset();
    setSelected(service);
    setError("");
    setSuccess("");
    setWhatsappDraft("");
    const now = new Date();
    setToday(
      `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(now.getDate()).padStart(2, "0")}`,
    );
    dialog.current?.showModal();
    document.body.style.overflow = "hidden";
  }
  useEffect(
    () => () => {
      document.body.style.overflow = "";
    },
    [],
  );

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    const fields = Object.fromEntries(new FormData(event.currentTarget));
    const validated = bookingSchema.safeParse({
      ...fields,
      service: selected,
      consent: fields.consent === "on",
      requestId: requestId.current,
    });
    if (!validated.success) {
      setError(
        "Please check your contact details and choose a preferred date within the next year, or leave it blank.",
      );
      return;
    }
    const data = validated.data;
    if (!contact.bookingEnabled && contact.whatsapp) {
      const message = `Hello Smart Care, I'd like to request a service.\nName: ${data.name}\nPhone: ${data.phone}\nAppliance: ${services.find((s) => s.slug === selected)?.name}\nArea / PIN: ${data.area}\nPreferred date: ${data.date || "Flexible"}\nDetails: ${data.issue}\nPlease confirm availability and charges.`;
      const draftUrl = `https://wa.me/${contact.whatsapp}?text=${encodeURIComponent(message)}`;
      setWhatsappDraft(draftUrl);
      window.open(draftUrl, "_blank", "noopener,noreferrer");
      setSuccess("whatsapp");
      return;
    }
    setPending(true);
    try {
      const response = await fetch("/api/bookings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const result = await response.json();
      if (!response.ok)
        throw new Error(
          result.error || "We couldn't send your request. Please try again.",
        );
      setSuccess(result.reference);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Please try again in a moment.",
      );
    } finally {
      setPending(false);
    }
  }

  return (
    <BookingContext.Provider value={open}>
      {children}
      <dialog
        ref={dialog}
        className="booking-dialog"
        aria-labelledby="booking-title"
        onCancel={(event) => {
          if (pending) event.preventDefault();
          else close();
        }}
        onClick={(e) => {
          if (e.target === e.currentTarget && !pending) close();
        }}
      >
        <div className="dialog-inner">
          <button
            className="icon-button dialog-close"
            onClick={close}
            aria-label="Close booking form"
            disabled={pending}
          >
            <Icon name="close" />
          </button>
          {success ? (
            <div className="booking-success" role="status">
              <span className="success-icon">
                <Icon name="success" size={38} />
              </span>
              <p className="eyebrow">A LITTLE CARE IS ON THE WAY</p>
              <h2 id="booking-title">
                {success === "whatsapp"
                  ? "One more little step."
                  : "Request received."}
              </h2>
              <p>
                {success === "whatsapp"
                  ? "Send the prepared message in WhatsApp to complete your request. Our team will confirm your visit and the applicable charges."
                  : "Our team will contact you to discuss the appliance, confirm availability and explain the applicable charges. Your appointment is confirmed only after we speak with you."}
              </p>
              {success !== "whatsapp" && (
                <p className="reference">Your reference: {success}</p>
              )}
              {success === "whatsapp" && (
                <a
                  href={whatsappDraft}
                  target="_blank"
                  rel="noreferrer"
                  className="button button-primary"
                >
                  Open WhatsApp <Icon name="chat" size={18} />
                </a>
              )}
              <button onClick={close} className="button button-primary">
                Back to your day <Icon name="arrow" />
              </button>
            </div>
          ) : (
            <>
              <p className="eyebrow">LET’S GET THINGS WORKING</p>
              <h2 id="booking-title">A little help starts here.</h2>
              <p className="dialog-subtitle">
                Tell us what needs care. We’ll take it from there.
              </p>
              {!contact.bookingEnabled && !contact.whatsapp && (
                <div className="form-notice">
                  Online service requests are opening soon. Please check back
                  for booking and contact availability.
                </div>
              )}
              <form ref={form} onSubmit={submit} className="booking-form">
                <label>
                  Which appliance?
                  <select
                    name="service"
                    value={selected}
                    onChange={(e) => setSelected(e.target.value)}
                    required
                  >
                    <option value="">Select an appliance</option>
                    {services.map((s) => (
                      <option value={s.slug} key={s.slug}>
                        {s.name}
                      </option>
                    ))}
                  </select>
                </label>
                <div className="form-row">
                  <label>
                    Your name
                    <input
                      name="name"
                      autoComplete="name"
                      placeholder="Full name"
                      minLength={2}
                      maxLength={80}
                      required
                    />
                  </label>
                  <label>
                    Phone number
                    <input
                      name="phone"
                      type="tel"
                      autoComplete="tel"
                      placeholder="Your mobile number"
                      pattern="[+0-9\(\) .\-]{7,25}"
                      maxLength={25}
                      required
                    />
                  </label>
                </div>
                <div className="form-row">
                  <label>
                    Area / PIN code
                    <input
                      name="area"
                      autoComplete="address-level2"
                      placeholder="Where do you need us?"
                      minLength={2}
                      maxLength={150}
                      required
                    />
                  </label>
                  <label>
                    Preferred date <span>(optional)</span>
                    <input name="date" type="date" min={today} />
                  </label>
                </div>
                <label>
                  What’s the trouble?
                  <textarea
                    name="issue"
                    placeholder="Tell us the issue, brand and model, if you know it."
                    minLength={5}
                    maxLength={1500}
                    rows={3}
                    required
                  />
                </label>
                <div className="honeypot" aria-hidden="true">
                  <label>
                    Company website
                    <input name="website" tabIndex={-1} autoComplete="off" />
                  </label>
                </div>
                <label className="checkbox-label">
                  <input type="checkbox" name="consent" required />
                  <span>
                    I agree to be contacted about this request and have read the{" "}
                    <Link href="/privacy" target="_blank">
                      privacy notice
                    </Link>
                    .
                  </span>
                </label>
                {error && (
                  <div className="form-error" role="alert">
                    {error}
                  </div>
                )}
                <button
                  className="button button-primary form-submit"
                  type="submit"
                  disabled={
                    pending || (!contact.bookingEnabled && !contact.whatsapp)
                  }
                >
                  {pending
                    ? "Sending your request…"
                    : !contact.bookingEnabled && contact.whatsapp
                      ? "Continue on WhatsApp"
                      : "Request a service"}
                  <Icon name="arrow" size={18} />
                </button>
                <p className="form-footnote">
                  <Icon name="shield" size={14} /> No payment now. We’ll confirm
                  the details with you.
                </p>
              </form>
            </>
          )}
        </div>
      </dialog>
    </BookingContext.Provider>
  );
}
