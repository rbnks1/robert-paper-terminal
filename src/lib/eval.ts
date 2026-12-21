import evalJson from "@/data/strategy_library_eval.json"
import { normalizeSymbol } from "@/lib/market"

export type EvalStateName = "FLAT" | "HOLD_LONG" | "ENTER_NEXT_OPEN" | "EXIT_NEXT_OPEN"

export interface EvalState {
  strategy: string
  name?: string
  state?: EvalStateName
  status?: string
  bars?: number
  needed?: number
  in_position_model?: boolean
  entry_signal_latest_close?: boolean
  last_bar_time?: number
  last_close?: number
  atr14?: number
  model_entry?: number
  model_entry_time?: number
}

export interface EvalSignal {
  id: string
  symbol: string
  market: string
  states: EvalState[]
}

export interface PortfolioEval {
  strategy: string
  name: string
  decision_date: string
  target_holdings: Record<string, number>
}

export interface StrategyEvalFile {
  generated_at: string
  note: string
  active_scan_strategy: string
  library_size: number
  signals: EvalSignal[]
  portfolio: Record<string, PortfolioEval>
}

export const strategyEval = evalJson as StrategyEvalFile

export function displayEvalSymbol(symbol: string): string {
  return normalizeSymbol(symbol)
}

export function evaluationsForTicker(symbol: string): Array<EvalState & { signalId: string; market: string; rawSymbol: string }> {
  const key = normalizeSymbol(symbol)
  const rows: Array<EvalState & { signalId: string; market: string; rawSymbol: string }> = []
  for (const signal of strategyEval.signals) {
    if (normalizeSymbol(signal.symbol) !== key) continue
    for (const state of signal.states) {
      rows.push({ ...state, signalId: signal.id, market: signal.market, rawSymbol: signal.symbol })
    }
  }
  return rows
}

export function portfolioHitsForTicker(symbol: string): PortfolioEval[] {
  const key = normalizeSymbol(symbol)
  return Object.values(strategyEval.portfolio).filter((item) =>
    Object.keys(item.target_holdings).some((holding) => normalizeSymbol(holding) === key),
  )
}

export function todayForStrategy(strategyId: string) {
  const portfolio = strategyEval.portfolio[strategyId]
  const triggered: Array<{ symbol: string; state: EvalState; signalId: string }> = []
  const evaluated: Array<{ symbol: string; state: EvalState; signalId: string }> = []

  for (const signal of strategyEval.signals) {
    const state = signal.states.find((item) => item.strategy === strategyId)
    if (!state) continue
    const row = { symbol: displayEvalSymbol(signal.symbol), state, signalId: signal.id }
    evaluated.push(row)
    if (state.entry_signal_latest_close || state.state === "ENTER_NEXT_OPEN") {
      triggered.push(row)
    }
  }

  return { portfolio, triggered, evaluated }
}

export function todaySignalCount(strategyId: string): number {
  const today = todayForStrategy(strategyId)
  if (today.portfolio) return Object.keys(today.portfolio.target_holdings).length
  return today.triggered.length
}

export function strategyCoveredByEval(strategyId: string): boolean {
  if (strategyEval.portfolio[strategyId]) return true
  return strategyEval.signals.some((signal) => signal.states.some((state) => state.strategy === strategyId))
}
