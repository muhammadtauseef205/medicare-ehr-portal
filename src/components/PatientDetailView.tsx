"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { ArrowLeft, Printer } from "lucide-react";
import { useEhr } from "@/context/EhrContext";
import { PatientChartContent } from "@/components/PatientChartPanel";

export function PatientDetailView() {
  const params = useParams<{ id: string }>();
  const { patients } = useEhr();
  const patient = patients.find((p) => p.id === params.id);

  if (!patient) {
    return (
      <div className="rounded-3xl border border-dashed border-slate-300 bg-white p-12 text-center dark:border-slate-800 dark:bg-[#0c1a22]/85">
        <h1 className="text-lg font-bold text-slate-950 dark:text-white">
          Patient chart not found
        </h1>
        <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
          This synthetic record may have been cleared when demo data was reset.
        </p>
        <Link
          href="/"
          className="mt-5 inline-flex items-center gap-1.5 rounded-xl bg-teal-600 px-4 py-2.5 text-xs font-semibold text-white hover:bg-teal-500"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Back to Triage Queue
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 transition-colors hover:border-teal-500/50 hover:text-teal-700 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200 dark:hover:text-teal-300"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Back to Triage Queue
        </Link>

        <button
          type="button"
          onClick={() => window.print()}
          className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 transition-colors hover:border-teal-500/50 hover:text-teal-700 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200"
        >
          <Printer className="h-3.5 w-3.5 text-teal-500" />
          Print Chart
        </button>
      </div>

      <PatientChartContent
        key={patient.id}
        patient={patient}
        showFullPageLink={false}
      />
    </div>
  );
}
