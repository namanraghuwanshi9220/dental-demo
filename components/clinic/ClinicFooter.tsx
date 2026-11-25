import {
  ArrowUpRight,
  Clock,
  MapPin,
  Phone,
  ShieldCheck,
} from "lucide-react";
import { Logo } from "@/components/Logo";
import { GoogleIcon } from "@/components/icons/GoogleIcon";
import { WhatsAppIcon } from "@/components/icons/WhatsAppIcon";
import { Stars } from "@/components/ui/Stars";
import type { Clinic } from "@/lib/clinics";
import {
  CLINIC_HOURS,
  getDirectionsUrl,
  getGeneralBookingMessage,
  getPhoneHref,
  getWhatsAppUrl,
} from "@/lib/contact";

const QUICK_LINKS = [
  { label: "Services", href: "#services" },
  { label: "Why Us", href: "#why-us" },
  { label: "Reviews", href: "#reviews" },
  { label: "Book Appointment", href: "#book" },
  { label: "Location", href: "#location" },
] as const;

interface ClinicFooterProps {
  clinic: Clinic;
}

export function ClinicFooter({ clinic }: ClinicFooterProps) {
  const hasReviews = clinic.reviews > 0;

  return (
    <footer className="relative overflow-hidden bg-slate-950 pb-28 pt-16 text-slate-300 md:pb-10">
      <div
        aria-hidden="true"
        className="bg-grid-dark pointer-events-none absolute inset-0 opacity-30 [mask-image:linear-gradient(to_bottom,black,transparent_70%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 top-0 size-80 rounded-full bg-teal-500/10 blur-3xl"
      />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-[1.35fr_0.75fr_0.9fr_1.1fr]">
          <div>
            <a
              href="#top"
              aria-label={`${clinic.name} — back to top`}
              className="inline-flex max-w-full rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-400 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950"
            >
              <Logo light title={clinic.name} subtitle={clinic.category} />
            </a>
            <p className="mt-5 max-w-sm text-sm leading-6 text-slate-400">
              Gentle, honest dentistry for families in {clinic.city}. Modern
              equipment, strict sterilization and a team that listens — right
              from your first visit.
            </p>

            {hasReviews ? (
              <a
                href={getDirectionsUrl(clinic)}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 inline-flex items-center gap-2.5 rounded-2xl border border-white/10 bg-white/5 px-4 py-3 transition-colors hover:border-teal-400/30 hover:bg-teal-500/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-400 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950"
              >
                <GoogleIcon className="size-7" />
                <span>
                  <span className="flex items-center gap-2">
                    <span className="text-sm font-bold text-white">
                      {clinic.rating.toFixed(1)}
                    </span>
                    <Stars
                      rating={clinic.rating}
                      starClassName="size-3"
                      emptyClassName="text-white/15"
                    />
                  </span>
                  <span className="mt-0.5 block text-[10px] text-slate-400">
                    {clinic.reviews}+ verified Google reviews
                  </span>
                </span>
                <ArrowUpRight
                  className="ml-1 size-3.5 text-slate-500"
                  aria-hidden="true"
                />
              </a>
            ) : null}

            <div className="mt-5 flex items-center gap-2 text-[11px] font-medium text-slate-500">
              <ShieldCheck
                className="size-3.5 text-teal-400"
                aria-hidden="true"
              />
              100% hygienic &amp; sterilized
            </div>
          </div>

          <div>
            <h2 className="text-[11px] font-bold uppercase tracking-[0.18em] text-teal-300">
              Quick Links
            </h2>
            <ul className="mt-4 space-y-2.5">
              {QUICK_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="inline-flex py-1.5 text-sm text-slate-400 transition-colors hover:text-white"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="text-[11px] font-bold uppercase tracking-[0.18em] text-teal-300">
              Treatments
            </h2>
            <ul className="mt-4 space-y-2.5">
              {[
                "Root Canal Treatment",
                "Dental Implants",
                "Smile Design",
                "Braces & Aligners",
                "Crowns & Bridges",
                "Cleaning & Checkup",
              ].map((treatment) => (
                <li key={treatment}>
                  <a
                    href="#services"
                    className="inline-flex py-1.5 text-sm text-slate-400 transition-colors hover:text-white"
                  >
                    {treatment}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="text-[11px] font-bold uppercase tracking-[0.18em] text-teal-300">
              Visit or Call
            </h2>
            <ul className="mt-4 space-y-3.5 text-sm">
              <li className="flex gap-2.5">
                <MapPin
                  className="mt-0.5 size-4 shrink-0 text-teal-400"
                  aria-hidden="true"
                />
                <a
                  href={getDirectionsUrl(clinic)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block py-1 leading-6 text-slate-400 transition-colors hover:text-white"
                >
                  {clinic.address}
                </a>
              </li>
              <li>
                <a
                  href={getPhoneHref(clinic)}
                  className="flex items-center gap-2.5 py-1.5 text-slate-400 transition-colors hover:text-white"
                >
                  <Phone
                    className="size-4 shrink-0 text-teal-400"
                    aria-hidden="true"
                  />
                  {clinic.displayPhone}
                </a>
              </li>
              <li>
                <a
                  href={getWhatsAppUrl(
                    clinic.phone,
                    getGeneralBookingMessage(clinic),
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2.5 py-1.5 text-slate-400 transition-colors hover:text-white"
                >
                  <WhatsAppIcon className="size-4 shrink-0 text-teal-400" />
                  WhatsApp us
                </a>
              </li>
              <li className="flex gap-2.5">
                <Clock
                  className="mt-0.5 size-4 shrink-0 text-teal-400"
                  aria-hidden="true"
                />
                <div className="text-xs leading-6 text-slate-400">
                  {CLINIC_HOURS.map((row) => (
                    <p key={row.days}>
                      {row.days}: {row.time}
                    </p>
                  ))}
                  <p className="mt-1 text-[10px] font-semibold uppercase tracking-wider text-teal-300">
                    Appointments recommended
                  </p>
                </div>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-white/10 pt-6 text-[11px] text-slate-500 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {clinic.name}. All rights reserved. Demo preview.
          </p>
          <p className="flex items-center gap-1.5">
            <MapPin className="size-3.5 text-teal-500" aria-hidden="true" />
            {clinic.city} · Demo preview
          </p>
        </div>
      </div>
    </footer>
  );
}
