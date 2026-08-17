import { useMemo, useState } from 'react'
import { Search, Plus, Pencil, Trash2 } from 'lucide-react'
import PageHeader from '../components/PageHeader.jsx'
import Modal from '../components/Modal.jsx'
import CustomerForm from '../components/forms/CustomerForm.jsx'
import { useData } from '../context/DataContext.jsx'
import { tierStyles, customerStatusStyles } from '../data/mockData.js'

export default function CustomerManagement() {
  const { customers, addCustomer, updateCustomer, deleteCustomer } = useData()
  const [query, setQuery] = useState('')
  const [modalMode, setModalMode] = useState(null) // null | 'add' | 'edit'
  const [editingCustomer, setEditingCustomer] = useState(null)

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return customers
    return customers.filter(
      (c) => c.name.toLowerCase().includes(q) || c.email.toLowerCase().includes(q) || c.id.toLowerCase().includes(q)
    )
  }, [customers, query])

  const openAdd = () => {
    setEditingCustomer(null)
    setModalMode('add')
  }
  const openEdit = (customer) => {
    setEditingCustomer(customer)
    setModalMode('edit')
  }
  const closeModal = () => {
    setModalMode(null)
    setEditingCustomer(null)
  }

  const handleSubmit = (data) => {
    if (modalMode === 'edit' && editingCustomer) {
      updateCustomer(editingCustomer.id, data)
    } else {
      addCustomer(data)
    }
    closeModal()
  }

  const handleDelete = (customer) => {
    if (window.confirm(`Delete ${customer.name}? This can't be undone.`)) {
      deleteCustomer(customer.id)
    }
  }

  return (
    <>
      <PageHeader
        title="Customer Management"
        description="View and manage everyone who has booked a car with you"
        action={
          <button
            onClick={openAdd}
            className="flex items-center gap-1.5 rounded-lg bg-wine-600 px-3 py-2 text-sm font-medium text-white hover:bg-wine-500"
          >
            <Plus className="h-3.5 w-3.5" />
            Add Customer
          </button>
        }
      />

      <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 shadow-card">
        <div className="relative mb-4 max-w-sm">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400 dark:text-slate-500" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search customers by name, email, ID..."
            className="w-full rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 py-2 pl-9 pr-3 text-sm text-slate-800 dark:text-slate-200 placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-wine-100"
          />
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[820px] text-left text-sm">
            <thead>
              <tr className="border-b border-slate-100 dark:border-slate-800 text-xs uppercase tracking-wide text-slate-400 dark:text-slate-500">
                <th className="pb-2 pr-4 font-semibold">Customer</th>
                <th className="pb-2 pr-4 font-semibold">Contact</th>
                <th className="pb-2 pr-4 font-semibold">Total Bookings</th>
                <th className="pb-2 pr-4 font-semibold">Tier</th>
                <th className="pb-2 pr-4 font-semibold">Member Since</th>
                <th className="pb-2 pr-4 font-semibold">Status</th>
                <th className="pb-2 pr-4 font-semibold text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((c) => (
                <tr key={c.id} className="border-b border-slate-50 dark:border-slate-800/60 last:border-0">
                  <td className="py-3 pr-4">
                    <div className="flex items-center gap-2.5">
                      <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-wine-600/10 text-xs font-semibold text-wine-600">
                        {c.name
                          .split(' ')
                          .map((n) => n[0])
                          .join('')}
                      </div>
                      <div>
                        <div className="font-medium text-slate-800 dark:text-slate-100">{c.name}</div>
                        <div className="text-xs text-slate-400 dark:text-slate-500">ID: {c.id}</div>
                      </div>
                    </div>
                  </td>
                  <td className="py-3 pr-4 text-slate-600 dark:text-slate-300">
                    <div>{c.email}</div>
                    <div className="text-xs text-slate-400 dark:text-slate-500">{c.phone}</div>
                  </td>
                  <td className="py-3 pr-4 text-slate-600 dark:text-slate-300">{c.totalBookings}</td>
                  <td className="py-3 pr-4">
                    <span className={`rounded-full px-2.5 py-1 text-xs font-semibold ${tierStyles[c.tier]}`}>
                      {c.tier}
                    </span>
                  </td>
                  <td className="py-3 pr-4 text-slate-500 dark:text-slate-400">{c.memberSince}</td>
                  <td className="py-3 pr-4">
                    <span
                      className={`rounded-full px-2.5 py-1 text-xs font-semibold ${customerStatusStyles[c.status]}`}
                    >
                      {c.status}
                    </span>
                  </td>
                  <td className="py-3 pr-4">
                    <div className="flex justify-end gap-1">
                      <button
                        onClick={() => openEdit(c)}
                        className="rounded-md p-1.5 text-slate-400 dark:text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-slate-600 dark:hover:text-slate-300"
                        aria-label={`Edit ${c.name}`}
                      >
                        <Pencil className="h-3.5 w-3.5" />
                      </button>
                      <button
                        onClick={() => handleDelete(c)}
                        className="rounded-md p-1.5 text-slate-400 dark:text-slate-500 hover:bg-rose-50 dark:hover:bg-rose-500/10 hover:text-rose-600 dark:hover:text-rose-400"
                        aria-label={`Delete ${c.name}`}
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
                    No customers match your search.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <div className="mt-4 text-xs text-slate-400 dark:text-slate-500">
          Showing {filtered.length} of {customers.length} customers
        </div>
      </div>

      <Modal
        open={modalMode !== null}
        onClose={closeModal}
        title={modalMode === 'edit' ? 'Edit Customer' : 'Add Customer'}
      >
        <CustomerForm initial={editingCustomer} onSubmit={handleSubmit} onCancel={closeModal} />
      </Modal>
    </>
  )
}