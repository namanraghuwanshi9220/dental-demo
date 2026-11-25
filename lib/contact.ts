import type { Clinic } from "@/lib/clinics";

export const CLINIC_HOURS = [
  { days: "Monday – Saturday", time: "10:00 AM – 8:30 PM" },
  { days: "Sunday", time: "Closed" },
] as const;

export interface BookingMessageDetails {
  patientName: string;
  mobileNumber: string;
  treatment: string;
  preferredDate: string;
  preferredTime: string;
}

export function getPhoneHref(clinic: Clinic): string {
  return `tel:${clinic.displayPhone}`;
}

export function getWhatsAppUrl(phone: string, message: string): string {
  const cleanPhone = phone.replace(/\D/g, "");
  return `https://wa.me/${cleanPhone}?text=${encodeURIComponent(message)}`;
}

export function getDirectionsUrl(clinic: Clinic): string {
  const query = encodeURIComponent(`${clinic.name} ${clinic.address}`);
  return `https://www.google.com/maps/search/?api=1&query=${query}`;
}

export function getGeneralBookingMessage(clinic: Clinic): string {
  return [
    `Hello ${clinic.name},`,
    "",
    "I would like to book a dental appointment.",
    "Please share the available slots for this week.",
    "",
    "Thank you!",
  ].join("\n");
}

export function getBookingMessage(
  clinic: Clinic,
  details: BookingMessageDetails,
): string {
  const formattedDate = formatPreferredDate(details.preferredDate);
  const selectedSlot = details.preferredTime;

  return [
    `Hello ${clinic.name},`,
    "",
    "I would like to book an appointment.",
    "",
    `Patient Name: ${details.patientName}`,
    `Mobile Number: ${details.mobileNumber}`,
    `Treatment: ${details.treatment}`,
    `Preferred Date: ${formattedDate}`,
    `Preferred Time: ${selectedSlot}`,
    "",
    `Clinic: ${clinic.name}, ${clinic.city}`,
    "",
    "Please confirm the available slot. Thank you!",
  ].join("\n");
}

function formatPreferredDate(value: string): string {
  const date = new Date(`${value}T00:00:00`);

  if (Number.isNaN(date.getTime())) return value;

  return date.toLocaleDateString("en-IN", {
    weekday: "short",
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}
