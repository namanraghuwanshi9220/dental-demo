import {
  ArrowRight,
  BadgeCheck,
  MessageSquareText,
  Quote,
  ShieldCheck,
  Star,
} from "lucide-react";
import { GoogleIcon } from "@/components/icons/GoogleIcon";
import { Stars } from "@/components/ui/Stars";
import type { Clinic } from "@/lib/clinics";
import { getTestimonials } from "@/lib/clinic-content";
import { getDirectionsUrl } from "@/lib/contact";

interface ClinicReviewsProps {
  clinic: Clinic;
  slug: string;
}

export function ClinicReviews({ clinic, slug }: ClinicReviewsProps) {
  const hasReviews = clinic.reviews > 0;
  const testimonials = getTestimonials(clinic, slug);

  return (
    <section
      id="reviews"
      className="relative scroll-mt-24 overflow-hidden bg-slate-950 py-20 text-white sm:py-24 lg:py-28"
    >
      <div
        aria-hidden="true"
        className="bg-grid-dark pointer-events-none absolute inset-0 opacity-50 [mask-image:radial-gradient(ellipse_at_center,black,transparent_75%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-32 top-0 size-96 rounded-full bg-teal-500/10 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-32 bottom-0 size-96 rounded-full bg-emerald-500/10 blur-3xl"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3.5 py-1.5 text-[10px] font-bold uppercase tracking-[0.18em] text-teal-200">
              <MessageSquareText className="size-3.5" aria-hidden="true" />
              Patient Reviews
            </p>
            <h2 className="mt-4 font-display text-3xl font-bold tracking-tight sm:text-4xl lg:text-[2.6rem] lg:leading-[1.12]">
              Smiles shared by{" "}
              <span className="text-teal-300">our patients</span>
            </h2>
            <p className="mt-4 text-[15px] leading-7 text-slate-400">
              A few words from people who trusted {clinic.name} with their
              smiles in {clinic.city}.
            </p>
          </div>

          <div className="inline-flex shrink-0 items-center gap-2.5 self-start rounded-2xl border border-white/10 bg-white/5 px-4 py-3 lg:self-auto">
            <GoogleIcon className="size-6" />
            <div>
              <p className="text-xs font-bold text-white">Google rating</p>
              <p className="mt-0.5 text-[10px] text-slate-400">
                {hasReviews
                  ? `${clinic.reviews}+ verified reviews`
                  : "New listing · be the first"}
              </p>
            </div>
          </div>
        </div>

        <div className="mt-10 grid gap-4 overflow-hidden rounded-3xl border border-white/10 bg-white/[0.045] p-6 sm:p-8 lg:grid-cols-[auto_1fr_auto] lg:items-center lg:gap-8">
          <div className="flex items-center gap-5">
            <div className="relative">
              <span
                aria-hidden="true"
                className="absolute -inset-2 rounded-2xl bg-teal-400/10 blur-xl"
              />
              <div className="relative flex size-20 flex-col items-center justify-center rounded-2xl border border-white/10 bg-slate-900 text-center shadow-lg">
                <span className="font-display text-3xl font-extrabold leading-none">
                  {clinic.rating.toFixed(1)}
                </span>
                <span className="mt-1 text-[9px] font-semibold uppercase tracking-[0.14em] text-slate-500">
                  out of 5
                </span>
              </div>
            </div>
            <div>
              <div className="flex items-center gap-2">
                <Stars
                  rating={clinic.rating}
                  starClassName="size-5"
                  emptyClassName="text-white/15"
                />
                <span className="text-sm font-bold text-white">
                  {clinic.rating.toFixed(1)}
                </span>
              </div>
              <p className="mt-1.5 text-xs text-slate-400">
                {hasReviews
                  ? `Based on ${clinic.reviews}+ Google reviews`
                  : "Google listing · no reviews yet"}
              </p>
              <div className="mt-2 flex items-center gap-1.5 text-[10px] font-semibold text-emerald-300">
                <BadgeCheck className="size-3.5" aria-hidden="true" />
                {hasReviews ? "Highly rated in " : "Serving "}
                {clinic.city}
              </div>
            </div>
          </div>

          <div className="border-t border-white/10 pt-5 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
            <p className="text-sm leading-7 text-slate-300">
              {hasReviews
                ? `Patients in ${clinic.city} consistently mention the gentle care, clean setup and honest advice at ${clinic.name}. Your comfort is the first thing we plan for.`
                : `Be among the first patients at ${clinic.name}. Every visit starts with a listening ear, a clear explanation and a plan built around you.`}
            </p>
            <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-[10px] font-semibold uppercase tracking-[0.1em] text-slate-500">
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck
                  className="size-3.5 text-teal-400"
                  aria-hidden="true"
                />
                Hygienic setup
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Star
                  className="size-3.5 fill-amber-400 text-amber-400"
                  aria-hidden="true"
                />
                Patient-first care
              </span>
            </div>
          </div>

          <div className="flex flex-col gap-2 sm:flex-row lg:flex-col">
            <a
              href="#book"
              className="inline-flex h-10 items-center justify-center gap-1.5 rounded-xl bg-white px-4 text-xs font-bold text-slate-950 transition-colors hover:bg-teal-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-400 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950"
            >
              Book your visit
              <ArrowRight className="size-3.5" aria-hidden="true" />
            </a>
            {hasReviews ? (
              <a
                href={getDirectionsUrl(clinic)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-10 items-center justify-center gap-1.5 rounded-xl border border-white/15 bg-white/5 px-4 text-xs font-semibold text-slate-200 transition-colors hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-400 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950"
              >
                <GoogleIcon className="size-3.5" />
                View on Google
              </a>
            ) : null}
          </div>
        </div>

        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {testimonials.map((testimonial) => (
            <article
              key={`${testimonial.name}-${testimonial.treatment}`}
              className="group relative flex flex-col rounded-2xl border border-white/10 bg-white/[0.035] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-teal-400/25 hover:bg-white/[0.055]"
            >
              <Quote
                className="size-7 text-teal-400/50"
                strokeWidth={1.5}
                aria-hidden="true"
              />
              <div className="mt-3 flex items-center gap-1 text-amber-400">
                {Array.from({ length: 5 }, (_, index) => (
                  <Star
                    key={index}
                    className="size-3.5"
                    fill="currentColor"
                    strokeWidth={0}
                    aria-hidden="true"
                  />
                ))}
              </div>
              <blockquote className="mt-3 flex-1 text-[13px] leading-6 text-slate-300">
                “{testimonial.quote}”
              </blockquote>
              <div className="mt-5 flex items-center gap-3 border-t border-white/10 pt-4">
                <div className="flex size-9 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-teal-500/80 to-emerald-600/80 text-[11px] font-bold text-white ring-2 ring-white/10">
                  {testimonial.initials}
                </div>
                <div className="min-w-0">
                  <p className="truncate text-xs font-bold text-white">
                    {testimonial.name}
                  </p>
                  <p className="truncate text-[10px] text-slate-500">
                    {testimonial.treatment} · {testimonial.timeAgo}
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>

        <p className="mt-6 text-center text-[10px] font-medium text-slate-600">
          Patient stories are illustrative for this demo. The Google rating and
          review count reflect the clinic&apos;s public listing.
        </p>
      </div>
    </section>
  );
}
