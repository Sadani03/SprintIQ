import {
  Activity,
  CheckCircle2,
  AlertTriangle,
  TrendingUp,
  HeartPulse,
  WalletCards,
} from "lucide-react";

const cards = [
  {
    title: "Sprint Progress",
    value: "68%",
    description: "32 of 47 story points",
    icon: Activity,
  },
  {
    title: "Velocity",
    value: "42",
    description: "+8 vs last sprint",
    icon: TrendingUp,
  },
  {
    title: "Tasks Completed",
    value: "56",
    description: "+12 this sprint",
    icon: CheckCircle2,
  },
  {
    title: "Overdue Tasks",
    value: "7",
    description: "3 high priority",
    icon: AlertTriangle,
  },
  {
    title: "Project Health",
    value: "Good",
    description: "On track",
    icon: HeartPulse,
  },
  {
    title: "Budget Variance",
    value: "-5.2%",
    description: "$2,600 under budget",
    icon: WalletCards,
  },
];

export function KpiCards() {
  return (
    <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-6">
      {cards.map((card) => {
        const Icon = card.icon;

        return (
          <div
            key={card.title}
            className="rounded-xl border bg-white p-4 shadow-sm"
          >
            <div className="mb-3 flex items-center gap-3">
              <div className="rounded-lg bg-violet-100 p-2 text-violet-600">
                <Icon size={20} />
              </div>

              <p className="text-sm text-slate-500">{card.title}</p>
            </div>

            <p className="text-2xl font-semibold text-slate-900">
              {card.value}
            </p>

            <p className="mt-1 text-xs text-slate-500">{card.description}</p>
          </div>
        );
      })}
    </div>
  );
}