import { Phone } from "lucide-react";
import { WhatsAppIcon } from "@/components/icons/WhatsAppIcon";
import type { Clinic } from "@/lib/clinics";
import { getPhoneHref } from "@/lib/contact";

interface MobileActionBarProps {
  clinic: Clinic;
}

export function MobileActionBar({ clinic }: MobileActionBarProps) {
  return (
    <nav
      aria-label="Quick contact actions"
      className="fixed inset-x-0 bottom-0 z-50 border-t border-slate-200 bg-white/95 px-3 pb-[calc(0.65rem+env(safe-area-inset-bottom))] pt-2.5 shadow-[0_-8px_30px_rgba(15,23,42,0.08)] backdrop-blur-lg md:hidden"
    >
      <div className="mx-auto grid max-w-md grid-cols-2 gap-2.5">
        <a
          href={getPhoneHref(clinic)}
          className="inline-flex h-12 items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white text-sm font-bold text-slate-900 shadow-sm transition-colors hover:border-teal-200 hover:bg-teal-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 focus-visible:ring-offset-2"
        >
          <Phone className="size-4 text-teal-600" aria-hidden="true" />
          Call Now
        </a>
        <a
          href="#book"
          className="inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-teal-600 to-emerald-500 text-sm font-bold text-white shadow-lg shadow-teal-600/20 transition-colors hover:from-teal-600 hover:to-emerald-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 focus-visible:ring-offset-2"
        >
          <WhatsAppIcon className="size-4" />
          Book on WhatsApp
        </a>
      </div>
    </nav>
  );
}
