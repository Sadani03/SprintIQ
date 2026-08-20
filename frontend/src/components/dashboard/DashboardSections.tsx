export function DashboardSections() {
  return (
    <div className="grid gap-4 xl:grid-cols-3">
      <div className="rounded-xl border bg-white p-5 shadow-sm xl:col-span-2">
        <h2 className="text-base font-semibold">Sprint Burndown</h2>

        <div className="mt-6 flex h-64 items-center justify-center rounded-lg bg-slate-50 text-sm text-slate-400">
          Burndown chart will go here
        </div>
      </div>

      <div className="rounded-xl border bg-white p-5 shadow-sm">
        <h2 className="text-base font-semibold">Overdue Tasks</h2>

        <div className="mt-4 space-y-3">
          <div className="rounded-lg bg-slate-50 p-3 text-sm">
            TASK-104 — Fix payment gateway error
          </div>

          <div className="rounded-lg bg-slate-50 p-3 text-sm">
            TASK-115 — Implement email notifications
          </div>

          <div className="rounded-lg bg-slate-50 p-3 text-sm">
            TASK-132 — Data validation on forms
          </div>
        </div>
      </div>
    </div>
  );
}