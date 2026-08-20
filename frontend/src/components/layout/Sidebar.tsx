"use client";

import {
  LayoutDashboard,
  FolderKanban,
  ListTodo,
  ClipboardList,
  CalendarDays,
  Columns3,
  Layers3,
  BarChart3,
  ShieldAlert,
  CircleAlert,
  FileClock,
  FileText,
  Sparkles,
} from "lucide-react";

const menuItems = [
  { label: "Dashboard", icon: LayoutDashboard },
  { label: "Projects", icon: FolderKanban },
  { label: "My Work", icon: ListTodo },
  { label: "Backlog", icon: ClipboardList },
  { label: "Sprints", icon: CalendarDays },
  { label: "Board", icon: Columns3 },
  { label: "Epics", icon: Layers3 },
  { label: "Reports", icon: BarChart3 },
  { label: "Risks", icon: ShieldAlert },
  { label: "Issues", icon: CircleAlert },
  { label: "Change Requests", icon: FileClock },
  { label: "Documents", icon: FileText },
  { label: "AI Assistant", icon: Sparkles },
];

export function Sidebar() {
  return (
    <aside className="flex min-h-screen w-64 flex-col bg-slate-950 text-white">
      <div className="flex h-16 items-center border-b border-slate-800 px-6">
        <div className="flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-violet-600 font-bold">
            S
          </div>

          <span className="text-xl font-semibold">SprintIQ</span>
        </div>
      </div>

      <div className="border-b border-slate-800 px-4 py-4">
        <div className="rounded-xl bg-slate-900 px-4 py-3">
          <p className="text-sm font-medium">Acme Health</p>
          <p className="text-xs text-slate-400">Workspace</p>
        </div>
      </div>

      <nav className="flex-1 space-y-1 px-3 py-4">
        {menuItems.map((item, index) => {
          const Icon = item.icon;

          return (
            <button
              key={item.label}
              className={`flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm transition ${
                index === 0
                  ? "bg-violet-600 text-white"
                  : "text-slate-300 hover:bg-slate-900 hover:text-white"
              }`}
            >
              <Icon size={18} />
              {item.label}
            </button>
          );
        })}
      </nav>

      <div className="border-t border-slate-800 p-4">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-slate-700">
            KP
          </div>

          <div>
            <p className="text-sm font-medium">Kasun Perera</p>
            <p className="text-xs text-slate-400">Project Manager</p>
          </div>
        </div>
      </div>
    </aside>
  );
}