import { etDateKey } from "@/lib/format"

export type CompactBar = [number, number, number, number, number, number]

export type Timeframe = "1D" | "1W" | "1M" | "3M" | "YTD" | "1Y" | "5Y" | "ALL"

export type ChartStyle = "candle" | "hollow" | "area" | "ohlc" | "heikin" | "baseline"

export type OverlayId = "volume" | "sma" | "ema" | "bollinger" | "donchian" | "vwap" | "rsi" | "macd" | "atr"

export type ScaleMode = "linear" | "log" | "percent"

export type DrawTool = "crosshair" | "trend" | "hline" | "fib" | "measure"

export interface Bar {
  time: number
  open: number
  high: number
  low: number
  close: number
  volume: number
}

export interface MarketIndexSymbol {
  symbol: string
  sleeve: string
  group: string
  assetClass: "us_equities" | "crypto"
  last: number
  previousClose: number | null
  change: number | null
  changePct: number | null
  lastTime: number
  bars: number
  open: number
  high: number
  low: number
  volume: number
  hasIntraday: boolean
  source: "yahoo" | "kraken"
  ret1d: number | null
  ret1w: number | null
  ret1m: number | null
  ret1y: number | null
  high52: number
  low52: number
  range52Pct: number | null
  rsi14: number | null
  atr14: number | null
  atrPct: number | null
  sma50: number | null
  sma200: number | null
  trend: "sma50_above" | "sma50_below" | "insufficient"
  sparkline: number[]
  week52Bars: number
}

export interface MarketIndex {
  generatedFrom: {
    yahoo: string
    kraken: string
    intraday: string
    intradayFetchedUnix: number
  }
  equityCount: number
  cryptoCount: number
  symbols: MarketIndexSymbol[]
}

export interface TickerFile {
  symbol: string
  sleeve: string
  group: string
  assetClass: "us_equities" | "crypto"
  source: string
  note: string
  daily: CompactBar[]
  intraday: {
    "5m"?: CompactBar[]
    "15m"?: CompactBar[]
    "1h"?: CompactBar[]
    "5mRange"?: string
    "15mRange"?: string
    "1hRange"?: string
  } | null
}

export interface SeriesSlice {
  bars: Bar[]
  sourceBars: Bar[]
  sourceLabel: string
  intervalLabel: string
  intraday: boolean
  fallbackNote: string | null
}

export interface IndicatorPack {
  sma20: Array<number | null>
  sma50: Array<number | null>
  sma200: Array<number | null>
  ema9: Array<number | null>
  ema21: Array<number | null>
  bbMid: Array<number | null>
  bbUpper: Array<number | null>
  bbLower: Array<number | null>
  vwap: Array<number | null>
  rsi: Array<number | null>
  macd: Array<number | null>
  macdSignal: Array<number | null>
  macdHist: Array<number | null>
  donchianHigh: Array<number | null>
  donchianLow: Array<number | null>
  atr: Array<number | null>
}

const indexCache: { current: Promise<MarketIndex> | null } = { current: null }
const tickerCache = new Map<string, Promise<TickerFile | null>>()

export function sessionDateKey(unixSeconds: number): string {
  if (unixSeconds % 86400 === 0) {
    return new Date(unixSeconds * 1000).toISOString().slice(0, 10)
  }
  return etDateKey(unixSeconds)
}

export function normalizeSymbol(raw: string): string {
  let symbol = raw.trim().toUpperCase()
  symbol = symbol.replace(/^CRYPTO:/, "")
  symbol = symbol.replace(/-USD$/, "")
  symbol = symbol.replace(/\/USD$/, "")
  symbol = symbol.split(/\s+/)[0] ?? symbol
  if (symbol === "XBT") return "BTC"
  return symbol
}

export function expandBars(rows: CompactBar[] | undefined): Bar[] {
  if (!rows) return []
  return rows.map(([time, open, high, low, close, volume]) => ({
    time,
    open,
    high,
    low,
    close,
    volume,
  }))
}

export async function loadMarketIndex(): Promise<MarketIndex> {
  if (!indexCache.current) {
    indexCache.current = fetch(`${import.meta.env.BASE_URL}data/index.json`).then(async (response) => {
      if (!response.ok) {
        throw new Error(`Market index failed to load (${response.status})`)
      }
      return (await response.json()) as MarketIndex
    })
  }
  return indexCache.current
}

export async function loadTickerFile(symbol: string): Promise<TickerFile | null> {
  const key = normalizeSymbol(symbol)
  const cached = tickerCache.get(key)
  if (cached) return cached
  const pending = fetch(`${import.meta.env.BASE_URL}data/tickers/${encodeURIComponent(key)}.json`).then(async (response) => {
    if (response.status === 404) return null
    if (!response.ok) {
      throw new Error(`Ticker ${key} failed to load (${response.status})`)
    }
    return (await response.json()) as TickerFile
  })
  tickerCache.set(key, pending)
  return pending
}

