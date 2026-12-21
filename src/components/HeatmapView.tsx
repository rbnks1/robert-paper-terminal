import { useMemo, useState } from "react"

import { useMarket } from "@/components/MarketContext"
import { formatPct } from "@/lib/format"
import type { MarketIndexSymbol } from "@/lib/market"

type HeatWindow = "1D" | "1W" | "1M" | "1Y"

const SLEEVE_ORDER = [
  "US stocks",
  "US ETFs",
  "International ETFs",
  "International ADRs",
  "Quantum ETFs",
  "Crypto",
]

export function HeatmapView({ compact = false }: { compact?: boolean }) {
  const { index, indexError, openTicker } = useMarket()
  const [window, setWindow] = useState<HeatWindow>("1D")

  const groups = useMemo(() => {
    const map = new Map<string, MarketIndexSymbol[]>()
    for (const row of index?.symbols ?? []) {
      const list = map.get(row.sleeve) ?? []
      list.push(row)
      map.set(row.sleeve, list)
    }
    return SLEEVE_ORDER.filter((sleeve) => map.has(sleeve)).map((sleeve) => ({
      sleeve,
      rows: (map.get(sleeve) ?? []).slice().sort((a, b) => a.symbol.localeCompare(b.symbol)),
    }))
  }, [index])

  return (
    <section className="border border-[#1c2533] bg-[#0c1018]" data-testid="heatmap-view">
      <header className="flex flex-wrap items-center justify-between gap-2 border-b border-[#1c2533] px-3 py-2">
        <div>
          <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#f59e0b]">HEAT</p>
          <h2 className="text-[14px] font-semibold text-white">Market heatmap</h2>
        </div>
        <div className="flex gap-1">
          {(["1D", "1W", "1M", "1Y"] as const).map((item) => (
            <button
              key={item}
              type="button"
              data-testid={`heat-${item}`}
              className={`px-2 py-0.5 font-mono text-[10px] ${window === item ? "bg-[#f59e0b] text-black" : "text-[#9ca3af]"}`}
              onClick={() => setWindow(item)}
            >
              {item}
            </button>
          ))}
        </div>
      </header>
      {indexError ? <p className="px-3 py-2 text-xs text-[#ef5350]">{indexError}</p> : null}
      <div className={`space-y-2 p-2 ${compact ? "max-h-[280px] overflow-auto" : ""}`}>
        {groups.map((group) => (
          <div key={group.sleeve}>
            <p className="mb-1 font-mono text-[10px] uppercase tracking-[0.14em] text-[#8b97a8]">
              {group.sleeve} · {group.rows.length}
            </p>
            <div className="grid grid-cols-3 gap-1 sm:grid-cols-4 md:grid-cols-6 xl:grid-cols-8">
              {group.rows.map((row) => {
                const value = returnFor(row, window)
                return (
                  <button
                    key={row.symbol}
                    type="button"
                    data-testid={`ticker-${row.symbol}`}
                    className="min-h-[52px] border border-black/30 px-1.5 py-1 text-left"
                    style={{ background: heatColor(value) }}
                    onClick={() => openTicker(row.symbol)}
                  >
                    <span className="font-mono text-[11px] text-white">{row.symbol}</span>
                    <p className="font-mono text-[11px] text-white">{value === null ? "—" : formatPct(value, 1)}</p>
                  </button>
                )
              })}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

function returnFor(row: MarketIndexSymbol, window: HeatWindow): number | null {
  switch (window) {
    case "1D":
      return row.ret1d
    case "1W":
      return row.ret1w
    case "1M":
      return row.ret1m
    case "1Y":
      return row.ret1y
    default: {
      const exhaustive: never = window
      return exhaustive
    }
  }
}

function heatColor(value: number | null): string {
  if (value === null) return "#1a2230"
  const mag = Math.min(1, Math.abs(value) / 8)
  if (value >= 0) return `rgba(38,166,154,${0.18 + mag * 0.72})`
  return `rgba(239,83,80,${0.18 + mag * 0.72})`
}
