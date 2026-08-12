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

      <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-card">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[860px] text-left text-sm">
            <thead>
              <tr className="border-b border-slate-100 text-xs uppercase tracking-wide text-slate-400">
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
                <tr key={b.id} className="border-b border-slate-50 last:border-0">
                  <td className="py-3 pr-4">
                    <div className="font-medium text-slate-800">{b.name}</div>
                    <div className="text-xs text-slate-400">{b.location}</div>
                  </td>
                  <td className="py-3 pr-4 text-slate-600">{b.manager}</td>
                  <td className="py-3 pr-4 text-slate-600">{b.contact}</td>
                  <td className="py-3 pr-4 text-slate-600">{b.email}</td>
                  <td className="py-3 pr-4 text-slate-600">{b.city}</td>
                  <td className="py-3 pr-4">
                    <span
                      className={`rounded-full px-2.5 py-1 text-xs font-semibold ${
                        b.status === 'BUSY' ? 'bg-rose-50 text-rose-600' : 'bg-emerald-50 text-emerald-600'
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