export function sliceTimeframe(file: TickerFile, timeframe: Timeframe): SeriesSlice {
  const daily = expandBars(file.daily)
  const five = expandBars(file.intraday?.["5m"])
  const hour = expandBars(file.intraday?.["1h"])

  switch (timeframe) {
    case "1D": {
      if (five.length > 0) {
        const lastDate = etDateKey(five[five.length - 1].time)
        const session = five.filter((bar) => etDateKey(bar.time) === lastDate)
        return {
          bars: session.length > 0 ? session : five,
          sourceBars: five,
          sourceLabel: "intraday_recent.json · 5m",
          intervalLabel: "5-minute bars",
          intraday: true,
          fallbackNote: null,
        }
      }
      return dailyFallback(daily, 2, "1D needs intraday bars. Showing the latest daily bars from the library file.")
    }
    case "1W": {
      if (hour.length > 0) {
        const cutoff = hour[hour.length - 1].time - 7 * 24 * 3600
        const week = hour.filter((bar) => bar.time >= cutoff)
        return {
          bars: week.length > 0 ? week : hour,
          sourceBars: hour,
          sourceLabel: "intraday_recent.json · 1h",
          intervalLabel: "1-hour bars",
          intraday: true,
          fallbackNote: null,
        }
      }
      return dailyWindow(daily, 7, "Daily bars · 1W intraday is not in the attached file for this symbol.")
    }
    case "1M":
      return dailyWindow(daily, 31, null)
    case "3M":
      return dailyWindow(daily, 92, null)
    case "YTD":
      return ytdWindow(daily)
    case "1Y":
      return dailyWindow(daily, 365, null)
    case "5Y":
      return dailyWindow(daily, 365 * 5, null)
    case "ALL":
      return {
        bars: daily,
        sourceBars: daily,
        sourceLabel: file.source,
        intervalLabel: "Daily bars",
        intraday: false,
        fallbackNote: daily.length === 0 ? "No daily bars were supplied for this symbol." : null,
      }
    default: {
      const exhaustive: never = timeframe
      return exhaustive
    }
  }
}

function dailyWindow(daily: Bar[], days: number, fallbackNote: string | null): SeriesSlice {
  if (daily.length === 0) {
    return {
      bars: [],
      sourceBars: [],
      sourceLabel: "library daily file",
      intervalLabel: "Daily bars",
      intraday: false,
      fallbackNote: "No daily bars were supplied for this symbol.",
    }
  }
  const cutoff = daily[daily.length - 1].time - days * 24 * 3600
  const bars = daily.filter((bar) => bar.time >= cutoff)
  return {
    bars: bars.length > 0 ? bars : daily.slice(-1),
    sourceBars: daily,
    sourceLabel: "library daily OHLCV",
    intervalLabel: "Daily bars",
    intraday: false,
    fallbackNote,
  }
}

function ytdWindow(daily: Bar[]): SeriesSlice {
  if (daily.length === 0) {
    return dailyWindow(daily, 1, "No daily bars were supplied for this symbol.")
  }
  const year = new Intl.DateTimeFormat("en-US", { timeZone: "America/New_York", year: "numeric" }).format(
    new Date(daily[daily.length - 1].time * 1000),
  )
  const bars = daily.filter((bar) => {
    const barYear = new Intl.DateTimeFormat("en-US", { timeZone: "America/New_York", year: "numeric" }).format(
      new Date(bar.time * 1000),
    )
    return barYear === year
  })
  return {
    bars: bars.length > 0 ? bars : daily.slice(-1),
    sourceBars: daily,
    sourceLabel: "library daily OHLCV",
    intervalLabel: "Daily bars",
    intraday: false,
    fallbackNote: bars.length === 0 ? "No bars in the current ET year." : null,
  }
}

function dailyFallback(daily: Bar[], count: number, note: string): SeriesSlice {
  return {
    bars: daily.slice(-count),
    sourceBars: daily,
    sourceLabel: "library daily OHLCV",
    intervalLabel: "Daily bars",
    intraday: false,
    fallbackNote: note,
  }
}

export function heikinAshi(bars: Bar[]): Bar[] {
  const out: Bar[] = []
  for (let index = 0; index < bars.length; index += 1) {
    const bar = bars[index]
    const close = (bar.open + bar.high + bar.low + bar.close) / 4
    const open = index === 0 ? (bar.open + bar.close) / 2 : (out[index - 1].open + out[index - 1].close) / 2
    out.push({
      time: bar.time,
      open,
      close,
      high: Math.max(bar.high, open, close),
      low: Math.min(bar.low, open, close),
      volume: bar.volume,
    })
  }
  return out
}

