import { Plus } from 'lucide-react'
import PageHeader from '../components/PageHeader.jsx'
import { pricingPlans } from '../data/mockData.js'

export default function PricingOffersPage() {
  return (
    <>
      <PageHeader
        title="Pricing & Offers"
        description="Rate plans and promotional offers available at checkout"
        action={
          <button className="flex items-center gap-1.5 rounded-lg bg-wine-600 px-3 py-2 text-sm font-medium text-white hover:bg-wine-500">
            <Plus className="h-3.5 w-3.5" />
            Add Offer
          </button>
        }
      />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {pricingPlans.map((p) => (
          <div key={p.id} className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 shadow-card">
            <div className="flex items-start justify-between">
              <div>
                <div className="text-base font-bold text-slate-800 dark:text-slate-100">{p.name}</div>
                <div className="text-xs text-slate-400 dark:text-slate-500">{p.type}</div>
              </div>
              <span
                className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                  p.active ? 'bg-emerald-50 dark:bg-emerald-500/10 text-emerald-600 dark:text-emerald-400' : 'bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400'
                }`}
              >
                {p.active ? 'Active' : 'Inactive'}
              </span>
            </div>

            <div className="mt-4 text-xl font-bold text-slate-800 dark:text-slate-100">{p.rate}</div>
            {p.discount && (
              <span className="mt-1 inline-block rounded-full bg-amber-50 px-2 py-0.5 text-xs font-semibold text-amber-600">
                {p.discount}
              </span>
            )}
          </div>
        ))}
      </div>
    </>
  )
}