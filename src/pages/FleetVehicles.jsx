import { useMemo, useState } from 'react'
import { Search, Plus } from 'lucide-react'
import PageHeader from '../components/PageHeader.jsx'
import { vehiclesFull, vehicleStatusStyles } from '../data/mockData.js'

const FILTERS = ['All', 'On Trip', 'Reserved', 'Available', 'Servicing']

export default function FleetVehicles() {
  const [query, setQuery] = useState('')
  const [status, setStatus] = useState('All')

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    return vehiclesFull.filter((v) => {
      const matchesStatus = status === 'All' || v.status === status
      const matchesQuery =
        !q || v.model.toLowerCase().includes(q) || v.plate.toLowerCase().includes(q) || v.branch.toLowerCase().includes(q)
      return matchesStatus && matchesQuery
    })
  }, [query, status])

  return (
    <>
      <PageHeader
        title="Vehicle Details"
        description="Every vehicle in the fleet, its status, and where it's parked"
        action={
          <button className="flex items-center gap-1.5 rounded-lg bg-wine-600 px-3 py-2 text-sm font-medium text-white hover:bg-wine-500">
            <Plus className="h-3.5 w-3.5" />
            Add Vehicle
          </button>
        }
      />

      <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-card">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <div className="relative max-w-sm flex-1">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search model, plate, branch..."
              className="w-full rounded-lg border border-slate-200 py-2 pl-9 pr-3 text-sm placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-wine-100"
            />
          </div>
          <div className="flex gap-1 rounded-lg bg-slate-100 p-1">
            {FILTERS.map((f) => (
              <button
                key={f}
                onClick={() => setStatus(f)}
                className={`rounded-md px-3 py-1 text-xs font-medium transition-colors ${
                  status === f ? 'bg-slate-900 text-white' : 'text-slate-500 hover:text-slate-700'
                }`}
              >
                {f}
              </button>
            ))}
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[760px] text-left text-sm">
            <thead>
              <tr className="border-b border-slate-100 text-xs uppercase tracking-wide text-slate-400">
                <th className="pb-2 pr-4 font-semibold">Vehicle</th>
                <th className="pb-2 pr-4 font-semibold">Type</th>
                <th className="pb-2 pr-4 font-semibold">Branch</th>
                <th className="pb-2 pr-4 font-semibold">Odometer</th>
                <th className="pb-2 pr-4 font-semibold">Daily Rate</th>
                <th className="pb-2 pr-4 font-semibold">Status</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((v) => (
                <tr key={v.id} className="border-b border-slate-50 last:border-0">
                  <td className="py-3 pr-4">
                    <div className="font-medium text-slate-800">{v.model}</div>
                    <div className="text-xs text-slate-400">{v.plate}</div>
                  </td>
                  <td className="py-3 pr-4 text-slate-600">{v.type}</td>
                  <td className="py-3 pr-4 text-slate-600">{v.branch}</td>
                  <td className="py-3 pr-4 text-slate-500">{v.odometer}</td>
                  <td className="py-3 pr-4 text-slate-600">${v.dailyRate}/day</td>
                  <td className="py-3 pr-4">
                    <span
                      className={`rounded-full px-2.5 py-1 text-xs font-semibold ${vehicleStatusStyles[v.status]}`}
                    >
                      {v.status}
                    </span>
                  </td>
                </tr>
              ))}
              {filtered.length === 0 && (
                <tr>
                  <td colSpan={6} className="py-8 text-center text-sm text-slate-400">
                    No vehicles match your filters.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <div className="mt-4 text-xs text-slate-400">
          Showing {filtered.length} of {vehiclesFull.length} vehicles
        </div>
      </div>
    </>
  )
}