export function atr14(bars: Bar[]): number | null {
  if (bars.length < 15) return null
  const ranges: number[] = []
  for (let index = 1; index < bars.length; index += 1) {
    const bar = bars[index]
    const prev = bars[index - 1]
    ranges.push(Math.max(bar.high - bar.low, Math.abs(bar.high - prev.close), Math.abs(bar.low - prev.close)))
  }
  const window = ranges.slice(-14)
  if (window.length < 14) return null
  return window.reduce((sum, value) => sum + value, 0) / 14
}

export function periodStats(bars: Bar[]) {
  if (bars.length === 0) {
    return { first: null, last: null, change: null, changePct: null, high: null, low: null }
  }
  const first = bars[0]
  const last = bars[bars.length - 1]
  const change = last.close - first.close
  const changePct = first.close !== 0 ? (change / first.close) * 100 : null
  let high = bars[0].high
  let low = bars[0].low
  for (const bar of bars) {
    if (bar.high > high) high = bar.high
    if (bar.low < low) low = bar.low
  }
  return { first, last, change, changePct, high, low }
}

export function buildIndicators(sourceBars: Bar[], visibleBars: Bar[], intraday: boolean): IndicatorPack {
  const closes = sourceBars.map((bar) => bar.close)
  const sma20 = sma(closes, 20)
  const sma50 = sma(closes, 50)
  const sma200 = sma(closes, 200)
  const ema9 = ema(closes, 9)
  const ema21 = ema(closes, 21)
  const bands = bollinger(closes, 20, 2)
  const rsi = rsiWilder(closes, 14)
  const macdPack = macd(closes, 12, 26, 9)
  const vwap = intraday ? sessionVwap(sourceBars) : sourceBars.map(() => null)
  const channel = donchian(sourceBars, 20)
  const atr = atrSeries(sourceBars, 14)
  const start = sourceBars.length - visibleBars.length
  const slice = <T,>(values: T[]) => values.slice(Math.max(0, start))

  return {
    sma20: slice(sma20),
    sma50: slice(sma50),
    sma200: slice(sma200),
    ema9: slice(ema9),
    ema21: slice(ema21),
    bbMid: slice(bands.mid),
    bbUpper: slice(bands.upper),
    bbLower: slice(bands.lower),
    vwap: slice(vwap),
    rsi: slice(rsi),
    macd: slice(macdPack.macd),
    macdSignal: slice(macdPack.signal),
    macdHist: slice(macdPack.hist),
    donchianHigh: slice(channel.high),
    donchianLow: slice(channel.low),
    atr: slice(atr),
  }
}

export function donchian(bars: Bar[], period: number) {
  const high: Array<number | null> = Array(bars.length).fill(null)
  const low: Array<number | null> = Array(bars.length).fill(null)
  for (let index = period - 1; index < bars.length; index += 1) {
    let hi = bars[index - period + 1].high
    let lo = bars[index - period + 1].low
    for (let offset = index - period + 2; offset <= index; offset += 1) {
      if (bars[offset].high > hi) hi = bars[offset].high
      if (bars[offset].low < lo) lo = bars[offset].low
    }
    high[index] = hi
    low[index] = lo
  }
  return { high, low }
}

export function atrSeries(bars: Bar[], period: number): Array<number | null> {
  const out: Array<number | null> = Array(bars.length).fill(null)
  if (bars.length <= period) return out
  const ranges: number[] = [0]
  for (let index = 1; index < bars.length; index += 1) {
    const bar = bars[index]
    const prev = bars[index - 1]
    ranges.push(Math.max(bar.high - bar.low, Math.abs(bar.high - prev.close), Math.abs(bar.low - prev.close)))
  }
  for (let index = period; index < bars.length; index += 1) {
    let sum = 0
    for (let offset = index - period + 1; offset <= index; offset += 1) sum += ranges[offset]
    out[index] = sum / period
  }
  return out
}

export function sma(values: number[], period: number): Array<number | null> {
  const out: Array<number | null> = Array(values.length).fill(null)
  let sum = 0
  for (let index = 0; index < values.length; index += 1) {
    sum += values[index]
    if (index >= period) sum -= values[index - period]
    if (index >= period - 1) out[index] = sum / period
  }
  return out
}

export function ema(values: number[], period: number): Array<number | null> {
  const out: Array<number | null> = Array(values.length).fill(null)
  if (values.length < period) return out
  const k = 2 / (period + 1)
  let seed = 0
  for (let index = 0; index < period; index += 1) seed += values[index]
  let prev = seed / period
  out[period - 1] = prev
  for (let index = period; index < values.length; index += 1) {
    prev = values[index] * k + prev * (1 - k)
    out[index] = prev
  }
  return out
}

