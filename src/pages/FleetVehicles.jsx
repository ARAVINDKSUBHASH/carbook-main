import { useMemo, useState } from 'react'
import { Search, Plus, Pencil, Trash2 } from 'lucide-react'
import PageHeader from '../components/PageHeader.jsx'
import Modal from '../components/Modal.jsx'
import VehicleForm from '../components/forms/VehicleForm.jsx'
import { useData } from '../context/DataContext.jsx'
import { vehicleStatusStyles } from '../data/mockData.js'

const FILTERS = ['All', 'On Trip', 'Reserved', 'Available', 'Servicing']

export default function FleetVehicles() {
  const { vehicles, addVehicle, updateVehicle, deleteVehicle } = useData()
  const [query, setQuery] = useState('')
  const [status, setStatus] = useState('All')
  const [modalMode, setModalMode] = useState(null)
  const [editingVehicle, setEditingVehicle] = useState(null)

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    return vehicles.filter((v) => {
      const matchesStatus = status === 'All' || v.status === status
      const matchesQuery =
        !q || v.model.toLowerCase().includes(q) || v.plate.toLowerCase().includes(q) || v.branch.toLowerCase().includes(q)
      return matchesStatus && matchesQuery
    })
  }, [vehicles, query, status])

  const openAdd = () => {
    setEditingVehicle(null)
    setModalMode('add')
  }
  const openEdit = (vehicle) => {
    setEditingVehicle(vehicle)
    setModalMode('edit')
  }
  const closeModal = () => {
    setModalMode(null)
    setEditingVehicle(null)
  }

  const handleSubmit = (data) => {
    if (modalMode === 'edit' && editingVehicle) {
      updateVehicle(editingVehicle.id, data)
    } else {
      addVehicle(data)
    }
    closeModal()
  }

  const handleDelete = (vehicle) => {
    if (window.confirm(`Remove ${vehicle.model} (${vehicle.plate}) from the fleet?`)) {
      deleteVehicle(vehicle.id)
    }
  }

  return (
    <>
      <PageHeader
        title="Vehicle Details"
        description="Every vehicle in the fleet, its status, and where it's parked"
        action={
          <button
            onClick={openAdd}
            className="flex items-center gap-1.5 rounded-lg bg-wine-600 px-3 py-2 text-sm font-medium text-white hover:bg-wine-500"
          >
            <Plus className="h-3.5 w-3.5" />
            Add Vehicle
          </button>
        }
      />

      <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 shadow-card">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <div className="relative max-w-sm flex-1">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400 dark:text-slate-500" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search model, plate, branch..."
              className="w-full rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 py-2 pl-9 pr-3 text-sm text-slate-800 dark:text-slate-200 placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-wine-100"
            />
          </div>
          <div className="flex gap-1 rounded-lg bg-slate-100 dark:bg-slate-800 p-1">
            {FILTERS.map((f) => (
              <button
                key={f}
                onClick={() => setStatus(f)}
                className={`rounded-md px-3 py-1 text-xs font-medium transition-colors ${
                  status === f ? 'bg-slate-900 dark:bg-wine-600 text-white' : 'text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-200'
                }`}
              >
                {f}
              </button>
            ))}
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[820px] text-left text-sm">
            <thead>
              <tr className="border-b border-slate-100 dark:border-slate-800 text-xs uppercase tracking-wide text-slate-400 dark:text-slate-500">
                <th className="pb-2 pr-4 font-semibold">Vehicle</th>
                <th className="pb-2 pr-4 font-semibold">Type</th>
                <th className="pb-2 pr-4 font-semibold">Branch</th>
                <th className="pb-2 pr-4 font-semibold">Odometer</th>
                <th className="pb-2 pr-4 font-semibold">Daily Rate</th>
                <th className="pb-2 pr-4 font-semibold">Status</th>
                <th className="pb-2 pr-4 font-semibold text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((v) => (
                <tr key={v.id} className="border-b border-slate-50 dark:border-slate-800/60 last:border-0">
                  <td className="py-3 pr-4">
                    <div className="font-medium text-slate-800 dark:text-slate-100">{v.model}</div>
                    <div className="text-xs text-slate-400 dark:text-slate-500">{v.plate}</div>
                  </td>
                  <td className="py-3 pr-4 text-slate-600 dark:text-slate-300">{v.type}</td>
                  <td className="py-3 pr-4 text-slate-600 dark:text-slate-300">{v.branch}</td>
                  <td className="py-3 pr-4 text-slate-500 dark:text-slate-400">{v.odometer}</td>
                  <td className="py-3 pr-4 text-slate-600 dark:text-slate-300">${v.dailyRate}/day</td>
                  <td className="py-3 pr-4">
                    <span
                      className={`rounded-full px-2.5 py-1 text-xs font-semibold ${vehicleStatusStyles[v.status]}`}
                    >
                      {v.status}
                    </span>
                  </td>
                  <td className="py-3 pr-4">
                    <div className="flex justify-end gap-1">
                      <button
                        onClick={() => openEdit(v)}
                        className="rounded-md p-1.5 text-slate-400 dark:text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-slate-600 dark:hover:text-slate-300"
                        aria-label={`Edit ${v.model}`}
                      >
                        <Pencil className="h-3.5 w-3.5" />
                      </button>
                      <button
                        onClick={() => handleDelete(v)}
                        className="rounded-md p-1.5 text-slate-400 dark:text-slate-500 hover:bg-rose-50 dark:hover:bg-rose-500/10 hover:text-rose-600 dark:hover:text-rose-400"
                        aria-label={`Delete ${v.model}`}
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
                    No vehicles match your filters.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <div className="mt-4 text-xs text-slate-400 dark:text-slate-500">
          Showing {filtered.length} of {vehicles.length} vehicles
        </div>
      </div>

      <Modal
        open={modalMode !== null}
        onClose={closeModal}
        title={modalMode === 'edit' ? 'Edit Vehicle' : 'Add Vehicle'}
      >
        <VehicleForm initial={editingVehicle} onSubmit={handleSubmit} onCancel={closeModal} />
      </Modal>
    </>
  )
}