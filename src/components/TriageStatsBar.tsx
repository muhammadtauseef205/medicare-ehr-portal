"use client";

import {
  AlertTriangle,
  CalendarClock,
  CheckCircle2,
  Stethoscope,
  Users,
} from "lucide-react";
import { useEhr } from "@/context/EhrContext";

export function TriageStatsBar() {
  const { stats } = useEhr();

  return (
    <section className="grid grid-cols-2 gap-3.5 lg:grid-cols-4">
      <div className="rounded-2xl border border-slate-200/90 bg-white p-4 shadow-xs dark:border-slate-800 dark:bg-[#0c1a22]/85">
        <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
          <span>Today&apos;s Roster</span>
          <Users className="h-4 w-4 text-teal-500" />
        </div>
        <p className="mt-2 font-mono text-2xl font-bold text-slate-950 dark:text-white">
          {stats.total}
        </p>
        <p className="mt-1 text-[11px] text-slate-500 dark:text-slate-400">
          Active clinical appointments
        </p>
      </div>

      <div className="rounded-2xl border border-slate-200/90 bg-white p-4 shadow-xs dark:border-slate-800 dark:bg-[#0c1a22]/85">
        <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
          <span>Checked In / Waiting</span>
          <CalendarClock className="h-4 w-4 text-amber-500" />
        </div>
        <p className="mt-2 font-mono text-2xl font-bold text-amber-600 dark:text-amber-400">
          {stats.waiting}
        </p>
        <p className="mt-1 text-[11px] text-slate-500 dark:text-slate-400">
          Ready for physician rooming
        </p>
      </div>

      <div className="rounded-2xl border border-slate-200/90 bg-white p-4 shadow-xs dark:border-slate-800 dark:bg-[#0c1a22]/85">
        <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
          <span>In Consultation</span>
          <Stethoscope className="h-4 w-4 text-cyan-500" />
        </div>
        <p className="mt-2 font-mono text-2xl font-bold text-cyan-600 dark:text-cyan-400">
          {stats.inConsult}
        </p>
        <p className="mt-1 inline-flex items-center gap-1 text-[11px] text-rose-600 dark:text-rose-400">
          <AlertTriangle className="h-3 w-3" />
          {stats.urgent} urgent active
        </p>
      </div>

      <div className="rounded-2xl border border-slate-200/90 bg-white p-4 shadow-xs dark:border-slate-800 dark:bg-[#0c1a22]/85">
        <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
          <span>Completed Visits</span>
          <CheckCircle2 className="h-4 w-4 text-emerald-500" />
        </div>
        <p className="mt-2 font-mono text-2xl font-bold text-emerald-600 dark:text-emerald-400">
          {stats.completed}
        </p>
        <p className="mt-1 text-[11px] text-slate-500 dark:text-slate-400">
          Charted &amp; discharged today
        </p>
      </div>
    </section>
  );
}
