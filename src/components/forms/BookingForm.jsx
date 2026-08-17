import { useState } from 'react'
import { useData } from '../../context/DataContext.jsx'

const inputClass =
  'w-full rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 px-3 py-2 text-sm text-slate-800 dark:text-slate-200 placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-wine-100'
const labelClass = 'mb-1 block text-xs font-medium text-slate-500 dark:text-slate-400'

export default function BookingForm({ initial, onSubmit, onCancel }) {
  const { customers, vehicles, branches } = useData()

  const [form, setForm] = useState({
    customer: initial?.customer ?? (customers[0]?.name ?? ''),
    phone: initial?.phone ?? (customers[0]?.phone ?? ''),
    branch: initial?.branch ?? branches[0]?.name ?? '',
    vehicle: initial?.vehicle ?? '',
    tripType: initial?.tripType ?? 'Self-drive',
    pickup: initial?.pickup ?? '18:00',
    status: initial?.status ?? 'Confirmed',
  })

  const set = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }))

  const handleCustomerChange = (e) => {
    const name = e.target.value
    const match = customers.find((c) => c.name === name)
    setForm((f) => ({ ...f, customer: name, phone: match?.phone ?? f.phone }))
  }

  const vehicleOptions = vehicles.filter((v) => !form.branch || v.branch === form.branch)

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!form.customer.trim() || !form.vehicle.trim()) return
    onSubmit(form)
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-3">
      <div>
        <label className={labelClass}>Customer</label>
        {customers.length > 0 ? (
          <select className={inputClass} value={form.customer} onChange={handleCustomerChange}>
            {customers.map((c) => (
              <option key={c.id}>{c.name}</option>
            ))}
          </select>
        ) : (
          <input className={inputClass} value={form.customer} onChange={set('customer')} placeholder="Customer name" />
        )}
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div>
          <label className={labelClass}>Branch</label>
          <select
            className={inputClass}
            value={form.branch}
            onChange={(e) => setForm((f) => ({ ...f, branch: e.target.value, vehicle: '' }))}
          >
            {branches.map((b) => (
              <option key={b.id}>{b.name}</option>
            ))}
          </select>
        </div>
        <div>
          <label className={labelClass}>Vehicle</label>
          <select className={inputClass} value={form.vehicle} onChange={set('vehicle')} required>
            <option value="" disabled>
              Select a vehicle
            </option>
            {vehicleOptions.map((v) => (
              <option key={v.id} value={`${v.model} · ${v.plate}`}>
                {v.model} · {v.plate}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-3">
        <div>
          <label className={labelClass}>Trip Type</label>
          <select className={inputClass} value={form.tripType} onChange={set('tripType')}>
            <option>Self-drive</option>
            <option>Chauffeur</option>
          </select>
        </div>
        <div>
          <label className={labelClass}>Pickup Time</label>
          <input type="time" className={inputClass} value={form.pickup} onChange={set('pickup')} />
        </div>
        <div>
          <label className={labelClass}>Status</label>
          <select className={inputClass} value={form.status} onChange={set('status')}>
            <option>Confirmed</option>
            <option>Ongoing</option>
            <option>Cancelled</option>
            <option>No Show</option>
          </select>
        </div>
      </div>

      <div className="flex justify-end gap-2 pt-2">
        <button
          type="button"
          onClick={onCancel}
          className="rounded-lg border border-slate-200 dark:border-slate-700 px-3 py-2 text-sm font-medium text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800"
        >
          Cancel
        </button>
        <button
          type="submit"
          className="rounded-lg bg-wine-600 px-3 py-2 text-sm font-medium text-white hover:bg-wine-500"
        >
          {initial ? 'Save Changes' : 'Create Booking'}
        </button>
      </div>
    </form>
  )
}