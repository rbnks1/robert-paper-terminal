import { useState } from "react"

import { HeatmapView } from "@/components/HeatmapView"
import { useMarket } from "@/components/MarketContext"
import { NewsDesk } from "@/components/NewsDesk"
import { RiskDesk } from "@/components/RiskDesk"
import { RangeBar, Sparkline, heatClass } from "@/components/Sparkline"
import { Superchart } from "@/components/Superchart"
import { TickerButton } from "@/components/TickerButton"
import { formatPct, formatPrice } from "@/lib/format"

const QUICK = ["SPY", "QQQ", "NVDA", "AAPL", "MSFT", "BTC", "ETH", "SOL"]
const WATCH = ["SPY", "QQQ", "NVDA", "AAPL", "MSFT", "TSLA", "BTC", "ETH", "SOL", "QTUM"]

export function DeskWorkstation() {
  const { lookup, indexError } = useMarket()
  const [symbol, setSymbol] = useState("SPY")

  return (
    <div className="space-y-2" data-testid="desk-workstation">
      <div className="grid gap-2 xl:grid-cols-[minmax(0,1fr)_280px]">
        <section className="border border-[#1c2533] bg-[#0c1018]" data-testid="desk-chart-panel">
          <div className="flex flex-wrap items-center gap-1 border-b border-[#1c2533] px-2 py-1.5">
            <span className="mr-2 font-mono text-[10px] uppercase tracking-[0.16em] text-[#f59e0b]">DESK</span>
            {QUICK.map((item) => (
              <button
                key={item}
                type="button"
                data-testid={`desk-tab-${item}`}
                className={`px-2 py-0.5 font-mono text-[11px] ${symbol === item ? "bg-[#38bdf8] text-black" : "text-[#9ca3af]"}`}
                onClick={() => setSymbol(item)}
              >
                {item}
              </button>
            ))}
            <TickerButton symbol={symbol} className="ml-auto font-mono text-[12px] text-[#f59e0b]" />
          </div>
          <Superchart key={symbol} symbol={symbol} dense testId="desk-superchart" initialOverlays={["volume", "sma"]} />
        </section>

        <aside className="border border-[#1c2533] bg-[#0c1018]" data-testid="desk-watchlist">
          <header className="border-b border-[#1c2533] px-2 py-1.5">
            <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#f59e0b]">Watchlist</p>
            <p className="text-[11px] text-[#8b97a8]">Daily library close · sparkline last 32 sessions</p>
          </header>
          {indexError ? <p className="px-2 py-2 text-xs text-[#ef5350]">{indexError}</p> : null}
          <div className="divide-y divide-[#1c2533]">
            {WATCH.map((item) => {
              const row = lookup(item)
              return (
                <div key={item} className="grid grid-cols-[52px_1fr_auto] items-center gap-2 px-2 py-1.5">
                  <TickerButton symbol={item} className="font-mono text-[12px]" />
                  <Sparkline values={row?.sparkline ?? []} width={84} />
                  <div className="text-right">
                    <p className="font-mono text-[12px] text-white">{row ? formatPrice(row.last) : "—"}</p>
                    <p className={`font-mono text-[11px] ${heatClass(row?.changePct)}`}>
                      {row?.changePct === null || row?.changePct === undefined ? "—" : formatPct(row.changePct, 2)}
                    </p>
                  </div>
                  <div className="col-span-3">
                    <RangeBar pct={row?.range52Pct ?? null} />
                  </div>
                </div>
              )
            })}
          </div>
        </aside>
      </div>

      <div className="grid gap-2 xl:grid-cols-3">
        <HeatmapView compact />
        <NewsDesk compact />
        <RiskDesk compact />
      </div>
    </div>
  )
}
