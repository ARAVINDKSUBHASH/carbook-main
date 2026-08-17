import { Plus } from 'lucide-react'
import PageHeader from '../components/PageHeader.jsx'
import { branchDetails } from '../data/mockData.js'

export default function BranchDetailsPage() {
  return (
    <>
      <PageHeader
        title="Branch Details"
        description="Manage your rental branch locations and contacts"
        action={
          <button className="flex items-center gap-1.5 rounded-lg bg-wine-600 px-3 py-2 text-sm font-medium text-white hover:bg-wine-500">
            <Plus className="h-3.5 w-3.5" />
            Add Branch
          </button>
        }
      />

      <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 shadow-card">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[860px] text-left text-sm">
            <thead>
              <tr className="border-b border-slate-100 dark:border-slate-800 text-xs uppercase tracking-wide text-slate-400 dark:text-slate-500">
                <th className="pb-2 pr-4 font-semibold">Branch</th>
                <th className="pb-2 pr-4 font-semibold">Manager</th>
                <th className="pb-2 pr-4 font-semibold">Contact</th>
                <th className="pb-2 pr-4 font-semibold">Email</th>
                <th className="pb-2 pr-4 font-semibold">City</th>
                <th className="pb-2 pr-4 font-semibold">Status</th>
              </tr>
            </thead>
            <tbody>
              {branchDetails.map((b) => (
                <tr key={b.id} className="border-b border-slate-50 dark:border-slate-800/60 last:border-0">
                  <td className="py-3 pr-4">
                    <div className="font-medium text-slate-800 dark:text-slate-100">{b.name}</div>
                    <div className="text-xs text-slate-400 dark:text-slate-500">{b.location}</div>
                  </td>
                  <td className="py-3 pr-4 text-slate-600 dark:text-slate-300">{b.manager}</td>
                  <td className="py-3 pr-4 text-slate-600 dark:text-slate-300">{b.contact}</td>
                  <td className="py-3 pr-4 text-slate-600 dark:text-slate-300">{b.email}</td>
                  <td className="py-3 pr-4 text-slate-600 dark:text-slate-300">{b.city}</td>
                  <td className="py-3 pr-4">
                    <span
                      className={`rounded-full px-2.5 py-1 text-xs font-semibold ${
                        b.status === 'BUSY' ? 'bg-rose-50 dark:bg-rose-500/10 text-rose-600 dark:text-rose-400' : 'bg-emerald-50 dark:bg-emerald-500/10 text-emerald-600 dark:text-emerald-400'
                      }`}
                    >
                      {b.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </>
  )
}