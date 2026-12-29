export type VisitStatus =
  | "Checked In"
  | "In Consultation"
  | "Scheduled"
  | "Completed";

export type TriagePriority = "Urgent" | "Priority" | "Routine";

export type Department =
  | "Cardiology"
  | "Internal Medicine"
  | "Pediatrics"
  | "Orthopedics"
  | "Dermatology";

export interface PatientVitals {
  bp: string;
  heartRate: number;
  spo2: number;
  tempF: number;
  recordedAt: string;
}

export interface Medication {
  name: string;
  dosage: string;
  frequency: string;
}

export interface ClinicalNote {
  id: string;
  timestamp: string;
  author: string;
  summary: string;
  plan: string;
}

export interface PatientRecord {
  id: string;
  mrn: string;
  name: string;
  age: number;
  sex: "Female" | "Male";
  bloodType: string;
  department: Department;
  physician: string;
  status: VisitStatus;
  priority: TriagePriority;
  appointmentTime: string;
  chiefComplaint: string;
  allergies: string[];
  vitals: PatientVitals;
  medications: Medication[];
  notes: ClinicalNote[];
}

export const VISIT_STATUSES: ("All" | VisitStatus)[] = [
  "All",
  "Checked In",
  "In Consultation",
  "Scheduled",
  "Completed",
];

export const DEPARTMENTS: ("All" | Department)[] = [
  "All",
  "Cardiology",
  "Internal Medicine",
  "Pediatrics",
  "Orthopedics",
  "Dermatology",
];

