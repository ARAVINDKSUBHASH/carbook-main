import { Plus } from 'lucide-react'
import PageHeader from '../components/PageHeader.jsx'
import { vehicleTypes } from '../data/mockData.js'

export default function FleetVehicleType() {
  return (
    <>
      <PageHeader
        title="Vehicle Type"
        description="Categories used to price and group vehicles across the fleet"
        action={
          <button className="flex items-center gap-1.5 rounded-lg bg-wine-600 px-3 py-2 text-sm font-medium text-white hover:bg-wine-500">
            <Plus className="h-3.5 w-3.5" />
            Add Vehicle Type
          </button>
        }
      />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {vehicleTypes.map((t) => (
          <div key={t.id} className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 shadow-card">
            <div className="flex items-start justify-between">
              <div>
                <div className="text-base font-bold text-slate-800 dark:text-slate-100">{t.name}</div>
                <div className="text-xs text-slate-400 dark:text-slate-500">{t.category}</div>
              </div>
              <span className="rounded-full bg-wine-50 px-2.5 py-0.5 text-xs font-semibold text-wine-600">
                {t.fleetCount} in fleet
              </span>
            </div>

            <div className="mt-4 grid grid-cols-2 gap-3 text-sm">
              <div>
                <div className="text-xs text-slate-400 dark:text-slate-500">Seats</div>
                <div className="font-medium text-slate-700 dark:text-slate-200">{t.seats}</div>
              </div>
              <div>
                <div className="text-xs text-slate-400 dark:text-slate-500">Transmission</div>
                <div className="font-medium text-slate-700 dark:text-slate-200">{t.transmission}</div>
              </div>
              <div className="col-span-2">
                <div className="text-xs text-slate-400 dark:text-slate-500">Daily Rate</div>
                <div className="font-semibold text-slate-800 dark:text-slate-100">${t.dailyRate}/day</div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </>
  )
}