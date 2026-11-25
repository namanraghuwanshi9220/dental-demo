import type { Metadata, Viewport } from "next";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "DentaDemo | Clinic Demo Network",
    template: "%s | DentaDemo",
  },
  description:
    "A multi-clinic dental demo network with 93 fast, patient-friendly landing pages and a built-in WhatsApp booking flow.",
  applicationName: "DentaDemo",
  authors: [{ name: "DentaDemo" }],
  creator: "DentaDemo",
  category: "Health",
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: "DentaDemo",
    title: "DentaDemo | Clinic Demo Network",
    description:
      "93 premium dental clinic landing pages with WhatsApp appointment booking, patient reviews and live demo links.",
  },
  twitter: {
    card: "summary",
    title: "DentaDemo | Clinic Demo Network",
    description:
      "93 premium dental clinic landing pages with WhatsApp appointment booking.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0d9488",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${jakarta.variable}`}>
      <body className="min-h-screen bg-white font-sans text-slate-900 antialiased">
        {children}
      </body>
    </html>
  );
}
