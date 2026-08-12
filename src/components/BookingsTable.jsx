import { useMemo, useState } from 'react'
import { Search } from 'lucide-react'
import { statusStyles } from '../data/mockData'

const FILTERS = ['All', 'Ongoing', 'Confirmed', 'No Show', 'Cancelled']

export default function BookingsTable({ bookings, branches }) {
  const [filter, setFilter] = useState('All')
  const [branchFilter, setBranchFilter] = useState('All')
  const [query, setQuery] = useState('')

  const filtered = useMemo(() => {
    return bookings.filter((b) => {
      const matchesFilter = filter === 'All' || b.status === filter
      const matchesBranch = branchFilter === 'All' || b.branch === branchFilter
      const q = query.trim().toLowerCase()
      const matchesQuery =
        !q ||
        b.customer.toLowerCase().includes(q) ||
        b.vehicle.toLowerCase().includes(q) ||
        b.id.toLowerCase().includes(q)
      return matchesFilter && matchesBranch && matchesQuery
    })
  }, [bookings, filter, branchFilter, query])

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-card">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h3 className="text-base font-bold text-slate-800">Live Bookings</h3>
          <p className="text-xs text-slate-400">Manage pickups, status and vehicle assignment</p>
        </div>
        <div className="flex gap-1 rounded-lg bg-slate-100 p-1">
          {FILTERS.map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`rounded-md px-3 py-1 text-xs font-medium transition-colors ${
                filter === f ? 'bg-slate-900 text-white' : 'text-slate-500 hover:text-slate-700'
              }`}
            >
              {f}
            </button>
          ))}
        </div>
      </div>

      <div className="mb-4 flex flex-col gap-2 sm:flex-row sm:items-center">
        <div className="relative flex-1">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search customer name, vehicle, booking ID..."
            className="w-full rounded-lg border border-slate-200 py-2 pl-9 pr-3 text-sm placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-wine-100"
          />
        </div>
        <select
          value={branchFilter}
          onChange={(e) => setBranchFilter(e.target.value)}
          className="rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-600 focus:outline-none focus:ring-2 focus:ring-wine-100"
        >
          <option>All</option>
          {branches.map((b) => (
            <option key={b.id}>{b.name}</option>
          ))}
        </select>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full min-w-[720px] text-left text-sm">
          <thead>
            <tr className="border-b border-slate-100 text-xs uppercase tracking-wide text-slate-400">
              <th className="pb-2 pr-4 font-semibold">Customer</th>
              <th className="pb-2 pr-4 font-semibold">Branch</th>
              <th className="pb-2 pr-4 font-semibold">Vehicle</th>
              <th className="pb-2 pr-4 font-semibold">Trip Type</th>
              <th className="pb-2 pr-4 font-semibold">Pickup</th>
              <th className="pb-2 pr-4 font-semibold">Status</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((b) => (
              <tr key={b.id} className="border-b border-slate-50 last:border-0">
                <td className="py-3 pr-4">
                  <div className="flex items-center gap-2.5">
                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-wine-600/10 text-xs font-semibold text-wine-600">
                      {b.customer
                        .split(' ')
                        .map((n) => n[0])
                        .join('')}
                    </div>
                    <div>
                      <div className="font-medium text-slate-800">{b.customer}</div>
                      <div className="text-xs text-slate-400">
                        ID: {b.id} · {b.phone}
                      </div>
                    </div>
                  </div>
                </td>
                <td className="py-3 pr-4 text-slate-600">{b.branch}</td>
                <td className="py-3 pr-4 text-slate-600">{b.vehicle}</td>
                <td className="py-3 pr-4 text-slate-600">{b.tripType}</td>
                <td className="py-3 pr-4 text-slate-500">{b.pickup}</td>
                <td className="py-3 pr-4">
                  <span
                    className={`rounded-full px-2.5 py-1 text-xs font-semibold ${statusStyles[b.status]}`}
                  >
                    {b.status}
                  </span>
                </td>
              </tr>
            ))}
            {filtered.length === 0 && (
              <tr>
                <td colSpan={6} className="py-8 text-center text-sm text-slate-400">
                  No bookings match your filters.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <div className="mt-4 flex items-center justify-between text-xs text-slate-400">
        <span>
          Showing {filtered.length} of {bookings.length} bookings
        </span>
        <button className="font-medium text-wine-600 hover:underline">View Booking Desk &gt;</button>
      </div>
    </div>
  )
}
