import backtestsMarkdown from "@/data/backtests.md?raw"
import configJson from "@/data/config.json"
import exposureJson from "@/data/exposure.json"
import signalsMarkdown from "@/data/signals.md?raw"
import stateJson from "@/data/state.json"
import strategyMarkdown from "@/data/STRATEGY.md?raw"
import backtestsRaw from "@/data/strategy_library_backtests.json?raw"

import type {
  BacktestFile,
  BacktestRow,
  ScoutReport,
  StrategySpec,
  UniverseSymbol,
} from "@/lib/types"

export const config = configJson
export const exposure = exposureJson
export const state = stateJson
export const backtests = parseDeskJson(backtestsRaw) as BacktestFile
export const notes = {
  backtests: backtestsMarkdown,
  signals: signalsMarkdown,
  strategy: strategyMarkdown,
}

export const strategies = config.strategies_library.strategies as StrategySpec[]

const probe = config.scout_heuristics.us_equity_probe

export const universe: UniverseSymbol[] = [
  ...probe.stocks.map((symbol) => ({ symbol, sleeve: "US stocks" as const, group: "US" as const })),
  ...probe.etfs.map((symbol) => ({ symbol, sleeve: "US ETFs" as const, group: "US" as const })),
  ...probe.international_etfs.map((symbol) => ({
    symbol,
    sleeve: "International ETFs" as const,
    group: "International" as const,
  })),
  ...probe.international_adrs.map((symbol) => ({
    symbol,
    sleeve: "International ADRs" as const,
    group: "International" as const,
  })),
  ...probe.quantum_etfs.map((symbol) => ({ symbol, sleeve: "Quantum ETFs" as const, group: "Quantum" as const })),
]

export const cryptoMajors = config.operator_limits.MARKETS.crypto_majors

export const deskBudget = config.account.equity
export const maxPositionUsd = (deskBudget * config.operator_limits.MAX_POSITION_PCT) / 100
export const maxExposureUsd = (deskBudget * config.operator_limits.MAX_EXPOSURE_PCT) / 100
export const dailyLossUsd = (deskBudget * config.operator_limits.DAILY_LOSS_LIMIT.pct_of_account) / 100
export const maxDrawdownUsd = (deskBudget * config.operator_limits.MAX_DRAWDOWN_PCT) / 100

const deskHours = config.operator_limits.TRADING_HOURS.desk

function clockLabel(hhmm: string): string {
  const [hourText, minuteText = "00"] = hhmm.split(":")
  const hour = Number(hourText)
  const suffix = hour >= 12 ? "PM" : "AM"
  const hour12 = hour % 12 === 0 ? 12 : hour % 12
  return `${hour12}:${minuteText} ${suffix}`
}

export const tradingHoursLabel = `${clockLabel(deskHours.start)}–${clockLabel(deskHours.end)} ET · Mon–Fri · closed weekends and NYSE holidays`

export const alpacaVenue = config.execution_venues.find((venue) => venue.id === "alpaca")

function parseDeskJson(raw: string): unknown {
  // The attached backtest file uses the non-JSON token Infinity for profit factor
  // when a sleeve has wins and no losing trades. Preserve that source value.
  return JSON.parse(raw.replace(/:\s*Infinity\b/g, ": 1e999"))
}

export function parseScoutReport(markdown: string): ScoutReport {
  const match = markdown.match(/```json\n([\s\S]*?)\n```/)
  if (!match) {
    throw new Error("signals.md does not contain a JSON scout report")
  }
  return JSON.parse(match[1]) as ScoutReport
}

export const scoutReport = parseScoutReport(signalsMarkdown)

export function categoryOf(strategy: StrategySpec): "daily" | "day" {
  return strategy.id.startsWith("D") ? "day" : "daily"
}

export function rowsForStrategy(strategyId: string): BacktestRow[] {
  const daily = backtests.rows.filter(
    (row) => row.strategy === strategyId || row.strategy.startsWith(`${strategyId} `),
  )
  const day = backtests.day_rows.filter((row) => row.strategy === strategyId)
  return [...daily, ...day]
}

export function primaryRow(strategy: StrategySpec): BacktestRow | undefined {
  const rows = rowsForStrategy(strategy.id)
  if (strategy.id === "S11_CRYPTO_TREND_ATR") {
    return rows.find((row) => row.market === "crypto" && row.strategy === strategy.id)
  }
  if (categoryOf(strategy) === "day") {
    return rows.find((row) => row.market === "us_equities")
  }
  return rows.find((row) => row.market === "us_equities" && row.strategy === strategy.id)
}

export function latestRoleDecision(role: string): string | null {
  const prefix = `${role.toLowerCase()} `
  for (let index = state.decisions.length - 1; index >= 0; index -= 1) {
    const decision = state.decisions[index]
    if (decision.toLowerCase().startsWith(prefix)) {
      return decision
    }
  }
  return null
}

export const pipeline = [
  {
    id: "scout",
    name: "Scout",
    detail: latestRoleDecision("scout") ?? "No Scout decision recorded in state.json",
  },
  {
    id: "analyst",
    name: "Analyst",
    detail: latestRoleDecision("analyst") ?? "No Analyst decision recorded in state.json",
  },
  {
    id: "skeptic",
    name: "Skeptic",
    detail: latestRoleDecision("skeptic") ?? "No Skeptic decision recorded in state.json",
  },
  {
    id: "risk",
    name: "Risk",
    detail: latestRoleDecision("risk") ?? "No Risk decision recorded in state.json",
  },
  {
    id: "executor",
    name: "Executor",
    detail: "Ticket-only. state.json records no Executor decision. Config: pending-approval tickets only; nothing is sent.",
  },
  {
    id: "logger",
    name: "Logger",
    detail: "state.json records no Logger decision on the latest desk update.",
  },
] as const

export function sleeveCounts() {
  const counts = new Map<string, number>()
  for (const item of universe) {
    counts.set(item.sleeve, (counts.get(item.sleeve) ?? 0) + 1)
  }
  return [...counts.entries()].map(([sleeve, count]) => ({ sleeve, count }))
}

export function groupCounts() {
  const counts = new Map<string, number>()
  for (const item of universe) {
    counts.set(item.group, (counts.get(item.group) ?? 0) + 1)
  }
  return [...counts.entries()].map(([group, count]) => ({ group, count }))
}
