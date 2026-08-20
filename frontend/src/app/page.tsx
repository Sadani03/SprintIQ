import { Sidebar } from "@/components/layout/Sidebar";
import { Topbar } from "@/components/layout/Topbar";
import { KpiCards } from "@/components/dashboard/KpiCards";
import { DashboardSections } from "@/components/dashboard/DashboardSections";
import { SprintBoard } from "@/components/dashboard/SprintBoard";
import { TeamWorkload } from "@/components/dashboard/TeamWorkload";
import { AIAssistant } from "@/components/dashboard/AIAssistant";

export default function Home() {
  return (
    <div className="flex min-h-screen bg-slate-50">
      <Sidebar />

      <div className="flex min-w-0 flex-1 flex-col">
        <Topbar />

        <main className="flex-1 space-y-6 p-6">
          <KpiCards />

          <DashboardSections />

          <SprintBoard />

          <div className="grid gap-6 xl:grid-cols-3">
            <div className="xl:col-span-2">
              <TeamWorkload />
            </div>

            <AIAssistant />
          </div>
        </main>
      </div>
    </div>
  );
}