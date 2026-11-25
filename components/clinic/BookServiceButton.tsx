"use client";

import { ArrowRight } from "lucide-react";
import {
  SELECT_TREATMENT_EVENT,
  type Treatment,
} from "@/lib/clinic-content";

interface BookServiceButtonProps {
  treatment: Treatment;
}

export function BookServiceButton({ treatment }: BookServiceButtonProps) {
  function handleClick() {
    window.dispatchEvent(
      new CustomEvent<Treatment>(SELECT_TREATMENT_EVENT, {
        detail: treatment,
      }),
    );

    document.getElementById("book")?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  }

  return (
    <button
      type="button"
      onClick={handleClick}
      className="group/button mt-6 inline-flex h-11 w-full items-center justify-center gap-1.5 rounded-xl border border-teal-200 bg-teal-50/70 px-4 text-[13px] font-bold text-teal-800 transition-colors hover:border-teal-300 hover:bg-teal-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 focus-visible:ring-offset-2"
    >
      Book This Service
      <ArrowRight
        className="size-4 transition-transform duration-200 group-hover/button:translate-x-1"
        aria-hidden="true"
      />
    </button>
  );
}
