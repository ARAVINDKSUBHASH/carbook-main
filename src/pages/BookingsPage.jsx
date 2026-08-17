import { useState } from 'react'
import { Plus } from 'lucide-react'
import PageHeader from '../components/PageHeader.jsx'
import BookingsTable from '../components/BookingsTable.jsx'
import Modal from '../components/Modal.jsx'
import BookingForm from '../components/forms/BookingForm.jsx'
import { useData } from '../context/DataContext.jsx'

export default function BookingsPage() {
  const { addBooking } = useData()
  const [showAdd, setShowAdd] = useState(false)

  const handleAdd = (data) => {
    addBooking(data)
    setShowAdd(false)
  }

  return (
    <>
      <PageHeader
        title="Bookings"
        description="Every booking across all branches, searchable and filterable"
        action={
          <button
            onClick={() => setShowAdd(true)}
            className="flex items-center gap-1.5 rounded-lg bg-wine-600 px-3 py-2 text-sm font-medium text-white hover:bg-wine-500"
          >
            <Plus className="h-3.5 w-3.5" />
            New Booking
          </button>
        }
      />
      <BookingsTable />

      <Modal open={showAdd} onClose={() => setShowAdd(false)} title="New Booking">
        <BookingForm onSubmit={handleAdd} onCancel={() => setShowAdd(false)} />
      </Modal>
    </>
  )
}