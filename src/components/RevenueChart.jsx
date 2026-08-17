export default function RevenueChart({ data }) {
  const width = 640
  const height = 220
  const padX = 30
  const padY = 24
  const max = Math.max(...data.map((d) => d.revenue))
  const min = 0
  const stepX = (width - padX * 2) / (data.length - 1)

  const points = data.map((d, i) => {
    const x = padX + i * stepX
    const y = height - padY - ((d.revenue - min) / (max - min)) * (height - padY * 2)
    return { x, y, ...d }
  })

  const linePath = points.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x} ${p.y}`).join(' ')
  const areaPath = `${linePath} L ${points[points.length - 1].x} ${height - padY} L ${points[0].x} ${
    height - padY
  } Z`

  return (
    <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 shadow-card">
      <div className="mb-4 flex items-start justify-between">
        <div>
          <h3 className="text-base font-bold text-slate-800 dark:text-slate-100">Weekly Revenue & Booking Trend</h3>
          <p className="text-xs text-slate-400 dark:text-slate-500">Revenue metrics based on peak rental hours</p>
        </div>
        <div className="flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400">
          <span className="h-2 w-2 rounded-full bg-wine-600" />
          Daily Revenue ($)
        </div>
      </div>

      <svg viewBox={`0 0 ${width} ${height + 20}`} className="w-full">
        <defs>
          <linearGradient id="areaFill" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#7a1640" stopOpacity="0.18" />
            <stop offset="100%" stopColor="#7a1640" stopOpacity="0" />
          </linearGradient>
        </defs>

        {[0, 1, 2, 3].map((i) => (
          <line
            key={i}
            x1={padX}
            x2={width - padX}
            y1={padY + (i * (height - padY * 2)) / 3}
            y2={padY + (i * (height - padY * 2)) / 3}
            className="stroke-slate-100 dark:stroke-slate-800"
          />
        ))}

        <path d={areaPath} fill="url(#areaFill)" />
        <path d={linePath} fill="none" className="stroke-wine-600 dark:stroke-wine-400" strokeWidth="2.5" />

        {points.map((p, i) => (
          <g key={i}>
            <circle
              cx={p.x}
              cy={p.y}
              r="4"
              className="fill-white dark:fill-slate-900 stroke-wine-600 dark:stroke-wine-400"
              strokeWidth="2.5"
            />
            <text
              x={p.x}
              y={p.y - 12}
              textAnchor="middle"
              fontSize="11"
              fontWeight="600"
              className="fill-slate-700 dark:fill-slate-200"
            >
              ${p.revenue.toLocaleString()}
            </text>
            <text x={p.x} y={height + 14} textAnchor="middle" fontSize="11" className="fill-slate-400 dark:fill-slate-500">
              {p.day}
            </text>
          </g>
        ))}
      </svg>
    </div>
  )
}