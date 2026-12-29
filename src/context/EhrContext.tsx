"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  useSyncExternalStore,
  type ReactNode,
} from "react";
import {
  INITIAL_PATIENTS,
  type Department,
  type PatientRecord,
  type PatientVitals,
  type TriagePriority,
  type VisitStatus,
} from "@/data/patients";

export type Theme = "dark" | "light";

export interface ToastNotice {
  id: number;
  message: string;
}

interface EhrContextValue {
  theme: Theme;
  toggleTheme: () => void;
  patients: PatientRecord[];
  filteredPatients: PatientRecord[];
  selectedPatient: PatientRecord | null;
  selectedPatientId: string;
  setSelectedPatientId: (id: string) => void;
  statusFilter: "All" | VisitStatus;
  setStatusFilter: (status: "All" | VisitStatus) => void;
  departmentFilter: "All" | Department;
  setDepartmentFilter: (dept: "All" | Department) => void;
  searchQuery: string;
  setSearchQuery: (q: string) => void;
  scheduleModalOpen: boolean;
  setScheduleModalOpen: (open: boolean) => void;
  setPatientStatus: (id: string, status: VisitStatus) => void;
  updateVitals: (id: string, vitals: Omit<PatientVitals, "recordedAt">) => void;
  addVisitNote: (id: string, author: string, summary: string, plan: string) => void;
  scheduleAppointment: (payload: {
    name: string;
    age: number;
    sex: "Female" | "Male";
    bloodType: string;
    department: Department;
    physician: string;
    priority: TriagePriority;
    appointmentTime: string;
    chiefComplaint: string;
    allergies: string[];
  }) => void;
  resetDemoData: () => void;
  stats: {
    total: number;
    waiting: number;
    inConsult: number;
    completed: number;
    urgent: number;
  };
  toasts: ToastNotice[];
}

const EhrContext = createContext<EhrContextValue | null>(null);

const THEME_KEY = "medicare-theme";
const PATIENTS_KEY = "medicare-patients-v1";

const themeListeners = new Set<() => void>();
const patientsListeners = new Set<() => void>();

let cachedRaw: string | null = null;
let cachedParsed: PatientRecord[] = INITIAL_PATIENTS;

function readTheme(): Theme {
  if (typeof document === "undefined") return "dark";
  return document.documentElement.classList.contains("dark") ? "dark" : "light";
}

function subscribeTheme(cb: () => void) {
  themeListeners.add(cb);
  return () => themeListeners.delete(cb);
}

function writeTheme(next: Theme) {
  if (typeof document !== "undefined") {
    document.documentElement.classList.toggle("dark", next === "dark");
    document.documentElement.style.colorScheme = next;
  }
  try {
    window.localStorage.setItem(THEME_KEY, next);
  } catch {
    // ignore storage errors
  }
  themeListeners.forEach((cb) => cb());
}

function readPatients(): PatientRecord[] {
  if (typeof window === "undefined") return INITIAL_PATIENTS;
  try {
    const raw = window.localStorage.getItem(PATIENTS_KEY);
    if (raw === cachedRaw) return cachedParsed;
    cachedRaw = raw;
    cachedParsed = raw ? (JSON.parse(raw) as PatientRecord[]) : INITIAL_PATIENTS;
    return cachedParsed;
  } catch {
    return INITIAL_PATIENTS;
  }
}

function writePatients(next: PatientRecord[]) {
  const serialized = JSON.stringify(next);
  cachedRaw = serialized;
  cachedParsed = next;
  try {
    window.localStorage.setItem(PATIENTS_KEY, serialized);
  } catch {
    // ignore storage errors
  }
  patientsListeners.forEach((cb) => cb());
}

function subscribePatients(cb: () => void) {
  patientsListeners.add(cb);
  return () => patientsListeners.delete(cb);
}

let toastId = 0;

