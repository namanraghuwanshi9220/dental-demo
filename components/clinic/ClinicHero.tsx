import type { LucideIcon } from "lucide-react";
import {
  CalendarCheck,
  CalendarDays,
  HeartPulse,
  MapPin,
  Microscope,
  Phone,
  ShieldCheck,
  Sparkles,
  Star,
  Stethoscope,
} from "lucide-react";
import { GoogleIcon } from "@/components/icons/GoogleIcon";
import { ToothIcon } from "@/components/icons/ToothIcon";
import { WhatsAppIcon } from "@/components/icons/WhatsAppIcon";
import { Stars } from "@/components/ui/Stars";
import type { Clinic } from "@/lib/clinics";
import { getPhoneHref } from "@/lib/contact";

interface TrustItem {
  title: string;
  description: string;
  icon: LucideIcon;
}

const TRUST_ITEMS: readonly TrustItem[] = [
  {
    title: "Painless Procedures",
    description: "Comfort-first techniques & gentle anaesthesia",
    icon: HeartPulse,
  },
  {
    title: "100% Sterilized Setup",
    description: "Hospital-grade autoclave protocols",
    icon: ShieldCheck,
  },
  {
    title: "Modern Equipment",
    description: "Digital imaging & precision dentistry",
    icon: Microscope,
  },
  {
    title: "Same-Day Appointments",
    description: "Quick WhatsApp confirmations",
    icon: CalendarCheck,
  },
];

interface ClinicHeroProps {
  clinic: Clinic;
}

