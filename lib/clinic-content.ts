import type { Clinic } from "@/lib/clinics";

export const TREATMENTS = [
  "Root Canal Treatment (RCT)",
  "Dental Implants",
  "Cosmetic Smile Design",
  "Braces & Clear Aligners",
  "Crowns & Bridges",
  "Teeth Cleaning & Checkup",
] as const;

export type Treatment = (typeof TREATMENTS)[number];

export const BOOKING_TREATMENTS = [
  ...TREATMENTS,
  "General Consultation",
] as const;

export type BookingTreatment = (typeof BOOKING_TREATMENTS)[number];

export const SELECT_TREATMENT_EVENT = "clinic:select-treatment";

export type ServiceIcon =
  | "rct"
  | "implant"
  | "cosmetic"
  | "braces"
  | "crown"
  | "cleaning";

export interface Service {
  title: Treatment;
  description: string;
  icon: ServiceIcon;
  highlights: readonly [string, string];
}

export const SERVICES: readonly Service[] = [
  {
    title: "Root Canal Treatment (RCT)",
    description:
      "Single-sitting, virtually painless root canals using rotary endodontics and precise imaging.",
    icon: "rct",
    highlights: ["Single-sitting", "Gentle anaesthesia"],
  },
  {
    title: "Dental Implants",
    description:
      "Permanent, natural-looking tooth replacement with premium implant systems and guided placement.",
    icon: "implant",
    highlights: ["Natural look", "Long-lasting"],
  },
  {
    title: "Cosmetic Smile Design",
    description:
      "Veneers, whitening and smile designing planned around your face — not just your teeth.",
    icon: "cosmetic",
    highlights: ["Veneers", "Teeth whitening"],
  },
  {
    title: "Braces & Clear Aligners",
    description:
      "Metal, ceramic and clear aligner options for children, teens and adults at every stage.",
    icon: "braces",
    highlights: ["Clear aligners", "All ages"],
  },
  {
    title: "Crowns & Bridges",
    description:
      "Zirconia and ceramic restorations crafted for a comfortable fit and a natural finish.",
    icon: "crown",
    highlights: ["Zirconia", "Custom fit"],
  },
  {
    title: "Teeth Cleaning & Checkup",
    description:
      "Ultrasonic scaling, polishing and a thorough checkup to keep gums healthy and breath fresh.",
    icon: "cleaning",
    highlights: ["Deep cleaning", "Preventive care"],
  },
];

export const TIME_SLOTS = [
  { value: "Morning", hint: "10 AM – 1 PM" },
  { value: "Afternoon", hint: "1 PM – 5 PM" },
  { value: "Evening", hint: "5 PM – 9 PM" },
] as const;

export type TimeSlot = (typeof TIME_SLOTS)[number]["value"];

export interface Testimonial {
  name: string;
  initials: string;
  treatment: string;
  timeAgo: string;
  quote: string;
}

interface TestimonialTemplate {
  name: string;
  initials: string;
  treatment: string;
  timeAgo: string;
  quote: (clinic: Clinic) => string;
}

const TESTIMONIAL_POOL: readonly TestimonialTemplate[] = [
  {
    name: "Rahul S.",
    initials: "RS",
    treatment: "Root Canal Treatment",
    timeAgo: "2 weeks ago",
    quote: (clinic) =>
      `I had been putting off my root canal for months. The team at ${clinic.name} made it completely painless, and I was back at work the same afternoon. Easily the most comfortable dental visit I have had in ${clinic.city}.`,
  },
  {
    name: "Priya M.",
    initials: "PM",
    treatment: "Teeth Cleaning & Checkup",
    timeAgo: "1 month ago",
    quote: (clinic) =>
      `The clinic is spotless and the sterilization process is done right in front of you. Everything was explained clearly, including the final cost, before starting. I would happily recommend ${clinic.name} to anyone in ${clinic.city}.`,
  },
  {
    name: "Amit V.",
    initials: "AV",
    treatment: "Dental Implants",
    timeAgo: "3 months ago",
    quote: (clinic) =>
      `I was nervous about getting an implant, but the team at ${clinic.name} planned every step and kept me comfortable throughout. The result looks completely natural. Genuinely one of the most reassuring clinics in ${clinic.city}.`,
  },
  {
    name: "Sneha K.",
    initials: "SK",
    treatment: "Braces & Clear Aligners",
    timeAgo: "2 months ago",
    quote: (clinic) =>
      `I chose clear aligners as an adult and the team at ${clinic.name} made the process simple to understand. No pressure and no unnecessary add-ons. My confidence is so much better — thank you to the whole ${clinic.city} team.`,
  },
  {
    name: "Vikram T.",
    initials: "VT",
    treatment: "Crowns & Bridges",
    timeAgo: "5 weeks ago",
    quote: (clinic) =>
      `Took my mother for a crown and my son for a checkup on the same visit. The staff at ${clinic.name} was patient with both, and the appointment started on time. ${clinic.name} is now our family's go-to clinic in ${clinic.city}.`,
  },
  {
    name: "Anjali R.",
    initials: "AR",
    treatment: "Cosmetic Smile Design",
    timeAgo: "6 weeks ago",
    quote: (clinic) =>
      `Very professional and honest. They fixed a filling that had been done poorly elsewhere and did not push any extra treatment. If you are looking for a trustworthy dentist in ${clinic.city}, ${clinic.name} is a safe choice.`,
  },
];

function hashSlug(slug: string): number {
  let hash = 0;

  for (let index = 0; index < slug.length; index += 1) {
    hash = (hash * 31 + slug.charCodeAt(index)) >>> 0;
  }

  return hash;
}

export function getTestimonials(
  clinic: Clinic,
  slug: string,
): Testimonial[] {
  const offset = hashSlug(slug) % TESTIMONIAL_POOL.length;

  return Array.from({ length: 3 }, (_, index) => {
    const template =
      TESTIMONIAL_POOL[(offset + index) % TESTIMONIAL_POOL.length];

    return {
      name: template.name,
      initials: template.initials,
      treatment: template.treatment,
      timeAgo: template.timeAgo,
      quote: template.quote(clinic),
    };
  });
}

export function isTreatment(value: string): value is Treatment {
  return (TREATMENTS as readonly string[]).includes(value);
}

export function isBookingTreatment(
  value: string,
): value is BookingTreatment {
  return (BOOKING_TREATMENTS as readonly string[]).includes(value);
}
