"use client";

import {
  useEffect,
  useId,
  useRef,
  useState,
  type FormEvent,
} from "react";
import type { LucideIcon } from "lucide-react";
import {
  ArrowRight,
  CalendarDays,
  CheckCircle2,
  ChevronDown,
  Clock,
  Lock,
  Moon,
  Sun,
  Sunset,
} from "lucide-react";
import { WhatsAppIcon } from "@/components/icons/WhatsAppIcon";
import type { Clinic } from "@/lib/clinics";
import {
  BOOKING_TREATMENTS,
  SELECT_TREATMENT_EVENT,
  TIME_SLOTS,
  isBookingTreatment,
  isTreatment,
  type BookingTreatment,
  type TimeSlot,
} from "@/lib/clinic-content";
import {
  getBookingMessage,
  getWhatsAppUrl,
} from "@/lib/contact";

interface FormState {
  name: string;
  phone: string;
  treatment: BookingTreatment | "";
  date: string;
  timeSlot: TimeSlot | "";
}

type FormErrors = Partial<Record<keyof FormState, string>>;

const INITIAL_FORM: FormState = {
  name: "",
  phone: "",
  treatment: "",
  date: "",
  timeSlot: "",
};

const TIME_ICONS: Record<TimeSlot, LucideIcon> = {
  Morning: Sun,
  Afternoon: Sunset,
  Evening: Moon,
};

const INPUT_BASE =
  "h-12 w-full rounded-xl border bg-white px-3.5 text-sm text-slate-900 shadow-sm outline-none transition placeholder:text-slate-400 focus:ring-4";

function fieldClass(hasError: boolean): string {
  return `${INPUT_BASE} ${
    hasError
      ? "border-red-300 focus:border-red-400 focus:ring-red-500/10"
      : "border-slate-200 focus:border-teal-500 focus:ring-teal-500/10"
  }`;
}

function getLocalTodayInputValue(): string {
  const now = new Date();
  const localTime = new Date(now.getTime() - now.getTimezoneOffset() * 60_000);
  return localTime.toISOString().slice(0, 10);
}

function normalizeMobileNumber(value: string): string {
  const digits = value.replace(/\D/g, "");

  if (digits.length === 12 && digits.startsWith("91")) {
    return digits.slice(2);
  }

  if (digits.length === 11 && digits.startsWith("0")) {
    return digits.slice(1);
  }

  return digits;
}

function validateForm(values: FormState): FormErrors {
  const errors: FormErrors = {};

  if (values.name.trim().length < 2) {
    errors.name = "Please enter the patient's name.";
  }

  if (!/^[6-9]\d{9}$/.test(normalizeMobileNumber(values.phone))) {
    errors.phone = "Enter a valid 10-digit Indian mobile number.";
  }

  if (!values.treatment) {
    errors.treatment = "Please select a treatment.";
  }

  if (!values.date) {
    errors.date = "Please choose a preferred date.";
  } else {
    const selectedDate = new Date(`${values.date}T00:00:00`);
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    if (Number.isNaN(selectedDate.getTime())) {
      errors.date = "Please choose a valid date.";
    } else if (selectedDate.getTime() < today.getTime()) {
      errors.date = "Please choose today or a future date.";
    }
  }

  if (!values.timeSlot) {
    errors.timeSlot = "Please choose a time slot.";
  }

  return errors;
}

interface BookingFormProps {
  clinic: Clinic;
}

