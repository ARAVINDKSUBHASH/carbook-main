import { useMemo, useState } from 'react'
import { Search, Plus } from 'lucide-react'
import PageHeader from '../components/PageHeader.jsx'
import { customers, tierStyles, customerStatusStyles } from '../data/mockData.js'

export default function CustomerManagement() {
  const [query, setQuery] = useState('')

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return customers
    return customers.filter(
      (c) => c.name.toLowerCase().includes(q) || c.email.toLowerCase().includes(q) || c.id.toLowerCase().includes(q)
    )
  }, [query])

  return (
    <>
      <PageHeader
        title="Customer Management"
        description="View and manage everyone who has booked a car with you"
        action={
          <button className="flex items-center gap-1.5 rounded-lg bg-wine-600 px-3 py-2 text-sm font-medium text-white hover:bg-wine-500">
            <Plus className="h-3.5 w-3.5" />
            Add Customer
          </button>
        }
      />

      <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-card">
        <div className="relative mb-4 max-w-sm">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search customers by name, email, ID..."
            className="w-full rounded-lg border border-slate-200 py-2 pl-9 pr-3 text-sm placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-wine-100"
          />
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[760px] text-left text-sm">
            <thead>
              <tr className="border-b border-slate-100 text-xs uppercase tracking-wide text-slate-400">
                <th className="pb-2 pr-4 font-semibold">Customer</th>
                <th className="pb-2 pr-4 font-semibold">Contact</th>
                <th className="pb-2 pr-4 font-semibold">Total Bookings</th>
                <th className="pb-2 pr-4 font-semibold">Tier</th>
                <th className="pb-2 pr-4 font-semibold">Member Since</th>
                <th className="pb-2 pr-4 font-semibold">Status</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((c) => (
                <tr key={c.id} className="border-b border-slate-50 last:border-0">
                  <td className="py-3 pr-4">
                    <div className="flex items-center gap-2.5">
                      <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-wine-600/10 text-xs font-semibold text-wine-600">
                        {c.name
                          .split(' ')
                          .map((n) => n[0])
                          .join('')}
                      </div>
                      <div>
                        <div className="font-medium text-slate-800">{c.name}</div>
                        <div className="text-xs text-slate-400">ID: {c.id}</div>
                      </div>
                    </div>
                  </td>
                  <td className="py-3 pr-4 text-slate-600">
                    <div>{c.email}</div>
                    <div className="text-xs text-slate-400">{c.phone}</div>
                  </td>
                  <td className="py-3 pr-4 text-slate-600">{c.totalBookings}</td>
                  <td className="py-3 pr-4">
                    <span className={`rounded-full px-2.5 py-1 text-xs font-semibold ${tierStyles[c.tier]}`}>
                      {c.tier}
                    </span>
                  </td>
                  <td className="py-3 pr-4 text-slate-500">{c.memberSince}</td>
                  <td className="py-3 pr-4">
                    <span
                      className={`rounded-full px-2.5 py-1 text-xs font-semibold ${customerStatusStyles[c.status]}`}
                    >
                      {c.status}
                    </span>
                  </td>
                </tr>
              ))}
              {filtered.length === 0 && (
                <tr>
                  <td colSpan={6} className="py-8 text-center text-sm text-slate-400">
                    No customers match your search.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <div className="mt-4 text-xs text-slate-400">
          Showing {filtered.length} of {customers.length} customers
        </div>
      </div>
    </>
  )
}
