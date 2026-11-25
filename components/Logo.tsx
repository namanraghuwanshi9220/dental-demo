import { ToothIcon } from "@/components/icons/ToothIcon";

interface LogoProps {
  title: string;
  subtitle?: string;
  light?: boolean;
}

export function Logo({ title, subtitle, light = false }: LogoProps) {
  return (
    <span className="flex min-w-0 items-center gap-2.5">
      <span
        className={`relative flex size-10 shrink-0 items-center justify-center overflow-hidden rounded-xl ${
          light
            ? "bg-white/10 ring-1 ring-white/15"
            : "bg-gradient-to-br from-teal-500 to-teal-700 shadow-lg shadow-teal-600/25"
        }`}
      >
        <ToothIcon filled className="size-5 text-white" />
        <span className="absolute inset-x-1.5 bottom-1.5 h-px bg-white/25" />
      </span>
      <span className="flex min-w-0 flex-col">
        <span
          className={`truncate font-display text-[15px] font-extrabold leading-tight tracking-tight sm:text-[16px] ${
            light ? "text-white" : "text-slate-900"
          }`}
        >
          {title}
        </span>
        {subtitle ? (
          <span
            className={`mt-0.5 truncate text-[9px] font-semibold uppercase leading-none tracking-[0.15em] ${
              light ? "text-slate-400" : "text-slate-500"
            }`}
          >
            {subtitle}
          </span>
        ) : null}
      </span>
    </span>
  );
}
