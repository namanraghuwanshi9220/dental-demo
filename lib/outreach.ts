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
    `Hello ${clinic.name} team,`,
    "",
    "I have prepared a professional, mobile-friendly demo website for your clinic, ready for patients to explore.",
    "",
    `Live demo: ${liveUrl}`,
    "",
    "The site includes a complete dental care landing page, treatment details, patient reviews, clinic location and timings, plus direct WhatsApp appointment booking.",
    "",
    "It can be customised with your clinic's name, photos and details. Please take a quick look — there is no obligation. If you like it, I would be happy to share the next steps.",
    "",
    "Thank you.",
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
