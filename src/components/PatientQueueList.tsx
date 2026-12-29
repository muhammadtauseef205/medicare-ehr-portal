"use client";

import { Clock, Search, ShieldAlert, X } from "lucide-react";
import {
  DEPARTMENTS,
  VISIT_STATUSES,
  type TriagePriority,
  type VisitStatus,
} from "@/data/patients";
import { useEhr } from "@/context/EhrContext";

function priorityBadge(priority: TriagePriority) {
  if (priority === "Urgent") {
    return "border-rose-500/35 bg-rose-500/12 text-rose-600 dark:text-rose-300";
  }
  if (priority === "Priority") {
    return "border-amber-500/35 bg-amber-500/12 text-amber-700 dark:text-amber-300";
  }
  return "border-slate-300/80 bg-slate-100 text-slate-600 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300";
}

function statusDot(status: VisitStatus) {
  if (status === "In Consultation") return "bg-cyan-500";
  if (status === "Checked In") return "bg-amber-500";
  if (status === "Completed") return "bg-emerald-500";
  return "bg-slate-400";
}

export function PatientQueueList() {
  const {
    filteredPatients,
    selectedPatient,
    setSelectedPatientId,
    statusFilter,
    setStatusFilter,
    departmentFilter,
    setDepartmentFilter,
    searchQuery,
    setSearchQuery,
  } = useEhr();

  return (
    <aside className="flex flex-col rounded-3xl border border-slate-200/90 bg-white p-4 shadow-xs dark:border-slate-800 dark:bg-[#0c1a22]/85">
      <div className="flex items-center justify-between gap-2 pb-3">
        <div>
          <h2 className="text-sm font-bold text-slate-950 dark:text-white">
            Patient Triage Queue
          </h2>
          <p className="text-[11px] text-slate-500 dark:text-slate-400">
            Select a patient to open clinical chart
          </p>
        </div>
        <span className="rounded-full bg-teal-500/12 px-2.5 py-0.5 font-mono text-xs font-bold text-teal-700 dark:text-teal-300">
          {filteredPatients.length}
        </span>
      </div>

      {/* Mobile Search */}
      <div className="relative mb-3 md:hidden">
        <Search className="pointer-events-none absolute top-1/2 left-3 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
        <input
          type="search"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Search patient or MRN..."
          aria-label="Search patients"
          className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2 pr-8 pl-8.5 text-xs outline-none focus:border-teal-500 dark:border-slate-800 dark:bg-slate-900"
        />
        {searchQuery && (
          <button
            type="button"
            onClick={() => setSearchQuery("")}
            aria-label="Clear search"
            className="absolute top-1/2 right-2.5 -translate-y-1/2 text-slate-400"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        )}
      </div>

      {/* Status Filter Pills */}
      <div className="flex flex-wrap gap-1.5 border-b border-slate-200/80 pb-3 dark:border-slate-800">
        {VISIT_STATUSES.map((st) => (
          <button
            key={st}
            type="button"
            onClick={() => setStatusFilter(st)}
            className={`cursor-pointer rounded-lg px-2.5 py-1 text-[11px] font-semibold transition-colors ${
              statusFilter === st
                ? "bg-teal-600 text-white"
                : "bg-slate-100 text-slate-600 hover:bg-slate-200 dark:bg-slate-900 dark:text-slate-400"
            }`}
          >
            {st}
          </button>
        ))}
      </div>

      {/* Department Dropdown */}
      <div className="my-3">
        <label htmlFor="dept-filter" className="sr-only">
          Filter by department
        </label>
        <select
          id="dept-filter"
          value={departmentFilter}
          onChange={(e) =>
            setDepartmentFilter(
              e.target.value as (typeof DEPARTMENTS)[number],
            )
          }
          className="w-full cursor-pointer rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-medium text-slate-700 outline-none focus:border-teal-500 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200"
        >
          {DEPARTMENTS.map((dept) => (
            <option key={dept} value={dept}>
              {dept === "All" ? "All Departments" : dept}
            </option>
          ))}
        </select>
      </div>

      {/* Queue Items */}
      <div className="space-y-2.5">
        {filteredPatients.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-slate-300 p-6 text-center text-xs text-slate-500 dark:border-slate-800">
            No patients match current filters.
          </div>
        ) : (
          filteredPatients.map((patient) => {
            const isSelected = selectedPatient?.id === patient.id;
            return (
              <button
                key={patient.id}
                type="button"
                onClick={() => setSelectedPatientId(patient.id)}
                aria-pressed={isSelected}
                className={`flex w-full cursor-pointer flex-col rounded-2xl border p-3.5 text-left transition-all ${
                  isSelected
                    ? "border-teal-500 bg-teal-50/75 shadow-sm dark:border-teal-400/70 dark:bg-teal-950/40"
                    : "border-slate-200/80 bg-slate-50/50 hover:border-teal-500/40 dark:border-slate-800 dark:bg-slate-900/50"
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-[10px] font-semibold text-teal-700 dark:text-teal-400">
                    {patient.mrn}
                  </span>
                  <span
                    className={`rounded-full border px-2 py-0.5 font-mono text-[10px] font-semibold ${priorityBadge(patient.priority)}`}
                  >
                    {patient.priority}
                  </span>
                </div>

                <div className="mt-1.5 flex items-center justify-between gap-2">
                  <p className="text-sm font-semibold text-slate-950 dark:text-white">
                    {patient.name}
                  </p>
                  {patient.allergies.length > 0 && (
                    <span
                      title={`Allergies: ${patient.allergies.join(", ")}`}
                      className="text-rose-500"
                    >
                      <ShieldAlert className="h-3.5 w-3.5" />
                    </span>
                  )}
                </div>

                <p className="mt-0.5 line-clamp-1 text-xs text-slate-500 dark:text-slate-400">
                  {patient.chiefComplaint}
                </p>

                <div className="mt-2.5 flex items-center justify-between text-[11px] text-slate-500 dark:text-slate-400">
                  <span className="inline-flex items-center gap-1.5 font-medium">
                    <span
                      className={`h-2 w-2 rounded-full ${statusDot(patient.status)}`}
                    />
                    {patient.status}
                  </span>
                  <span className="inline-flex items-center gap-1 font-mono">
                    <Clock className="h-3 w-3" />
                    {patient.appointmentTime}
                  </span>
                </div>
              </button>
            );
          })
        )}
      </div>
    </aside>
  );
}
