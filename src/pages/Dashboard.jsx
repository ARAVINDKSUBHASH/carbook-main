import { useState } from 'react'
import { DollarSign, Gauge, CalendarClock, Car, RefreshCw, Download, Plus } from 'lucide-react'
import StatCard from '../components/StatCard.jsx'
import RevenueChart from '../components/RevenueChart.jsx'
import FleetStatus from '../components/FleetStatus.jsx'
import BranchBreakdown from '../components/BranchBreakdown.jsx'
import BookingsTable from '../components/BookingsTable.jsx'
import Modal from '../components/Modal.jsx'
import BookingForm from '../components/forms/BookingForm.jsx'
import { useData } from '../context/DataContext.jsx'
import { weeklyTrend, fleetStatus, branches } from '../data/mockData.js'

const today = new Date().toLocaleDateString('en-US', {
  weekday: 'long',
  year: 'numeric',
  month: 'long',
  day: 'numeric',
})

export default function Dashboard() {
  const { bookings, addBooking } = useData()
  const [showAddBooking, setShowAddBooking] = useState(false)

  const totalCars = fleetStatus.reduce((sum, s) => sum + s.count, 0)
  const activeBookings = bookings.filter((b) => b.status !== 'Cancelled' && b.status !== 'No Show').length

  const handleAddBooking = (data) => {
    addBooking(data)
    setShowAddBooking(false)
  }

  return (
    <>
      {/* Page header */}
      <div className="mb-5 flex flex-wrap items-start justify-between gap-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 shadow-card">
        <div>
          <span className="mb-2 inline-flex items-center gap-1 rounded-full bg-amber-50 px-2.5 py-0.5 text-xs font-medium text-amber-600">
            ⚡ Live Fleet Mode
          </span>
          <h1 className="text-2xl font-bold text-slate-800 dark:text-slate-100">Welcome back, admin@drivedesk.com</h1>
          <p className="mt-1 flex items-center gap-1.5 text-sm text-slate-400 dark:text-slate-500">
            <CalendarClock className="h-3.5 w-3.5" />
            {today}
          </p>
        </div>
        <div className="flex items-center gap-2">
          <button className="flex items-center gap-1.5 rounded-lg border border-slate-200 dark:border-slate-700 px-3 py-2 text-sm font-medium text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800">
            <RefreshCw className="h-3.5 w-3.5" />
            Refresh
          </button>
          <button className="flex items-center gap-1.5 rounded-lg border border-slate-200 dark:border-slate-700 px-3 py-2 text-sm font-medium text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800">
            <Download className="h-3.5 w-3.5" />
            Export
          </button>
          <button
            onClick={() => setShowAddBooking(true)}
            className="flex items-center gap-1.5 rounded-lg bg-wine-600 px-3 py-2 text-sm font-medium text-white hover:bg-wine-500"
          >
            <Plus className="h-3.5 w-3.5" />
            New Booking
          </button>
        </div>
      </div>

      {/* Stat cards */}
      <div className="mb-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard
          label="Today's Revenue"
          value="$18,240"
          icon={DollarSign}
          iconBg="bg-amber-50 text-amber-500"
          trend="+11.6% from yesterday"
          trendUp
        />
        <StatCard label="Fleet Utilization" value="68.2%" icon={Gauge} iconBg="bg-rose-50 text-rose-500" />
        <StatCard
          label="Active Bookings"
          value={activeBookings}
          icon={CalendarClock}
          iconBg="bg-violet-50 text-violet-500"
          trend="+8.7% vs last week"
          trendUp
        />
        <StatCard
          label="Cars Out Right Now"
          value={fleetStatus[0].count}
          icon={Car}
          iconBg="bg-sky-50 text-sky-500"
          footnote={`Across ${branches.length} branches`}
        />
      </div>

      {/* Chart + fleet status */}
      <div className="mb-5 grid grid-cols-1 gap-5 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <RevenueChart data={weeklyTrend} />
        </div>
        <FleetStatus statuses={fleetStatus} totalCars={totalCars} avgTripMins={85} />
      </div>

      {/* Branch breakdown + bookings table */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
        <BranchBreakdown branches={branches} />
        <div className="lg:col-span-2">
          <BookingsTable />
        </div>
      </div>

      <Modal open={showAddBooking} onClose={() => setShowAddBooking(false)} title="New Booking">
        <BookingForm onSubmit={handleAddBooking} onCancel={() => setShowAddBooking(false)} />
      </Modal>
    </>
  )
}