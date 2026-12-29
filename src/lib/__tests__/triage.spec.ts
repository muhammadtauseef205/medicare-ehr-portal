import { describe, expect, it } from "vitest";
import { INITIAL_PATIENTS } from "@/data/patients";
import {
  buildNewPatientRecord,
  computeTriageStats,
  filterPatients,
} from "@/lib/triage";

describe("MediCare Desk clinical triage helpers", () => {
  it("computes accurate roster and active urgent counts", () => {
    const stats = computeTriageStats(INITIAL_PATIENTS);

    expect(stats.total).toBe(INITIAL_PATIENTS.length);
    expect(stats.waiting).toBe(2);
    expect(stats.inConsult).toBe(1);
    expect(stats.completed).toBe(1);
    expect(stats.urgent).toBe(1);

    // Completing an urgent patient should remove them from active urgent count
    const allCompleted = INITIAL_PATIENTS.map((p) => ({
      ...p,
      status: "Completed" as const,
    }));
    expect(computeTriageStats(allCompleted).urgent).toBe(0);
  });

  it("filters patients by visit status and department", () => {
    const checkedIn = filterPatients(INITIAL_PATIENTS, {
      status: "Checked In",
      department: "All",
      searchQuery: "",
    });
    expect(checkedIn).toHaveLength(2);
    expect(checkedIn.every((p) => p.status === "Checked In")).toBe(true);

    const cardiology = filterPatients(INITIAL_PATIENTS, {
      status: "All",
      department: "Cardiology",
      searchQuery: "",
    });
    expect(cardiology).toHaveLength(2);
    expect(cardiology.every((p) => p.department === "Cardiology")).toBe(true);
  });

  it("searches patients across name, MRN, physician, and chief complaint", () => {
    const byMrn = filterPatients(INITIAL_PATIENTS, {
      status: "All",
      department: "All",
      searchQuery: "mrn-2043",
    });
    expect(byMrn).toHaveLength(1);
    expect(byMrn[0]?.name).toBe("Zoya Rehman");

    const byComplaint = filterPatients(INITIAL_PATIENTS, {
      status: "All",
      department: "All",
      searchQuery: "acl reconstruction",
    });
    expect(byComplaint).toHaveLength(1);
    expect(byComplaint[0]?.id).toBe("pt-2044");
  });

  it("builds a checked-in synthetic patient record with intake note and allergies", () => {
    const record = buildNewPatientRecord(
      {
        name: "Hamza Tariq",
        age: 34,
        sex: "Male",
        bloodType: "O+",
        department: "Internal Medicine",
        physician: "Dr. Hina Qureshi",
        priority: "Priority",
        appointmentTime: "12:00 PM",
        chiefComplaint: "Annual physical and lab review",
        allergies: ["Penicillin"],
      },
      INITIAL_PATIENTS.length,
      1700000000000,
    );

    expect(record.id).toBe("pt-1700000000000");
    expect(record.mrn).toBe(`MRN-${2047 + INITIAL_PATIENTS.length}`);
    expect(record.status).toBe("Checked In");
    expect(record.allergies).toEqual(["Penicillin"]);
    expect(record.notes).toHaveLength(1);
    expect(record.notes[0]?.summary).toContain("Annual physical");
  });
});
