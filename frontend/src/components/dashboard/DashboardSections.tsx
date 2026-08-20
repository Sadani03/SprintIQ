"use client";

import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
} from "recharts";

const burndownData = [
  { day: "May 12", ideal: 50, actual: 50 },
  { day: "May 14", ideal: 42, actual: 48 },
  { day: "May 16", ideal: 34, actual: 41 },
  { day: "May 18", ideal: 26, actual: 35 },
  { day: "May 20", ideal: 18, actual: 29 },
  { day: "May 22", ideal: 10, actual: 17 },
  { day: "May 25", ideal: 0, actual: 5 },
];

const velocityData = [
  { sprint: "Sprint 1", velocity: 28 },
  { sprint: "Sprint 2", velocity: 36 },
  { sprint: "Sprint 3", velocity: 31 },
  { sprint: "Sprint 4", velocity: 42 },
  { sprint: "Sprint 5", velocity: 45 },
  { sprint: "Sprint 6", velocity: 42 },
];

export function DashboardSections() {
  return (
    <div className="grid gap-4 xl:grid-cols-3">
      <div className="rounded-xl border bg-white p-5 shadow-sm xl:col-span-2">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-base font-semibold text-slate-900">
            Sprint Burndown
          </h2>

          <div className="flex gap-4 text-xs text-slate-500">
            <span>Ideal</span>
            <span>Actual</span>
          </div>
        </div>

        <div className="h-72 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={burndownData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="day" fontSize={12} />
              <YAxis fontSize={12} />
              <Tooltip />
              <Line
                type="monotone"
                dataKey="ideal"
                stroke="#94a3b8"
                strokeDasharray="5 5"
                strokeWidth={2}
                dot={false}
              />
              <Line
                type="monotone"
                dataKey="actual"
                stroke="#2563eb"
                strokeWidth={3}
                dot={{ r: 3 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="rounded-xl border bg-white p-5 shadow-sm">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-base font-semibold text-slate-900">
            Overdue Tasks
          </h2>

          <button className="text-xs font-medium text-violet-600">
            View all
          </button>
        </div>

        <div className="space-y-4">
          {[
            ["TASK-104", "Fix payment gateway error", "2 days"],
            ["TASK-115", "Implement email notifications", "1 day"],
            ["TASK-132", "Data validation on forms", "1 day"],
            ["TASK-146", "Update invoice calculations", "3 days"],
            ["TASK-157", "Refactor user service", "5 days"],
          ].map(([id, task, time]) => (
            <div
              key={id}
              className="flex items-start justify-between gap-3 text-sm"
            >
              <div>
                <p className="font-medium text-slate-800">{task}</p>
                <p className="text-xs text-slate-400">{id}</p>
              </div>

              <span className="text-xs font-medium text-red-500">{time}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="rounded-xl border bg-white p-5 shadow-sm xl:col-span-2">
        <h2 className="mb-4 text-base font-semibold text-slate-900">
          Velocity
        </h2>

        <div className="h-64 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={velocityData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="sprint" fontSize={12} />
              <YAxis fontSize={12} />
              <Tooltip />
              <Bar dataKey="velocity" fill="#7c3aed" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="rounded-xl border bg-white p-5 shadow-sm">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-base font-semibold text-slate-900">Top Risks</h2>

          <button className="text-xs font-medium text-violet-600">
            View all
          </button>
        </div>

        <div className="space-y-3">
          {[
            ["Payment gateway integration delay", "Critical"],
            ["Third party API rate limits", "High"],
            ["Resource availability", "Medium"],
            ["Data migration complexity", "Medium"],
            ["Security compliance", "Low"],
          ].map(([risk, level]) => (
            <div
              key={risk}
              className="flex items-center justify-between rounded-lg bg-slate-50 px-3 py-3"
            >
              <p className="text-sm text-slate-700">{risk}</p>

              <span className="text-xs font-medium text-slate-500">
                {level}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}