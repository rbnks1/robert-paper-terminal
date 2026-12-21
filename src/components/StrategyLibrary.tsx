import { useMemo, useState } from "react"
import { AnimatePresence, motion } from "motion/react"
import { ChevronDown, Search } from "lucide-react"

import { TickerButton } from "@/components/TickerButton"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import {
  backtests,
  categoryOf,
  config,
  deskBudget,
  maxExposureUsd,
  maxPositionUsd,
  primaryRow,
  rowsForStrategy,
  strategies,
} from "@/lib/desk"
import { strategyCoveredByEval, strategyEval, todayForStrategy, todaySignalCount } from "@/lib/eval"
import { formatEt, formatNumber, formatPct, formatUnixEt, formatUsd, verdictTone } from "@/lib/format"
import { strategyDoc } from "@/lib/strategyDocs"
import type { BacktestRow, StrategySpec } from "@/lib/types"

type StatusFilter = "all" | "active" | "research"
type CategoryFilter = "all" | "daily" | "day"

export function StrategyLibrary() {
  const [query, setQuery] = useState("")
  const [status, setStatus] = useState<StatusFilter>("all")
  const [category, setCategory] = useState<CategoryFilter>("all")
  const [openId, setOpenId] = useState<string | null>(null)

  const rows = useMemo(() => {
    return strategies.filter((strategy) => {
      const haystack = `${strategy.id} ${strategy.name} ${strategy.family} ${strategy.summary}`.toLowerCase()
      if (query && !haystack.includes(query.toLowerCase())) return false
      if (status === "active" && strategy.status !== "active_scan") return false
      if (status === "research" && strategy.status !== "research_only") return false
      if (category === "daily" && categoryOf(strategy) !== "daily") return false
      if (category === "day" && categoryOf(strategy) !== "day") return false
      return true
    })
  }, [category, query, status])

  return (
    <div className="space-y-2" data-testid="strategy-library">
      <Card className="rounded-none border-[#1c2533] bg-[#0c1018]">
        <CardHeader>
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#f59e0b]">STRAT</p>
            <CardTitle>Strategy library</CardTitle>
            <CardDescription>
              {config.strategies_library.count_total} strategies · backtests generated {backtests.generated_at} · today’s eval{" "}
              {strategyEval.generated_at}
            </CardDescription>
          </div>
          <Badge variant="idle" data-testid="strategy-count">
            {strategies.length}
          </Badge>
        </CardHeader>
        <CardContent className="space-y-3">
          <label className="relative block">
            <Search className="pointer-events-none absolute left-3 top-2.5 h-4 w-4 text-[#86868b]" />
            <Input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search strategies"
              aria-label="Search strategies"
              className="pl-9"
              data-testid="strategy-search"
            />
          </label>
          <div className="flex flex-wrap gap-1.5">
            <FilterPills
              value={status}
              onChange={setStatus}
              options={[
                ["all", "All statuses"],
                ["active", "Active Scan"],
                ["research", "Research-Only"],
              ]}
            />
            <FilterPills
              value={category}
              onChange={setCategory}
              options={[
                ["all", "All styles"],
                ["daily", "Daily / Swing"],
                ["day", "Day-Trading"],
              ]}
            />
          </div>
          <p className="text-[12px] text-[#86868b]" data-testid="strategy-visible-count">
            Showing {rows.length} of {strategies.length}
          </p>
        </CardContent>
      </Card>

      <div className="space-y-2">
        {rows.map((strategy) => (
          <StrategyAccordion
            key={strategy.id}
            strategy={strategy}
            open={openId === strategy.id}
            onToggle={() => setOpenId((current) => (current === strategy.id ? null : strategy.id))}
          />
        ))}
      </div>
    </div>
  )
}

