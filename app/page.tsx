import type { Metadata } from "next";
import { OutreachDashboard } from "@/components/dashboard/OutreachDashboard";
import { getClinics } from "@/lib/clinics";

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

export default function DashboardPage() {
  const clinics = getClinics();

  return <OutreachDashboard clinics={clinics} />;
}
