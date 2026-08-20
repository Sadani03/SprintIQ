import { Send, Sparkles } from "lucide-react";

const suggestions = [
  "Summarize sprint status",
  "What is putting Sprint 4 at risk?",
  "Show overloaded team members",
  "Suggest priorities for backlog",
  "Generate weekly stakeholder report",
];

export function AIAssistant() {
  return (
    <section className="rounded-xl border bg-white p-5 shadow-sm">
      <div className="mb-4 flex items-center gap-2">
        <Sparkles size={18} className="text-violet-600" />

        <h2 className="text-base font-semibold text-slate-900">
          AI Assistant
        </h2>

        <span className="rounded-full bg-violet-100 px-2 py-0.5 text-[10px] font-medium text-violet-700">
          Beta
        </span>
      </div>

      <p className="mb-4 text-sm text-slate-500">
        Ask anything about your project.
      </p>

      <div className="space-y-2">
        {suggestions.map((suggestion) => (
          <button
            key={suggestion}
            className="w-full rounded-lg border px-3 py-2 text-left text-xs text-slate-700 transition hover:bg-slate-50"
          >
            {suggestion}
          </button>
        ))}
      </div>

      <div className="mt-4 flex items-center gap-2 rounded-lg border p-2">
        <input
          placeholder="Ask SprintIQ..."
          className="flex-1 bg-transparent px-2 text-sm outline-none"
        />

        <button className="rounded-lg bg-violet-600 p-2 text-white">
          <Send size={16} />
        </button>
      </div>
    </section>
  );
}