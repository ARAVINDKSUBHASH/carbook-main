// Weekly revenue trend (Mon–Sun)
export const weeklyTrend = [
  { day: 'Mon', revenue: 4200 },
  { day: 'Tue', revenue: 4600 },
  { day: 'Wed', revenue: 5100 },
  { day: 'Thu', revenue: 6800 },
  { day: 'Fri', revenue: 9200 },
  { day: 'Sat', revenue: 13400 },
  { day: 'Sun', revenue: 10100 },
]

// Fleet-wide vehicle status breakdown (donut/bars)
export const fleetStatus = [
  { label: 'On Trip', count: 54, pct: 45, color: 'bg-rose-500', dot: 'bg-rose-500' },
  { label: 'Reserved', count: 22, pct: 18, color: 'bg-amber-500', dot: 'bg-amber-500' },
  { label: 'Available', count: 36, pct: 30, color: 'bg-emerald-500', dot: 'bg-emerald-500' },
  { label: 'Servicing', count: 8, pct: 7, color: 'bg-slate-500', dot: 'bg-slate-500' },
]

// Per-branch fleet breakdown
export const branches = [
  {
    id: 'br-1',
    name: 'Downtown Hub',
    location: 'Bravia City Center',
    status: 'BUSY',
    utilization: 88,
    fleetLabel: '22/25 Cars',
    todayRevenue: 5230,
  },
  {
    id: 'br-2',
    name: 'Airport Terminal 2',
    location: 'Bravia International',
    status: 'OPEN',
    utilization: 62,
    fleetLabel: '18/29 Cars',
    todayRevenue: 6890,
  },
  {
    id: 'br-3',
    name: 'Riverside Branch',
    location: 'Bravia Waterfront',
    status: 'OPEN',
    utilization: 40,
    fleetLabel: '8/20 Cars',
    todayRevenue: 1780,
  },
  {
    id: 'br-4',
    name: 'Heritage Square',
    location: 'Bravia Old Town',
    status: 'BUSY',
    utilization: 91,
    fleetLabel: '10/11 Cars',
    todayRevenue: 3120,
  },
  {
    id: 'br-5',
    name: 'North Mall Kiosk',
    location: 'Bravia Palms Resort',
    status: 'OPEN',
    utilization: 25,
    fleetLabel: '3/12 Cars',
    todayRevenue: 640,
  },
]

// Live bookings feed
export const bookings = [
  {
    id: 'bk-201',
    customer: 'Alexander Wright',
    phone: '+1 555-0192',
    branch: 'Downtown Hub',
    vehicle: 'Toyota Camry · KA-04-T-9021',
    tripType: 'Self-drive',
    pickup: '19:30',
    status: 'Ongoing',
  },
  {
    id: 'bk-202',
    customer: 'Sophia Martinez',
    phone: '+1 555-0143',
    branch: 'Airport Terminal 2',
    vehicle: 'Hyundai Creta · KA-04-T-7712',
    tripType: 'Chauffeur',
    pickup: '20:00',
    status: 'Ongoing',
  },
  {
    id: 'bk-203',
    customer: 'David Chen',
    phone: '+1 555-0128',
    branch: 'Riverside Branch',
    vehicle: 'Honda City · KA-04-T-5588',
    tripType: 'Self-drive',
    pickup: '18:45',
    status: 'Confirmed',
  },
  {
    id: 'bk-204',
    customer: 'Emma Watson',
    phone: '+1 555-0157',
    branch: 'Downtown Hub',
    vehicle: 'Kia Seltos · KA-04-T-3341',
    tripType: 'Self-drive',
    pickup: '21:15',
    status: 'Confirmed',
  },
  {
    id: 'bk-205',
    customer: 'Robert Downey',
    phone: '+1 555-0188',
    branch: 'Heritage Square',
    vehicle: 'Mahindra XUV700 · KA-04-T-2290',
    tripType: 'Chauffeur',
    pickup: '19:00',
    status: 'Cancelled',
  },
  {
    id: 'bk-206',
    customer: 'Olivia Taylor',
    phone: '+1 555-0111',
    branch: 'Riverside Branch',
    vehicle: 'Maruti Swift · KA-04-T-1187',
    tripType: 'Self-drive',
    pickup: '20:30',
    status: 'No Show',
  },
  {
    id: 'bk-207',
    customer: 'Liam Henderson',
    phone: '+1 555-0176',
    branch: 'North Mall Kiosk',
    vehicle: 'Tata Nexon · KA-04-T-4456',
    tripType: 'Self-drive',
    pickup: '17:30',
    status: 'Ongoing',
  },
]

