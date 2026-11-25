import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { OutreachDashboard } from "@/components/dashboard/OutreachDashboard";
import { isAuthenticated } from "@/lib/auth";
import { getClinics } from "@/lib/clinics";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: {
    absolute: "Clinic Demo Network | Outreach Dashboard",
  },
  description:
    "Internal outreach dashboard for previewing, copying and sharing 93 live dental clinic demo landing pages.",
  robots: {
    index: false,
    follow: false,
  },
};

export default async function DashboardPage() {
  if (!(await isAuthenticated())) {
    redirect("/login");
  }

  const clinics = getClinics();

  return <OutreachDashboard clinics={clinics} />;
}