export function EhrProvider({ children }: { children: ReactNode }) {
  const theme = useSyncExternalStore<Theme>(subscribeTheme, readTheme, () => "dark");
  const patients = useSyncExternalStore<PatientRecord[]>(
    subscribePatients,
    readPatients,
    () => INITIAL_PATIENTS,
  );

  const [selectedPatientId, setSelectedPatientId] = useState<string>(
    INITIAL_PATIENTS[0].id,
  );
  const [statusFilter, setStatusFilter] = useState<"All" | VisitStatus>("All");
  const [departmentFilter, setDepartmentFilter] = useState<"All" | Department>(
    "All",
  );
  const [searchQuery, setSearchQuery] = useState("");
  const [scheduleModalOpen, setScheduleModalOpen] = useState(false);
  const [toasts, setToasts] = useState<ToastNotice[]>([]);

  const notify = useCallback((message: string) => {
    toastId += 1;
    const id = toastId;
    setToasts((prev) => [...prev.slice(-2), { id, message }]);
    window.setTimeout(() => {
      setToasts((prev) => prev.filter((item) => item.id !== id));
    }, 2600);
  }, []);

  const toggleTheme = useCallback(() => {
    writeTheme(readTheme() === "dark" ? "light" : "dark");
  }, []);

  const setPatientStatus = useCallback(
    (id: string, status: VisitStatus) => {
      const current = readPatients();
      const target = current.find((p) => p.id === id);
      if (!target) return;
      const updated = current.map((p) => (p.id === id ? { ...p, status } : p));
      writePatients(updated);
      notify(`${target.name} updated to ${status}`);
    },
    [notify],
  );

  const updateVitals = useCallback(
    (id: string, vitals: Omit<PatientVitals, "recordedAt">) => {
      const current = readPatients();
      const target = current.find((p) => p.id === id);
      if (!target) return;
      const updated = current.map((p) =>
        p.id === id
          ? {
              ...p,
              vitals: { ...vitals, recordedAt: "Just recorded" },
            }
          : p,
      );
      writePatients(updated);
      notify(`Updated vitals for ${target.name}`);
    },
    [notify],
  );

  const addVisitNote = useCallback(
    (id: string, author: string, summary: string, plan: string) => {
      const current = readPatients();
      const target = current.find((p) => p.id === id);
      if (!target) return;
      const newNote = {
        id: `n-${Date.now()}`,
        timestamp: "Just now",
        author: author.trim() || "Attending Clinician",
        summary: summary.trim(),
        plan: plan.trim() || "Continue monitoring and follow-up.",
      };
      const updated = current.map((p) =>
        p.id === id ? { ...p, notes: [newNote, ...p.notes] } : p,
      );
      writePatients(updated);
      notify(`Clinical note added to ${target.name}'s chart`);
    },
    [notify],
  );

  const scheduleAppointment = useCallback(
    (payload: {
      name: string;
      age: number;
      sex: "Female" | "Male";
      bloodType: string;
      department: Department;
      physician: string;
      priority: TriagePriority;
      appointmentTime: string;
      chiefComplaint: string;
      allergies: string[];
    }) => {
      const current = readPatients();
      const mrnNum = 2047 + current.length;
      const newRecord: PatientRecord = {
        id: `pt-${Date.now()}`,
        mrn: `MRN-${mrnNum}`,
        name: payload.name,
        age: payload.age,
        sex: payload.sex,
        bloodType: payload.bloodType,
        department: payload.department,
        physician: payload.physician,
        status: "Checked In",
        priority: payload.priority,
        appointmentTime: payload.appointmentTime,
        chiefComplaint: payload.chiefComplaint,
        allergies: payload.allergies,
        vitals: {
          bp: "120/78",
          heartRate: 74,
          spo2: 99,
          tempF: 98.4,
          recordedAt: "Intake",
        },
        medications: [],
        notes: [
          {
            id: `n-${Date.now()}`,
            timestamp: "Just now",
            author: "Front Desk Intake",
            summary: `Scheduled & checked in for: ${payload.chiefComplaint}`,
            plan: `Assigned to ${payload.physician} (${payload.department}).`,
          },
        ],
      };
      writePatients([newRecord, ...current]);
      setSelectedPatientId(newRecord.id);
      setStatusFilter("All");
      notify(`Checked in ${newRecord.name} (${newRecord.mrn})`);
    },
    [notify],
  );

  const resetDemoData = useCallback(() => {
    writePatients(INITIAL_PATIENTS);
    setSelectedPatientId(INITIAL_PATIENTS[0].id);
    setStatusFilter("All");
    setDepartmentFilter("All");
    setSearchQuery("");
    notify("Synthetic clinical demo data reset");
  }, [notify]);

  const filteredPatients = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return patients.filter((p) => {
      if (statusFilter !== "All" && p.status !== statusFilter) return false;
      if (departmentFilter !== "All" && p.department !== departmentFilter) {
        return false;
      }
      if (q) {
        const hay = `${p.name} ${p.mrn} ${p.department} ${p.physician} ${p.chiefComplaint}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [patients, statusFilter, departmentFilter, searchQuery]);

  const selectedPatient = useMemo(() => {
    return (
      patients.find((p) => p.id === selectedPatientId) ??
      filteredPatients[0] ??
      patients[0] ??
      null
    );
  }, [patients, selectedPatientId, filteredPatients]);

  const stats = useMemo(
    () => ({
      total: patients.length,
      waiting: patients.filter((p) => p.status === "Checked In").length,
      inConsult: patients.filter((p) => p.status === "In Consultation").length,
      completed: patients.filter((p) => p.status === "Completed").length,
      urgent: patients.filter(
        (p) => p.priority === "Urgent" && p.status !== "Completed",
      ).length,
    }),
    [patients],
  );

  return (
    <EhrContext.Provider
      value={{
        theme,
        toggleTheme,
        patients,
        filteredPatients,
        selectedPatient,
        selectedPatientId,
        setSelectedPatientId,
        statusFilter,
        setStatusFilter,
        departmentFilter,
        setDepartmentFilter,
        searchQuery,
        setSearchQuery,
        scheduleModalOpen,
        setScheduleModalOpen,
        setPatientStatus,
        updateVitals,
        addVisitNote,
        scheduleAppointment,
        resetDemoData,
        stats,
        toasts,
      }}
    >
      {children}
    </EhrContext.Provider>
  );
}

export function useEhr() {
  const ctx = useContext(EhrContext);
  if (!ctx) throw new Error("useEhr must be used inside EhrProvider");
  return ctx;
}