export const statusStyles = {
  Ongoing: 'bg-emerald-50 dark:bg-emerald-500/10 text-emerald-700 dark:text-emerald-400',
  Confirmed: 'bg-amber-50 dark:bg-amber-500/10 text-amber-700 dark:text-amber-400',
  Cancelled: 'bg-rose-50 dark:bg-rose-500/10 text-rose-700 dark:text-rose-400',
  'No Show': 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400',
}

// Customer Management
export const customers = [
  {
    id: 'cu-1001',
    name: 'Alexander Wright',
    email: 'alex.wright@example.com',
    phone: '+1 555-0192',
    totalBookings: 14,
    tier: 'Gold',
    memberSince: 'Jan 2023',
    status: 'Active',
  },
  {
    id: 'cu-1002',
    name: 'Sophia Martinez',
    email: 'sophia.m@example.com',
    phone: '+1 555-0143',
    totalBookings: 6,
    tier: 'Silver',
    memberSince: 'Jun 2024',
    status: 'Active',
  },
  {
    id: 'cu-1003',
    name: 'David Chen',
    email: 'david.chen@example.com',
    phone: '+1 555-0128',
    totalBookings: 21,
    tier: 'Platinum',
    memberSince: 'Mar 2022',
    status: 'Active',
  },
  {
    id: 'cu-1004',
    name: 'Emma Watson',
    email: 'emma.w@example.com',
    phone: '+1 555-0157',
    totalBookings: 3,
    tier: 'Silver',
    memberSince: 'Nov 2025',
    status: 'Active',
  },
  {
    id: 'cu-1005',
    name: 'Robert Downey',
    email: 'robert.d@example.com',
    phone: '+1 555-0188',
    totalBookings: 9,
    tier: 'Gold',
    memberSince: 'Sep 2023',
    status: 'Suspended',
  },
  {
    id: 'cu-1006',
    name: 'Olivia Taylor',
    email: 'olivia.t@example.com',
    phone: '+1 555-0111',
    totalBookings: 1,
    tier: 'Silver',
    memberSince: 'Jul 2026',
    status: 'Active',
  },
  {
    id: 'cu-1007',
    name: 'Liam Henderson',
    email: 'liam.h@example.com',
    phone: '+1 555-0176',
    totalBookings: 17,
    tier: 'Platinum',
    memberSince: 'Feb 2022',
    status: 'Active',
  },
]

export const tierStyles = {
  Platinum: 'bg-violet-50 dark:bg-violet-500/10 text-violet-700 dark:text-violet-400',
  Gold: 'bg-amber-50 dark:bg-amber-500/10 text-amber-700 dark:text-amber-400',
  Silver: 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400',
}

export const customerStatusStyles = {
  Active: 'bg-emerald-50 dark:bg-emerald-500/10 text-emerald-700 dark:text-emerald-400',
  Suspended: 'bg-rose-50 dark:bg-rose-500/10 text-rose-700 dark:text-rose-400',
}

// Fleet > Vehicle Type
export const vehicleTypes = [
  { id: 'vt-1', name: 'Hatchback', category: 'Economy', seats: 5, transmission: 'Manual', dailyRate: 28, fleetCount: 18 },
  { id: 'vt-2', name: 'Sedan', category: 'Standard', seats: 5, transmission: 'Automatic', dailyRate: 42, fleetCount: 24 },
  { id: 'vt-3', name: 'Compact SUV', category: 'Standard+', seats: 5, transmission: 'Automatic', dailyRate: 56, fleetCount: 20 },
  { id: 'vt-4', name: 'Full-size SUV', category: 'Premium', seats: 7, transmission: 'Automatic', dailyRate: 78, fleetCount: 10 },
  { id: 'vt-5', name: 'Luxury Sedan', category: 'Luxury', seats: 5, transmission: 'Automatic', dailyRate: 120, fleetCount: 6 },
  { id: 'vt-6', name: 'Electric Compact', category: 'Eco', seats: 5, transmission: 'Automatic', dailyRate: 50, fleetCount: 12 },
]

