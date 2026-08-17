export default function StatCard({ label, value, icon: Icon, iconBg, trend, trendUp, footnote }) {
  return (
    <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 shadow-card">
      <div className="flex items-start justify-between">
        <span className="text-xs font-semibold uppercase tracking-wide text-slate-400 dark:text-slate-500">{label}</span>
        <div className={`flex h-9 w-9 items-center justify-center rounded-lg ${iconBg}`}>
          <Icon className="h-4 w-4" />
        </div>
      </div>
      <div className="mt-2 text-2xl font-bold text-slate-800 dark:text-slate-100">{value}</div>
      {trend && (
        <div className={`mt-1 text-xs font-medium ${trendUp ? 'text-emerald-600' : 'text-rose-500'}`}>
          {trendUp ? '↗' : '↘'} {trend}
        </div>
      )}
      {footnote && <div className="mt-1 text-xs text-slate-400 dark:text-slate-500">{footnote}</div>}
    </div>
  )
}