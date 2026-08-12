# Car Bookings Dashboard

A fleet & booking admin dashboard, built with React + Vite + Tailwind CSS.
Structured after a hospitality reservations dashboard: same layout language
(top bar, collapsible sidebar, KPI cards, trend chart, live status panel,
per-location breakdown, searchable/filterable bookings table) remapped to
car rental bookings.

## Setup (in VS Code)

1. Open this folder in VS Code.
2. Open a terminal (`` Ctrl+` ``) and run:
   ```bash
   npm install
   npm run dev
   ```
3. Open the printed local URL (usually `http://localhost:5173`).

## Project structure

```
car-bookings-dashboard/
├── index.html
├── package.json
├── vite.config.js
├── tailwind.config.js
├── postcss.config.js
└── src/
    ├── main.jsx            # React entry point
    ├── App.jsx             # Router — maps every sidebar link to a page
    ├── index.css           # Tailwind directives + base styles
    ├── data/
    │   └── mockData.js     # Swap this for real API calls
    ├── components/
    │   ├── Layout.jsx          # Sidebar + Topbar shell, renders the active page
    │   ├── Sidebar.jsx         # Collapsible nav, real routes via react-router-dom
    │   ├── Topbar.jsx          # Header bar, search, profile
    │   ├── PageHeader.jsx      # Shared title/description/action row
    │   ├── StatCard.jsx        # Single KPI card
    │   ├── RevenueChart.jsx    # Hand-drawn SVG line chart (no chart lib dep)
    │   ├── FleetStatus.jsx     # On Trip / Reserved / Available / Servicing bars
    │   ├── BranchBreakdown.jsx # Per-branch utilization list
    │   └── BookingsTable.jsx   # Searchable, filterable bookings table
    └── pages/
        ├── Dashboard.jsx            # "/" — the overview page
        ├── CustomerManagement.jsx   # "/customers"
        ├── FleetVehicles.jsx        # "/fleet/vehicles"
        ├── FleetVehicleType.jsx     # "/fleet/types"
        ├── BranchDetailsPage.jsx    # "/branches/details"
        ├── BranchHoursPage.jsx      # "/branches/hours"
        ├── BookingsPage.jsx         # "/bookings" — full bookings desk
        ├── PricingOffersPage.jsx    # "/pricing"
        └── ContentPagesPage.jsx     # "/pages"
```

Every sidebar item now navigates to a real route and highlights correctly
(`Sidebar.jsx` uses `useLocation()` to mark the active link, including
keeping the parent "Fleet" / "Branches" section expanded and highlighted
when you're on one of its sub-pages).

## Wiring up real data

Everything currently reads from `src/data/mockData.js`. To connect a real
backend:

1. Replace the exports in `mockData.js` with a fetch/query hook (e.g.
   `useEffect` + `fetch('/api/bookings')`, or React Query/SWR if you add one).
   The shape each component expects is documented by the mock objects
   themselves — keep the same field names and each component keeps working
   unchanged.
2. `BookingsTable` filters client-side; if the bookings list gets large,
   move filtering to the API and pass the already-filtered array in.
3. `New Booking`, `Refresh`, and `Export` buttons in `App.jsx` are currently
   inert — wire their `onClick` handlers to your booking-creation flow,
   data refetch, and CSV/export endpoint respectively.

## Notes on the design

- Color theme (`wine-*` in `tailwind.config.js`) mirrors the deep
  maroon/wine header and accent color from the reference dashboard.
- No chart library dependency — the trend chart is plain SVG, so there's
  nothing extra to install. Swap in Recharts/Chart.js later if you want
  richer interactivity (tooltips, zoom, etc.).
- `lucide-react` and `react-router-dom` are the only dependencies beyond
  React itself.

## Adding another page

1. Create `src/pages/YourPage.jsx` (copy an existing simple one, e.g.
   `BranchHoursPage.jsx`, as a starting point).
2. Add a `<Route path="/your-path" element={<YourPage />} />` inside
   `App.jsx`.
3. Add a matching entry (or child entry) to the `NAV` array at the top of
   `Sidebar.jsx` — that's what makes it show up in the sidebar and get
   active-state highlighting for free.