// Fleet > Vehicle Details (full fleet list)
export const vehiclesFull = [
  { id: 'vh-01', model: 'Toyota Camry', type: 'Sedan', plate: 'KA-04-T-9021', branch: 'Downtown Hub', status: 'On Trip', odometer: '32,410 km', dailyRate: 42 },
  { id: 'vh-02', model: 'Hyundai Creta', type: 'Compact SUV', plate: 'KA-04-T-7712', branch: 'Airport Terminal 2', status: 'On Trip', odometer: '18,900 km', dailyRate: 56 },
  { id: 'vh-03', model: 'Honda City', type: 'Sedan', plate: 'KA-04-T-5588', branch: 'Riverside Branch', status: 'Reserved', odometer: '41,205 km', dailyRate: 42 },
  { id: 'vh-04', model: 'Kia Seltos', type: 'Compact SUV', plate: 'KA-04-T-3341', branch: 'Downtown Hub', status: 'Reserved', odometer: '9,880 km', dailyRate: 56 },
  { id: 'vh-05', model: 'Mahindra XUV700', type: 'Full-size SUV', plate: 'KA-04-T-2290', branch: 'Heritage Square', status: 'Available', odometer: '27,650 km', dailyRate: 78 },
  { id: 'vh-06', model: 'Maruti Swift', type: 'Hatchback', plate: 'KA-04-T-1187', branch: 'Riverside Branch', status: 'Available', odometer: '55,120 km', dailyRate: 28 },
  { id: 'vh-07', model: 'Tata Nexon', type: 'Compact SUV', plate: 'KA-04-T-4456', branch: 'North Mall Kiosk', status: 'On Trip', odometer: '14,330 km', dailyRate: 56 },
  { id: 'vh-08', model: 'Mercedes E-Class', type: 'Luxury Sedan', plate: 'KA-04-T-8802', branch: 'Airport Terminal 2', status: 'Servicing', odometer: '61,040 km', dailyRate: 120 },
  { id: 'vh-09', model: 'Tata Tiago EV', type: 'Electric Compact', plate: 'KA-04-T-6673', branch: 'Downtown Hub', status: 'Available', odometer: '6,210 km', dailyRate: 50 },
  { id: 'vh-10', model: 'Toyota Innova', type: 'Full-size SUV', plate: 'KA-04-T-3315', branch: 'Heritage Square', status: 'Servicing', odometer: '48,770 km', dailyRate: 78 },
]

export const vehicleStatusStyles = {
  'On Trip': 'bg-rose-50 dark:bg-rose-500/10 text-rose-700 dark:text-rose-400',
  Reserved: 'bg-amber-50 dark:bg-amber-500/10 text-amber-700 dark:text-amber-400',
  Available: 'bg-emerald-50 dark:bg-emerald-500/10 text-emerald-700 dark:text-emerald-400',
  Servicing: 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400',
}

// Branches > Branch Details
export const branchDetails = branches.map((b, i) => ({
  ...b,
  manager: ['Priya Nair', 'Marcus Lee', 'Fatima Noor', 'James Okafor', 'Grace Kim'][i] || 'Unassigned',
  email: `${b.name.toLowerCase().replace(/\s+/g, '.')}@drivedesk.com`,
  contact: `+1 555-02${10 + i}`,
  city: ['Bravia City', 'Bravia Intl.', 'Bravia Waterfront', 'Bravia Old Town', 'Bravia Palms'][i] || 'Bravia',
}))

// Branches > Branch Hours
export const branchHours = branches.map((b) => ({
  id: b.id,
  name: b.name,
  weekdayOpen: '07:00',
  weekdayClose: '22:00',
  weekendOpen: '08:00',
  weekendClose: '20:00',
  timezone: 'GMT+5:30',
}))

// Pricing & Offers
export const pricingPlans = [
  { id: 'pp-1', name: 'Daily Standard', type: 'Daily Rate', rate: '$42/day', discount: null, active: true },
  { id: 'pp-2', name: 'Weekend Getaway', type: 'Weekend Offer', rate: '$75/2 days', discount: '10% off', active: true },
  { id: 'pp-3', name: 'Weekly Saver', type: 'Weekly Rate', rate: '$245/week', discount: '15% off', active: true },
  { id: 'pp-4', name: 'Monthly Business', type: 'Monthly Rate', rate: '$820/month', discount: '20% off', active: true },
  { id: 'pp-5', name: 'First Ride Promo', type: 'New Customer Offer', rate: '25% off first booking', discount: '25% off', active: false },
  { id: 'pp-6', name: 'Chauffeur Add-on', type: 'Add-on', rate: '+$18/day', discount: null, active: true },
]

// Pages (App Content)
export const contentPages = [
  { id: 'pg-1', title: 'Home', slug: '/', status: 'Published', updated: 'Aug 09, 2026' },
  { id: 'pg-2', title: 'About Us', slug: '/about', status: 'Published', updated: 'Jul 22, 2026' },
  { id: 'pg-3', title: 'Terms & Conditions', slug: '/terms', status: 'Published', updated: 'Jun 15, 2026' },
  { id: 'pg-4', title: 'FAQs', slug: '/faqs', status: 'Draft', updated: 'Aug 05, 2026' },
  { id: 'pg-5', title: 'Cancellation Policy', slug: '/cancellation-policy', status: 'Published', updated: 'May 30, 2026' },
]
