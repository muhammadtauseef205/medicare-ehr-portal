import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { EhrProvider } from "@/context/EhrContext";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "MediCare Desk — Clinical EHR & Patient Appointments Portal",
  description:
    "Interactive Next.js, React, TypeScript & Tailwind CSS clinical EHR demo featuring patient triage queue, vitals tracking, allergy alerts, SOAP visit notes, and appointment scheduling (100% synthetic data).",
};

const themeInitScript = `
(function() {
  try {
    var saved = localStorage.getItem('medicare-theme');
    var theme = saved === 'light' || saved === 'dark' ? saved : 'dark';
    document.documentElement.classList.toggle('dark', theme === 'dark');
    document.documentElement.style.colorScheme = theme;
  } catch (e) {
    document.documentElement.classList.add('dark');
  }
})();
`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} dark h-full scroll-smooth antialiased`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body
        suppressHydrationWarning
        className="min-h-full bg-[#f8fafc] font-sans text-slate-900 selection:bg-teal-500/25 dark:bg-[#071117] dark:text-slate-100"
      >
        <EhrProvider>{children}</EhrProvider>
      </body>
    </html>
  );
}
