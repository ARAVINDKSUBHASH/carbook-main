import PageHeader from '../components/PageHeader.jsx'
import { branchHours } from '../data/mockData.js'

export default function BranchHoursPage() {
  return (
    <>
      <PageHeader title="Branch Hours" description="Operating hours for each branch, weekdays vs weekends" />

      <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 shadow-card">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[720px] text-left text-sm">
            <thead>
              <tr className="border-b border-slate-100 dark:border-slate-800 text-xs uppercase tracking-wide text-slate-400 dark:text-slate-500">
                <th className="pb-2 pr-4 font-semibold">Branch</th>
                <th className="pb-2 pr-4 font-semibold">Weekday Open</th>
                <th className="pb-2 pr-4 font-semibold">Weekday Close</th>
                <th className="pb-2 pr-4 font-semibold">Weekend Open</th>
                <th className="pb-2 pr-4 font-semibold">Weekend Close</th>
                <th className="pb-2 pr-4 font-semibold">Timezone</th>
              </tr>
            </thead>
            <tbody>
              {branchHours.map((b) => (
                <tr key={b.id} className="border-b border-slate-50 dark:border-slate-800/60 last:border-0">
                  <td className="py-3 pr-4 font-medium text-slate-800 dark:text-slate-100">{b.name}</td>
                  <td className="py-3 pr-4 text-slate-600 dark:text-slate-300">{b.weekdayOpen}</td>
                  <td className="py-3 pr-4 text-slate-600 dark:text-slate-300">{b.weekdayClose}</td>
                  <td className="py-3 pr-4 text-slate-600 dark:text-slate-300">{b.weekendOpen}</td>
                  <td className="py-3 pr-4 text-slate-600 dark:text-slate-300">{b.weekendClose}</td>
                  <td className="py-3 pr-4 text-slate-500 dark:text-slate-400">{b.timezone}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </>
  )
}