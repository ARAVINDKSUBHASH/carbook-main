export default function BranchBreakdown({ branches }) {
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-card">
      <h3 className="text-base font-bold text-slate-800">Branch Breakdown</h3>
      <p className="mb-4 text-xs text-slate-400">Live fleet capacity per branch</p>

      <div className="max-h-[420px] space-y-4 overflow-y-auto pr-1">
        {branches.map((b) => (
          <div key={b.id} className="rounded-lg border border-slate-100 p-3.5">
            <div className="flex items-start justify-between">
              <div>
                <div className="text-sm font-semibold text-slate-800">{b.name}</div>
                <div className="text-xs text-slate-400">{b.location}</div>
              </div>
              <span
                className={`rounded-full px-2 py-0.5 text-[11px] font-semibold ${
                  b.status === 'BUSY' ? 'bg-rose-50 text-rose-600' : 'bg-emerald-50 text-emerald-600'
                }`}
              >
                {b.status}
              </span>
            </div>

            <div className="mt-3 flex items-center justify-between text-xs text-slate-500">
              <span>Utilization</span>
              <span className="font-medium text-slate-700">
                {b.utilization}% ({b.fleetLabel})
              </span>
            </div>
            <div className="mt-1 h-1.5 w-full overflow-hidden rounded-full bg-slate-100">
              <div
                className={`h-full rounded-full ${b.utilization >= 75 ? 'bg-rose-500' : 'bg-amber-400'}`}
                style={{ width: `${b.utilization}%` }}
              />
            </div>

            <div className="mt-3 flex items-center justify-between text-xs">
              <span className="text-slate-400">Today's Revenue</span>
              <span className="font-semibold text-slate-700">${b.todayRevenue.toLocaleString()}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
