"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import {
  Activity,
  ArrowUpRight,
  CheckCircle2,
  ClipboardPlus,
  Droplets,
  Edit3,
  Heart,
  Pill,
  ShieldAlert,
  ShieldCheck,
  Stethoscope,
  Thermometer,
  Wind,
} from "lucide-react";
import type { PatientRecord, VisitStatus } from "@/data/patients";
import { useEhr } from "@/context/EhrContext";

const STATUS_FLOW: VisitStatus[] = [
  "Scheduled",
  "Checked In",
  "In Consultation",
  "Completed",
];

export function PatientChartContent({
  patient,
  showFullPageLink = true,
}: {
  patient: PatientRecord;
  showFullPageLink?: boolean;
}) {
  const { setPatientStatus, updateVitals, addVisitNote } = useEhr();

  const [editingVitals, setEditingVitals] = useState(false);
  const [bp, setBp] = useState(patient.vitals.bp);
  const [heartRate, setHeartRate] = useState(patient.vitals.heartRate);
  const [spo2, setSpo2] = useState(patient.vitals.spo2);
  const [tempF, setTempF] = useState(patient.vitals.tempF);

  const [noteAuthor, setNoteAuthor] = useState(patient.physician);
  const [noteSummary, setNoteSummary] = useState("");
  const [notePlan, setNotePlan] = useState("");

  function handleSaveVitals(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    updateVitals(patient.id, {
      bp: bp.trim() || "120/80",
      heartRate: Number(heartRate) || 72,
      spo2: Number(spo2) || 98,
      tempF: Number(tempF) || 98.4,
    });
    setEditingVitals(false);
  }

  function handleAddNote(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!noteSummary.trim()) return;
    addVisitNote(patient.id, noteAuthor, noteSummary, notePlan);
    setNoteSummary("");
    setNotePlan("");
  }

  return (
    <div className="space-y-5">
      {/* Patient Demographics & Status Header */}
      <div className="rounded-3xl border border-slate-200/90 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-[#0c1a22]/85 sm:p-6">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-md bg-teal-500/12 px-2 py-0.5 font-mono text-xs font-bold text-teal-700 dark:text-teal-300">
                {patient.mrn}
              </span>
              <span className="font-mono text-xs text-slate-500">
                {patient.age}y · {patient.sex} · Blood {patient.bloodType}
              </span>
              {showFullPageLink && (
                <Link
                  href={`/patients/${patient.id}`}
                  className="inline-flex items-center gap-1 rounded-md border border-teal-500/30 bg-teal-500/10 px-2 py-0.5 font-mono text-[11px] font-semibold text-teal-700 transition-colors hover:bg-teal-500/20 dark:text-teal-300"
                >
                  <span>Full Chart</span>
                  <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                </Link>
              )}
            </div>

            <h1 className="mt-2 text-2xl font-bold tracking-tight text-slate-950 dark:text-white">
              {patient.name}
            </h1>

            <p className="mt-1 inline-flex items-center gap-1.5 text-xs text-slate-600 dark:text-slate-400">
              <Stethoscope className="h-3.5 w-3.5 text-teal-500" />
              <span>
                {patient.department} · {patient.physician} ·{" "}
                {patient.appointmentTime}
              </span>
            </p>
          </div>

          {/* 1-Click Clinical Status Progression */}
          <div className="flex flex-wrap gap-1.5">
            {STATUS_FLOW.map((st) => (
              <button
                key={st}
                type="button"
                onClick={() => setPatientStatus(patient.id, st)}
                className={`cursor-pointer rounded-xl border px-3 py-1.5 text-xs font-semibold transition-all ${
                  patient.status === st
                    ? "border-teal-600 bg-teal-600 text-white shadow-xs"
                    : "border-slate-200 bg-slate-50 text-slate-600 hover:border-teal-500/40 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-400"
                }`}
              >
                {st}
              </button>
            ))}
          </div>
        </div>

        {/* Chief Complaint */}
        <div className="mt-4 rounded-2xl border border-slate-200/80 bg-slate-50/90 px-4 py-3 text-xs dark:border-slate-800 dark:bg-slate-900/60">
          <span className="font-mono font-semibold uppercase tracking-wider text-slate-500">
            Chief Complaint:{" "}
          </span>
          <span className="font-medium text-slate-900 dark:text-slate-100">
            {patient.chiefComplaint}
          </span>
        </div>

        {/* Allergies Alert Banner */}
        <div
          className={`mt-4 flex items-center gap-2.5 rounded-2xl border px-4 py-3 text-xs font-medium ${
            patient.allergies.length > 0
              ? "border-rose-500/35 bg-rose-500/10 text-rose-700 dark:text-rose-300"
              : "border-emerald-500/25 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300"
          }`}
        >
          {patient.allergies.length > 0 ? (
            <>
              <ShieldAlert className="h-4 w-4 shrink-0" />
              <span>
                <strong>Allergy Alert:</strong> {patient.allergies.join(" · ")}
              </span>
            </>
          ) : (
            <>
              <ShieldCheck className="h-4 w-4 shrink-0" />
              <span>No Known Drug Allergies (NKDA)</span>
            </>
          )}
        </div>
      </div>

      {/* Vitals Summary + Inline Recording */}
      <div className="rounded-3xl border border-slate-200/90 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-[#0c1a22]/85 sm:p-6">
        <div className="mb-4 flex items-center justify-between gap-2">
          <div>
            <h2 className="text-sm font-bold text-slate-950 dark:text-white">
              Patient Vitals
            </h2>
            <p className="font-mono text-[11px] text-slate-500">
              Last recorded: {patient.vitals.recordedAt}
            </p>
          </div>
          <button
            type="button"
            onClick={() => setEditingVitals((prev) => !prev)}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:border-teal-500/50 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200"
          >
            <Edit3 className="h-3.5 w-3.5 text-teal-500" />
            <span>{editingVitals ? "Cancel" : "Record Vitals"}</span>
          </button>
        </div>

        {editingVitals ? (
          <form
            onSubmit={handleSaveVitals}
            className="grid grid-cols-2 gap-3 sm:grid-cols-4"
          >
            <div>
              <label className="mb-1 block text-[11px] text-slate-500">
                BP (mmHg)
              </label>
              <input
                type="text"
                value={bp}
                onChange={(e) => setBp(e.target.value)}
                className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 font-mono text-sm outline-none focus:border-teal-500 dark:border-slate-800 dark:bg-slate-900"
              />
            </div>
            <div>
              <label className="mb-1 block text-[11px] text-slate-500">
                HR (bpm)
              </label>
              <input
                type="number"
                value={heartRate}
                onChange={(e) => setHeartRate(Number(e.target.value))}
                className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 font-mono text-sm outline-none focus:border-teal-500 dark:border-slate-800 dark:bg-slate-900"
              />
            </div>
            <div>
              <label className="mb-1 block text-[11px] text-slate-500">
                SpO2 (%)
              </label>
              <input
                type="number"
                value={spo2}
                onChange={(e) => setSpo2(Number(e.target.value))}
                className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 font-mono text-sm outline-none focus:border-teal-500 dark:border-slate-800 dark:bg-slate-900"
              />
            </div>
            <div>
              <label className="mb-1 block text-[11px] text-slate-500">
                Temp (°F)
              </label>
              <input
                type="number"
                step="0.1"
                value={tempF}
                onChange={(e) => setTempF(Number(e.target.value))}
                className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 font-mono text-sm outline-none focus:border-teal-500 dark:border-slate-800 dark:bg-slate-900"
              />
            </div>
            <button
              type="submit"
              className="col-span-2 inline-flex cursor-pointer items-center justify-center gap-1.5 rounded-xl bg-teal-600 py-2.5 text-xs font-semibold text-white hover:bg-teal-500 sm:col-span-4"
            >
              <CheckCircle2 className="h-4 w-4" />
              Save Updated Vitals
            </button>
          </form>
        ) : (
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            <div className="rounded-2xl border border-slate-200/80 bg-slate-50/70 p-3.5 dark:border-slate-800 dark:bg-slate-900/60">
              <p className="inline-flex items-center gap-1.5 text-[11px] text-slate-500">
                <Activity className="h-3.5 w-3.5 text-rose-500" /> Blood Pressure
              </p>
              <p className="mt-1.5 font-mono text-lg font-bold text-slate-950 dark:text-white">
                {patient.vitals.bp}
              </p>
              <p className="font-mono text-[10px] text-slate-400">mmHg</p>
            </div>

            <div className="rounded-2xl border border-slate-200/80 bg-slate-50/70 p-3.5 dark:border-slate-800 dark:bg-slate-900/60">
              <p className="inline-flex items-center gap-1.5 text-[11px] text-slate-500">
                <Heart className="h-3.5 w-3.5 text-teal-500" /> Heart Rate
              </p>
              <p className="mt-1.5 font-mono text-lg font-bold text-slate-950 dark:text-white">
                {patient.vitals.heartRate}
              </p>
              <p className="font-mono text-[10px] text-slate-400">bpm</p>
            </div>

            <div className="rounded-2xl border border-slate-200/80 bg-slate-50/70 p-3.5 dark:border-slate-800 dark:bg-slate-900/60">
              <p className="inline-flex items-center gap-1.5 text-[11px] text-slate-500">
                <Wind className="h-3.5 w-3.5 text-cyan-500" /> SpO2
              </p>
              <p className="mt-1.5 font-mono text-lg font-bold text-slate-950 dark:text-white">
                {patient.vitals.spo2}%
              </p>
              <p className="font-mono text-[10px] text-slate-400">Room air</p>
            </div>

            <div className="rounded-2xl border border-slate-200/80 bg-slate-50/70 p-3.5 dark:border-slate-800 dark:bg-slate-900/60">
              <p className="inline-flex items-center gap-1.5 text-[11px] text-slate-500">
                <Thermometer className="h-3.5 w-3.5 text-amber-500" /> Temp
              </p>
              <p className="mt-1.5 font-mono text-lg font-bold text-slate-950 dark:text-white">
                {patient.vitals.tempF.toFixed(1)}°F
              </p>
              <p className="font-mono text-[10px] text-slate-400">Oral</p>
            </div>
          </div>
        )}
      </div>

      {/* Medications & Clinical Notes Grid */}
      <div className="grid grid-cols-1 gap-5 xl:grid-cols-12">
        {/* Active Medications */}
        <div className="rounded-3xl border border-slate-200/90 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-[#0c1a22]/85 xl:col-span-5">
          <div className="mb-3.5 flex items-center gap-2">
            <Pill className="h-4 w-4 text-teal-500" />
            <h2 className="text-sm font-bold text-slate-950 dark:text-white">
              Active Medications ({patient.medications.length})
            </h2>
          </div>

          {patient.medications.length === 0 ? (
            <p className="text-xs text-slate-500">
              No active prescriptions on file.
            </p>
          ) : (
            <ul className="space-y-2.5">
              {patient.medications.map((med) => (
                <li
                  key={med.name}
                  className="rounded-2xl border border-slate-200/80 bg-slate-50/70 p-3 text-xs dark:border-slate-800 dark:bg-slate-900/60"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-semibold text-slate-900 dark:text-white">
                      {med.name}
                    </span>
                    <span className="rounded-md bg-teal-500/12 px-2 py-0.5 font-mono text-[10px] font-semibold text-teal-700 dark:text-teal-300">
                      {med.dosage}
                    </span>
                  </div>
                  <p className="mt-1 inline-flex items-center gap-1 text-[11px] text-slate-500">
                    <Droplets className="h-3 w-3 text-cyan-500" />
                    {med.frequency}
                  </p>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Clinical Visit Notes + Add Note Form */}
        <div className="rounded-3xl border border-slate-200/90 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-[#0c1a22]/85 xl:col-span-7">
          <div className="mb-3.5 flex items-center gap-2">
            <ClipboardPlus className="h-4 w-4 text-cyan-500" />
            <h2 className="text-sm font-bold text-slate-950 dark:text-white">
              Clinical Visit Notes ({patient.notes.length})
            </h2>
          </div>

          <form
            onSubmit={handleAddNote}
            className="mb-4 space-y-2.5 rounded-2xl border border-slate-200/80 bg-slate-50/70 p-3.5 dark:border-slate-800 dark:bg-slate-900/60"
          >
            <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
              <input
                type="text"
                value={noteAuthor}
                onChange={(e) => setNoteAuthor(e.target.value)}
                placeholder="Clinician name"
                aria-label="Clinician name"
                className="rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-xs outline-none focus:border-teal-500 dark:border-slate-800 dark:bg-slate-950"
              />
              <input
                type="text"
                value={notePlan}
                onChange={(e) => setNotePlan(e.target.value)}
                placeholder="Follow-up plan (optional)"
                aria-label="Follow-up plan"
                className="rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-xs outline-none focus:border-teal-500 dark:border-slate-800 dark:bg-slate-950"
              />
            </div>
            <textarea
              rows={2}
              required
              value={noteSummary}
              onChange={(e) => setNoteSummary(e.target.value)}
              placeholder="Record clinical observation or SOAP summary..."
              className="w-full resize-none rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs outline-none focus:border-teal-500 dark:border-slate-800 dark:bg-slate-950"
            />
            <button
              type="submit"
              className="cursor-pointer rounded-xl bg-teal-600 px-3.5 py-2 text-xs font-semibold text-white hover:bg-teal-500"
            >
              Append Clinical Note
            </button>
          </form>

          <ol className="space-y-3">
            {patient.notes.map((note) => (
              <li
                key={note.id}
                className="rounded-2xl border border-slate-200/80 p-3.5 text-xs dark:border-slate-800"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-semibold text-slate-900 dark:text-white">
                    {note.author}
                  </span>
                  <span className="font-mono text-[10px] text-slate-400">
                    {note.timestamp}
                  </span>
                </div>
                <p className="mt-1.5 leading-relaxed text-slate-700 dark:text-slate-300">
                  {note.summary}
                </p>
                <p className="mt-1.5 font-mono text-[11px] text-teal-700 dark:text-teal-300">
                  Plan: {note.plan}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </div>
  );
}

export function PatientChartPanel() {
  const { selectedPatient } = useEhr();
  if (!selectedPatient) return null;

  return <PatientChartContent key={selectedPatient.id} patient={selectedPatient} />;
}
