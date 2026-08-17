import { Plus } from 'lucide-react'
import PageHeader from '../components/PageHeader.jsx'
import { contentPages } from '../data/mockData.js'

export default function ContentPagesPage() {
  return (
    <>
      <PageHeader
        title="Pages"
        description="Static content pages shown in the customer-facing app"
        action={
          <button className="flex items-center gap-1.5 rounded-lg bg-wine-600 px-3 py-2 text-sm font-medium text-white hover:bg-wine-500">
            <Plus className="h-3.5 w-3.5" />
            Add Page
          </button>
        }
      />

      <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 shadow-card">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[600px] text-left text-sm">
            <thead>
              <tr className="border-b border-slate-100 dark:border-slate-800 text-xs uppercase tracking-wide text-slate-400 dark:text-slate-500">
                <th className="pb-2 pr-4 font-semibold">Title</th>
                <th className="pb-2 pr-4 font-semibold">Slug</th>
                <th className="pb-2 pr-4 font-semibold">Status</th>
                <th className="pb-2 pr-4 font-semibold">Last Updated</th>
              </tr>
            </thead>
            <tbody>
              {contentPages.map((p) => (
                <tr key={p.id} className="border-b border-slate-50 dark:border-slate-800/60 last:border-0">
                  <td className="py-3 pr-4 font-medium text-slate-800 dark:text-slate-100">{p.title}</td>
                  <td className="py-3 pr-4 text-slate-500 dark:text-slate-400">{p.slug}</td>
                  <td className="py-3 pr-4">
                    <span
                      className={`rounded-full px-2.5 py-1 text-xs font-semibold ${
                        p.status === 'Published' ? 'bg-emerald-50 dark:bg-emerald-500/10 text-emerald-600 dark:text-emerald-400' : 'bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400'
                      }`}
                    >
                      {p.status}
                    </span>
                  </td>
                  <td className="py-3 pr-4 text-slate-500 dark:text-slate-400">{p.updated}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </>
  )
}