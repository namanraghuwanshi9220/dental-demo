import type { LucideIcon } from "lucide-react";
import {
  ArrowRight,
  Award,
  BadgeIndianRupee,
  CalendarCheck,
  Check,
  Clock,
  HeartHandshake,
  MapPin,
  Phone,
  ShieldCheck,
  Star,
} from "lucide-react";
import { GoogleIcon } from "@/components/icons/GoogleIcon";
import { Stars } from "@/components/ui/Stars";
import type { Clinic } from "@/lib/clinics";
import { getPhoneHref } from "@/lib/contact";

interface Feature {
  title: string;
  description: string;
  icon: LucideIcon;
  proof: string;
}

const FEATURES: readonly Feature[] = [
  {
    title: "Transparent Pricing",
    description:
      "Know the full treatment plan and cost before we begin. No surprise additions, no hidden charges.",
    icon: BadgeIndianRupee,
    proof: "Written estimates upfront",
  },
  {
    title: "Comfort-First Care",
    description:
      "Gentle techniques, modern anaesthesia and a calm, unhurried environment for anxious patients.",
    icon: HeartHandshake,
    proof: "Painless, at your pace",
  },
  {
    title: "Hospital-Grade Hygiene",
    description:
      "Instruments are cleaned, pouched and autoclaved for every patient. Single-use items wherever possible.",
    icon: ShieldCheck,
    proof: "Strict sterilization protocol",
  },
  {
    title: "Experienced Dental Team",
    description:
      "Skilled clinicians who explain every option honestly and recommend only the treatment you actually need.",
    icon: Award,
    proof: "Honest, evidence-led advice",
  },
];

interface ClinicWhyChooseProps {
  clinic: Clinic;
}

