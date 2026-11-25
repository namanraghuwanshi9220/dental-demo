"use client";

import { useEffect, useState } from "react";
import {
  CalendarDays,
  ChevronRight,
  Menu,
  Phone,
  X,
} from "lucide-react";
import { Logo } from "@/components/Logo";

const NAV_LINKS = [
  { label: "Services", href: "#services" },
  { label: "Why Us", href: "#why-us" },
  { label: "Reviews", href: "#reviews" },
  { label: "Location", href: "#location" },
] as const;

interface ClinicNavbarProps {
  clinicName: string;
  category: string;
  displayPhone: string;
  phoneHref: string;
}

export function ClinicNavbar({
  clinicName,
  category,
  displayPhone,
  phoneHref,
}: ClinicNavbarProps) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  return (
    <header
      className={`sticky top-0 z-50 border-b backdrop-blur-xl transition-all duration-300 ${
        scrolled
          ? "border-slate-200/80 bg-white/85 shadow-[0_8px_30px_rgba(15,23,42,0.06)]"
          : "border-white/60 bg-white/70"
      }`}
    >
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-teal-500/40 to-transparent"
      />
      <nav
        aria-label="Clinic navigation"
        className="mx-auto flex h-[68px] max-w-7xl items-center justify-between gap-3 px-3 sm:px-6 lg:h-20 lg:px-8"
      >
        <a
          href="#top"
          aria-label={`${clinicName} — back to top`}
          className="min-w-0 max-w-[46%] rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 focus-visible:ring-offset-2 sm:max-w-[280px] lg:max-w-[360px]"
        >
          <Logo title={clinicName} subtitle={category} />
        </a>

        <div className="hidden items-center gap-1 lg:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="rounded-lg px-3.5 py-2 text-sm font-semibold text-slate-600 transition-colors hover:bg-teal-50/70 hover:text-teal-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 focus-visible:ring-offset-2"
            >
              {link.label}
            </a>
          ))}
        </div>

        <div className="flex shrink-0 items-center gap-2">
          <a
            href={phoneHref}
            className="hidden items-center gap-2 rounded-lg px-3 py-2 text-sm font-semibold text-slate-700 transition-colors hover:text-teal-700 xl:inline-flex"
          >
            <Phone className="size-4 text-teal-600" aria-hidden="true" />
            {displayPhone}
          </a>

          <a
            href="#book"
            className="inline-flex h-10 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-teal-600 to-teal-600 px-3 text-sm font-bold text-white shadow-lg shadow-teal-600/20 transition-all duration-200 hover:-translate-y-0.5 hover:from-teal-600 hover:to-emerald-500 hover:shadow-xl hover:shadow-teal-600/25 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 focus-visible:ring-offset-2 sm:px-4"
          >
            <CalendarDays className="size-4" aria-hidden="true" />
            <span className="hidden sm:inline">Book Appointment</span>
            <span className="sm:hidden">Book</span>
          </a>

          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
            aria-controls="clinic-mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            className="inline-flex size-10 items-center justify-center rounded-xl border border-slate-200 bg-white/80 text-slate-700 transition-colors hover:border-teal-200 hover:bg-teal-50 hover:text-teal-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 focus-visible:ring-offset-2 lg:hidden"
          >
            {open ? (
              <X className="size-5" aria-hidden="true" />
            ) : (
              <Menu className="size-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </nav>

      {open ? (
        <div
          id="clinic-mobile-menu"
          className="absolute inset-x-0 top-full border-t border-slate-100 bg-white/95 shadow-2xl shadow-slate-900/10 backdrop-blur-xl lg:hidden"
        >
          <div className="mx-auto max-w-7xl px-4 pb-5 pt-2 sm:px-6">
            <div className="flex flex-col">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="flex items-center justify-between border-b border-slate-100 py-3.5 text-sm font-semibold text-slate-700 transition-colors hover:text-teal-700"
                >
                  {link.label}
                  <ChevronRight
                    className="size-4 text-slate-400"
                    aria-hidden="true"
                  />
                </a>
              ))}
            </div>

            <div className="mt-4 grid grid-cols-2 gap-2.5">
              <a
                href={phoneHref}
                onClick={() => setOpen(false)}
                className="inline-flex h-11 items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white text-sm font-semibold text-slate-800 transition-colors hover:border-teal-200 hover:bg-teal-50"
              >
                <Phone className="size-4 text-teal-600" aria-hidden="true" />
                Call Clinic
              </a>
              <a
                href="#book"
                onClick={() => setOpen(false)}
                className="inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-teal-600 to-emerald-500 text-sm font-bold text-white shadow-md shadow-teal-600/20"
              >
                <CalendarDays className="size-4" aria-hidden="true" />
                Book Now
              </a>
            </div>

            <p className="mt-4 text-center text-[11px] font-medium text-slate-500">
              Open Mon–Sat · 10:00 AM – 8:30 PM
            </p>
          </div>
        </div>
      ) : null}
    </header>
  );
}
