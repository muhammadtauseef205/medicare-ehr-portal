"use client";

import Link from "next/link";
import {
  CalendarPlus,
  HeartPulse,
  Moon,
  RotateCcw,
  Search,
  Sun,
  X,
} from "lucide-react";
import { useEhr } from "@/context/EhrContext";

export function TopBar() {
  const {
    theme,
    toggleTheme,
    searchQuery,
    setSearchQuery,
    setScheduleModalOpen,
    resetDemoData,
  } = useEhr();

  const isDark = theme === "dark";

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/90 bg-white/85 backdrop-blur-xl dark:border-slate-800/80 dark:bg-[#071117]/85">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
        {/* Brand */}
        <Link href="/" className="flex items-center gap-3">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-teal-500 to-cyan-600 text-white shadow-sm">
            <HeartPulse className="h-5 w-5" aria-hidden="true" />
          </span>
          <div>
            <p className="text-sm font-bold tracking-tight text-slate-950 dark:text-white sm:text-base">
              MediCare Desk
            </p>
            <p className="hidden font-mono text-[10px] uppercase tracking-wider text-teal-600 dark:text-teal-400 sm:block">
              Clinical EHR Portal · Synthetic Demo
            </p>
          </div>
        </Link>

        {/* Search */}
        <div className="relative hidden max-w-sm flex-1 md:block">
          <Search
            className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-400"
            aria-hidden="true"
          />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search patient, MRN, physician, complaint..."
            aria-label="Search patients"
            className="w-full rounded-xl border border-slate-200 bg-slate-100/70 py-2 pr-9 pl-10 text-xs text-slate-900 outline-none focus:border-teal-500 focus:bg-white dark:border-slate-800 dark:bg-slate-900/90 dark:text-slate-100"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery("")}
              aria-label="Clear search"
              className="absolute top-1/2 right-3 -translate-y-1/2 cursor-pointer text-slate-400 hover:text-slate-700"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          )}
        </div>

        {/* Right Actions */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={resetDemoData}
            title="Reset synthetic demo data"
            aria-label="Reset synthetic demo data"
            className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-600 hover:border-teal-500/40 hover:text-teal-600 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-400 dark:hover:text-teal-300"
          >
            <RotateCcw className="h-4 w-4" />
          </button>

          <button
            type="button"
            onClick={toggleTheme}
            aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
            className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-600 hover:border-teal-500/40 hover:text-teal-600 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300"
          >
            {isDark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>

          <button
            type="button"
            onClick={() => setScheduleModalOpen(true)}
            className="inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-xl bg-teal-600 px-3.5 text-xs font-semibold text-white shadow-sm shadow-teal-600/20 transition-colors hover:bg-teal-500"
          >
            <CalendarPlus className="h-4 w-4" aria-hidden="true" />
            <span>Schedule Visit</span>
          </button>
        </div>
      </div>
    </header>
  );
}