export function ClinicWhyChoose({ clinic }: ClinicWhyChooseProps) {
  const hasReviews = clinic.reviews > 0;

  return (
    <section
      id="why-us"
      className="relative scroll-mt-24 overflow-hidden bg-white py-20 sm:py-24 lg:py-28"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 top-10 size-[30rem] rounded-full bg-teal-50/80 blur-3xl"
      />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-[0.92fr_1.08fr] lg:gap-16">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <p className="inline-flex items-center gap-2 rounded-full border border-teal-100 bg-teal-50/70 px-3.5 py-1.5 text-[10px] font-bold uppercase tracking-[0.18em] text-teal-800">
              <Star
                className="size-3.5 fill-amber-400 text-amber-400"
                aria-hidden="true"
              />
              Why Choose Us
            </p>
            <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl lg:text-[2.6rem] lg:leading-[1.12]">
              Why families in {clinic.city} choose{" "}
              <span className="text-teal-600">{clinic.name}</span>
            </h2>
            <p className="mt-4 text-[15px] leading-7 text-slate-600">
              Good dentistry is about more than equipment. It is about being
              listened to, understanding your options and leaving with a smile
              that feels like yours. That is the standard we hold ourselves to,
              every single visit.
            </p>

            <div className="mt-7 rounded-2xl border border-slate-200 bg-slate-50/80 p-5 shadow-sm sm:p-6">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <div className="flex items-center gap-2">
                    {hasReviews ? (
                      <GoogleIcon className="size-5" />
                    ) : (
                      <ShieldCheck
                        className="size-5 text-teal-600"
                        aria-hidden="true"
                      />
                    )}
                    <span className="text-xs font-bold uppercase tracking-[0.12em] text-slate-500">
                      {hasReviews ? "Google Rating" : "New Patients Welcome"}
                    </span>
                  </div>
                  <div className="mt-2 flex items-end gap-2">
                    <span className="font-display text-3xl font-extrabold text-slate-900">
                      {clinic.rating.toFixed(1)}
                    </span>
                    <span className="pb-1 text-sm font-medium text-slate-500">
                      / 5.0
                    </span>
                  </div>
                  <div className="mt-1.5">
                    <Stars rating={clinic.rating} starClassName="size-3.5" />
                  </div>
                </div>
                <span className="rounded-full bg-emerald-50 px-3 py-1 text-[10px] font-bold text-emerald-700 ring-1 ring-inset ring-emerald-100">
                  <Check className="mr-1 inline size-3" aria-hidden="true" />
                  Verified
                </span>
              </div>

              <p className="mt-3 border-t border-slate-200/80 pt-3 text-xs leading-5 text-slate-500">
                {hasReviews
                  ? `Trusted by ${clinic.reviews}+ patients in ${clinic.city} and nearby neighbourhoods.`
                  : `A fresh, patient-first clinic serving ${clinic.city}. Be among our first patients.`}
              </p>
            </div>

            <div className="mt-5 grid gap-2.5 text-xs font-medium text-slate-600 sm:grid-cols-2">
              <span className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-3.5 py-2.5">
                <CalendarCheck
                  className="size-4 text-teal-600"
                  aria-hidden="true"
                />
                Same-day appointments
              </span>
              <span className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-3.5 py-2.5">
                <Clock className="size-4 text-teal-600" aria-hidden="true" />
                Mon–Sat · 10 AM – 8:30 PM
              </span>
              <span className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-3.5 py-2.5">
                <MapPin className="size-4 text-teal-600" aria-hidden="true" />
                {clinic.city}
              </span>
              <span className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-3.5 py-2.5">
                <ShieldCheck
                  className="size-4 text-teal-600"
                  aria-hidden="true"
                />
                100% sterilized setup
              </span>
            </div>

            <div className="mt-7 flex flex-col gap-2.5 sm:flex-row">
              <a
                href="#book"
                className="inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-teal-600 to-teal-600 px-5 text-sm font-bold text-white shadow-md shadow-teal-600/20 transition-all duration-200 hover:-translate-y-0.5 hover:from-teal-600 hover:to-emerald-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 focus-visible:ring-offset-2"
              >
                Book your first visit
                <ArrowRight className="size-4" aria-hidden="true" />
              </a>
              <a
                href={getPhoneHref(clinic)}
                className="inline-flex h-11 items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-5 text-sm font-semibold text-slate-800 transition-colors hover:border-teal-200 hover:bg-teal-50/40 hover:text-teal-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 focus-visible:ring-offset-2"
              >
                <Phone className="size-4 text-teal-600" aria-hidden="true" />
                Call clinic
              </a>
            </div>
          </div>

          <div>
            <div className="grid gap-4 sm:grid-cols-2">
              {FEATURES.map((feature, index) => {
                const Icon = feature.icon;

                return (
                  <article
                    key={feature.title}
                    className="group relative flex flex-col rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-teal-200 hover:shadow-xl hover:shadow-teal-900/5 sm:p-6"
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex size-11 items-center justify-center rounded-xl border border-teal-100 bg-teal-50 text-teal-700 transition-colors group-hover:bg-teal-600 group-hover:text-white">
                        <Icon
                          className="size-5"
                          strokeWidth={1.8}
                          aria-hidden="true"
                        />
                      </div>
                      <span
                        aria-hidden="true"
                        className="font-display text-[11px] font-bold tracking-[0.18em] text-slate-300"
                      >
                        0{index + 1}
                      </span>
                    </div>
                    <h3 className="mt-4 font-display text-base font-bold text-slate-900">
                      {feature.title}
                    </h3>
                    <p className="mt-2 text-[13px] leading-6 text-slate-600">
                      {feature.description}
                    </p>
                    <p className="mt-4 flex items-center gap-1.5 border-t border-slate-100 pt-3 text-[10px] font-bold uppercase tracking-[0.1em] text-teal-700">
                      <Check className="size-3.5" aria-hidden="true" />
                      {feature.proof}
                    </p>
                  </article>
                );
              })}
            </div>

            <div className="relative mt-4 overflow-hidden rounded-2xl bg-slate-950 p-6 text-white sm:p-7">
              <div
                aria-hidden="true"
                className="bg-dots-dark absolute inset-0 opacity-40 [mask-image:linear-gradient(to_right,black,transparent)]"
              />
              <div
                aria-hidden="true"
                className="absolute -right-10 -top-10 size-40 rounded-full bg-teal-500/20 blur-2xl"
              />
              <div className="relative flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <p className="font-display text-lg font-bold">
                    Honest advice. Gentle hands. No pressure.
                  </p>
                  <p className="mt-1 max-w-md text-xs leading-5 text-slate-400">
                    Your first visit is a conversation. We listen, examine and
                    explain — then you decide what feels right for you.
                  </p>
                </div>
                <a
                  href="#book"
                  className="inline-flex h-10 shrink-0 items-center justify-center gap-1.5 rounded-lg bg-white/10 px-4 text-xs font-bold text-white ring-1 ring-inset ring-white/15 transition-colors hover:bg-white/15 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-400"
                >
                  Meet the team
                  <ArrowRight className="size-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
