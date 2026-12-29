"use client";

import { useState, type FormEvent } from "react";
import { CalendarPlus, X } from "lucide-react";
import {
  DEPARTMENTS,
  type Department,
  type TriagePriority,
} from "@/data/patients";
import { useEhr } from "@/context/EhrContext";

const DEPT_OPTIONS = DEPARTMENTS.filter((d): d is Department => d !== "All");

export function ScheduleVisitModal() {
  const { scheduleModalOpen, setScheduleModalOpen, scheduleAppointment } =
    useEhr();

  const [name, setName] = useState("");
  const [age, setAge] = useState(34);
  const [sex, setSex] = useState<"Female" | "Male">("Female");
  const [bloodType, setBloodType] = useState("O+");
  const [department, setDepartment] = useState<Department>("Internal Medicine");
  const [physician, setPhysician] = useState("Dr. Hina Qureshi");
  const [priority, setPriority] = useState<TriagePriority>("Routine");
  const [appointmentTime, setAppointmentTime] = useState("12:00 PM");
  const [chiefComplaint, setChiefComplaint] = useState("");
  const [allergiesRaw, setAllergiesRaw] = useState("");

  if (!scheduleModalOpen) return null;

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const allergies = allergiesRaw
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean);

    scheduleAppointment({
      name: name.trim(),
      age: Number(age) || 30,
      sex,
      bloodType,
      department,
      physician: physician.trim() || "Dr. Hina Qureshi",
      priority,
      appointmentTime,
      chiefComplaint: chiefComplaint.trim(),
      allergies,
    });

    setName("");
    setChiefComplaint("");
    setAllergiesRaw("");
    setScheduleModalOpen(false);
  }

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Schedule Clinical Visit"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm"
      onClick={() => setScheduleModalOpen(false)}
    >
      <div
        className="relative max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-3xl border border-slate-200 bg-white p-6 shadow-2xl dark:border-slate-800 dark:bg-[#09151c]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="mb-5 flex items-center justify-between">
          <div>
            <h2 className="text-lg font-bold text-slate-950 dark:text-white">
              Schedule &amp; Check In Visit
            </h2>
            <p className="text-xs text-slate-500">
              Synthetic demo entry — adds patient directly to triage queue
            </p>
          </div>
          <button
            type="button"
            onClick={() => setScheduleModalOpen(false)}
            aria-label="Close modal"
            className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-slate-200 text-slate-600 dark:border-slate-800 dark:text-slate-300"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div>
              <label className="mb-1 block text-xs font-medium text-slate-600 dark:text-slate-400">
                Patient Name *
              </label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Hamza Tariq"
                className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-sm outline-none focus:border-teal-500 dark:border-slate-800 dark:bg-slate-900"
              />
            </div>

            <div className="grid grid-cols-2 gap-2">
              <div>
                <label className="mb-1 block text-xs font-medium text-slate-600 dark:text-slate-400">
                  Age
                </label>
                <input
                  type="number"
                  min={1}
                  max={110}
                  value={age}
                  onChange={(e) => setAge(Number(e.target.value))}
                  className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 font-mono text-sm outline-none focus:border-teal-500 dark:border-slate-800 dark:bg-slate-900"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-medium text-slate-600 dark:text-slate-400">
                  Sex
                </label>
                <select
                  value={sex}
                  onChange={(e) => setSex(e.target.value as "Female" | "Male")}
                  className="w-full rounded-xl border border-slate-200 bg-white px-2.5 py-2 text-sm outline-none focus:border-teal-500 dark:border-slate-800 dark:bg-slate-900"
                >
                  <option value="Female">Female</option>
                  <option value="Male">Male</option>
                </select>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
            <div>
              <label className="mb-1 block text-xs font-medium text-slate-600 dark:text-slate-400">
                Department
              </label>
              <select
                value={department}
                onChange={(e) => setDepartment(e.target.value as Department)}
                className="w-full rounded-xl border border-slate-200 bg-white px-2.5 py-2 text-sm outline-none focus:border-teal-500 dark:border-slate-800 dark:bg-slate-900"
              >
                {DEPT_OPTIONS.map((d) => (
                  <option key={d} value={d}>
                    {d}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="mb-1 block text-xs font-medium text-slate-600 dark:text-slate-400">
                Triage Priority
              </label>
              <select
                value={priority}
                onChange={(e) => setPriority(e.target.value as TriagePriority)}
                className="w-full rounded-xl border border-slate-200 bg-white px-2.5 py-2 text-sm outline-none focus:border-teal-500 dark:border-slate-800 dark:bg-slate-900"
              >
                <option value="Routine">Routine</option>
                <option value="Priority">Priority</option>
                <option value="Urgent">Urgent</option>
              </select>
            </div>

            <div className="col-span-2 sm:col-span-1">
              <label className="mb-1 block text-xs font-medium text-slate-600 dark:text-slate-400">
                Blood Type
              </label>
              <select
                value={bloodType}
                onChange={(e) => setBloodType(e.target.value)}
                className="w-full rounded-xl border border-slate-200 bg-white px-2.5 py-2 font-mono text-sm outline-none focus:border-teal-500 dark:border-slate-800 dark:bg-slate-900"
              >
                {["O+", "O-", "A+", "A-", "B+", "B-", "AB+", "AB-"].map((bt) => (
                  <option key={bt} value={bt}>
                    {bt}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="mb-1 block text-xs font-medium text-slate-600 dark:text-slate-400">
                Attending Physician
              </label>
              <input
                type="text"
                value={physician}
                onChange={(e) => setPhysician(e.target.value)}
                className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-sm outline-none focus:border-teal-500 dark:border-slate-800 dark:bg-slate-900"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-medium text-slate-600 dark:text-slate-400">
                Time Slot
              </label>
              <select
                value={appointmentTime}
                onChange={(e) => setAppointmentTime(e.target.value)}
                className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 font-mono text-sm outline-none focus:border-teal-500 dark:border-slate-800 dark:bg-slate-900"
              >
                <option>10:30 AM</option>
                <option>11:15 AM</option>
                <option>12:00 PM</option>
                <option>02:00 PM</option>
                <option>03:30 PM</option>
              </select>
            </div>
          </div>

          <div>
            <label className="mb-1 block text-xs font-medium text-slate-600 dark:text-slate-400">
              Chief Complaint *
            </label>
            <input
              type="text"
              required
              value={chiefComplaint}
              onChange={(e) => setChiefComplaint(e.target.value)}
              placeholder="e.g. Follow-up blood pressure check & lab review"
              className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-sm outline-none focus:border-teal-500 dark:border-slate-800 dark:bg-slate-900"
            />
          </div>

          <div>
            <label className="mb-1 block text-xs font-medium text-slate-600 dark:text-slate-400">
              Known Allergies (comma-separated, optional)
            </label>
            <input
              type="text"
              value={allergiesRaw}
              onChange={(e) => setAllergiesRaw(e.target.value)}
              placeholder="e.g. Penicillin, Latex"
              className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-sm outline-none focus:border-teal-500 dark:border-slate-800 dark:bg-slate-900"
            />
          </div>

          <button
            type="submit"
            className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-teal-600 py-3 text-sm font-semibold text-white hover:bg-teal-500"
          >
            <CalendarPlus className="h-4 w-4" />
            Add Patient to Triage Queue
          </button>
        </form>
      </div>
    </div>
  );
}
