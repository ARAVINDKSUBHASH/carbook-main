import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Layout from './components/Layout.jsx'
import Dashboard from './pages/Dashboard.jsx'
import CustomerManagement from './pages/CustomerManagement.jsx'
import FleetVehicles from './pages/FleetVehicles.jsx'
import FleetVehicleType from './pages/FleetVehicleType.jsx'
import BranchDetailsPage from './pages/BranchDetailsPage.jsx'
import BranchHoursPage from './pages/BranchHoursPage.jsx'
import BookingsPage from './pages/BookingsPage.jsx'
import PricingOffersPage from './pages/PricingOffersPage.jsx'
import ContentPagesPage from './pages/ContentPagesPage.jsx'

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Dashboard />} />
          <Route path="/customers" element={<CustomerManagement />} />
          <Route path="/fleet/vehicles" element={<FleetVehicles />} />
          <Route path="/fleet/types" element={<FleetVehicleType />} />
          <Route path="/branches/details" element={<BranchDetailsPage />} />
          <Route path="/branches/hours" element={<BranchHoursPage />} />
          <Route path="/bookings" element={<BookingsPage />} />
          <Route path="/pricing" element={<PricingOffersPage />} />
          <Route path="/pages" element={<ContentPagesPage />} />
          <Route path="*" element={<Dashboard />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}
