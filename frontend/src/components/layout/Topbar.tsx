"use client";

import { Bell, Search, CircleHelp } from "lucide-react";

export function Topbar() {
  return (
    <header className="flex h-16 items-center justify-between border-b bg-white px-6">
      <div>
        <h1 className="text-xl font-semibold text-slate-900">Dashboard</h1>
        <p className="text-sm text-slate-500">
          Overview of your projects and sprints
        </p>
      </div>

      <div className="flex items-center gap-4">
        <div className="hidden items-center gap-2 rounded-lg border px-3 py-2 md:flex">
          <Search size={17} className="text-slate-400" />

          <input
            placeholder="Search..."
            className="w-40 bg-transparent text-sm outline-none"
          />
        </div>

        <button className="text-slate-600">
          <Bell size={20} />
        </button>

        <button className="text-slate-600">
          <CircleHelp size={20} />
        </button>

        <div className="flex h-9 w-9 items-center justify-center rounded-full bg-slate-200 text-sm font-medium">
          KP
        </div>
      </div>
    </header>
  );
}