import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ClinicBooking } from "@/components/clinic/ClinicBooking";
import { ClinicFooter } from "@/components/clinic/ClinicFooter";
import { ClinicHero } from "@/components/clinic/ClinicHero";
import { ClinicLocation } from "@/components/clinic/ClinicLocation";
import { ClinicNavbar } from "@/components/clinic/ClinicNavbar";
import { ClinicReviews } from "@/components/clinic/ClinicReviews";
import { ClinicServices } from "@/components/clinic/ClinicServices";
import { ClinicWhyChoose } from "@/components/clinic/ClinicWhyChoose";
import { MobileActionBar } from "@/components/clinic/MobileActionBar";
import {
  getClinic,
  getClinicSlugs,
  type Clinic,
} from "@/lib/clinics";
import { getDirectionsUrl, getPhoneHref } from "@/lib/contact";

interface ClinicPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams(): { slug: string }[] {
  return getClinicSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: ClinicPageProps): Promise<Metadata> {
  const { slug } = await params;
  const clinic = getClinic(slug);

  if (!clinic) {
    return {
      title: { absolute: "Clinic not found" },
      robots: { index: false, follow: false },
    };
  }

  const title = `${clinic.name} | Painless Dental Care in ${clinic.city}`;
  const description =
    clinic.reviews > 0
      ? `${clinic.name} is a ${clinic.category.toLowerCase()} in ${clinic.city}, rated ${clinic.rating.toFixed(1)} stars by ${clinic.reviews}+ patients. Painless root canals, implants, aligners, smile design and more. Book instantly on WhatsApp.`
      : `${clinic.name} offers gentle, painless dental care in ${clinic.city}. Modern equipment, strict sterilization, transparent pricing and same-day appointments. Book instantly on WhatsApp.`;

  return {
    title: { absolute: title },
    description,
    openGraph: {
      type: "website",
      locale: "en_IN",
      siteName: clinic.name,
      title,
      description,
    },
    twitter: {
      card: "summary",
      title,
      description,
    },
    robots: {
      index: true,
      follow: true,
    },
  };
}

function buildJsonLd(clinic: Clinic) {
  return {
    "@context": "https://schema.org",
    "@type": "Dentist",
    name: clinic.name,
    description: `Gentle, painless dental care in ${clinic.city}. Modern equipment, strict sterilization and transparent treatment planning.`,
    telephone: clinic.displayPhone,
    address: {
      "@type": "PostalAddress",
      streetAddress: clinic.address,
      addressLocality: clinic.city,
      addressCountry: "IN",
    },
    hasMap: getDirectionsUrl(clinic),
    areaServed: clinic.city,
    medicalSpecialty: "Dentistry",
    priceRange: "₹₹",
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: [
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
          "Saturday",
        ],
        opens: "10:00",
        closes: "20:30",
      },
    ],
    ...(clinic.reviews > 0
      ? {
          aggregateRating: {
            "@type": "AggregateRating",
            ratingValue: clinic.rating,
            reviewCount: clinic.reviews,
            bestRating: 5,
            worstRating: 1,
          },
        }
      : {}),
  };
}

export default async function ClinicPage({ params }: ClinicPageProps) {
  const { slug } = await params;
  const clinic = getClinic(slug);

  if (!clinic) {
    notFound();
  }

  const jsonLd = buildJsonLd(clinic);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-slate-900 focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
      >
        Skip to content
      </a>

      <ClinicNavbar
        clinicName={clinic.name}
        category={clinic.category}
        displayPhone={clinic.displayPhone}
        phoneHref={getPhoneHref(clinic)}
      />

      <main id="main-content">
        <ClinicHero clinic={clinic} />
        <ClinicServices clinic={clinic} />
        <ClinicWhyChoose clinic={clinic} />
        <ClinicReviews clinic={clinic} slug={slug} />
        <ClinicBooking clinic={clinic} />
        <ClinicLocation clinic={clinic} />
      </main>

      <ClinicFooter clinic={clinic} />
      <MobileActionBar clinic={clinic} />
    </>
  );
}
