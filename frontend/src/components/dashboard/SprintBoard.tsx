const columns = [
  {
    title: "TO DO",
    tasks: [
      ["USER-128", "Design booking flow"],
      ["USER-129", "Implement search filters"],
      ["TASK-161", "Setup E2E tests"],
    ],
  },
  {
    title: "IN PROGRESS",
    tasks: [
      ["USER-123", "User login with OAuth"],
      ["TASK-142", "API rate limiting"],
      ["TASK-143", "Refactor auth service"],
    ],
  },
  {
    title: "IN REVIEW",
    tasks: [
      ["USER-112", "Book appointment"],
      ["TASK-150", "Email notifications"],
    ],
  },
  {
    title: "TESTING",
    tasks: [
      ["USER-118", "Reschedule appointment"],
      ["TASK-159", "Payment flow E2E test"],
    ],
  },
  {
    title: "DONE",
    tasks: [
      ["USER-101", "Search doctors"],
      ["TASK-120", "Database schema"],
      ["TASK-121", "Initial UI setup"],
    ],
  },
];

export function SprintBoard() {
  return (
    <section className="rounded-xl border bg-white p-5 shadow-sm">
      <div className="mb-4 flex items-center justify-between">
        <h2 className="text-base font-semibold text-slate-900">
          Sprint Board
        </h2>

        <button className="text-xs font-medium text-violet-600">
          View board
        </button>
      </div>

      <div className="grid gap-4 lg:grid-cols-5">
        {columns.map((column) => (
          <div
            key={column.title}
            className="rounded-xl bg-slate-50 p-3"
          >
            <div className="mb-3 flex items-center justify-between">
              <p className="text-xs font-semibold text-slate-500">
                {column.title}
              </p>

              <span className="rounded-full bg-white px-2 py-0.5 text-xs text-slate-500">
                {column.tasks.length}
              </span>
            </div>

            <div className="space-y-3">
              {column.tasks.map(([id, title]) => (
                <div
                  key={id}
                  className="rounded-lg border bg-white p-3 shadow-sm"
                >
                  <p className="text-[11px] font-medium text-slate-400">
                    {id}
                  </p>

                  <p className="mt-1 text-sm font-medium text-slate-800">
                    {title}
                  </p>
                </div>
              ))}
            </div>

            <button className="mt-3 text-xs font-medium text-violet-600">
              + Add task
            </button>
          </div>
        ))}
      </div>
    </section>
  );
}