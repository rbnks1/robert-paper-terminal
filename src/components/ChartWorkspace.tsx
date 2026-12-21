import { useState } from "react"

import { Superchart } from "@/components/Superchart"
import { TickerButton } from "@/components/TickerButton"

type Split = "1x1" | "2x1" | "2x2"

const DEFAULTS = ["SPY", "QQQ", "NVDA", "BTC"]

export function ChartWorkspace() {
  const [split, setSplit] = useState<Split>("1x1")
  const [symbols, setSymbols] = useState(DEFAULTS)
  const [drafts, setDrafts] = useState(DEFAULTS)

  const count = split === "1x1" ? 1 : split === "2x1" ? 2 : 4

  return (
    <section className="border border-[#1c2533] bg-[#0c1018]" data-testid="chart-workspace">
      <header className="flex flex-wrap items-center justify-between gap-2 border-b border-[#1c2533] px-3 py-2">
        <div>
          <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#f59e0b]">CHART</p>
          <h2 className="text-[14px] font-semibold text-white">Supercharts</h2>
        </div>
        <div className="flex gap-1">
          {(["1x1", "2x1", "2x2"] as const).map((item) => (
            <button
              key={item}
              type="button"
              data-testid={`split-${item}`}
              className={`px-2 py-0.5 font-mono text-[11px] ${split === item ? "bg-[#38bdf8] text-black" : "text-[#9ca3af]"}`}
              onClick={() => setSplit(item)}
            >
              {item.replace("x", "×")}
            </button>
          ))}
        </div>
      </header>
      <div className="flex flex-wrap gap-2 border-b border-[#1c2533] px-3 py-2">
        {symbols.slice(0, count).map((symbol, index) => (
          <label key={`${symbol}-${index}`} className="flex items-center gap-1 font-mono text-[11px] text-[#8b97a8]">
            Pane {index + 1}
            <input
              value={drafts[index] ?? symbol}
              onChange={(event) => {
                const next = [...drafts]
                next[index] = event.target.value.toUpperCase()
                setDrafts(next)
              }}
              onKeyDown={(event) => {
                if (event.key !== "Enter") return
                const nextSymbols = [...symbols]
                nextSymbols[index] = (drafts[index] ?? symbol).trim().toUpperCase()
                setSymbols(nextSymbols)
              }}
              className="h-7 w-20 border border-[#1c2533] bg-[#06080d] px-1 text-white outline-none"
              aria-label={`Chart pane ${index + 1} symbol`}
              data-testid={`pane-symbol-${index}`}
            />
            <TickerButton symbol={symbol} />
          </label>
        ))}
      </div>
      <div className={`grid gap-px bg-[#1c2533] ${split === "1x1" ? "grid-cols-1" : "grid-cols-1 lg:grid-cols-2"}`}>
        {symbols.slice(0, count).map((symbol, index) => (
          <div key={`${symbol}-${index}`} className="bg-[#0c1018]">
            <Superchart symbol={symbol} compact={split !== "1x1"} showTools={split === "1x1"} testId={`workspace-chart-${index}`} />
          </div>
        ))}
      </div>
    </section>
  )
}