export function bollinger(values: number[], period: number, mult: number) {
  const mid = sma(values, period)
  const upper: Array<number | null> = Array(values.length).fill(null)
  const lower: Array<number | null> = Array(values.length).fill(null)
  for (let index = period - 1; index < values.length; index += 1) {
    const mean = mid[index]
    if (mean === null) continue
    let variance = 0
    for (let offset = index - period + 1; offset <= index; offset += 1) {
      const delta = values[offset] - mean
      variance += delta * delta
    }
    const stdev = Math.sqrt(variance / period)
    upper[index] = mean + mult * stdev
    lower[index] = mean - mult * stdev
  }
  return { mid, upper, lower }
}

export function rsiWilder(values: number[], period: number): Array<number | null> {
  const out: Array<number | null> = Array(values.length).fill(null)
  if (values.length <= period) return out
  let gain = 0
  let loss = 0
  for (let index = 1; index <= period; index += 1) {
    const delta = values[index] - values[index - 1]
    if (delta >= 0) gain += delta
    else loss -= delta
  }
  let avgGain = gain / period
  let avgLoss = loss / period
  out[period] = rsiFrom(avgGain, avgLoss)
  for (let index = period + 1; index < values.length; index += 1) {
    const delta = values[index] - values[index - 1]
    const up = delta > 0 ? delta : 0
    const down = delta < 0 ? -delta : 0
    avgGain = (avgGain * (period - 1) + up) / period
    avgLoss = (avgLoss * (period - 1) + down) / period
    out[index] = rsiFrom(avgGain, avgLoss)
  }
  return out
}

function rsiFrom(avgGain: number, avgLoss: number): number {
  if (avgLoss === 0) return 100
  const rs = avgGain / avgLoss
  return 100 - 100 / (1 + rs)
}

export function macd(values: number[], fast: number, slow: number, signalPeriod: number) {
  const emaFast = ema(values, fast)
  const emaSlow = ema(values, slow)
  const line: Array<number | null> = values.map((_, index) => {
    const left = emaFast[index]
    const right = emaSlow[index]
    if (left === null || right === null) return null
    return left - right
  })
  const signal: Array<number | null> = Array(values.length).fill(null)
  const hist: Array<number | null> = Array(values.length).fill(null)
  const first = line.findIndex((value) => value !== null)
  if (first >= 0) {
    const usable = line.slice(first).map((value) => value ?? 0)
    const signalEma = ema(usable, signalPeriod)
    for (let index = 0; index < signalEma.length; index += 1) {
      const value = signalEma[index]
      signal[first + index] = value
      const macdValue = line[first + index]
      if (value !== null && macdValue !== null) hist[first + index] = macdValue - value
    }
  }
  return { macd: line, signal, hist }
}

export function sessionVwap(bars: Bar[]): Array<number | null> {
  const out: Array<number | null> = Array(bars.length).fill(null)
  let session = ""
  let pv = 0
  let volume = 0
  for (let index = 0; index < bars.length; index += 1) {
    const bar = bars[index]
    const key = etDateKey(bar.time)
    if (key !== session) {
      session = key
      pv = 0
      volume = 0
    }
    const typical = (bar.high + bar.low + bar.close) / 3
    pv += typical * bar.volume
    volume += bar.volume
    out[index] = volume > 0 ? pv / volume : null
  }
  return out
}

export const TIMEFRAMES: Timeframe[] = ["1D", "1W", "1M", "3M", "YTD", "1Y", "5Y", "ALL"]

export const CHART_STYLES: Array<{ id: ChartStyle; label: string }> = [
  { id: "candle", label: "Candles" },
  { id: "hollow", label: "Hollow" },
  { id: "area", label: "Area / Line" },
  { id: "ohlc", label: "OHLC" },
  { id: "heikin", label: "Heikin-Ashi" },
  { id: "baseline", label: "Baseline" },
]

export const OVERLAYS: Array<{ id: OverlayId; label: string; intradayOnly?: boolean }> = [
  { id: "volume", label: "Volume" },
  { id: "sma", label: "SMA 20/50/200" },
  { id: "ema", label: "EMA 9/21" },
  { id: "bollinger", label: "Bollinger 20,2" },
  { id: "donchian", label: "Donchian 20" },
  { id: "vwap", label: "VWAP", intradayOnly: true },
  { id: "rsi", label: "RSI 14" },
  { id: "macd", label: "MACD 12,26,9" },
  { id: "atr", label: "ATR 14" },
]

export interface CorrelationFile {
  symbols: string[]
  matrix: Array<Array<number | null>>
  minOverlap: number
}

export async function loadCorrelation(): Promise<CorrelationFile> {
  const response = await fetch(`${import.meta.env.BASE_URL}data/correlation.json`)
  if (!response.ok) throw new Error(`Correlation matrix failed to load (${response.status})`)
  return (await response.json()) as CorrelationFile
}
