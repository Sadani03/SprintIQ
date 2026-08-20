const members = [
  {
    name: "Kasun Perera",
    role: "Project Manager",
    capacity: 40,
    committed: 32,
    remaining: 8,
    workload: 80,
  },
  {
    name: "Nimal Fernando",
    role: "Developer",
    capacity: 40,
    committed: 48,
    remaining: -8,
    workload: 120,
  },
  {
    name: "Amal Jayasinghe",
    role: "Developer",
    capacity: 40,
    committed: 24,
    remaining: 16,
    workload: 60,
  },
  {
    name: "Sanduni Silva",
    role: "QA Engineer",
    capacity: 40,
    committed: 28,
    remaining: 12,
    workload: 70,
  },
];

export function TeamWorkload() {
  return (
    <section className="rounded-xl border bg-white p-5 shadow-sm">
      <div className="mb-4 flex items-center justify-between">
        <h2 className="text-base font-semibold text-slate-900">
          Team Workload
        </h2>

        <button className="text-xs font-medium text-violet-600">
          View all
        </button>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead>
            <tr className="border-b text-xs text-slate-500">
              <th className="pb-3 font-medium">Member</th>
              <th className="pb-3 font-medium">Role</th>
              <th className="pb-3 font-medium">Capacity</th>
              <th className="pb-3 font-medium">Committed</th>
              <th className="pb-3 font-medium">Remaining</th>
              <th className="pb-3 font-medium">Workload</th>
            </tr>
          </thead>

          <tbody>
            {members.map((member) => (
              <tr key={member.name} className="border-b last:border-0">
                <td className="py-4 font-medium text-slate-800">
                  {member.name}
                </td>

                <td className="py-4 text-slate-500">{member.role}</td>

                <td className="py-4">{member.capacity}</td>

                <td className="py-4">{member.committed}</td>

                <td
                  className={`py-4 ${
                    member.remaining < 0 ? "text-red-500" : ""
                  }`}
                >
                  {member.remaining}
                </td>

                <td className="py-4">
                  <div className="flex items-center gap-3">
                    <div className="h-2 w-28 rounded-full bg-slate-200">
                      <div
                        className={`h-2 rounded-full ${
                          member.workload > 100
                            ? "bg-red-500"
                            : "bg-emerald-500"
                        }`}
                        style={{
                          width: `${Math.min(member.workload, 100)}%`,
                        }}
                      />
                    </div>

                    <span>{member.workload}%</span>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}