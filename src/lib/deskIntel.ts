import analysisMarkdown from "@/data/analysis.md?raw"
import coingeckoJson from "@/data/coingecko_top20.json"
import krakenJson from "@/data/kraken_tickers.json"
import newsJson from "@/data/news.json"
import receiptsRaw from "@/data/receipts.jsonl?raw"
import riskMarkdown from "@/data/risk.md?raw"
import skepticMarkdown from "@/data/skeptic.md?raw"

export interface NewsItem {
  title: string
  link: string
  published_at: string
  summary: string
  source_id: string
  source_name: string
  assets_mentioned: string[]
}

export interface NewsFile {
  fetched_at: string
  note: string
  items: NewsItem[]
  feeds: Array<{ id: string; name: string }>
}

export interface CoinGeckoRow {
  rank_by_volume: number
  id: string
  symbol: string
  name: string
  current_price: number
  total_volume: number
  market_cap: number
  price_change_pct_24h: number
}

export interface KrakenTicker {
  a: string[]
  b: string[]
  c: string[]
  v: string[]
  p: string[]
  t: number[]
  l: string[]
  h: string[]
  o: string
}

export interface Receipt {
  event: string
  hash: string
  prev_hash: string
  reason: string
  result: {
    approved_ids?: string[]
    fills_simulated?: number
    orders_sent?: number
    plan_count?: number
    risk_desk_status?: string
    risk_status?: string
    signal_count?: number
    skeptic_kill?: number
    skeptic_pass?: number
    tickets_prepared?: number
    account_equity?: number
  }
}

export const newsFile = newsJson as NewsFile
export const coingecko = coingeckoJson as {
  meta: { fetched_at: string; source: string }
  rows: CoinGeckoRow[]
}
export const analysisMd = analysisMarkdown
export const skepticMd = skepticMarkdown
export const riskMd = riskMarkdown

export const receipts: Receipt[] = receiptsRaw
  .split("\n")
  .map((line) => line.trim())
  .filter(Boolean)
  .map((line) => JSON.parse(line) as Receipt)

const KRAKEN_PAIR: Record<string, string> = {
  BTC: "XXBTZUSD",
  ETH: "XETHZUSD",
  SOL: "SOLUSD",
  XRP: "XXRPZUSD",
  HYPE: "HYPEUSD",
  ZEC: "XZECZUSD",
  NEAR: "NEARUSD",
  DOGE: "XDGUSD",
  TRX: "TRXUSD",
  LINK: "LINKUSD",
  SUI: "SUIUSD",
  UNI: "UNIUSD",
  ADA: "ADAUSD",
  AVAX: "AVAXUSD",
  LTC: "XLTCZUSD",
  BCH: "BCHUSD",
}

const krakenTickers = (krakenJson as { tickers: Record<string, KrakenTicker>; meta: Array<{ fetched_at: string }> }).tickers
const krakenMeta = (krakenJson as { meta: Array<{ fetched_at: string }> }).meta

export function krakenSnapshot(symbol: string) {
  const pair = KRAKEN_PAIR[symbol]
  if (!pair) return null
  const row = krakenTickers[pair]
  if (!row) return null
  const last = Number(row.c[0])
  const open = Number(row.o)
  const changePct = open !== 0 ? ((last - open) / open) * 100 : null
  return {
    pair,
    last,
    open,
    high: Number(row.h[1] ?? row.h[0]),
    low: Number(row.l[1] ?? row.l[0]),
    volume: Number(row.v[1] ?? row.v[0]),
    changePct,
    fetchedAt: krakenMeta[0]?.fetched_at ?? null,
  }
}

export function parseDeskJson(markdown: string): unknown {
  const match = markdown.match(/```json\n([\s\S]*?)\n```/)
  if (!match) return null
  return JSON.parse(match[1])
}
