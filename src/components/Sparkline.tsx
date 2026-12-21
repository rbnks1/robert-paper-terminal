export function Sparkline({ values, width = 72, height = 22 }: { values: number[]; width?: number; height?: number }) {
  if (values.length < 2) {
    return <span className="inline-block text-[10px] text-[#6b7280]">—</span>
  }
  const min = Math.min(...values)
  const max = Math.max(...values)
  const span = max - min || 1
  const points = values
    .map((value, index) => {
      const x = (index / (values.length - 1)) * width
      const y = height - ((value - min) / span) * (height - 2) - 1
      return `${x.toFixed(1)},${y.toFixed(1)}`
    })
    .join(" ")
  const up = values[values.length - 1] >= values[0]
  return (
    <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`} className="overflow-visible" aria-hidden="true">
      <polyline fill="none" stroke={up ? "#26a69a" : "#ef5350"} strokeWidth="1.4" points={points} />
    </svg>
  )
}

export function RangeBar({ pct }: { pct: number | null }) {
  const clamped = pct === null ? 0 : Math.min(100, Math.max(0, pct))
  return (
    <div className="flex items-center gap-1.5">
      <div className="relative h-1.5 w-16 overflow-hidden rounded-sm bg-[#1a2230]">
        <div className="absolute inset-y-0 left-0 bg-[#38bdf8]/70" style={{ width: `${clamped}%` }} />
      </div>
      <span className="font-mono text-[10px] text-[#9ca3af]">{pct === null ? "—" : `${clamped.toFixed(0)}%`}</span>
    </div>
  )
}

export function heatClass(value: number | null | undefined): string {
  if (value === null || value === undefined) return "text-[#9ca3af]"
  if (value > 1.5) return "bg-[#26a69a]/25 text-[#26a69a]"
  if (value > 0) return "bg-[#26a69a]/10 text-[#26a69a]"
  if (value < -1.5) return "bg-[#ef5350]/25 text-[#ef5350]"
  if (value < 0) return "bg-[#ef5350]/10 text-[#ef5350]"
  return "text-[#e5e7eb]"
}
