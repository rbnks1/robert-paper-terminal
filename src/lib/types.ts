export type MarketId = "us_equities" | "crypto" | "crypto_kraken_fee" | "us_equities_original"

export type StrategyStatus = "active_scan" | "research_only"

export type StrategyKind = "per_asset" | "portfolio" | "intraday"

export interface StrategySpec {
  id: string
  name: string
  family: string
  kind: StrategyKind
  markets: string[]
  summary: string
  entry: string
  exit: string
  stop: string
  params: Record<string, unknown>
  spec_file: string
  status: StrategyStatus
  interval?: string
  why_popular?: string
}

export interface GroupStats {
  assets: number
  trades: number
  open_marked: number
  win_rate_pct: number
  avg_net_pct: number
  profit_factor: number
  total_return_pct: number
  max_drawdown_pct: number
}

export interface BacktestRow {
  strategy: string
  name: string
  kind: string
  market: MarketId
  universe: string[]
  assets: number
  cost_each_way_pct: number
  cost_label: string
  start: string
  end: string
  split_date: string
  trades: number
  open_marked: number
  win_rate_pct: number
  avg_net_pct: number
  profit_factor: number
  total_return_pct: number
  max_drawdown_pct: number
  sharpe: number
  is_return_pct: number
  oos_return_pct: number
  buy_hold_return_pct?: number
  verdict: string
  groups?: Record<string, GroupStats>
  sessions?: number
  per_symbol?: Record<string, Omit<GroupStats, "assets">>
}

export interface ExcludedSymbol {
  symbol: string
  bars: number
  first?: string
  reason: string
}

export interface AssetDetail {
  trades: number
  open_marked: number
  win_rate_pct: number
  avg_net_pct: number
  profit_factor: number
  total_return_pct: number
  max_drawdown_pct: number
}

export interface BacktestFile {
  generated_at: string
  rows: BacktestRow[]
  day_rows: BacktestRow[]
  excluded: Record<string, ExcludedSymbol[]>
  per_asset_detail: Record<string, Record<string, AssetDetail>>
  data: Record<string, string>
}

export interface UniverseSymbol {
  symbol: string
  sleeve: "US stocks" | "US ETFs" | "International ETFs" | "International ADRs" | "Quantum ETFs"
  group: "US" | "International" | "Quantum"
}

export interface ScoutSignal {
  id: string
  kind: string
  asset_class: string
  asset_and_market: string
  venue: string
  in_operator_markets: boolean
  in_operator_markets_reason: string
  last: number
  bid: number | null
  ask: number | null
  spread_bps: number | null
  volume_ratio_vs_prior_daily_mean: number
  note: string
  timestamp_and_data_freshness: {
    data_time: string
    timezone: string
  }
}

export interface ScoutNewsItem {
  title: string
  link: string
  published_at: string
  summary: string
  source_name: string
  assets_mentioned: string[]
}

export interface ScoutReport {
  role: string
  status: string
  run_generated_at: string
  run_generated_at_label: string
  unusual_count: number
  unusual_crypto_count: number
  unusual_equity_count: number
  breakout_candidates_added: number
  recommendation: string
  signals: ScoutSignal[]
  news: {
    item_count: number
    items: ScoutNewsItem[]
    note: string
  }
  universe: {
    kraken_usd_spot_pairs: number
    yahoo_equities_requested: number
    yahoo_equities_fetched: number
  }
  signoff: {
    statement: string
    approves_trade: boolean
  }
}
