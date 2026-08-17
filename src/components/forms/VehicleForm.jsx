import { useState } from 'react'
import { vehicleTypes, branches } from '../../data/mockData.js'

const inputClass =
  'w-full rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 px-3 py-2 text-sm text-slate-800 dark:text-slate-200 placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-wine-100'
const labelClass = 'mb-1 block text-xs font-medium text-slate-500 dark:text-slate-400'

export default function VehicleForm({ initial, onSubmit, onCancel }) {
  const [form, setForm] = useState({
    model: initial?.model ?? '',
    type: initial?.type ?? vehicleTypes[0].name,
    plate: initial?.plate ?? '',
    branch: initial?.branch ?? branches[0].name,
    status: initial?.status ?? 'Available',
    odometer: initial?.odometer ?? '0 km',
    dailyRate: initial?.dailyRate ?? 40,
  })

  const set = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }))

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!form.model.trim() || !form.plate.trim()) return
    onSubmit({ ...form, dailyRate: Number(form.dailyRate) || 0 })
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-3">
      <div className="grid grid-cols-2 gap-3">
        <div>
          <label className={labelClass}>Model</label>
          <input
            className={inputClass}
            value={form.model}
            onChange={set('model')}
            required
            placeholder="Toyota Camry"
          />
        </div>
        <div>
          <label className={labelClass}>Plate Number</label>
          <input
            className={inputClass}
            value={form.plate}
            onChange={set('plate')}
            required
            placeholder="KA-04-T-0000"
          />
        </div>
      </div>
      <div className="grid grid-cols-2 gap-3">
        <div>
          <label className={labelClass}>Type</label>
          <select className={inputClass} value={form.type} onChange={set('type')}>
            {vehicleTypes.map((t) => (
              <option key={t.id}>{t.name}</option>
            ))}
          </select>
        </div>
        <div>
          <label className={labelClass}>Branch</label>
          <select className={inputClass} value={form.branch} onChange={set('branch')}>
            {branches.map((b) => (
              <option key={b.id}>{b.name}</option>
            ))}
          </select>
        </div>
      </div>
      <div className="grid grid-cols-3 gap-3">
        <div>
          <label className={labelClass}>Status</label>
          <select className={inputClass} value={form.status} onChange={set('status')}>
            <option>Available</option>
            <option>Reserved</option>
            <option>On Trip</option>
            <option>Servicing</option>
          </select>
        </div>
        <div>
          <label className={labelClass}>Odometer</label>
          <input className={inputClass} value={form.odometer} onChange={set('odometer')} placeholder="0 km" />
        </div>
        <div>
          <label className={labelClass}>Daily Rate ($)</label>
          <input type="number" min="0" className={inputClass} value={form.dailyRate} onChange={set('dailyRate')} />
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
          {initial ? 'Save Changes' : 'Add Vehicle'}
        </button>
      </div>
    </form>
  )
}