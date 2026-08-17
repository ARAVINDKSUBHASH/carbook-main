import { createContext, useContext, useEffect, useState } from 'react'
import {
  customers as initialCustomers,
  vehiclesFull as initialVehicles,
  bookings as initialBookings,
  branches,
} from '../data/mockData.js'

const DataContext = createContext(null)

function load(key, fallback) {
  try {
    const raw = window.localStorage.getItem(key)
    return raw ? JSON.parse(raw) : fallback
  } catch {
    return fallback
  }
}

function save(key, value) {
  try {
    window.localStorage.setItem(key, JSON.stringify(value))
  } catch {
    // storage unavailable — edits just won't persist across reloads
  }
}

let idCounter = Date.now()
function nextId(prefix) {
  idCounter += 1
  return `${prefix}-${idCounter}`
}

export function DataProvider({ children }) {
  const [customers, setCustomers] = useState(() => load('ddb_customers', initialCustomers))
  const [vehicles, setVehicles] = useState(() => load('ddb_vehicles', initialVehicles))
  const [bookings, setBookings] = useState(() => load('ddb_bookings', initialBookings))

  useEffect(() => save('ddb_customers', customers), [customers])
  useEffect(() => save('ddb_vehicles', vehicles), [vehicles])
  useEffect(() => save('ddb_bookings', bookings), [bookings])

  const addCustomer = (data) => {
    const record = {
      id: nextId('cu'),
      totalBookings: 0,
      memberSince: new Date().toLocaleDateString('en-US', { month: 'short', year: 'numeric' }),
      ...data,
    }
    setCustomers((prev) => [record, ...prev])
    return record
  }
  const updateCustomer = (id, data) =>
    setCustomers((prev) => prev.map((c) => (c.id === id ? { ...c, ...data } : c)))
  const deleteCustomer = (id) => setCustomers((prev) => prev.filter((c) => c.id !== id))

  const addVehicle = (data) => {
    const record = { id: nextId('vh'), ...data }
    setVehicles((prev) => [record, ...prev])
    return record
  }
  const updateVehicle = (id, data) =>
    setVehicles((prev) => prev.map((v) => (v.id === id ? { ...v, ...data } : v)))
  const deleteVehicle = (id) => setVehicles((prev) => prev.filter((v) => v.id !== id))

  const addBooking = (data) => {
    const record = { id: nextId('bk'), ...data }
    setBookings((prev) => [record, ...prev])
    return record
  }
  const updateBooking = (id, data) =>
    setBookings((prev) => prev.map((b) => (b.id === id ? { ...b, ...data } : b)))
  const deleteBooking = (id) => setBookings((prev) => prev.filter((b) => b.id !== id))

  const value = {
    customers,
    addCustomer,
    updateCustomer,
    deleteCustomer,
    vehicles,
    addVehicle,
    updateVehicle,
    deleteVehicle,
    bookings,
    addBooking,
    updateBooking,
    deleteBooking,
    branches,
  }

  return <DataContext.Provider value={value}>{children}</DataContext.Provider>
}

export function useData() {
  const ctx = useContext(DataContext)
  if (!ctx) throw new Error('useData must be used inside <DataProvider>')
  return ctx
}