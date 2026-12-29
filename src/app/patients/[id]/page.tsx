import { Suspense } from "react";
import { Footer } from "@/components/Footer";
import { PatientDetailView } from "@/components/PatientDetailView";
import { ScheduleVisitModal } from "@/components/ScheduleVisitModal";
import { ToastStack } from "@/components/ToastStack";
import { TopBar } from "@/components/TopBar";
import { INITIAL_PATIENTS } from "@/data/patients";

export function generateStaticParams() {
  return INITIAL_PATIENTS.map((patient) => ({ id: patient.id }));
}

export default function PatientChartPage() {
  return (
    <div className="flex min-h-screen flex-col bg-[#f8fafc] text-slate-900 dark:bg-[#071117] dark:text-slate-100">
      <TopBar />

      <main className="mx-auto w-full max-w-5xl flex-1 px-4 py-6 sm:px-6 lg:px-8">
        <Suspense
          fallback={
            <div className="rounded-3xl border border-slate-200 bg-white p-8 text-sm text-slate-500 dark:border-slate-800 dark:bg-[#0c1a22]/85">
              Loading patient chart...
            </div>
          }
        >
          <PatientDetailView />
        </Suspense>
      </main>

      <Footer />
      <ScheduleVisitModal />
      <ToastStack />
    </div>
  );
}