function StrategyAccordion({
  strategy,
  open,
  onToggle,
}: {
  strategy: StrategySpec
  open: boolean
  onToggle: () => void
}) {
  const row = primaryRow(strategy)
  const signals = todaySignalCount(strategy.id)

  return (
    <div className="scroll-mt-36 overflow-hidden border border-[#1c2533] bg-[#0c1018]" data-testid={`strategy-row-${strategy.id}`}>
      <button
        type="button"
        className="flex w-full items-center gap-3 px-4 py-3.5 text-left transition-colors hover:bg-white/4"
        onClick={onToggle}
        aria-expanded={open}
        data-testid={`strategy-toggle-${strategy.id}`}
      >
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <p className="text-[14px] font-semibold tracking-tight text-white">
              {strategy.id} · {strategy.name}
            </p>
            <Badge variant={strategy.status === "active_scan" ? "active" : "research"}>
              {strategy.status === "active_scan" ? "Active Scan" : "Research-Only"}
            </Badge>
            <Badge variant={signals > 0 ? "pass" : "idle"} data-testid={`strategy-signal-count-${strategy.id}`}>
              {signals} today
            </Badge>
          </div>
          <p className="mt-1 text-[12px] text-[#86868b]">
            {strategy.markets.join(" · ")} · Total {row ? formatPct(row.total_return_pct) : "—"} · Sharpe{" "}
            {row ? formatNumber(row.sharpe) : "—"}
          </p>
        </div>
        <ChevronDown className={`h-4 w-4 shrink-0 text-[#86868b] transition-transform ${open ? "rotate-180" : ""}`} />
      </button>
      <AnimatePresence initial={false}>
        {open ? (
          <motion.div
            key="body"
            initial={{ height: 0 }}
            animate={{ height: "auto" }}
            exit={{ height: 0 }}
            transition={{ duration: 0.22 }}
            className="overflow-hidden"
          >
            <StrategyExpanded strategy={strategy} />
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  )
}

function StrategyExpanded({ strategy }: { strategy: StrategySpec }) {
  const rows = rowsForStrategy(strategy.id)
  const primary = primaryRow(strategy)
  const today = todayForStrategy(strategy.id)
  const rules = strategyDoc(strategy)
  const covered = strategyCoveredByEval(strategy.id)
  const excluded = backtests.excluded[strategy.id] ?? []

  return (
    <div className="space-y-5 border-t border-white/8 px-4 py-4" data-testid={`strategy-expanded-${strategy.id}`}>
      <section className="scroll-mt-40" data-testid="strategy-section-done">
        <h3 className="text-[15px] font-semibold text-white">How it has done</h3>
        <p className="mt-1 text-[12px] text-[#86868b]">Real backtest stats from strategy_library_backtests.json</p>
        <div className="mt-3 space-y-2">
          {rows.map((item) => (
            <BacktestBlock key={`${item.strategy}-${item.market}`} row={item} />
          ))}
        </div>
        {primary ? (
          <p className="mt-3 text-[12px] leading-5 text-[#a1a1a6]">
            Verdict: {primary.verdict}. Total return is for a fully invested sleeve. On the {formatUsd(deskBudget)} paper
            account each position is capped at {config.operator_limits.MAX_POSITION_PCT}% ({formatUsd(maxPositionUsd)}) and
            total exposure at {config.operator_limits.MAX_EXPOSURE_PCT}% ({formatUsd(maxExposureUsd)}).
          </p>
        ) : null}
        {excluded.length > 0 ? (
          <p className="mt-2 text-[12px] text-[#86868b]">
            Excluded for short history: {excluded.map((item) => `${item.symbol} (${item.bars} bars)`).join(", ")}
          </p>
        ) : null}
      </section>

      <section data-testid="strategy-section-today">
        <h3 className="text-[15px] font-semibold text-white">How it is doing today</h3>
        <p className="mt-1 text-[12px] text-[#86868b]">Latest scan {formatEt(strategyEval.generated_at)}</p>
        {!covered ? (
          <p className="mt-3 rounded-2xl border border-white/8 bg-white/3 px-4 py-4 text-[13px] text-[#a1a1a6]">
            No signals today. strategy_library_eval.json covers the daily library (library_size {strategyEval.library_size}) and
            does not include a scan for this strategy.
          </p>
        ) : today.portfolio ? (
          <div className="mt-3 rounded-2xl border border-white/8 bg-white/3 px-4 py-4">
            <p className="text-[13px] text-white">
              Portfolio decision {today.portfolio.decision_date}. Target holdings:
            </p>
            <div className="mt-2 flex flex-wrap gap-2">
              {Object.entries(today.portfolio.target_holdings).map(([symbol, weight]) => (
                <span key={symbol} className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-[12px]">
                  <TickerButton symbol={symbol} /> {(weight * 100).toFixed(1)}%
                </span>
              ))}
            </div>
          </div>
        ) : today.triggered.length === 0 ? (
          <div className="mt-3 rounded-2xl border border-white/8 bg-white/3 px-4 py-4">
            <p className="text-[13px] text-[#a1a1a6]">No signals today.</p>
            {today.evaluated.length > 0 ? (
              <div className="mt-2 flex flex-wrap gap-2">
                {today.evaluated.map((item) => (
                  <EvalChip key={`${item.signalId}-${item.symbol}`} symbol={item.symbol} label={item.state.status ?? item.state.state ?? "evaluated"} />
                ))}
              </div>
            ) : null}
          </div>
        ) : (
          <div className="mt-3 flex flex-wrap gap-2">
            {today.triggered.map((item) => (
              <EvalChip
                key={`${item.signalId}-${item.symbol}`}
                symbol={item.symbol}
                label={item.state.state ?? "entry"}
              />
            ))}
          </div>
        )}
        {covered && today.evaluated.some((item) => item.state.last_bar_time) ? (
          <p className="mt-2 text-[11px] text-[#86868b]">
            Last evaluated bar{" "}
            {formatUnixEt(
              Math.max(...today.evaluated.map((item) => item.state.last_bar_time ?? 0)),
              false,
            )}
          </p>
        ) : null}
      </section>

      <section data-testid="strategy-section-rules">
        <h3 className="text-[15px] font-semibold text-white">What it is & how it trades</h3>
        <p className="mt-1 text-[12px] text-[#86868b]">
          {rules.sourceFile} · sizing from STRATEGY.md when the spec has no size rule
        </p>
        <p className="mt-3 text-[13px] leading-6 text-[#d2d2d7]">{rules.idea}</p>
        {rules.why ? <p className="mt-2 text-[12px] leading-5 text-[#86868b]">{rules.why}</p> : null}
        <div className="mt-3 grid gap-2 md:grid-cols-2">
          <RuleCard label="Entry" value={rules.entry} />
          <RuleCard label="Stop / Invalidation" value={rules.stop} />
          <RuleCard label="Exit / Target" value={rules.exit} />
          <RuleCard label="Sizing" value={rules.sizing} />
        </div>
      </section>
    </div>
  )
}

function EvalChip({ symbol, label }: { symbol: string; label: string }) {
  return (
    <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-[12px]">
      <TickerButton symbol={symbol} />
      <span className="text-[#86868b]">{label}</span>
    </span>
  )
}

function BacktestBlock({ row }: { row: BacktestRow }) {
  return (
    <div className="rounded-2xl border border-white/8 bg-white/3 p-3">
      <div className="flex items-center justify-between gap-2">
        <p className="text-[13px] font-medium text-white">
          {row.strategy} · {row.market}
        </p>
        <Badge variant={verdictTone(row.verdict)}>{row.verdict.split(" - ")[0]}</Badge>
      </div>
      <p className="mt-1 text-[12px] text-[#86868b]">
        {row.start} → {row.end} · {row.cost_label}
      </p>
      <div className="mt-2 space-y-1.5">
        <MetricBar label="Total return" value={formatPct(row.total_return_pct)} width={Math.min(100, Math.abs(row.total_return_pct))} tone={row.total_return_pct >= 0 ? "up" : "down"} />
        <MetricBar label="Sharpe" value={formatNumber(row.sharpe)} width={Math.min(100, Math.abs(row.sharpe) * 25)} tone={row.sharpe >= 0 ? "up" : "down"} />
        <MetricBar label="Win rate" value={`${row.win_rate_pct.toFixed(1)}%`} width={Math.min(100, row.win_rate_pct)} tone="neutral" />
      </div>
      <div className="mt-2 grid grid-cols-2 gap-2 font-mono text-[12px] md:grid-cols-4">
        <span>Trades {row.trades}</span>
        <span>Avg net {formatPct(row.avg_net_pct, 3)}</span>
        <span>Max DD {formatPct(row.max_drawdown_pct)}</span>
        <span>Profit factor {Number.isFinite(row.profit_factor) && row.profit_factor < 1e100 ? formatNumber(row.profit_factor) : "Infinity"}</span>
        <span>OOS {formatPct(row.oos_return_pct)}</span>
      </div>
      <p className="mt-2 text-[12px] text-[#a1a1a6]">{row.verdict}</p>
    </div>
  )
}

function MetricBar({
  label,
  value,
  width,
  tone,
}: {
  label: string
  value: string
  width: number
  tone: "up" | "down" | "neutral"
}) {
  const color = tone === "up" ? "#26a69a" : tone === "down" ? "#ef5350" : "#38bdf8"
  return (
    <div>
      <div className="flex items-center justify-between font-mono text-[11px] text-[#9ca3af]">
        <span>{label}</span>
        <span className="text-white">{value}</span>
      </div>
      <div className="mt-0.5 h-1.5 bg-[#1a2230]">
        <div className="h-full" style={{ width: `${width}%`, background: color }} />
      </div>
    </div>
  )
}

function RuleCard({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-2xl border border-white/8 bg-white/3 px-4 py-3">
      <p className="text-[11px] uppercase tracking-[0.14em] text-[#86868b]">{label}</p>
      <p className="mt-1 text-[13px] leading-5 text-[#f5f5f7]">{value}</p>
    </div>
  )
}

function FilterPills<T extends string>({
  value,
  onChange,
  options,
}: {
  value: T
  onChange: (value: T) => void
  options: Array<[T, string]>
}) {
  return (
    <div className="flex flex-wrap gap-1.5">
      {options.map(([id, label]) => (
        <Button key={id} size="sm" variant={value === id ? "active" : "outline"} onClick={() => onChange(id)}>
          {label}
        </Button>
      ))}
    </div>
  )
}
