import PageHeader from '../components/PageHeader.jsx'
import { branchHours } from '../data/mockData.js'

export default function BranchHoursPage() {
  return (
    <>
      <PageHeader title="Branch Hours" description="Operating hours for each branch, weekdays vs weekends" />

      <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-card">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[720px] text-left text-sm">
            <thead>
              <tr className="border-b border-slate-100 text-xs uppercase tracking-wide text-slate-400">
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
                <tr key={b.id} className="border-b border-slate-50 last:border-0">
                  <td className="py-3 pr-4 font-medium text-slate-800">{b.name}</td>
                  <td className="py-3 pr-4 text-slate-600">{b.weekdayOpen}</td>
                  <td className="py-3 pr-4 text-slate-600">{b.weekdayClose}</td>
                  <td className="py-3 pr-4 text-slate-600">{b.weekendOpen}</td>
                  <td className="py-3 pr-4 text-slate-600">{b.weekendClose}</td>
                  <td className="py-3 pr-4 text-slate-500">{b.timezone}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </>
  )
}
