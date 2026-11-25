import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { LockKeyhole, ShieldCheck } from "lucide-react";
import { LoginForm } from "@/components/auth/LoginForm";
import { Logo } from "@/components/Logo";
import { isAuthenticated } from "@/lib/auth";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: { absolute: "Dashboard Login | DentaDemo" },
  description: "Private sign-in for the DentaDemo outreach dashboard.",
  robots: {
    index: false,
    follow: false,
  },
};

export default async function LoginPage() {
  if (await isAuthenticated()) {
    redirect("/");
  }

  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#060b16] px-4 py-10 text-slate-100">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,rgba(13,148,136,0.22),transparent_55%),radial-gradient(ellipse_at_bottom_right,rgba(5,150,105,0.14),transparent_50%)]"
      />
      <div
        aria-hidden="true"
        className="bg-grid-dark pointer-events-none absolute inset-0 opacity-60 [mask-image:radial-gradient(ellipse_at_center,black,transparent_75%)]"
      />

      <div className="relative w-full max-w-md">
        <div className="flex justify-center">
          <Logo light title="DentaDemo" subtitle="Clinic demo network" />
        </div>

        <section className="mt-8 rounded-[2rem] border border-white/10 bg-white/[0.04] p-6 shadow-2xl shadow-black/40 backdrop-blur-xl sm:p-8">
          <div className="flex items-center justify-between gap-3">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-teal-400/20 bg-teal-400/10 px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.16em] text-teal-200">
              <LockKeyhole className="size-3.5" aria-hidden="true" />
              Private access
            </span>
            <span className="inline-flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-slate-500">
              <ShieldCheck
                className="size-3.5 text-emerald-400"
                aria-hidden="true"
              />
              Secured
            </span>
          </div>

          <h1 className="mt-6 font-display text-3xl font-extrabold tracking-tight text-white">
            Outreach dashboard
          </h1>
          <p className="mt-2 text-sm leading-6 text-slate-400">
            Sign in to view all clinic demo links, copy endpoints and send
            WhatsApp outreach messages.
          </p>

          <LoginForm />
        </section>

        <p className="mt-5 text-center text-[11px] leading-5 text-slate-500">
          Only the outreach dashboard is protected. Every clinic landing page
          remains publicly accessible.
        </p>
      </div>
    </main>
  );
}
