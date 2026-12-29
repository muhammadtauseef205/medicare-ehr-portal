import { ArrowUpRight, HeartPulse } from "lucide-react";

export function Footer() {
  return (
    <footer className="mt-10 border-t border-slate-200/80 bg-white py-8 dark:border-slate-800/80 dark:bg-[#050d12]">
      <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-4 px-4 sm:flex-row sm:items-center sm:px-6 lg:px-8">
        <div>
          <div className="flex items-center gap-2">
            <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-gradient-to-br from-teal-500 to-cyan-600 text-white">
              <HeartPulse className="h-4 w-4" />
            </span>
            <span className="text-sm font-semibold text-slate-950 dark:text-white">
              MediCare Desk
            </span>
          </div>
          <p className="mt-1 text-xs text-slate-500">
            Interactive Next.js + React + TypeScript clinical EHR demo by
            Muhammad Tauseef. All patient records are 100% synthetic demo data.
          </p>
        </div>

        <div className="flex items-center gap-4 text-xs font-medium text-slate-600 dark:text-slate-400">
          <a
            href="https://muhammad-tauseef.vercel.app/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 hover:text-teal-600 dark:hover:text-teal-400"
          >
            Portfolio
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
          <a
            href="https://github.com/muhammadtauseef205/medicare-ehr-portal"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 hover:text-teal-600 dark:hover:text-teal-400"
          >
            GitHub Repo
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>
    </footer>
  );
}
