import { useEffect, useMemo, useRef, useState } from "react"

import { useMarket } from "@/components/MarketContext"
import { strategyEval } from "@/lib/eval"
import { normalizeSymbol } from "@/lib/market"

export const FUNCTIONS = [
  { code: "DESK", label: "Multi-Pane Workstation" },
  { code: "CHART", label: "Supercharts & Multi-Chart Split" },
  { code: "HEAT", label: "Market Heatmap" },
  { code: "EQS", label: "Technical Screener" },
  { code: "STRAT", label: "32 Collapsible Strategies" },
  { code: "TOP", label: "News Wire & Desk Intel" },
  { code: "CORR", label: "Correlation Matrix" },
  { code: "RISK", label: "6-Agent Pipeline & Caps" },
] as const

export type FunctionCode = (typeof FUNCTIONS)[number]["code"]

interface CommandBarProps {
  view: FunctionCode
  onView: (view: FunctionCode) => void
}

export function CommandBar({ view, onView }: CommandBarProps) {
  const { index, openTicker } = useMarket()
  const [query, setQuery] = useState("")
  const [open, setOpen] = useState(false)
  const inputRef = useRef<HTMLInputElement>(null)

  const symbols = useMemo(() => {
    const set = new Set((index?.symbols ?? []).map((item) => item.symbol))
    for (const signal of strategyEval.signals) set.add(normalizeSymbol(signal.symbol))
    return [...set].sort()
  }, [index])

  const matches = useMemo(() => {
    const needle = query.trim().toUpperCase()
    if (!needle) return FUNCTIONS.map((item) => ({ kind: "fn" as const, code: item.code, label: item.label }))
    const fns = FUNCTIONS.filter((item) => item.code.includes(needle) || item.label.toUpperCase().includes(needle)).map(
      (item) => ({ kind: "fn" as const, code: item.code, label: item.label }),
    )
    const tickers = symbols
      .filter((symbol) => symbol.includes(needle))
      .slice(0, 8)
      .map((symbol) => ({ kind: "ticker" as const, code: symbol, label: "Open trader popup" }))
    return [...fns, ...tickers]
  }, [query, symbols])

  useEffect(() => {
    function onKey(event: KeyboardEvent) {
      const target = event.target as HTMLElement | null
      const typing = target && (target.tagName === "INPUT" || target.tagName === "TEXTAREA")
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault()
        setOpen(true)
        inputRef.current?.focus()
        return
      }
      if (!typing && event.key === "/") {
        event.preventDefault()
        setOpen(true)
        inputRef.current?.focus()
      }
      if (event.key === "Escape") setOpen(false)
    }
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [])

  function run(raw: string) {
    const value = raw.trim().toUpperCase()
    if (!value) return
    const fn = FUNCTIONS.find((item) => item.code === value)
    if (fn) {
      onView(fn.code)
      setQuery("")
      setOpen(false)
      return
    }
    const symbol = normalizeSymbol(value)
    if (symbols.includes(symbol)) {
      setQuery("")
      setOpen(false)
      window.setTimeout(() => openTicker(symbol), 0)
    }
  }

  return (
    <div className="relative border-b border-[#1c2533] bg-[#0c1018]" data-testid="command-bar">
      <div className="flex items-center gap-2 px-2 py-1.5">
        <span className="hidden font-mono text-[10px] uppercase tracking-[0.16em] text-[#f59e0b] sm:inline">CMD</span>
        <input
          ref={inputRef}
          value={query}
          onChange={(event) => {
            setQuery(event.target.value)
            setOpen(true)
          }}
          onFocus={() => setOpen(true)}
          onKeyDown={(event) => {
            if (event.key === "Enter") {
              event.preventDefault()
              run(event.currentTarget.value)
            }
          }}
          placeholder="Type a ticker or function: NVDA, BTC, SPY, DESK, CHART, HEAT, EQS…"
          aria-label="Bloomberg command bar"
          data-testid="command-input"
          className="h-8 min-w-0 flex-1 border border-[#f59e0b]/40 bg-[#06080d] px-2 font-mono text-[12px] text-[#f59e0b] outline-none placeholder:text-[#6b7280]"
        />
        <span className="hidden font-mono text-[10px] text-[#6b7280] md:inline">⌘K /</span>
      </div>
      <div className="flex gap-1 overflow-x-auto px-2 pb-1.5">
        {FUNCTIONS.map((item) => (
          <button
            key={item.code}
            type="button"
            data-testid={`fn-${item.code}`}
            className={`shrink-0 px-2 py-0.5 font-mono text-[11px] ${
              view === item.code ? "bg-[#f59e0b] text-black" : "text-[#f59e0b] hover:bg-[#f59e0b]/10"
            }`}
            onClick={() => onView(item.code)}
          >
            {item.code}
          </button>
        ))}
      </div>
      {open && matches.length > 0 ? (
        <div className="absolute left-2 right-2 top-[72px] z-40 max-h-64 overflow-auto border border-[#1c2533] bg-[#111622] shadow-2xl" data-testid="command-menu">
          {matches.map((item) => (
            <button
              key={`${item.kind}-${item.code}`}
              type="button"
              className="flex w-full items-center justify-between px-3 py-1.5 text-left hover:bg-[#f59e0b]/10"
              onClick={() => run(item.code)}
            >
              <span className="font-mono text-[12px] text-[#f59e0b]">{item.code}</span>
              <span className="text-[11px] text-[#9ca3af]">{item.label}</span>
            </button>
          ))}
        </div>
      ) : null}
    </div>
  )
}
