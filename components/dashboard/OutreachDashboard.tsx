"use client";

import Link from "next/link";
import {
  useMemo,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
import type { LucideIcon } from "lucide-react";
import {
  Building2,
  Check,
  CircleDot,
  Copy,
  Download,
  ExternalLink,
  Flame,
  Globe,
  Layers,
  LogOut,
  MapPin,
  Phone,
  Search,
  SearchX,
  ShieldCheck,
  Sparkles,
  Star,
  TableProperties,
} from "lucide-react";
import { Logo } from "@/components/Logo";
import { WhatsAppIcon } from "@/components/icons/WhatsAppIcon";
import { logoutAction } from "@/lib/auth-actions";
import type { ClinicRecord, Priority } from "@/lib/clinics";
import { PRIORITIES, sortClinicsForOutreach } from "@/lib/clinics";
import {
  buildCopiedUrlList,
  buildCsv,
  buildWhatsAppOutreachLink,
  getLiveUrl,
} from "@/lib/outreach";

type PriorityFilter = Priority | "All";

interface ToastMessage {
  message: string;
  tone: "success" | "error";
}

interface OutreachDashboardProps {
  clinics: ClinicRecord[];
}

const FILTERS: readonly PriorityFilter[] = ["All", ...PRIORITIES];

const PRIORITY_STYLES: Record<Priority, string> = {
  High: "border-emerald-400/25 bg-emerald-400/10 text-emerald-300",
  Medium: "border-amber-400/25 bg-amber-400/10 text-amber-300",
  Low: "border-slate-400/25 bg-slate-400/10 text-slate-300",
};

const STAT_STYLES: Record<Priority, string> = {
  High: "text-emerald-300",
  Medium: "text-amber-300",
  Low: "text-slate-300",
};

const FILTER_ACTIVE_STYLES: Record<PriorityFilter, string> = {
  All: "border-white/15 bg-white text-slate-950 shadow-lg shadow-black/20",
  High: "border-emerald-400/25 bg-emerald-400/15 text-emerald-200",
  Medium: "border-amber-400/25 bg-amber-400/15 text-amber-200",
  Low: "border-slate-400/25 bg-slate-400/15 text-slate-200",
};

function subscribeToOrigin(): () => void {
  return () => {};
}

function getOriginSnapshot(): string {
  return window.location.origin;
}

function getServerOriginSnapshot(): string {
  return "";
}

async function copyText(text: string): Promise<boolean> {
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    // Fall through to the legacy copy path.
  }

  try {
    const textarea = document.createElement("textarea");
    textarea.value = text;
    textarea.setAttribute("readonly", "");
    textarea.style.position = "fixed";
    textarea.style.opacity = "0";
    document.body.appendChild(textarea);
    textarea.select();
    const copied = document.execCommand("copy");
    document.body.removeChild(textarea);
    return copied;
  } catch {
    return false;
  }
}