export const INITIAL_PATIENTS: PatientRecord[] = [
  {
    id: "pt-2041",
    mrn: "MRN-2041",
    name: "Amina Siddiqui",
    age: 54,
    sex: "Female",
    bloodType: "O+",
    department: "Cardiology",
    physician: "Dr. Kamran Aziz",
    status: "In Consultation",
    priority: "Urgent",
    appointmentTime: "09:30 AM",
    chiefComplaint: "Intermittent chest tightness & elevated morning BP",
    allergies: ["Penicillin", "Sulfa drugs"],
    vitals: {
      bp: "148/92",
      heartRate: 88,
      spo2: 97,
      tempF: 98.5,
      recordedAt: "09:18 AM",
    },
    medications: [
      { name: "Amlodipine", dosage: "5 mg", frequency: "Once daily" },
      { name: "Atorvastatin", dosage: "20 mg", frequency: "Nightly" },
    ],
    notes: [
      {
        id: "n-1",
        timestamp: "Today · 09:22 AM",
        author: "Nurse Sana Iqbal",
        summary: "Triage intake completed; baseline 12-lead ECG ordered.",
        plan: "Escalate to Dr. Aziz for immediate cardiology evaluation.",
      },
      {
        id: "n-2",
        timestamp: "Nov 14 · 11:10 AM",
        author: "Dr. Kamran Aziz",
        summary: "Routine hypertension follow-up; home BP log averaging 132/84.",
        plan: "Continue current dosage and re-evaluate in 6 weeks.",
      },
    ],
  },
  {
    id: "pt-2042",
    mrn: "MRN-2042",
    name: "Usman Farooq",
    age: 38,
    sex: "Male",
    bloodType: "B+",
    department: "Internal Medicine",
    physician: "Dr. Hina Qureshi",
    status: "Checked In",
    priority: "Priority",
    appointmentTime: "10:00 AM",
    chiefComplaint: "Persistent fatigue & fasting glucose review",
    allergies: [],
    vitals: {
      bp: "126/80",
      heartRate: 74,
      spo2: 99,
      tempF: 98.2,
      recordedAt: "09:45 AM",
    },
    medications: [
      { name: "Metformin ER", dosage: "500 mg", frequency: "With dinner" },
      { name: "Vitamin D3", dosage: "2000 IU", frequency: "Once daily" },
    ],
    notes: [
      {
        id: "n-3",
        timestamp: "Today · 09:47 AM",
        author: "Triage Desk",
        summary: "Checked in with recent HbA1c & comprehensive metabolic panel.",
        plan: "Review lab trends and titrate evening Metformin if needed.",
      },
    ],
  },
  {
    id: "pt-2043",
    mrn: "MRN-2043",
    name: "Zoya Rehman",
    age: 9,
    sex: "Female",
    bloodType: "A+",
    department: "Pediatrics",
    physician: "Dr. Nadia Javed",
    status: "Checked In",
    priority: "Priority",
    appointmentTime: "10:15 AM",
    chiefComplaint: "Low-grade fever and seasonal wheezing since yesterday",
    allergies: ["Peanuts"],
    vitals: {
      bp: "102/66",
      heartRate: 96,
      spo2: 96,
      tempF: 100.4,
      recordedAt: "10:02 AM",
    },
    medications: [
      { name: "Albuterol Inhaler", dosage: "90 mcg", frequency: "PRN wheezing" },
    ],
    notes: [
      {
        id: "n-4",
        timestamp: "Today · 10:04 AM",
        author: "Nurse Bilal Ahmad",
        summary: "Mild expiratory wheeze noted; accompanied by mother.",
        plan: "Evaluate oxygen saturation and nebulizer response.",
      },
    ],
  },
  {
    id: "pt-2044",
    mrn: "MRN-2044",
    name: "David Carter",
    age: 46,
    sex: "Male",
    bloodType: "AB+",
    department: "Orthopedics",
    physician: "Dr. Faisal Mehmood",
    status: "Scheduled",
    priority: "Routine",
    appointmentTime: "11:00 AM",
    chiefComplaint: "Post-op week 6 ACL reconstruction mobility check",
    allergies: ["Ibuprofen"],
    vitals: {
      bp: "118/76",
      heartRate: 68,
      spo2: 99,
      tempF: 98.1,
      recordedAt: "Prior visit",
    },
    medications: [
      { name: "Acetaminophen", dosage: "500 mg", frequency: "PRN soreness" },
    ],
    notes: [
      {
        id: "n-5",
        timestamp: "Dec 12 · 02:30 PM",
        author: "Dr. Faisal Mehmood",
        summary: "Incision well healed; flexion reached 115 degrees in PT.",
        plan: "Advance resistance training if swelling remains minimal.",
      },
    ],
  },
  {
    id: "pt-2045",
    mrn: "MRN-2045",
    name: "Sadia Nawaz",
    age: 29,
    sex: "Female",
    bloodType: "A-",
    department: "Dermatology",
    physician: "Dr. Sara Malik",
    status: "Scheduled",
    priority: "Routine",
    appointmentTime: "11:30 AM",
    chiefComplaint: "Follow-up on contact dermatitis treatment",
    allergies: ["Latex"],
    vitals: {
      bp: "114/72",
      heartRate: 70,
      spo2: 99,
      tempF: 98.3,
      recordedAt: "Prior visit",
    },
    medications: [
      { name: "Hydrocortisone 1%", dosage: "Topical", frequency: "Twice daily" },
    ],
    notes: [
      {
        id: "n-6",
        timestamp: "Dec 05 · 04:00 PM",
        author: "Dr. Sara Malik",
        summary: "Patch testing confirmed latex sensitivity.",
        plan: "Assess skin barrier recovery and taper topical steroid.",
      },
    ],
  },
  {
    id: "pt-2046",
    mrn: "MRN-2046",
    name: "Tariq Mahmood",
    age: 63,
    sex: "Male",
    bloodType: "O-",
    department: "Cardiology",
    physician: "Dr. Kamran Aziz",
    status: "Completed",
    priority: "Routine",
    appointmentTime: "08:45 AM",
    chiefComplaint: "Annual echocardiogram & lipid panel review",
    allergies: [],
    vitals: {
      bp: "122/78",
      heartRate: 66,
      spo2: 98,
      tempF: 98.0,
      recordedAt: "08:35 AM",
    },
    medications: [
      { name: "Losartan", dosage: "50 mg", frequency: "Once daily" },
      { name: "Low-dose Aspirin", dosage: "81 mg", frequency: "Once daily" },
    ],
    notes: [
      {
        id: "n-7",
        timestamp: "Today · 09:05 AM",
        author: "Dr. Kamran Aziz",
        summary: "Echo ejection fraction stable at 60%. LDL improved to 82 mg/dL.",
        plan: "Continue current therapy; schedule 6-month routine follow-up.",
      },
    ],
  },
];
