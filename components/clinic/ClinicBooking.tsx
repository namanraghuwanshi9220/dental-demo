import {
  CalendarCheck,
  Clock,
  MapPin,
  Phone,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { BookingForm } from "@/components/clinic/BookingForm";
import { WhatsAppIcon } from "@/components/icons/WhatsAppIcon";
import type { Clinic } from "@/lib/clinics";
import { getPhoneHref, getWhatsAppUrl, getGeneralBookingMessage } from "@/lib/contact";

const STEPS = [
  {
    title: "Share your details",
    description: "Tell us who the appointment is for and what you need.",
  },
  {
    title: "Send on WhatsApp",
    description: "Your request opens pre-filled — just tap send.",
  },
  {
    title: "We confirm your slot",
    description: "Our team replies with the closest available time.",
  },
] as const;

interface ClinicBookingProps {
  clinic: Clinic;
}

export function ClinicBooking({ clinic }: ClinicBookingProps) {
  return (
    <section
      id="book"
      className="relative scroll-mt-20 overflow-hidden bg-gradient-to-b from-slate-50 via-teal-50/40 to-slate-50 py-20 sm:py-24 lg:py-28"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-32 top-10 size-96 rounded-full bg-teal-100/50 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 bottom-0 size-80 rounded-full bg-emerald-100/40 blur-3xl"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:gap-14">
          <div>
            <p className="inline-flex items-center gap-2 rounded-full border border-teal-100 bg-white px-3.5 py-1.5 text-[10px] font-bold uppercase tracking-[0.18em] text-teal-700 shadow-sm">
              <CalendarCheck className="size-3.5" aria-hidden="true" />
              Book an Appointment
            </p>
            <h2 className="mt-4 max-w-xl font-display text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl lg:text-[2.6rem] lg:leading-[1.12]">
              Your comfort starts with{" "}
              <span className="text-teal-600">a conversation</span>
            </h2>
            <p className="mt-4 max-w-xl text-[15px] leading-7 text-slate-600">
              Tell us a little about your visit and we&apos;ll take it from
              there. No online payment, no long forms — just a quick message to
              confirm your appointment at {clinic.name}.
            </p>

            <div className="mt-8 space-y-4">
              {STEPS.map((step, index) => (
                <div key={step.title} className="flex items-start gap-3.5">
                  <div className="flex size-8 shrink-0 items-center justify-center rounded-full bg-white text-xs font-extrabold text-teal-700 shadow-sm ring-1 ring-teal-100">
                    {index + 1}
                  </div>
                  <div>
                    <p className="text-sm font-bold text-slate-900">
                      {step.title}
                    </p>
                    <p className="mt-0.5 text-xs leading-5 text-slate-500">
                      {step.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-8 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
              <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-slate-500">
                Prefer to talk?
              </p>
              <div className="mt-3 flex flex-col gap-2.5 sm:flex-row">
                <a
                  href={getPhoneHref(clinic)}
                  className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 text-sm font-semibold text-slate-900 transition-colors hover:border-teal-200 hover:bg-teal-50/40 hover:text-teal-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 focus-visible:ring-offset-2 sm:flex-1"
                >
                  <Phone className="size-4 text-teal-600" aria-hidden="true" />
                  {clinic.displayPhone}
                </a>
                <a
                  href={getWhatsAppUrl(
                    clinic.phone,
                    getGeneralBookingMessage(clinic),
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-xl bg-slate-900 px-4 text-sm font-bold text-white shadow-sm transition-colors hover:bg-slate-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-900 focus-visible:ring-offset-2 sm:flex-1"
                >
                  <WhatsAppIcon className="size-4" />
                  WhatsApp us
                </a>
              </div>
              <div className="mt-4 flex flex-col gap-2 border-t border-slate-100 pt-4 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between">
                <span className="inline-flex items-center gap-1.5">
                  <MapPin
                    className="size-3.5 shrink-0 text-teal-600"
                    aria-hidden="true"
                  />
                  {clinic.city}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Clock className="size-3.5 text-teal-600" aria-hidden="true" />
                  Mon–Sat · 10 AM – 8:30 PM
                </span>
              </div>
            </div>

            <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 text-[11px] font-medium text-slate-500">
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck
                  className="size-3.5 text-teal-600"
                  aria-hidden="true"
                />
                100% sterilized setup
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Sparkles
                  className="size-3.5 text-teal-600"
                  aria-hidden="true"
                />
                Same-day slots available
              </span>
            </div>
          </div>

          <BookingForm clinic={clinic} />
        </div>
      </div>
    </section>
  );
}
