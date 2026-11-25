import type { LucideIcon } from "lucide-react";
import {
  Anchor,
  ArrowRight,
  CalendarDays,
  Check,
  Crown,
  HeartPulse,
  ShieldCheck,
  SmilePlus,
  Sparkles,
} from "lucide-react";
import { BookServiceButton } from "@/components/clinic/BookServiceButton";
import { WhatsAppIcon } from "@/components/icons/WhatsAppIcon";
import type { Clinic } from "@/lib/clinics";
import {
  SERVICES,
  type ServiceIcon,
} from "@/lib/clinic-content";

const SERVICE_ICONS: Record<ServiceIcon, LucideIcon> = {
  rct: HeartPulse,
  implant: Anchor,
  cosmetic: Sparkles,
  braces: SmilePlus,
  crown: Crown,
  cleaning: ShieldCheck,
};

interface ClinicServicesProps {
  clinic: Clinic;
}

export function ClinicServices({ clinic }: ClinicServicesProps) {
  return (
    <section
      id="services"
      className="relative scroll-mt-24 overflow-hidden bg-slate-50 py-20 sm:py-24 lg:py-28"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-32 top-16 size-80 rounded-full bg-teal-100/40 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 bottom-0 size-80 rounded-full bg-emerald-100/30 blur-3xl"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="inline-flex items-center gap-2 rounded-full border border-teal-100 bg-white px-3.5 py-1.5 text-[10px] font-bold uppercase tracking-[0.18em] text-teal-700 shadow-sm">
              <Sparkles className="size-3.5" aria-hidden="true" />
              Our Services
            </p>
            <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl lg:text-[2.6rem] lg:leading-[1.12]">
              Complete dental care,{" "}
              <span className="text-teal-600">under one roof</span>
            </h2>
            <p className="mt-4 text-[15px] leading-7 text-slate-600">
              From everyday checkups to advanced restorative work, every
              treatment at {clinic.name} is planned around your comfort and
              explained before we begin.
            </p>
          </div>

          <a
            href="#book"
            className="hidden shrink-0 items-center gap-2 rounded-xl border border-slate-200 bg-white px-5 py-3 text-sm font-semibold text-slate-800 shadow-sm transition-all duration-200 hover:border-teal-200 hover:bg-teal-50/40 hover:text-teal-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 focus-visible:ring-offset-2 lg:inline-flex"
          >
            Book a consultation
            <ArrowRight className="size-4 text-teal-600" aria-hidden="true" />
          </a>
        </div>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((service, index) => {
            const Icon = SERVICE_ICONS[service.icon];

            return (
              <article
                key={service.title}
                className="group relative flex flex-col rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-teal-200 hover:shadow-xl hover:shadow-teal-900/5"
              >
                <span
                  aria-hidden="true"
                  className="absolute right-6 top-6 font-display text-[11px] font-bold tracking-[0.18em] text-slate-300"
                >
                  0{index + 1}
                </span>

                <div className="flex size-12 items-center justify-center rounded-2xl border border-teal-100 bg-teal-50 text-teal-700 transition-colors duration-300 group-hover:bg-teal-600 group-hover:text-white">
                  <Icon
                    className="size-6"
                    strokeWidth={1.8}
                    aria-hidden="true"
                  />
                </div>

                <h3 className="mt-5 font-display text-lg font-bold text-slate-900">
                  {service.title}
                </h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">
                  {service.description}
                </p>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {service.highlights.map((highlight) => (
                    <span
                      key={highlight}
                      className="inline-flex items-center gap-1 rounded-full bg-slate-50 px-2.5 py-1 text-[10px] font-semibold text-slate-500 ring-1 ring-inset ring-slate-200/70"
                    >
                      <Check
                        className="size-3 text-teal-600"
                        aria-hidden="true"
                      />
                      {highlight}
                    </span>
                  ))}
                </div>

                <BookServiceButton treatment={service.title} />
              </article>
            );
          })}
        </div>

        <div className="mt-8 flex flex-col items-start justify-between gap-5 overflow-hidden rounded-3xl border border-teal-100 bg-gradient-to-r from-teal-50 via-white to-emerald-50 p-6 sm:flex-row sm:items-center sm:p-8">
          <div className="flex items-start gap-4">
            <div className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-white text-teal-700 shadow-sm ring-1 ring-teal-100">
              <CalendarDays className="size-5" aria-hidden="true" />
            </div>
            <div>
              <p className="font-display text-lg font-bold text-slate-900">
                Not sure which treatment you need?
              </p>
              <p className="mt-1 max-w-xl text-sm leading-6 text-slate-600">
                Start with a consultation at {clinic.name}. We will assess your
                dental health, explain the options and share a clear estimate
                before any treatment begins.
              </p>
            </div>
          </div>
          <a
            href="#book"
            className="inline-flex h-11 shrink-0 items-center justify-center gap-2 rounded-xl bg-slate-900 px-5 text-sm font-bold text-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-slate-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-900 focus-visible:ring-offset-2"
          >
            <WhatsAppIcon className="size-4" />
            Book a consultation
          </a>
        </div>
      </div>
    </section>
  );
}
