import { z } from "zod";
import { services } from "./content";
export function isValidBookingDate(value: string) {
  if (!value) return true;
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const parsed = new Date(`${value}T12:00:00Z`);
  if (
    Number.isNaN(parsed.getTime()) ||
    parsed.toISOString().slice(0, 10) !== value
  )
    return false;
  // Accommodate local-calendar dates across all time zones. Visits are confirmed manually.
  return (
    parsed.getTime() >= Date.now() - 36 * 60 * 60 * 1000 &&
    parsed.getTime() <= Date.now() + 366 * 24 * 60 * 60 * 1000
  );
}
export const bookingSchema = z.object({
  requestId: z.uuid(),
  name: z.string().trim().min(2).max(80),
  phone: z
    .string()
    .trim()
    .min(7)
    .max(25)
    .regex(/^[+\d() .-]+$/)
    .refine((v) => {
      const n = v.replace(/\D/g, "").length;
      return n >= 7 && n <= 15;
    }, "Enter a valid phone number."),
  service: z
    .string()
    .refine((v) => services.some((s) => s.slug === v), "Select an appliance."),
  area: z.string().trim().min(2).max(150),
  date: z
    .string()
    .max(10)
    .refine(isValidBookingDate, "Choose a valid date within the next year.")
    .optional()
    .default(""),
  issue: z.string().trim().min(5).max(1500),
  consent: z.literal(true),
  website: z.string().max(0).optional().default(""),
});
