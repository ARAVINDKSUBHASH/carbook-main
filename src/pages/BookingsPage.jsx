import { Plus } from 'lucide-react'
import PageHeader from '../components/PageHeader.jsx'
import BookingsTable from '../components/BookingsTable.jsx'
import { bookings, branches } from '../data/mockData.js'

export default function BookingsPage() {
  return (
    <>
      <PageHeader
        title="Bookings"
        description="Every booking across all branches, searchable and filterable"
        action={
          <button className="flex items-center gap-1.5 rounded-lg bg-wine-600 px-3 py-2 text-sm font-medium text-white hover:bg-wine-500">
            <Plus className="h-3.5 w-3.5" />
            New Booking
          </button>
        }
      />
      <BookingsTable bookings={bookings} branches={branches} />
    </>
  )
}
