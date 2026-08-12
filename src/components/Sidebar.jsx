import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import {
  LayoutGrid,
  Users,
  Car,
  Building2,
  CalendarClock,
  Tag,
  FileText,
  ChevronDown,
  ChevronLeft,
  Search,
} from 'lucide-react'

const NAV = [
  { key: 'dashboard', label: 'Dashboard', icon: LayoutGrid, path: '/' },
  { key: 'customers', label: 'Customer Management', icon: Users, path: '/customers' },
  {
    key: 'fleet',
    label: 'Fleet',
    icon: Car,
    children: [
      { label: 'Vehicle Details', path: '/fleet/vehicles' },
      { label: 'Vehicle Type', path: '/fleet/types' },
    ],
  },
  {
    key: 'branches',
    label: 'Branches',
    icon: Building2,
    children: [
      { label: 'Branch Details', path: '/branches/details' },
      { label: 'Branch Hours', path: '/branches/hours' },
    ],
  },
  { key: 'bookings', label: 'Bookings', icon: CalendarClock, path: '/bookings' },
  { key: 'pricing', label: 'Pricing & Offers', icon: Tag, path: '/pricing' },
  { key: 'pages', label: 'Pages', icon: FileText, path: '/pages' },
]

function isItemActive(item, pathname) {
  if (item.path) return item.path === '/' ? pathname === '/' : pathname.startsWith(item.path)
  if (item.children) return item.children.some((c) => pathname.startsWith(c.path))
  return false
}

export default function Sidebar() {
  const { pathname } = useLocation()
  const [collapsed, setCollapsed] = useState(false)
  const [openKeys, setOpenKeys] = useState(() => {
    const initial = {}
    NAV.forEach((item) => {
      if (item.children && isItemActive(item, pathname)) initial[item.key] = true
    })
    return initial
  })

  if (collapsed) {
    return (
      <div className="hidden md:flex w-14 shrink-0 flex-col items-center border-r border-slate-200 bg-white py-4">
        <button
          onClick={() => setCollapsed(false)}
          className="mb-4 rounded-md p-2 text-slate-400 hover:bg-slate-100"
          aria-label="Expand sidebar"
        >
          <ChevronLeft className="h-4 w-4 rotate-180" />
        </button>
        {NAV.map((item) => {
          const active = isItemActive(item, pathname)
          const target = item.path ?? item.children[0].path
          return (
            <Link
              key={item.key}
              to={target}
              className={`mb-1 rounded-md p-2 ${
                active ? 'bg-wine-50 text-wine-600' : 'text-slate-400 hover:bg-slate-100'
              }`}
              title={item.label}
            >
              <item.icon className="h-4 w-4" />
            </Link>
          )
        })}
      </div>
    )
  }

  return (
    <div className="hidden md:flex w-64 shrink-0 flex-col border-r border-slate-200 bg-white">
      <div className="flex items-center gap-2 border-b border-slate-100 px-4 py-3">
        <div className="relative flex-1">
          <Search className="pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
          <input
            placeholder="Search navigation"
            className="w-full rounded-md border border-slate-200 bg-slate-50 py-1.5 pl-8 pr-10 text-sm text-slate-600 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-wine-100"
          />
         
        </div>
        <button
          onClick={() => setCollapsed(true)}
          className="rounded-md p-1.5 text-slate-400 hover:bg-slate-100"
          aria-label="Collapse sidebar"
        >
          <ChevronLeft className="h-4 w-4" />
        </button>
      </div>

      <nav className="flex-1 overflow-y-auto px-3 py-3">
        {NAV.map((item) => {
          const Icon = item.icon
          const hasChildren = !!item.children
          const active = isItemActive(item, pathname)
          const isOpen = !!openKeys[item.key]

          if (!hasChildren) {
            return (
              <Link
                key={item.key}
                to={item.path}
                className={`mb-0.5 flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                  active ? 'bg-wine-50 text-wine-600' : 'text-slate-600 hover:bg-slate-50'
                }`}
              >
                <Icon className="h-4 w-4 shrink-0" />
                <span className="flex-1 text-left">{item.label}</span>
              </Link>
            )
          }

          return (
            <div key={item.key} className="mb-0.5">
              <button
                onClick={() => setOpenKeys((o) => ({ ...o, [item.key]: !o[item.key] }))}
                className={`flex w-full items-center gap-2.5 rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                  active ? 'bg-wine-50 text-wine-600' : 'text-slate-600 hover:bg-slate-50'
                }`}
              >
                <Icon className="h-4 w-4 shrink-0" />
                <span className="flex-1 text-left">{item.label}</span>
                <ChevronDown
                  className={`h-3.5 w-3.5 text-slate-400 transition-transform ${isOpen ? 'rotate-180' : ''}`}
                />
              </button>
              {isOpen && (
                <div className="ml-6 mt-0.5 border-l border-slate-100 pl-3">
                  {item.children.map((child) => {
                    const childActive = pathname.startsWith(child.path)
                    return (
                      <Link
                        key={child.path}
                        to={child.path}
                        className={`block rounded-md px-2.5 py-1.5 text-left text-sm ${
                          childActive
                            ? 'font-medium text-wine-600'
                            : 'text-slate-500 hover:bg-slate-50 hover:text-slate-700'
                        }`}
                      >
                        {child.label}
                      </Link>
                    )
                  })}
                </div>
              )}
            </div>
          )
        })}
      </nav>
    </div>
  )
}