export function ClinicHero({ clinic }: ClinicHeroProps) {
  const hasReviews = clinic.reviews > 0;
  const ratingLabel = clinic.rating.toFixed(1);

  return (
    <section id="top" className="relative overflow-hidden bg-white">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[620px] bg-[radial-gradient(ellipse_at_top_right,rgba(13,148,136,0.12),transparent_55%),radial-gradient(ellipse_at_top_left,rgba(248,250,252,0.9),transparent_60%)]"
      />
      <div
        aria-hidden="true"
        className="bg-grid-light pointer-events-none absolute inset-x-0 top-0 h-[560px] opacity-50 [mask-image:linear-gradient(to_bottom,black,transparent)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 top-32 size-72 rounded-full bg-teal-100/40 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 top-10 size-[26rem] rounded-full bg-emerald-100/30 blur-3xl"
      />

      <div className="relative mx-auto max-w-7xl px-4 pb-14 pt-10 sm:px-6 sm:pt-14 lg:px-8 lg:pb-20 lg:pt-16">
        <div className="grid items-center gap-12 lg:grid-cols-[1.04fr_0.96fr] lg:gap-14">
          <div className="max-w-2xl">
            <div className="animate-fade-up">
              <div className="inline-flex max-w-full flex-wrap items-center gap-x-2 gap-y-1 rounded-full border border-teal-100 bg-white/80 px-4 py-2 text-[11px] font-semibold text-teal-900 shadow-sm backdrop-blur sm:text-xs">
                {hasReviews ? (
                  <>
                    <span className="flex items-center gap-1">
                      <Star
                        className="size-3.5 fill-amber-400 text-amber-400"
                        aria-hidden="true"
                      />
                      {ratingLabel} Rated on Google
                    </span>
                    <span className="text-teal-300">•</span>
                    <span>{clinic.reviews}+ Verified Reviews</span>
                  </>
                ) : (
                  <>
                    <Sparkles
                      className="size-3.5 text-teal-600"
                      aria-hidden="true"
                    />
                    <span>Trusted {clinic.category}</span>
                  </>
                )}
                <span className="text-teal-300">•</span>
                <span className="flex items-center gap-1">
                  <MapPin
                    className="size-3.5 text-teal-600"
                    aria-hidden="true"
                  />
                  {clinic.city}
                </span>
              </div>
            </div>

            <h1
              className="animate-fade-up mt-6 font-display text-[2.05rem] font-bold leading-[1.08] tracking-tight text-slate-900 sm:text-[2.7rem] lg:text-[3.1rem] xl:text-[3.4rem]"
              style={{ animationDelay: "70ms" }}
            >
              Gentle, Painless Dental Care at{" "}
              <span className="text-gradient-teal break-words">
                {clinic.name}
              </span>
            </h1>

            <p
              className="animate-fade-up mt-6 max-w-xl text-[15px] leading-7 text-slate-600 sm:text-base sm:leading-8"
              style={{ animationDelay: "130ms" }}
            >
              Modern equipment, strict sterilization and genuinely comfortable
              care in{" "}
              <span className="font-semibold text-slate-900">
                {clinic.city}
              </span>
              . From routine checkups to complete smile makeovers, every visit
              is explained clearly — without pressure or judgment.
            </p>

            <div
              className="animate-fade-up mt-8 flex flex-col gap-3 sm:flex-row sm:items-center"
              style={{ animationDelay: "190ms" }}
            >
              <a
                href="#book"
                className="group inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-teal-600 to-teal-600 px-6 text-sm font-bold text-white shadow-lg shadow-teal-600/25 transition-all duration-200 hover:-translate-y-0.5 hover:from-teal-600 hover:to-emerald-500 hover:shadow-xl hover:shadow-teal-600/30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 focus-visible:ring-offset-2"
              >
                <WhatsAppIcon className="size-5" />
                Book on WhatsApp
              </a>
              <a
                href={getPhoneHref(clinic)}
                className="inline-flex h-12 items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-6 text-sm font-semibold text-slate-900 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-teal-200 hover:bg-teal-50/40 hover:text-teal-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 focus-visible:ring-offset-2"
              >
                <Phone
                  className="size-[18px] text-teal-600"
                  aria-hidden="true"
                />
                Call {clinic.displayPhone}
              </a>
            </div>

            <div
              className="animate-fade-up mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-medium text-slate-500"
              style={{ animationDelay: "240ms" }}
            >
              <span className="inline-flex items-center gap-1.5">
                <span className="relative flex size-2">
                  <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-400 opacity-70" />
                  <span className="relative inline-flex size-2 rounded-full bg-emerald-500" />
                </span>
                Open today · 10 AM – 8:30 PM
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CalendarDays
                  className="size-3.5 text-teal-600"
                  aria-hidden="true"
                />
                Same-day slots available
              </span>
            </div>
          </div>

          <div
            className="animate-fade-up lg:pl-2"
            style={{ animationDelay: "160ms" }}
          >
            <HeroVisual clinic={clinic} />
          </div>
        </div>

        <div
          className="animate-fade-up mt-14 grid gap-px overflow-hidden rounded-2xl border border-slate-200 bg-slate-200 shadow-sm sm:grid-cols-2 lg:mt-16 lg:grid-cols-4"
          style={{ animationDelay: "280ms" }}
        >
          {TRUST_ITEMS.map((item) => {
            const Icon = item.icon;

            return (
              <div
                key={item.title}
                className="flex items-center gap-3.5 bg-white px-5 py-5 sm:px-6"
              >
                <div className="flex size-11 shrink-0 items-center justify-center rounded-xl border border-teal-100 bg-teal-50 text-teal-700">
                  <Icon className="size-5" aria-hidden="true" />
                </div>
                <div className="min-w-0">
                  <p className="text-sm font-bold text-slate-900">
                    {item.title}
                  </p>
                  <p className="mt-0.5 text-xs leading-5 text-slate-500">
                    {item.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function HeroVisual({ clinic }: ClinicHeroProps) {
  const hasReviews = clinic.reviews > 0;

  return (
    <div className="relative mx-auto w-full max-w-[520px] lg:mr-0">
      <div
        aria-hidden="true"
        className="absolute -inset-8 -z-10 rounded-full bg-teal-100/50 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="absolute -right-6 top-12 -z-10 size-44 rounded-full bg-emerald-200/35 blur-2xl"
      />

      <div className="relative rounded-[2rem] border border-slate-200/80 bg-white/90 p-2.5 shadow-[0_30px_80px_-32px_rgba(15,23,42,0.35)] backdrop-blur">
        <div className="relative overflow-hidden rounded-[1.6rem] bg-gradient-to-br from-slate-950 via-slate-900 to-teal-950 px-6 pb-6 pt-5 text-white">
          <div
            aria-hidden="true"
            className="bg-grid-dark absolute inset-0 [mask-image:radial-gradient(ellipse_at_center,black,transparent_78%)]"
          />
          <div
            aria-hidden="true"
            className="absolute -left-16 top-12 size-48 rounded-full bg-teal-500/20 blur-3xl"
          />

          <div className="relative">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/10 px-3 py-1.5 text-[9px] font-bold uppercase tracking-[0.15em] text-teal-100 backdrop-blur">
                <span className="relative flex size-1.5">
                  <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex size-1.5 rounded-full bg-emerald-400" />
                </span>
                Now accepting new patients
              </span>
              {hasReviews ? (
                <div className="flex items-center gap-1 text-xs font-bold text-amber-300">
                  <Star className="size-3.5 fill-amber-300" aria-hidden="true" />
                  {clinic.rating.toFixed(1)}
                </div>
              ) : null}
            </div>

            <div className="relative mx-auto mt-3 flex h-52 w-full max-w-[310px] items-center justify-center">
              <div
                aria-hidden="true"
                className="absolute size-48 rounded-full border border-white/10"
              />
              <div
                aria-hidden="true"
                className="absolute size-36 rounded-full border border-teal-400/20"
              />
              <div
                aria-hidden="true"
                className="absolute size-40 rounded-full bg-teal-400/10 blur-2xl"
              />
              <div className="relative flex size-[7.25rem] items-center justify-center rounded-[2rem] border border-white/15 bg-white/10 shadow-2xl backdrop-blur-sm">
                <ToothIcon
                  filled
                  className="size-16 text-white drop-shadow-lg"
                />
              </div>
              <Sparkles
                aria-hidden="true"
                className="absolute bottom-12 right-8 size-5 text-teal-300"
              />
              <span
                aria-hidden="true"
                className="absolute bottom-9 left-7 size-2 rounded-full bg-teal-300/80"
              />
              <span
                aria-hidden="true"
                className="absolute right-10 top-5 size-1.5 rounded-full bg-white/50"
              />
            </div>

            <div className="text-center">
              <p className="font-display text-lg font-semibold">
                Comfort-first dentistry
              </p>
              <p className="mt-1 flex items-center justify-center gap-1.5 text-xs text-slate-300">
                <MapPin className="size-3.5 text-teal-300" aria-hidden="true" />
                {clinic.city} · {clinic.category}
              </p>
            </div>

            <div className="mt-5 grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-white/10 bg-white/10">
              <div className="bg-slate-950/40 px-3 py-3 text-center">
                <p className="text-[10px] font-semibold uppercase tracking-[0.12em] text-slate-400">
                  Clinic hours
                </p>
                <p className="mt-1 text-xs font-bold text-white">
                  Mon–Sat · 10–8:30
                </p>
              </div>
              <div className="bg-slate-950/40 px-3 py-3 text-center">
                <p className="text-[10px] font-semibold uppercase tracking-[0.12em] text-slate-400">
                  Google rating
                </p>
                <p className="mt-1 flex items-center justify-center gap-1 text-xs font-bold text-white">
                  <Star
                    className="size-3 fill-amber-300 text-amber-300"
                    aria-hidden="true"
                  />
                  {hasReviews ? `${clinic.rating.toFixed(1)} · ${clinic.reviews}+` : "New clinic"}
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="px-2 pb-1 pt-4 sm:px-3">
          <div className="flex items-center justify-between gap-3">
            <div className="flex min-w-0 items-center gap-3">
              <div className="flex size-10 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-teal-500 to-teal-700 text-white ring-4 ring-teal-50">
                <Stethoscope className="size-5" aria-hidden="true" />
              </div>
              <div className="min-w-0">
                <p className="truncate text-sm font-bold text-slate-900">
                  {clinic.name}
                </p>
                <p className="truncate text-[11px] text-slate-500">
                  {clinic.category} · {clinic.city}
                </p>
              </div>
            </div>
            <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-1 text-[10px] font-bold text-emerald-700">
              <ShieldCheck className="size-3" aria-hidden="true" />
              Sterile
            </span>
          </div>

          <div className="mt-3 flex items-center gap-2 rounded-xl bg-slate-50 px-3.5 py-3">
            <Stars rating={clinic.rating} starClassName="size-3.5" />
            <span className="text-[11px] font-semibold text-slate-600">
              {hasReviews
                ? `${clinic.rating.toFixed(1)} from ${clinic.reviews}+ reviews`
                : "New patients welcome"}
            </span>
          </div>
        </div>
      </div>

      <div className="absolute -left-3 top-[41%] hidden animate-float-soft items-center gap-2.5 rounded-2xl border border-slate-100 bg-white p-3 shadow-xl shadow-slate-900/10 sm:flex">
        <div className="flex size-9 items-center justify-center rounded-xl bg-teal-50 text-teal-600">
          <ShieldCheck className="size-4" aria-hidden="true" />
        </div>
        <div>
          <p className="text-xs font-bold text-slate-900">100% Sterilized</p>
          <p className="text-[10px] text-slate-500">Single-use where possible</p>
        </div>
      </div>

      <div className="absolute -right-3 bottom-20 hidden items-center gap-2.5 rounded-2xl border border-slate-100 bg-white p-3 shadow-xl shadow-slate-900/10 sm:flex">
        <GoogleIcon className="size-7" />
        <div>
          <p className="text-xs font-bold text-slate-900">
            {hasReviews ? `${clinic.rating.toFixed(1)} on Google` : "Google listed"}
          </p>
          <p className="text-[10px] text-slate-500">
            {hasReviews
              ? `${clinic.reviews}+ verified reviews`
              : "New patients welcome"}
          </p>
        </div>
      </div>
    </div>
  );
}
