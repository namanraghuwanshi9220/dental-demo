import {
  CalendarCheck,
  Clock,
  MapPin,
  Navigation,
  Phone,
} from "lucide-react";
import type { Clinic } from "@/lib/clinics";
import { CLINIC_HOURS, getDirectionsUrl, getPhoneHref } from "@/lib/contact";

interface ClinicLocationProps {
  clinic: Clinic;
}

export function ClinicLocation({ clinic }: ClinicLocationProps) {
  const directionsUrl = getDirectionsUrl(clinic);

  return (
    <section
      id="location"
      className="relative scroll-mt-24 overflow-hidden bg-white py-20 sm:py-24 lg:py-28"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-32 top-10 size-96 rounded-full bg-teal-50 blur-3xl"
      />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="inline-flex items-center gap-2 rounded-full border border-teal-100 bg-teal-50/70 px-3.5 py-1.5 text-[10px] font-bold uppercase tracking-[0.18em] text-teal-800">
              <MapPin className="size-3.5" aria-hidden="true" />
              Find Us
            </p>
            <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl lg:text-[2.6rem] lg:leading-[1.12]">
              Visit {clinic.name} in{" "}
              <span className="text-teal-600">{clinic.city}</span>
            </h2>
            <p className="mt-4 text-[15px] leading-7 text-slate-600">
              Easy to reach, easy to park and open six days a week. Tap below
              for turn-by-turn directions on Google Maps.
            </p>
          </div>
          <div className="inline-flex shrink-0 items-center gap-2 self-start rounded-full border border-teal-100 bg-teal-50 px-3.5 py-2 text-[11px] font-semibold text-teal-800 lg:self-auto">
            <span className="size-1.5 rounded-full bg-teal-500" />
            {clinic.category} · {clinic.city}
          </div>
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-2">
          <LocationArt clinic={clinic} directionsUrl={directionsUrl} />

          <div className="flex flex-col gap-5">
            <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-7">
              <div className="flex items-center gap-3">
                <div className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-teal-50 text-teal-700">
                  <MapPin className="size-5" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="font-display text-lg font-bold text-slate-900">
                    Clinic address
                  </h3>
                  <p className="text-xs text-slate-500">
                    {clinic.category} in {clinic.city}
                  </p>
                </div>
              </div>

              <address className="mt-4 text-sm not-italic leading-7 text-slate-600">
                {clinic.address}
              </address>

              <div className="mt-5 flex flex-col gap-2.5 sm:flex-row">
                <a
                  href={directionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-teal-600 to-teal-600 px-4 text-sm font-bold text-white shadow-md shadow-teal-600/20 transition-all duration-200 hover:-translate-y-0.5 hover:from-teal-600 hover:to-emerald-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 focus-visible:ring-offset-2 sm:flex-1"
                >
                  <Navigation className="size-4" aria-hidden="true" />
                  Get Directions on Google Maps
                </a>
                <a
                  href={getPhoneHref(clinic)}
                  className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 text-sm font-semibold text-slate-800 transition-colors hover:border-teal-200 hover:bg-teal-50/40 hover:text-teal-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 focus-visible:ring-offset-2 sm:w-auto"
                >
                  <Phone className="size-4 text-teal-600" aria-hidden="true" />
                  Call Clinic
                </a>
              </div>
            </div>

            <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-7">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-teal-50 text-teal-700">
                    <Clock className="size-5" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="font-display text-lg font-bold text-slate-900">
                      Opening hours
                    </h3>
                    <p className="text-xs text-slate-500">
                      Six days a week, by appointment
                    </p>
                  </div>
                </div>
                <span className="rounded-full bg-teal-50 px-2.5 py-1 text-[10px] font-bold text-teal-700 ring-1 ring-inset ring-teal-100">
                  Mon–Sat
                </span>
              </div>

              <table className="mt-5 w-full text-sm">
                <caption className="sr-only">
                  {clinic.name} opening hours
                </caption>
                <tbody className="divide-y divide-slate-100">
                  {CLINIC_HOURS.map((row) => (
                    <tr key={row.days}>
                      <th
                        scope="row"
                        className="py-3.5 text-left font-medium text-slate-600"
                      >
                        {row.days}
                      </th>
                      <td className="py-3.5 text-right font-semibold text-slate-900">
                        {row.time}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>

              <p className="mt-4 flex items-start gap-2 rounded-xl bg-teal-50 px-4 py-3 text-[11px] leading-5 text-teal-800">
                <CalendarCheck
                  className="mt-0.5 size-3.5 shrink-0"
                  aria-hidden="true"
                />
                Appointments are recommended. Message us on WhatsApp to confirm
                your preferred slot.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

interface LocationArtProps {
  clinic: Clinic;
  directionsUrl: string;
}

function LocationArt({ clinic, directionsUrl }: LocationArtProps) {
  return (
    <div className="relative overflow-hidden rounded-3xl border border-slate-200 bg-[#eef5f3] shadow-sm">
      <div className="relative aspect-[4/3] sm:aspect-[16/10] lg:aspect-[4/3]">
        <svg
          className="absolute inset-0 h-full w-full"
          viewBox="0 0 800 600"
          preserveAspectRatio="xMidYMid slice"
          aria-hidden="true"
        >
          <rect width="800" height="600" fill="#eef5f3" />

          <path
            d="M580 0h220v210c-70 12-135 0-190-32-32-19-44-50-60-88Z"
            fill="#dcefe4"
          />
          <path
            d="M0 490c88-34 168-22 236 20 58 36 66 66 52 90H0Z"
            fill="#dcefe4"
          />
          <path d="M660 430h140v170H690c-6-58-16-116-30-170Z" fill="#e5eddf" />

          <g fill="#e0e9e8">
            <rect x="68" y="84" width="92" height="58" rx="8" />
            <rect x="180" y="66" width="66" height="78" rx="8" />
            <rect x="276" y="94" width="86" height="48" rx="8" />
            <rect x="468" y="64" width="74" height="58" rx="8" />
            <rect x="640" y="248" width="86" height="54" rx="8" />
            <rect x="692" y="334" width="68" height="50" rx="8" />
            <rect x="102" y="432" width="74" height="52" rx="8" />
            <rect x="200" y="466" width="84" height="40" rx="8" />
            <rect x="382" y="422" width="70" height="56" rx="8" />
            <rect x="486" y="458" width="90" height="42" rx="8" />
            <rect x="340" y="178" width="68" height="48" rx="8" />
            <rect x="438" y="172" width="54" height="64" rx="8" />
          </g>

          <g fill="none" stroke="#dfe8e6" strokeWidth="14" strokeLinecap="round">
            <path d="M-20 244c126 12 252 4 378-22s286-46 462-34" />
            <path d="M-20 486c144-10 278-2 410 26s266 38 430 22" />
            <path d="M120 8c8 118 4 230-12 338s-12 176 4 254" />
            <path d="M340 8c2 98-6 186-18 274" />
            <path d="M654 8c-4 92 2 178 18 256s16 152 8 246" />
          </g>

          <path
            d="M-40 574C186 448 360 344 520 232S760 70 860 22"
            fill="none"
            stroke="#d7e2df"
            strokeWidth="82"
            strokeLinecap="round"
          />
          <path
            d="M-40 574C186 448 360 344 520 232S760 70 860 22"
            fill="none"
            stroke="#ffffff"
            strokeWidth="68"
            strokeLinecap="round"
          />
          <path
            d="M-40 574C186 448 360 344 520 232S760 70 860 22"
            fill="none"
            stroke="#e6eeec"
            strokeWidth="2"
            strokeDasharray="13 16"
            strokeLinecap="round"
          />

          <path
            d="M-20 402c146-20 270-10 388 20s250 34 452 12"
            fill="none"
            stroke="#ffffff"
            strokeWidth="36"
            strokeLinecap="round"
          />
          <path
            d="M-20 402c146-20 270-10 388 20s250 34 452 12"
            fill="none"
            stroke="#edf3f1"
            strokeWidth="2"
            strokeLinecap="round"
          />

          <path
            d="M620 352c-52 0-84 28-84 64 0 48 84 120 84 120s84-72 84-120c0-36-32-64-84-64Z"
            fill="#0d9488"
            opacity="0.1"
          />
        </svg>

        <div className="absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-xl bg-white/95 px-3 py-2 text-[11px] font-semibold text-slate-700 shadow-sm backdrop-blur">
          <MapPin className="size-3.5 text-teal-600" aria-hidden="true" />
          Clinic location
        </div>

        <div className="absolute right-4 top-4 hidden items-center gap-1.5 rounded-xl bg-white/95 px-3 py-2 text-[11px] font-medium text-slate-600 shadow-sm backdrop-blur sm:inline-flex">
          <span className="size-1.5 rounded-full bg-teal-500" />
          Open Mon–Sat
        </div>

        <div className="absolute left-[58%] top-[44%] -translate-x-1/2 -translate-y-1/2">
          <span className="absolute -inset-6 rounded-full bg-teal-500/10" />
          <span className="animate-pulse-ring absolute -inset-3 rounded-full border border-teal-500/30" />
          <span className="relative flex size-12 items-center justify-center rounded-full bg-teal-600 text-white shadow-lg shadow-teal-900/30 ring-4 ring-white">
            <MapPin className="size-6" aria-hidden="true" />
          </span>
        </div>

        <div className="absolute inset-x-3 bottom-3 rounded-2xl border border-white/60 bg-white/95 p-4 shadow-xl shadow-slate-900/10 backdrop-blur sm:inset-x-4 sm:bottom-4 sm:flex sm:items-center sm:justify-between sm:gap-4">
          <div className="min-w-0">
            <p className="truncate text-sm font-bold text-slate-900">
              {clinic.name}
            </p>
            <p className="mt-0.5 truncate text-[11px] text-slate-500">
              {clinic.address}
            </p>
            <p className="mt-1 text-[10px] text-slate-400">
              Map illustration · open Google Maps for live directions
            </p>
          </div>
          <a
            href={directionsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-3 inline-flex h-10 shrink-0 items-center justify-center gap-1.5 rounded-lg bg-slate-900 px-4 text-xs font-semibold text-white transition-colors hover:bg-slate-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-900 focus-visible:ring-offset-2 sm:mt-0"
          >
            Directions
            <Navigation className="size-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>
    </div>
  );
}
