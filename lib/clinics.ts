import rawClinics from "@/data/clinics.json";

export const PRIORITIES = ["High", "Medium", "Low"] as const;

export type Priority = (typeof PRIORITIES)[number];

export interface Clinic {
  name: string;
  category: string;
  phone: string;
  displayPhone: string;
  rating: number;
  reviews: number;
  city: string;
  address: string;
  priority: Priority;
}

export interface ClinicRecord extends Clinic {
  slug: string;
}

interface RawClinic {
  name: string;
  category: string;
  phone: string;
  displayPhone: string;
  rating: number;
  reviews: number;
  city: string;
  address: string;
  priority: string;
}

const PRIORITY_RANK: Record<Priority, number> = {
  High: 0,
  Medium: 1,
  Low: 2,
};

const rawClinicData: Record<string, RawClinic> = rawClinics;

function parsePriority(value: string, slug: string): Priority {
  if (value === "High" || value === "Medium" || value === "Low") {
    return value;
  }

  throw new Error(`Invalid priority "${value}" for clinic "${slug}".`);
}

const clinicData: Readonly<Record<string, Clinic>> = Object.fromEntries(
  Object.entries(rawClinicData).map(([slug, raw]) => [
    slug,
    {
      name: raw.name,
      category: raw.category,
      phone: raw.phone,
      displayPhone: raw.displayPhone,
      rating: raw.rating,
      reviews: raw.reviews,
      city: raw.city,
      address: raw.address,
      priority: parsePriority(raw.priority, slug),
    } satisfies Clinic,
  ]),
);

const clinicEntries: readonly ClinicRecord[] = Object.freeze(
  Object.entries(clinicData).map(([slug, clinic]) => ({ ...clinic, slug })),
);

export function getClinicSlugs(): string[] {
  return clinicEntries.map((clinic) => clinic.slug);
}

export function getClinic(slug: string): Clinic | undefined {
  return clinicData[slug];
}

export function getClinics(): ClinicRecord[] {
  return clinicEntries.map((clinic) => ({ ...clinic }));
}

export function getPriorityCounts(): Record<Priority, number> {
  const counts: Record<Priority, number> = {
    High: 0,
    Medium: 0,
    Low: 0,
  };

  for (const clinic of clinicEntries) {
    counts[clinic.priority] += 1;
  }

  return counts;
}

export function sortClinicsForOutreach(
  clinics: readonly ClinicRecord[],
): ClinicRecord[] {
  return [...clinics].sort((a, b) => {
    const priorityDifference =
      PRIORITY_RANK[a.priority] - PRIORITY_RANK[b.priority];

    if (priorityDifference !== 0) return priorityDifference;
    if (b.reviews !== a.reviews) return b.reviews - a.reviews;
    return a.name.localeCompare(b.name);
  });
}
