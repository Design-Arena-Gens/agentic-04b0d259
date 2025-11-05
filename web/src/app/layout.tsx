import type { Metadata } from "next";
import { Manrope, Fira_Code } from "next/font/google";
import "./globals.css";
import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";

const manrope = Manrope({
  subsets: ["latin", "cyrillic"],
  variable: "--font-sans",
  display: "swap",
});

const firaCode = Fira_Code({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

const title = "Aurora AutoCare | Автосервис, блог и CRM";
const description =
  "Aurora AutoCare — современный автосервис полного цикла: ремонт, подбор и установка запчастей, CRM и аналитика для малого бизнеса.";

export const metadata: Metadata = {
  title,
  description,
  metadataBase: new URL("https://agentic-04b0d259.vercel.app"),
  alternates: {
    canonical: "https://agentic-04b0d259.vercel.app",
  },
  keywords: [
    "автосервис",
    "ремонт автомобилей",
    "подбор запчастей",
    "CRM автосервиса",
    "SaaS автосервис",
    "Aurora AutoCare",
  ],
  openGraph: {
    title,
    description,
    url: "https://agentic-04b0d259.vercel.app",
    siteName: "Aurora AutoCare",
    type: "website",
    locale: "ru_RU",
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ru">
      <body
        className={`${manrope.variable} ${firaCode.variable} min-h-screen bg-gradient-to-b from-[#f9f8ff] via-white to-[#f2fbff] text-slate-900 antialiased`}
      >
        <div className="relative flex min-h-screen flex-col">
          <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
            <div className="absolute -top-40 left-1/2 h-[380px] w-[380px] -translate-x-1/2 rounded-full bg-[#a1d7f9]/30 blur-[120px]" />
            <div className="absolute bottom-0 right-0 h-[320px] w-[320px] rounded-full bg-[#f3c9ff]/40 blur-[100px]" />
          </div>
          <SiteHeader />
          <main className="flex-1">{children}</main>
          <SiteFooter />
        </div>
      </body>
    </html>
  );
}
