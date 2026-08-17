import { useMemo, useState } from 'react'
import { Search, Pencil, Trash2 } from 'lucide-react'
import { statusStyles } from '../data/mockData.js'
import { useData } from '../context/DataContext.jsx'
import Modal from './Modal.jsx'
import BookingForm from './forms/BookingForm.jsx'

const FILTERS = ['All', 'Ongoing', 'Confirmed', 'No Show', 'Cancelled']

export default function BookingsTable() {
  const { bookings, branches, updateBooking, deleteBooking } = useData()
  const [filter, setFilter] = useState('All')
  const [branchFilter, setBranchFilter] = useState('All')
  const [query, setQuery] = useState('')
  const [editingBooking, setEditingBooking] = useState(null)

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

  const handleDelete = (booking) => {
    if (window.confirm(`Delete booking ${booking.id} for ${booking.customer}?`)) {
      deleteBooking(booking.id)
    }
  }

  const handleEditSubmit = (data) => {
    if (editingBooking) updateBooking(editingBooking.id, data)
    setEditingBooking(null)
  }

  return (
    <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 shadow-card">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h3 className="text-base font-bold text-slate-800 dark:text-slate-100">Live Bookings</h3>
          <p className="text-xs text-slate-400 dark:text-slate-500">Manage pickups, status and vehicle assignment</p>
        </div>
        <div className="flex gap-1 rounded-lg bg-slate-100 dark:bg-slate-800 p-1">
          {FILTERS.map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`rounded-md px-3 py-1 text-xs font-medium transition-colors ${
                filter === f ? 'bg-slate-900 dark:bg-wine-600 text-white' : 'text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-200'
              }`}
            >
              {f}
            </button>
          ))}
        </div>
      </div>

      <div className="mb-4 flex flex-col gap-2 sm:flex-row sm:items-center">
        <div className="relative flex-1">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400 dark:text-slate-500" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search customer name, vehicle, booking ID..."
            className="w-full rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 py-2 pl-9 pr-3 text-sm text-slate-800 dark:text-slate-200 placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-wine-100"
          />
        </div>
        <select
          value={branchFilter}
          onChange={(e) => setBranchFilter(e.target.value)}
          className="rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 px-3 py-2 text-sm text-slate-600 dark:text-slate-200 focus:outline-none focus:ring-2 focus:ring-wine-100"
        >
          <option>All</option>
          {branches.map((b) => (
            <option key={b.id}>{b.name}</option>
          ))}
        </select>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full min-w-[780px] text-left text-sm">
          <thead>
            <tr className="border-b border-slate-100 dark:border-slate-800 text-xs uppercase tracking-wide text-slate-400 dark:text-slate-500">
              <th className="pb-2 pr-4 font-semibold">Customer</th>
              <th className="pb-2 pr-4 font-semibold">Branch</th>
              <th className="pb-2 pr-4 font-semibold">Vehicle</th>
              <th className="pb-2 pr-4 font-semibold">Trip Type</th>
              <th className="pb-2 pr-4 font-semibold">Pickup</th>
              <th className="pb-2 pr-4 font-semibold">Status</th>
              <th className="pb-2 pr-4 font-semibold text-right">Actions</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((b) => (
              <tr key={b.id} className="border-b border-slate-50 dark:border-slate-800/60 last:border-0">
                <td className="py-3 pr-4">
                  <div className="flex items-center gap-2.5">
                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-wine-600/10 text-xs font-semibold text-wine-600">
                      {b.customer
                        .split(' ')
                        .map((n) => n[0])
                        .join('')}
                    </div>
                    <div>
                      <div className="font-medium text-slate-800 dark:text-slate-100">{b.customer}</div>
                      <div className="text-xs text-slate-400 dark:text-slate-500">
                        ID: {b.id} · {b.phone}
                      </div>
                    </div>
                  </div>
                </td>
                <td className="py-3 pr-4 text-slate-600 dark:text-slate-300">{b.branch}</td>
                <td className="py-3 pr-4 text-slate-600 dark:text-slate-300">{b.vehicle}</td>
                <td className="py-3 pr-4 text-slate-600 dark:text-slate-300">{b.tripType}</td>
                <td className="py-3 pr-4 text-slate-500 dark:text-slate-400">{b.pickup}</td>
                <td className="py-3 pr-4">
                  <span className={`rounded-full px-2.5 py-1 text-xs font-semibold ${statusStyles[b.status]}`}>
                    {b.status}
                  </span>
                </td>
                <td className="py-3 pr-4">
                  <div className="flex justify-end gap-1">
                    <button
                      onClick={() => setEditingBooking(b)}
                      className="rounded-md p-1.5 text-slate-400 dark:text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-slate-600 dark:hover:text-slate-300"
                      aria-label={`Edit booking ${b.id}`}
                    >
                      <Pencil className="h-3.5 w-3.5" />
                    </button>
                    <button
                      onClick={() => handleDelete(b)}
                      className="rounded-md p-1.5 text-slate-400 dark:text-slate-500 hover:bg-rose-50 dark:hover:bg-rose-500/10 hover:text-rose-600 dark:hover:text-rose-400"
                      aria-label={`Delete booking ${b.id}`}
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
            {filtered.length === 0 && (
              <tr>
                <td colSpan={7} className="py-8 text-center text-sm text-slate-400 dark:text-slate-500">
                  No bookings match your filters.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <div className="mt-4 flex items-center justify-between text-xs text-slate-400 dark:text-slate-500">
        <span>
          Showing {filtered.length} of {bookings.length} bookings
        </span>
      </div>

      <Modal open={!!editingBooking} onClose={() => setEditingBooking(null)} title="Edit Booking">
        {editingBooking && (
          <BookingForm initial={editingBooking} onSubmit={handleEditSubmit} onCancel={() => setEditingBooking(null)} />
        )}
      </Modal>
    </div>
  )
}