export function BookingForm({ clinic }: BookingFormProps) {
  const formId = useId();
  const dateInputRef = useRef<HTMLInputElement>(null);
  const [form, setForm] = useState<FormState>(INITIAL_FORM);
  const [errors, setErrors] = useState<FormErrors>({});
  const [openedUrl, setOpenedUrl] = useState<string | null>(null);

  useEffect(() => {
    if (dateInputRef.current) {
      dateInputRef.current.min = getLocalTodayInputValue();
    }
  }, []);

  useEffect(() => {
    function onSelectTreatment(event: Event) {
      const treatment = (event as CustomEvent<string>).detail;

      if (isTreatment(treatment)) {
        setForm((previous) => ({ ...previous, treatment }));
        setErrors((previous) => ({
          ...previous,
          treatment: undefined,
        }));
        setOpenedUrl(null);
      }
    }

    window.addEventListener(SELECT_TREATMENT_EVENT, onSelectTreatment);
    return () =>
      window.removeEventListener(SELECT_TREATMENT_EVENT, onSelectTreatment);
  }, []);

  function updateField<K extends keyof FormState>(
    key: K,
    value: FormState[K],
  ) {
    setForm((previous) => ({ ...previous, [key]: value }));
    setErrors((previous) =>
      previous[key] ? { ...previous, [key]: undefined } : previous,
    );
    setOpenedUrl(null);
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const nextErrors = validateForm(form);

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      setOpenedUrl(null);
      return;
    }

    const selectedSlot = TIME_SLOTS.find(
      (slot) => slot.value === form.timeSlot,
    );

    const message = getBookingMessage(clinic, {
      patientName: form.name.trim(),
      mobileNumber: form.phone.trim(),
      treatment: form.treatment,
      preferredDate: form.date,
      preferredTime: form.timeSlot
        ? `${form.timeSlot} (${selectedSlot?.hint ?? ""})`
        : "",
    });

    const url = getWhatsAppUrl(clinic.phone, message);

    setErrors({});
    setOpenedUrl(url);
    window.open(url, "_blank", "noopener,noreferrer");
  }

  const nameId = `${formId}-name`;
  const nameErrorId = `${nameId}-error`;
  const phoneId = `${formId}-phone`;
  const phoneErrorId = `${phoneId}-error`;
  const treatmentId = `${formId}-treatment`;
  const treatmentErrorId = `${treatmentId}-error`;
  const dateId = `${formId}-date`;
  const dateErrorId = `${dateId}-error`;

  return (
    <div className="rounded-[2rem] border border-white/60 bg-white p-5 shadow-2xl shadow-slate-950/10 sm:p-7 lg:p-8">
      <div className="flex items-start justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="flex size-9 items-center justify-center rounded-xl bg-teal-50 text-teal-700">
              <CalendarDays className="size-[18px]" aria-hidden="true" />
            </span>
            <h3 className="font-display text-xl font-bold text-slate-900">
              Request your appointment
            </h3>
          </div>
          <p className="mt-2 text-sm text-slate-500">
            Fill in a few details — we&apos;ll confirm your slot on WhatsApp.
          </p>
        </div>
        <span className="hidden shrink-0 items-center gap-1.5 rounded-full bg-emerald-50 px-2.5 py-1 text-[10px] font-bold text-emerald-700 sm:inline-flex">
          <span className="size-1.5 rounded-full bg-emerald-500" />
          Quick reply
        </span>
      </div>

      <form className="mt-6" onSubmit={handleSubmit} noValidate>
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label
              htmlFor={nameId}
              className="mb-1.5 block text-[13px] font-semibold text-slate-700"
            >
              Patient Name
            </label>
            <input
              id={nameId}
              name="name"
              type="text"
              autoComplete="name"
              placeholder="e.g. Rahul Sharma"
              value={form.name}
              onChange={(event) => updateField("name", event.target.value)}
              aria-invalid={Boolean(errors.name)}
              aria-describedby={errors.name ? nameErrorId : undefined}
              className={fieldClass(Boolean(errors.name))}
            />
            {errors.name ? (
              <p
                id={nameErrorId}
                className="mt-1.5 text-xs font-medium text-red-600"
              >
                {errors.name}
              </p>
            ) : null}
          </div>

          <div>
            <label
              htmlFor={phoneId}
              className="mb-1.5 block text-[13px] font-semibold text-slate-700"
            >
              Mobile Number
            </label>
            <input
              id={phoneId}
              name="phone"
              type="tel"
              inputMode="tel"
              autoComplete="tel"
              placeholder="e.g. 98765 43210"
              value={form.phone}
              onChange={(event) => updateField("phone", event.target.value)}
              aria-invalid={Boolean(errors.phone)}
              aria-describedby={errors.phone ? phoneErrorId : undefined}
              className={fieldClass(Boolean(errors.phone))}
            />
            {errors.phone ? (
              <p
                id={phoneErrorId}
                className="mt-1.5 text-xs font-medium text-red-600"
              >
                {errors.phone}
              </p>
            ) : null}
          </div>
        </div>

        <div className="mt-4">
          <label
            htmlFor={treatmentId}
            className="mb-1.5 block text-[13px] font-semibold text-slate-700"
          >
            Treatment
          </label>
          <div className="relative">
            <select
              id={treatmentId}
              name="treatment"
              value={form.treatment}
              onChange={(event) => {
                const value = event.target.value;
                updateField(
                  "treatment",
                  isBookingTreatment(value) ? value : "",
                );
              }}
              aria-invalid={Boolean(errors.treatment)}
              aria-describedby={
                errors.treatment ? treatmentErrorId : undefined
              }
              className={`${fieldClass(Boolean(errors.treatment))} cursor-pointer appearance-none pr-10`}
            >
              <option value="">Select a treatment</option>
              {BOOKING_TREATMENTS.map((treatment) => (
                <option key={treatment} value={treatment}>
                  {treatment}
                </option>
              ))}
            </select>
            <ChevronDown
              aria-hidden="true"
              className="pointer-events-none absolute right-3.5 top-1/2 size-4 -translate-y-1/2 text-slate-400"
            />
          </div>
          {errors.treatment ? (
            <p
              id={treatmentErrorId}
              className="mt-1.5 text-xs font-medium text-red-600"
            >
              {errors.treatment}
            </p>
          ) : null}
        </div>

        <div className="mt-4">
          <label
            htmlFor={dateId}
            className="mb-1.5 block text-[13px] font-semibold text-slate-700"
          >
            Preferred Date
          </label>
          <input
            ref={dateInputRef}
            id={dateId}
            name="date"
            type="date"
            value={form.date}
            onChange={(event) => updateField("date", event.target.value)}
            aria-invalid={Boolean(errors.date)}
            aria-describedby={errors.date ? dateErrorId : undefined}
            className={`${fieldClass(Boolean(errors.date))} [color-scheme:light]`}
          />
          {errors.date ? (
            <p
              id={dateErrorId}
              className="mt-1.5 text-xs font-medium text-red-600"
            >
              {errors.date}
            </p>
          ) : null}
        </div>

        <fieldset className="mt-4">
          <legend className="mb-1.5 text-[13px] font-semibold text-slate-700">
            Preferred Time Slot
          </legend>
          <div className="grid grid-cols-3 gap-2">
            {TIME_SLOTS.map((slot) => {
              const Icon = TIME_ICONS[slot.value];
              const selected = form.timeSlot === slot.value;

              return (
                <button
                  key={slot.value}
                  type="button"
                  onClick={() => updateField("timeSlot", slot.value)}
                  aria-pressed={selected}
                  className={`flex flex-col items-center gap-1 rounded-xl border px-2 py-3 text-center transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 focus-visible:ring-offset-2 ${
                    selected
                      ? "border-teal-600 bg-teal-50 text-teal-800 ring-1 ring-teal-600"
                      : "border-slate-200 bg-white text-slate-600 hover:border-teal-300 hover:bg-teal-50/40"
                  }`}
                >
                  <Icon
                    className={`size-4 ${
                      selected ? "text-teal-600" : "text-slate-400"
                    }`}
                    aria-hidden="true"
                  />
                  <span className="text-xs font-bold">{slot.value}</span>
                  <span
                    className={`text-[9px] font-medium ${
                      selected ? "text-teal-700" : "text-slate-400"
                    }`}
                  >
                    {slot.hint}
                  </span>
                </button>
              );
            })}
          </div>
          {errors.timeSlot ? (
            <p className="mt-1.5 text-xs font-medium text-red-600">
              {errors.timeSlot}
            </p>
          ) : null}
        </fieldset>

        <button
          type="submit"
          className="group mt-6 inline-flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-teal-600 to-teal-600 px-5 text-sm font-bold text-white shadow-lg shadow-teal-600/25 transition-all duration-200 hover:-translate-y-0.5 hover:from-teal-600 hover:to-emerald-500 hover:shadow-xl hover:shadow-teal-600/30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 focus-visible:ring-offset-2"
        >
          <WhatsAppIcon className="size-5" />
          Send Booking on WhatsApp
          <ArrowRight
            className="size-4 transition-transform group-hover:translate-x-0.5"
            aria-hidden="true"
          />
        </button>

        <p className="mt-3 flex items-center justify-center gap-1.5 text-center text-[11px] text-slate-500">
          <Lock className="size-3.5 text-slate-400" aria-hidden="true" />
          Your details are only used to confirm this appointment.
        </p>

        {openedUrl ? (
          <div
            role="status"
            aria-live="polite"
            className="mt-4 flex items-start gap-2.5 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-xs leading-5 text-emerald-800"
          >
            <CheckCircle2
              className="mt-0.5 size-4 shrink-0"
              aria-hidden="true"
            />
            <p>
              WhatsApp opened in a new tab with your appointment details. Just
              hit <span className="font-bold">send</span>. If it did not open,{" "}
              <a
                href={openedUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-bold underline decoration-emerald-400 underline-offset-2 hover:text-emerald-900"
              >
                tap here to continue
              </a>
              .
            </p>
          </div>
        ) : null}

        <div className="mt-5 flex items-center justify-center gap-1.5 border-t border-slate-100 pt-4 text-[11px] font-medium text-slate-500">
          <Clock className="size-3.5 text-teal-600" aria-hidden="true" />
          Mon–Sat 10:00 AM – 8:30 PM
        </div>
      </form>
    </div>
  );
}
