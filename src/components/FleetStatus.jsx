export default function FleetStatus({ statuses, totalCars, avgTripMins }) {
  return (
    <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 shadow-card">
      <h3 className="text-base font-bold text-slate-800 dark:text-slate-100">Live Fleet Status</h3>
      <p className="mb-4 text-xs text-slate-400 dark:text-slate-500">Current breakdown of total {totalCars} vehicles</p>

      <div className="space-y-4">
        {statuses.map((s) => (
          <div key={s.label}>
            <div className="mb-1 flex items-center justify-between text-sm">
              <span className="flex items-center gap-2 text-slate-600 dark:text-slate-300">
                <span className={`h-2 w-2 rounded-full ${s.dot}`} />
                {s.label}
              </span>
              <span className="font-medium text-slate-700 dark:text-slate-200">
                {s.count} Cars ({s.pct}%)
              </span>
            </div>
            <div className="h-1.5 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
              <div className={`h-full rounded-full ${s.color}`} style={{ width: `${s.pct}%` }} />
            </div>
          </div>
        ))}
      </div>

      <div className="mt-5 flex items-center justify-between border-t border-slate-100 dark:border-slate-800 pt-3 text-xs">
        <span className="text-slate-400 dark:text-slate-500">Average turnaround: {avgTripMins} mins</span>
        <button className="font-medium text-wine-600 hover:underline">Edit Layout &gt;</button>
      </div>
    </div>
  )
}