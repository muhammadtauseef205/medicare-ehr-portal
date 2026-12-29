import type {
  Department,
  PatientRecord,
  TriagePriority,
  VisitStatus,
} from "@/data/patients";

export interface TriageFilterOptions {
  status: "All" | VisitStatus;
  department: "All" | Department;
  searchQuery: string;
}

export interface TriageStats {
  total: number;
  waiting: number;
  inConsult: number;
  completed: number;
  urgent: number;
}

export interface SchedulePatientPayload {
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
}

export function filterPatients(
  patients: PatientRecord[],
  options: TriageFilterOptions,
): PatientRecord[] {
  const q = options.searchQuery.trim().toLowerCase();
  return patients.filter((p) => {
    if (options.status !== "All" && p.status !== options.status) return false;
    if (options.department !== "All" && p.department !== options.department) {
      return false;
    }
    if (q) {
      const hay =
        `${p.name} ${p.mrn} ${p.department} ${p.physician} ${p.chiefComplaint}`.toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });
}

export function computeTriageStats(patients: PatientRecord[]): TriageStats {
  return {
    total: patients.length,
    waiting: patients.filter((p) => p.status === "Checked In").length,
    inConsult: patients.filter((p) => p.status === "In Consultation").length,
    completed: patients.filter((p) => p.status === "Completed").length,
    urgent: patients.filter(
      (p) => p.priority === "Urgent" && p.status !== "Completed",
    ).length,
  };
}

export function buildNewPatientRecord(
  payload: SchedulePatientPayload,
  existingCount: number,
  nowMs = Date.now(),
): PatientRecord {
  const mrnNum = 2047 + existingCount;
  return {
    id: `pt-${nowMs}`,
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
        id: `n-${nowMs}`,
        timestamp: "Just now",
        author: "Front Desk Intake",
        summary: `Scheduled & checked in for: ${payload.chiefComplaint}`,
        plan: `Assigned to ${payload.physician} (${payload.department}).`,
      },
    ],
  };
}