export function OutreachDashboard({ clinics }: OutreachDashboardProps) {
  const origin = useSyncExternalStore(
    subscribeToOrigin,
    getOriginSnapshot,
    getServerOriginSnapshot,
  );
  const [query, setQuery] = useState("");
  const [priority, setPriority] = useState<PriorityFilter>("All");
  const [copiedSlug, setCopiedSlug] = useState<string | null>(null);
  const [toast, setToast] = useState<ToastMessage | null>(null);
  const toastTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const copiedTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const counts = useMemo(() => {
    const result: Record<Priority, number> = {
      High: 0,
      Medium: 0,
      Low: 0,
    };

    for (const clinic of clinics) {
      result[clinic.priority] += 1;
    }

    return result;
  }, [clinics]);

  const filteredClinics = useMemo(() => {
    const search = query.trim().toLowerCase();

    const matches = clinics.filter((clinic) => {
      const matchesPriority =
        priority === "All" || clinic.priority === priority;
      const matchesSearch =
        search.length === 0 ||
        clinic.name.toLowerCase().includes(search) ||
        clinic.address.toLowerCase().includes(search) ||
        clinic.city.toLowerCase().includes(search);

      return matchesPriority && matchesSearch;
    });

    return sortClinicsForOutreach(matches);
  }, [clinics, priority, query]);

  function notify(message: string, tone: ToastMessage["tone"] = "success") {
    setToast({ message, tone });

    if (toastTimer.current !== null) {
      clearTimeout(toastTimer.current);
    }

    toastTimer.current = setTimeout(() => {
      setToast(null);
      toastTimer.current = null;
    }, 3000);
  }

  function markCopied(slug: string) {
    setCopiedSlug(slug);

    if (copiedTimer.current !== null) {
      clearTimeout(copiedTimer.current);
    }

    copiedTimer.current = setTimeout(() => {
      setCopiedSlug(null);
      copiedTimer.current = null;
    }, 2200);
  }

  function getCurrentOrigin(): string {
    return origin || window.location.origin;
  }

  async function handleCopyAll() {
    if (filteredClinics.length === 0) {
      notify("No clinics match the current filters.", "error");
      return;
    }

    const text = buildCopiedUrlList(filteredClinics, getCurrentOrigin());
    const copied = await copyText(text);

    notify(
      copied
        ? `Copied ${filteredClinics.length} live clinic URLs.`
        : "Could not access the clipboard. Please try again.",
      copied ? "success" : "error",
    );
  }

  async function handleCopyOne(clinic: ClinicRecord) {
    const liveUrl = getLiveUrl(getCurrentOrigin(), clinic.slug);
    const copied = await copyText(liveUrl);

    if (copied) {
      markCopied(clinic.slug);
      notify("Live clinic URL copied.");
      return;
    }

    notify("Could not copy the URL. Please try again.", "error");
  }

  function handleExportCsv() {
    if (filteredClinics.length === 0) {
      notify("No clinics match the current filters.", "error");
      return;
    }

    const csv = buildCsv(filteredClinics, getCurrentOrigin());
    const fileDate = new Date().toISOString().slice(0, 10);
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const objectUrl = URL.createObjectURL(blob);
    const anchor = document.createElement("a");

    anchor.href = objectUrl;
    anchor.download = `clinic-demo-endpoints-${fileDate}.csv`;
    document.body.appendChild(anchor);
    anchor.click();
    anchor.remove();
    URL.revokeObjectURL(objectUrl);

    notify(`Exported ${filteredClinics.length} clinic endpoints to CSV.`);
  }

  const activeFilterStyle = "h-11 w-full justify-center px-4 sm:h-9 sm:w-auto";

  return (
    <div className="relative min-h-screen overflow-hidden bg-[#060b16] text-slate-100">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[780px] bg-[radial-gradient(ellipse_at_top_left,rgba(13,148,136,0.2),transparent_55%),radial-gradient(ellipse_at_top_right,rgba(5,150,105,0.14),transparent_50%)]"
      />
      <div
        aria-hidden="true"
        className="bg-grid-dark pointer-events-none absolute inset-x-0 top-0 h-[660px] opacity-60 [mask-image:linear-gradient(to_bottom,black,transparent)]"
      />

      <div className="relative mx-auto max-w-[1440px] px-4 pb-16 pt-6 sm:px-6 sm:pt-8 lg:px-8">
        <header className="flex flex-col gap-6 border-b border-white/10 pb-8">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <Link
              href="/"
              className="rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[#060b16]"
            >
              <Logo
                light
                title="DentaDemo"
                subtitle="Clinic demo network"
              />
            </Link>

            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.14em] text-slate-400">
                <span className="relative flex size-1.5">
                  <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-400 opacity-70" />
                  <span className="relative inline-flex size-1.5 rounded-full bg-emerald-400" />
                </span>
                {clinics.length} pages live
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-teal-400/20 bg-teal-400/10 px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.14em] text-teal-200">
                <ShieldCheck className="size-3.5" aria-hidden="true" />
                Internal
              </span>
              <form action={logoutAction}>
                <button
                  type="submit"
                  className="inline-flex h-10 items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-3.5 text-[10px] font-bold uppercase tracking-[0.14em] text-slate-300 transition-colors hover:border-red-400/30 hover:bg-red-400/10 hover:text-red-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[#060b16]"
                >
                  <LogOut className="size-3.5" aria-hidden="true" />
                  Logout
                </button>
              </form>
            </div>
          </div>

          <div className="grid gap-6 lg:grid-cols-[1fr_auto] lg:items-end">
            <div>
              <p className="inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.22em] text-teal-300">
                <Sparkles className="size-3.5" aria-hidden="true" />
                Outreach command centre
              </p>
              <h1 className="mt-3 max-w-3xl font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-[2.9rem] lg:leading-[1.08]">
                Every clinic demo,{" "}
                <span className="text-teal-300">one link away.</span>
              </h1>
              <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-400">
                Search, preview and share all {clinics.length} live landing
                pages. URLs and WhatsApp messages are generated from the current
                live domain automatically.
              </p>
              <div className="mt-4 inline-flex max-w-full items-center gap-2 rounded-lg border border-white/10 bg-white/[0.04] px-3 py-2 text-[11px] text-slate-400">
                <Globe
                  className="size-3.5 shrink-0 text-teal-400"
                  aria-hidden="true"
                />
                <span className="truncate">
                  Live domain:{" "}
                  <span className="font-mono text-slate-200">
                    {origin || "detecting after page load…"}
                  </span>
                </span>
              </div>
            </div>

            <div className="flex flex-col gap-2.5 sm:flex-row lg:flex-col xl:flex-row">
              <button
                type="button"
                onClick={handleCopyAll}
                disabled={filteredClinics.length === 0}
                className="inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-teal-400 px-4 text-sm font-bold text-slate-950 shadow-lg shadow-teal-500/20 transition-all duration-200 hover:-translate-y-0.5 hover:bg-teal-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-300 focus-visible:ring-offset-2 focus-visible:ring-offset-[#060b16] disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:translate-y-0"
              >
                <Copy className="size-4" aria-hidden="true" />
                Copy All Live URLs
              </button>
              <button
                type="button"
                onClick={handleExportCsv}
                disabled={filteredClinics.length === 0}
                className="inline-flex h-11 items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/5 px-4 text-sm font-bold text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[#060b16] disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:translate-y-0"
              >
                <Download className="size-4" aria-hidden="true" />
                Export Endpoints CSV
              </button>
            </div>
          </div>
        </header>

        <main className="pt-8">
          <section aria-label="Clinic summary statistics">
            <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
              <StatCard
                label="Total Clinics"
                value={clinics.length}
                description="Statically generated demos"
                icon={Building2}
                iconClassName="border-teal-400/20 bg-teal-400/10 text-teal-300"
              />
              <StatCard
                label="High Priority"
                value={counts.High}
                description="Ready for first outreach"
                icon={Flame}
                iconClassName="border-emerald-400/20 bg-emerald-400/10 text-emerald-300"
                valueClassName={STAT_STYLES.High}
              />
              <StatCard
                label="Medium Priority"
                value={counts.Medium}
                description="Warm follow-up pipeline"
                icon={CircleDot}
                iconClassName="border-amber-400/20 bg-amber-400/10 text-amber-300"
                valueClassName={STAT_STYLES.Medium}
              />
              <StatCard
                label="Low Priority"
                value={counts.Low}
                description="Nurture over time"
                icon={Layers}
                iconClassName="border-slate-400/20 bg-slate-400/10 text-slate-300"
                valueClassName={STAT_STYLES.Low}
              />
            </div>
          </section>

          <section
            aria-label="Filter clinics"
            className="mt-6 rounded-2xl border border-white/10 bg-white/[0.035] p-4 shadow-2xl shadow-black/10 sm:p-5"
          >
            <div className="flex flex-col gap-4 xl:flex-row xl:items-center xl:justify-between">
              <div className="relative w-full xl:max-w-md">
                <Search
                  className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-slate-500"
                  aria-hidden="true"
                />
                <label htmlFor="clinic-search" className="sr-only">
                  Search clinics by name or address
                </label>
                <input
                  id="clinic-search"
                  type="search"
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                  placeholder="Search by clinic name or address…"
                  className="h-11 w-full rounded-xl border border-white/10 bg-slate-950/50 pl-10 pr-4 text-sm text-white outline-none transition placeholder:text-slate-500 focus:border-teal-400/50 focus:ring-4 focus:ring-teal-400/10"
                />
              </div>

              <div className="grid grid-cols-2 items-center gap-2 sm:flex sm:flex-wrap">
                <span className="mr-1 hidden items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.16em] text-slate-500 sm:inline-flex">
                  <TableProperties className="size-3.5" aria-hidden="true" />
                  Priority
                </span>
                {FILTERS.map((filter) => {
                  const active = priority === filter;
                  const filterCount =
                    filter === "All" ? clinics.length : counts[filter];

                  return (
                    <button
                      key={filter}
                      type="button"
                      onClick={() => setPriority(filter)}
                      aria-pressed={active}
                      className={`inline-flex items-center gap-2 rounded-lg border text-xs font-bold transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[#060b16] ${activeFilterStyle} ${
                        active
                          ? FILTER_ACTIVE_STYLES[filter]
                          : "border-white/10 bg-white/5 text-slate-400 hover:border-white/20 hover:bg-white/10 hover:text-white"
                      }`}
                    >
                      {filter}
                      <span
                        className={`rounded px-1.5 py-0.5 text-[9px] font-extrabold tabular-nums ${
                          active ? "bg-black/10" : "bg-white/10 text-slate-400"
                        }`}
                      >
                        {filterCount}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-white/10 pt-3 text-[11px] text-slate-500">
              <p>
                Showing{" "}
                <span className="font-bold text-slate-300">
                  {filteredClinics.length}
                </span>{" "}
                of {clinics.length} clinics
                {priority !== "All" ? ` · ${priority} priority` : ""}
                {query.trim() ? ` · matching “${query.trim()}”` : ""}
              </p>
              <p className="inline-flex items-center gap-1.5">
                <ShieldCheck
                  className="size-3.5 text-teal-500"
                  aria-hidden="true"
                />
                No database or environment variables
              </p>
            </div>
          </section>

          {filteredClinics.length === 0 ? (
            <div className="mt-6 flex flex-col items-center justify-center rounded-2xl border border-white/10 bg-white/[0.035] px-6 py-16 text-center">
              <div className="flex size-12 items-center justify-center rounded-2xl border border-white/10 bg-white/5 text-slate-400">
                <SearchX className="size-6" aria-hidden="true" />
              </div>
              <h2 className="mt-4 font-display text-lg font-bold text-white">
                No clinics found
              </h2>
              <p className="mt-1 max-w-sm text-sm text-slate-400">
                Try a different clinic name, address or priority filter.
              </p>
              <button
                type="button"
                onClick={() => {
                  setQuery("");
                  setPriority("All");
                }}
                className="mt-5 inline-flex h-10 items-center justify-center gap-2 rounded-xl bg-white/10 px-4 text-xs font-bold text-white transition-colors hover:bg-white/15 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-400"
              >
                Clear all filters
              </button>
            </div>
          ) : (
            <>
              <div className="mt-6 hidden overflow-x-auto rounded-2xl border border-white/10 bg-white/[0.035] shadow-2xl shadow-black/10 lg:block">
                <table
                  className="w-full min-w-[1040px] border-collapse text-left"
                  aria-label="Clinic demo endpoints"
                >
                  <thead>
                    <tr className="border-b border-white/10 text-[10px] font-bold uppercase tracking-[0.14em] text-slate-500">
                      <th scope="col" className="px-5 py-4">
                        Clinic
                      </th>
                      <th scope="col" className="px-4 py-4">
                        Rating
                      </th>
                      <th scope="col" className="px-4 py-4">
                        Priority
                      </th>
                      <th scope="col" className="px-4 py-4">
                        Live Endpoint
                      </th>
                      <th scope="col" className="px-5 py-4 text-right">
                        Actions
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/[0.06]">
                    {filteredClinics.map((clinic) => (
                      <tr
                        key={clinic.slug}
                        className="group transition-colors hover:bg-white/[0.025]"
                      >
                        <td className="px-5 py-4">
                          <div className="max-w-[290px]">
                            <p
                              className="truncate text-sm font-bold text-white"
                              title={clinic.name}
                            >
                              {clinic.name}
                            </p>
                            <p className="mt-1 flex items-center gap-1.5 text-[10px] text-slate-500">
                              <MapPin
                                className="size-3 shrink-0"
                                aria-hidden="true"
                              />
                              <span className="truncate">
                                {clinic.city} · {clinic.category}
                              </span>
                            </p>
                            <p className="mt-1 flex items-center gap-1.5 text-[10px] text-slate-500">
                              <Phone
                                className="size-3 shrink-0"
                                aria-hidden="true"
                              />
                              {clinic.displayPhone}
                            </p>
                          </div>
                        </td>
                        <td className="px-4 py-4">
                          <div className="flex items-center gap-1.5">
                            <Star
                              className="size-3.5 fill-amber-400 text-amber-400"
                              aria-hidden="true"
                            />
                            <span className="text-xs font-bold text-white">
                              {clinic.rating.toFixed(1)}
                            </span>
                          </div>
                          <p className="mt-1 text-[10px] text-slate-500">
                            {clinic.reviews > 0
                              ? `${clinic.reviews} reviews`
                              : "No reviews yet"}
                          </p>
                        </td>
                        <td className="px-4 py-4">
                          <PriorityBadge priority={clinic.priority} />
                        </td>
                        <td className="px-4 py-4">
                          <div className="flex items-center gap-2">
                            <span
                              className="block max-w-[250px] truncate font-mono text-[11px] text-slate-400"
                              title={getLiveUrl(origin, clinic.slug)}
                            >
                              {getLiveUrl(origin, clinic.slug)}
                            </span>
                            <CopyButton
                              clinic={clinic}
                              copied={copiedSlug === clinic.slug}
                              onCopy={handleCopyOne}
                            />
                          </div>
                        </td>
                        <td className="px-5 py-4">
                          <EndpointActions clinic={clinic} origin={origin} />
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="mt-6 space-y-3 lg:hidden">
                {filteredClinics.map((clinic) => (
                  <article
                    key={clinic.slug}
                    className="rounded-2xl border border-white/10 bg-white/[0.035] p-4 shadow-lg shadow-black/10"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="min-w-0">
                        <h2 className="text-sm font-bold text-white">
                          {clinic.name}
                        </h2>
                        <p className="mt-1 text-[11px] text-slate-500">
                          {clinic.category} · {clinic.city}
                        </p>
                      </div>
                      <PriorityBadge priority={clinic.priority} />
                    </div>

                    <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-[11px] text-slate-400">
                      <span className="inline-flex items-center gap-1">
                        <Star
                          className="size-3.5 fill-amber-400 text-amber-400"
                          aria-hidden="true"
                        />
                        {clinic.rating.toFixed(1)} ·{" "}
                        {clinic.reviews > 0
                          ? `${clinic.reviews} reviews`
                          : "No reviews yet"}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <Phone className="size-3" aria-hidden="true" />
                        {clinic.displayPhone}
                      </span>
                    </div>

                    <div className="mt-3 flex items-center gap-2 rounded-xl border border-white/10 bg-slate-950/40 px-3 py-2">
                      <span
                        className="min-w-0 flex-1 truncate font-mono text-[10px] text-slate-400"
                        title={getLiveUrl(origin, clinic.slug)}
                      >
                        {getLiveUrl(origin, clinic.slug)}
                      </span>
                      <CopyButton
                        clinic={clinic}
                        copied={copiedSlug === clinic.slug}
                        onCopy={handleCopyOne}
                      />
                    </div>

                    <div className="mt-3">
                      <EndpointActions clinic={clinic} origin={origin} fullWidth />
                    </div>
                  </article>
                ))}
              </div>
            </>
          )}

          <footer className="mt-10 flex flex-col gap-3 border-t border-white/10 pt-6 text-[11px] leading-5 text-slate-500 sm:flex-row sm:items-center sm:justify-between">
            <p className="max-w-2xl">
              Demo content is illustrative. Replace patient stories with verified
              Google reviews before a public launch. Data source:{" "}
              <span className="font-mono text-slate-400">
                data/clinics.json
              </span>
              .
            </p>
            <p className="flex items-center gap-1.5 text-slate-500">
              <Sparkles className="size-3.5 text-teal-500" aria-hidden="true" />
              Built with Next.js · Deploy-ready for Vercel
            </p>
          </footer>
        </main>
      </div>

      {toast ? (
        <div
          role="status"
          aria-live="polite"
          className={`fixed bottom-5 left-1/2 z-[60] flex -translate-x-1/2 items-center gap-2.5 rounded-xl border px-4 py-3 text-xs font-semibold shadow-2xl backdrop-blur-md ${
            toast.tone === "success"
              ? "border-emerald-400/25 bg-emerald-950/90 text-emerald-200"
              : "border-red-400/25 bg-red-950/90 text-red-200"
          }`}
        >
          {toast.tone === "success" ? (
            <Check className="size-4 shrink-0" aria-hidden="true" />
          ) : (
            <SearchX className="size-4 shrink-0" aria-hidden="true" />
          )}
          {toast.message}
        </div>
      ) : null}
    </div>
  );
}

interface StatCardProps {
  label: string;
  value: number;
  description: string;
  icon: LucideIcon;
  iconClassName: string;
  valueClassName?: string;
}

function StatCard({
  label,
  value,
  description,
  icon: Icon,
  iconClassName,
  valueClassName = "text-white",
}: StatCardProps) {
  return (
    <div className="group rounded-2xl border border-white/10 bg-white/[0.035] p-4 shadow-lg shadow-black/10 transition-colors hover:border-white/20 hover:bg-white/[0.05] sm:p-5">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-slate-500">
            {label}
          </p>
          <p
            className={`mt-2 font-display text-3xl font-extrabold tabular-nums ${valueClassName}`}
          >
            {value}
          </p>
        </div>
        <div
          className={`flex size-10 shrink-0 items-center justify-center rounded-xl border ${iconClassName}`}
        >
          <Icon className="size-5" aria-hidden="true" />
        </div>
      </div>
      <p className="mt-3 text-[10px] text-slate-500">{description}</p>
    </div>
  );
}

function PriorityBadge({ priority }: { priority: Priority }) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[10px] font-bold ${PRIORITY_STYLES[priority]}`}
    >
      <span className="size-1.5 rounded-full bg-current" aria-hidden="true" />
      {priority}
    </span>
  );
}

interface CopyButtonProps {
  clinic: ClinicRecord;
  copied: boolean;
  onCopy: (clinic: ClinicRecord) => void;
}

function CopyButton({ clinic, copied, onCopy }: CopyButtonProps) {
  return (
    <button
      type="button"
      onClick={() => onCopy(clinic)}
      aria-label={
        copied
          ? `Live URL copied for ${clinic.name}`
          : `Copy live URL for ${clinic.name}`
      }
      className={`inline-flex h-10 shrink-0 items-center gap-1.5 rounded-lg border px-3 text-[11px] font-bold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-400 lg:h-8 lg:px-2.5 lg:text-[10px] ${
        copied
          ? "border-emerald-400/30 bg-emerald-400/10 text-emerald-300"
          : "border-white/10 bg-white/5 text-slate-300 hover:border-teal-400/30 hover:bg-teal-400/10 hover:text-teal-200"
      }`}
    >
      {copied ? (
        <Check className="size-3" aria-hidden="true" />
      ) : (
        <Copy className="size-3" aria-hidden="true" />
      )}
      {copied ? "Copied" : "Copy"}
    </button>
  );
}

interface EndpointActionsProps {
  clinic: ClinicRecord;
  origin: string;
  fullWidth?: boolean;
}

function EndpointActions({
  clinic,
  origin,
  fullWidth = false,
}: EndpointActionsProps) {
  return (
    <div
      className={`flex flex-wrap items-center gap-2 ${
        fullWidth ? "" : "justify-end"
      }`}
    >
      <Link
        href={`/${clinic.slug}`}
        target="_blank"
        rel="noopener noreferrer"
        prefetch={false}
        className={`inline-flex items-center justify-center gap-1.5 rounded-lg border border-white/10 bg-white/5 px-3 text-[10px] font-bold text-slate-300 transition-colors hover:border-white/20 hover:bg-white/10 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-400 ${
          fullWidth ? "h-11 flex-1 text-[11px]" : "h-8"
        }`}
      >
        Preview
        <ExternalLink className="size-3" aria-hidden="true" />
      </Link>
      <a
        href={buildWhatsAppOutreachLink(clinic, origin)}
        target="_blank"
        rel="noopener noreferrer"
        className={`inline-flex items-center justify-center gap-1.5 rounded-lg border border-emerald-400/20 bg-emerald-400/10 px-3 text-[10px] font-bold text-emerald-300 transition-colors hover:border-emerald-400/30 hover:bg-emerald-400/15 hover:text-emerald-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400 ${
          fullWidth ? "h-11 flex-1 text-[11px]" : "h-8"
        }`}
      >
        Send WhatsApp
        <WhatsAppIcon className="size-3" aria-hidden="true" />
      </a>
    </div>
  );
}
