import type { ClinicRecord } from "@/lib/clinics";
import { getWhatsAppUrl } from "@/lib/contact";

const CSV_HEADERS = [
  "Priority",
  "Name",
  "Phone",
  "Rating",
  "Reviews",
  "Live Demo URL",
  "WhatsApp Outreach Link",
] as const;

export function normalizeOrigin(origin: string): string {
  return origin.replace(/\/+$/, "");
}

export function getLiveUrl(origin: string, slug: string): string {
  const base = normalizeOrigin(origin);

  if (!base) return `/${slug}`;

  return `${base}/${slug}`;
}

export function buildOutreachMessage(
  clinic: ClinicRecord,
  origin: string,
): string {
  const liveUrl = getLiveUrl(origin, clinic.slug);

  return [
    `Namaste ${clinic.name} team 🙏`,
    "",
    "Aapke clinic ke liye ek professional, mobile-friendly demo website taiyaar ki hai — patients ke liye ready to explore.",
    "",
    `Live demo: ${liveUrl}`,
    "",
    "Isme painless dental care landing page, services, patient reviews, clinic location, timings aur direct WhatsApp appointment booking sab included hai.",
    "",
    "Aap ise apne clinic ke naam, photos aur details ke saath customize kar sakte hain. Ek quick look kar lijiye — koi obligation nahi. Agar pasand aaye toh main aage ki details share kar dunga.",
    "",
    "Dhanyavaad!",
  ].join("\n");
}

export function buildWhatsAppOutreachLink(
  clinic: ClinicRecord,
  origin: string,
): string {
  return getWhatsAppUrl(
    clinic.phone,
    buildOutreachMessage(clinic, origin),
  );
}

export function buildCopiedUrlList(
  clinics: readonly ClinicRecord[],
  origin: string,
): string {
  return clinics
    .map((clinic) => `${clinic.name} | ${getLiveUrl(origin, clinic.slug)}`)
    .join("\n");
}

function csvCell(value: string | number): string {
  return `"${String(value).replace(/"/g, '""')}"`;
}

export function buildCsv(
  clinics: readonly ClinicRecord[],
  origin: string,
): string {
  const rows = clinics.map((clinic) => [
    clinic.priority,
    clinic.name,
    clinic.displayPhone,
    clinic.rating.toFixed(1),
    clinic.reviews,
    getLiveUrl(origin, clinic.slug),
    buildWhatsAppOutreachLink(clinic, origin),
  ]);

  const csv = [
    CSV_HEADERS.map((header) => csvCell(header)).join(","),
    ...rows.map((row) => row.map((cell) => csvCell(cell)).join(",")),
  ].join("\r\n");

  return `\uFEFF${csv}`;
}
