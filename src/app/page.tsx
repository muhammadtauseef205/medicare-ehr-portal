import { Footer } from "@/components/Footer";
import { PatientChartPanel } from "@/components/PatientChartPanel";
import { PatientQueueList } from "@/components/PatientQueueList";
import { ScheduleVisitModal } from "@/components/ScheduleVisitModal";
import { ToastStack } from "@/components/ToastStack";
import { TopBar } from "@/components/TopBar";
import { TriageStatsBar } from "@/components/TriageStatsBar";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col bg-[#f8fafc] text-slate-900 dark:bg-[#071117] dark:text-slate-100">
      <TopBar />

      <main className="mx-auto w-full max-w-7xl flex-1 space-y-6 px-4 py-6 sm:px-6 lg:px-8">
        <TriageStatsBar />

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-4">
            <PatientQueueList />
          </div>
          <div className="lg:col-span-8">
            <PatientChartPanel />
          </div>
        </div>
      </main>

      <Footer />
      <ScheduleVisitModal />
      <ToastStack />
    </div>
  );
}
