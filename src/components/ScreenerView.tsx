import { useMemo, useState } from "react"

import { useMarket } from "@/components/MarketContext"
import { RangeBar, Sparkline, heatClass } from "@/components/Sparkline"
import { TickerButton } from "@/components/TickerButton"
import { strategyEval } from "@/lib/eval"
import { formatPct, formatPrice } from "@/lib/format"
import { normalizeSymbol, type MarketIndexSymbol } from "@/lib/market"

type SortKey = "symbol" | "last" | "ret1d" | "ret1w" | "ret1m" | "ret1y" | "rsi14" | "atrPct" | "signals"

export function ScreenerView() {
  const { index, indexError } = useMarket()
  const [query, setQuery] = useState("")
  const [sleeve, setSleeve] = useState("all")
  const [sortKey, setSortKey] = useState<SortKey>("ret1d")
  const [desc, setDesc] = useState(true)

  const signalCounts = useMemo(() => {
    const map = new Map<string, number>()
    for (const signal of strategyEval.signals) {
      const key = normalizeSymbol(signal.symbol)
      const hits = signal.states.filter((state) => state.entry_signal_latest_close || state.state === "ENTER_NEXT_OPEN").length
      map.set(key, (map.get(key) ?? 0) + hits)
    }
    for (const portfolio of Object.values(strategyEval.portfolio)) {
      for (const symbol of Object.keys(portfolio.target_holdings)) {
        const key = normalizeSymbol(symbol)
        map.set(key, (map.get(key) ?? 0) + 1)
      }
    }
    return map
  }, [])

  const rows = useMemo(() => {
    const list = (index?.symbols ?? []).filter((row) => {
      if (sleeve !== "all" && row.sleeve !== sleeve) return false
      if (query && !`${row.symbol} ${row.sleeve} ${row.group}`.toLowerCase().includes(query.toLowerCase())) return false
      return true
    })
    const valueOf = (row: MarketIndexSymbol) => {
      if (sortKey === "symbol") return row.symbol
      if (sortKey === "signals") return signalCounts.get(row.symbol) ?? 0
      return row[sortKey]
    }
    return list.slice().sort((a, b) => {
      const left = valueOf(a)
      const right = valueOf(b)
      if (typeof left === "string" && typeof right === "string") return desc ? right.localeCompare(left) : left.localeCompare(right)
      const ln = typeof left === "number" ? left : Number.NEGATIVE_INFINITY
      const rn = typeof right === "number" ? right : Number.NEGATIVE_INFINITY
      return desc ? rn - ln : ln - rn
    })
  }, [desc, index, query, signalCounts, sleeve, sortKey])

  const sleeves = [...new Set((index?.symbols ?? []).map((row) => row.sleeve))]

  function toggleSort(key: SortKey) {
    if (sortKey === key) setDesc((current) => !current)
    else {
      setSortKey(key)
      setDesc(true)
    }
  }

  return (
    <section className="border border-[#1c2533] bg-[#0c1018]" data-testid="screener-view">
      <header className="flex flex-wrap items-end justify-between gap-2 border-b border-[#1c2533] px-3 py-2">
        <div>
          <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#f59e0b]">EQS</p>
          <h2 className="text-[14px] font-semibold text-white">Technical screener</h2>
          <p className="text-[11px] text-[#8b97a8]" data-testid="screener-count">
            {rows.length} of {index?.symbols.length ?? 0} symbols · daily library metrics
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Filter symbol"
            aria-label="Filter screener"
            data-testid="screener-filter"
            className="h-7 border border-[#1c2533] bg-[#06080d] px-2 font-mono text-[11px] text-white outline-none"
          />
          <select
            value={sleeve}
            onChange={(event) => setSleeve(event.target.value)}
            aria-label="Filter sleeve"
            className="h-7 border border-[#1c2533] bg-[#06080d] px-2 font-mono text-[11px] text-white"
          >
            <option value="all">All sleeves</option>
            {sleeves.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </div>
      </header>
      {indexError ? <p className="px-3 py-2 text-xs text-[#ef5350]">{indexError}</p> : null}
      <div className="overflow-x-auto">
        <table className="w-full min-w-[980px] border-collapse text-left">
          <thead>
            <tr className="border-b border-[#1c2533] font-mono text-[10px] uppercase tracking-[0.12em] text-[#8b97a8]">
              <Th label="Symbol" onClick={() => toggleSort("symbol")} />
              <th className="px-2 py-1.5">Spark</th>
              <Th label="Close" onClick={() => toggleSort("last")} />
              <Th label="1D" onClick={() => toggleSort("ret1d")} />
              <Th label="1W" onClick={() => toggleSort("ret1w")} />
              <Th label="1M" onClick={() => toggleSort("ret1m")} />
              <Th label="1Y" onClick={() => toggleSort("ret1y")} />
              <th className="px-2 py-1.5">52W</th>
              <Th label="RSI" onClick={() => toggleSort("rsi14")} />
              <Th label="ATR%" onClick={() => toggleSort("atrPct")} />
              <th className="px-2 py-1.5">SMA 50/200</th>
              <Th label="Signals" onClick={() => toggleSort("signals")} />
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row.symbol} className="border-b border-[#1c2533]/80 hover:bg-[#111622]" data-testid={`screener-row-${row.symbol}`}>
                <td className="sticky left-0 bg-[#0c1018] px-2 py-1">
                  <TickerButton symbol={row.symbol} className="font-mono text-[12px]" />
                  <span className="ml-2 text-[10px] text-[#6b7280]">{row.sleeve}</span>
                </td>
                <td className="px-2 py-1">
                  <Sparkline values={row.sparkline} />
                </td>
                <td className="px-2 py-1 font-mono text-[12px]">{formatPrice(row.last)}</td>
                <PctCell value={row.ret1d} />
                <PctCell value={row.ret1w} />
                <PctCell value={row.ret1m} />
                <PctCell value={row.ret1y} />
                <td className="px-2 py-1">
                  <RangeBar pct={row.range52Pct} />
                </td>
                <td className="px-2 py-1 font-mono text-[12px]">{row.rsi14 === null ? "—" : row.rsi14.toFixed(1)}</td>
                <td className="px-2 py-1 font-mono text-[12px]">{row.atrPct === null ? "—" : `${row.atrPct.toFixed(2)}%`}</td>
                <td className="px-2 py-1">
                  <TrendPill trend={row.trend} />
                </td>
                <td className="px-2 py-1 font-mono text-[12px]">{signalCounts.get(row.symbol) ?? 0}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  )
}

function Th({ label, onClick }: { label: string; onClick: () => void }) {
  return (
    <th className="px-2 py-1.5">
      <button type="button" className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#8b97a8]" onClick={onClick}>
        {label}
      </button>
    </th>
  )
}

function PctCell({ value }: { value: number | null }) {
  return <td className={`px-2 py-1 font-mono text-[12px] ${heatClass(value)}`}>{value === null ? "—" : formatPct(value, 2)}</td>
}

function TrendPill({ trend }: { trend: MarketIndexSymbol["trend"] }) {
  switch (trend) {
    case "sma50_above":
      return <span className="bg-[#26a69a]/15 px-1.5 py-0.5 font-mono text-[10px] text-[#26a69a]">SMA50 &gt; 200</span>
    case "sma50_below":
      return <span className="bg-[#ef5350]/15 px-1.5 py-0.5 font-mono text-[10px] text-[#ef5350]">SMA50 &lt; 200</span>
    case "insufficient":
      return <span className="bg-[#1a2230] px-1.5 py-0.5 font-mono text-[10px] text-[#9ca3af]">Insufficient</span>
    default: {
      const exhaustive: never = trend
      return exhaustive
    }
  }
}
