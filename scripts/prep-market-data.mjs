import { mkdir, readFile, writeFile, rm } from "node:fs/promises"
import path from "node:path"
import { fileURLToPath } from "node:url"

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..")
const rawDir = path.join(root, "data/raw")
const outDir = path.join(root, "public/data")
const tickerDir = path.join(outDir, "tickers")

function compact(bars) {
  return bars.map((bar) => [
    bar.time,
    round(bar.open),
    round(bar.high),
    round(bar.low),
    round(bar.close),
    round(bar.volume, 6),
  ])
}

function round(value, digits = 6) {
  if (typeof value !== "number" || !Number.isFinite(value)) return value
  const factor = 10 ** digits
  return Math.round(value * factor) / factor
}

function summaryFromDaily(symbol, meta, daily) {
  const last = daily[daily.length - 1]
  const prev = daily.length > 1 ? daily[daily.length - 2] : null
  const change = prev ? last.close - prev.close : null
  const changePct = prev && prev.close !== 0 ? (change / prev.close) * 100 : null
  const metrics = dailyMetrics(daily)
  return {
    symbol,
    ...meta,
    last: last.close,
    previousClose: prev?.close ?? null,
    change,
    changePct,
    lastTime: last.time,
    bars: daily.length,
    open: last.open,
    high: last.high,
    low: last.low,
    volume: last.volume,
    ...metrics,
  }
}

function dailyMetrics(daily) {
  const closes = daily.map((bar) => bar.close)
  const last = daily[daily.length - 1]
  const window52 = daily.slice(-252)
  const high52 = Math.max(...window52.map((bar) => bar.high))
  const low52 = Math.min(...window52.map((bar) => bar.low))
  const range52 = high52 - low52
  const sma50 = smaLast(closes, 50)
  const sma200 = smaLast(closes, 200)
  let trend = "insufficient"
  if (sma50 !== null && sma200 !== null) trend = sma50 > sma200 ? "sma50_above" : "sma50_below"
  return {
    ret1d: returnPct(closes, 1),
    ret1w: returnPct(closes, 5),
    ret1m: returnPct(closes, 21),
    ret1y: returnPct(closes, 252),
    high52,
    low52,
    range52Pct: range52 > 0 ? ((last.close - low52) / range52) * 100 : null,
    rsi14: rsiLast(closes, 14),
    atr14: atrLast(daily, 14),
    atrPct: atrLast(daily, 14) !== null && last.close !== 0 ? (atrLast(daily, 14) / last.close) * 100 : null,
    sma50,
    sma200,
    trend,
    sparkline: closes.slice(-32),
    week52Bars: window52.length,
  }
}

function returnPct(closes, sessions) {
  if (closes.length <= sessions) return null
  const start = closes[closes.length - 1 - sessions]
  const end = closes[closes.length - 1]
  if (!start) return null
  return ((end - start) / start) * 100
}

function smaLast(values, period) {
  if (values.length < period) return null
  let sum = 0
  for (let i = values.length - period; i < values.length; i += 1) sum += values[i]
  return sum / period
}

function rsiLast(closes, period) {
  if (closes.length <= period) return null
  let gain = 0
  let loss = 0
  for (let i = 1; i <= period; i += 1) {
    const delta = closes[i] - closes[i - 1]
    if (delta >= 0) gain += delta
    else loss -= delta
  }
  let avgGain = gain / period
  let avgLoss = loss / period
  for (let i = period + 1; i < closes.length; i += 1) {
    const delta = closes[i] - closes[i - 1]
    avgGain = (avgGain * (period - 1) + (delta > 0 ? delta : 0)) / period
    avgLoss = (avgLoss * (period - 1) + (delta < 0 ? -delta : 0)) / period
  }
  if (avgLoss === 0) return 100
  return 100 - 100 / (1 + avgGain / avgLoss)
}

function atrLast(daily, period) {
  if (daily.length <= period) return null
  const ranges = []
  for (let i = 1; i < daily.length; i += 1) {
    const bar = daily[i]
    const prev = daily[i - 1]
    ranges.push(Math.max(bar.high - bar.low, Math.abs(bar.high - prev.close), Math.abs(bar.low - prev.close)))
  }
  const window = ranges.slice(-period)
  return window.reduce((sum, value) => sum + value, 0) / window.length
}

function correlationMatrix(seriesBySymbol, symbols) {
  const returns = {}
  for (const symbol of symbols) {
    const bars = seriesBySymbol[symbol] ?? []
    const map = new Map()
    for (let i = 1; i < bars.length; i += 1) {
      const prev = bars[i - 1].close
      if (!prev) continue
      map.set(sessionDate(bars[i].time), (bars[i].close - prev) / prev)
    }
    returns[symbol] = map
  }
  const matrix = symbols.map((left) =>
    symbols.map((right) => {
      if (left === right) return 1
      const a = returns[left]
      const b = returns[right]
      const xs = []
      const ys = []
      for (const [time, value] of a) {
        if (!b.has(time)) continue
        xs.push(value)
        ys.push(b.get(time))
      }
      if (xs.length < 30) return null
      return pearson(xs, ys)
    }),
  )
  return { symbols, matrix, minOverlap: 30 }
}

function sessionDate(unix) {
  const utcMidnight = unix % 86400 === 0
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: utcMidnight ? "UTC" : "America/New_York",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(new Date(unix * 1000))
}

function pearson(xs, ys) {
  const n = xs.length
  let sx = 0
  let sy = 0
  for (let i = 0; i < n; i += 1) {
    sx += xs[i]
    sy += ys[i]
  }
  const mx = sx / n
  const my = sy / n
  let num = 0
  let dx = 0
  let dy = 0
  for (let i = 0; i < n; i += 1) {
    const vx = xs[i] - mx
    const vy = ys[i] - my
    num += vx * vy
    dx += vx * vx
    dy += vy * vy
  }
  if (dx === 0 || dy === 0) return null
  return num / Math.sqrt(dx * dy)
}

async function main() {
  const config = JSON.parse(await readFile(path.join(root, "src/data/config.json"), "utf8"))
  const yahoo = JSON.parse(await readFile(path.join(rawDir, "library_yahoo_10y.json"), "utf8"))
  const kraken = JSON.parse(await readFile(path.join(rawDir, "library_kraken_daily.json"), "utf8"))
  const intraday = JSON.parse(await readFile(path.join(rawDir, "intraday_recent.json"), "utf8"))

  const probe = config.scout_heuristics.us_equity_probe
  const sleeveBySymbol = new Map()
  for (const symbol of probe.stocks) sleeveBySymbol.set(symbol, { sleeve: "US stocks", group: "US", assetClass: "us_equities" })
  for (const symbol of probe.etfs) sleeveBySymbol.set(symbol, { sleeve: "US ETFs", group: "US", assetClass: "us_equities" })
  for (const symbol of probe.international_etfs) {
    sleeveBySymbol.set(symbol, { sleeve: "International ETFs", group: "International", assetClass: "us_equities" })
  }
  for (const symbol of probe.international_adrs) {
    sleeveBySymbol.set(symbol, { sleeve: "International ADRs", group: "International", assetClass: "us_equities" })
  }
  for (const symbol of probe.quantum_etfs) {
    sleeveBySymbol.set(symbol, { sleeve: "Quantum ETFs", group: "Quantum", assetClass: "us_equities" })
  }

  const intradayBySymbol = new Map()
  for (const [key, series] of Object.entries(intraday.series)) {
    const [rawSymbol, interval] = key.split("|")
    const symbol = rawSymbol.endsWith("-USD") ? rawSymbol.slice(0, -4) : rawSymbol
    const current = intradayBySymbol.get(symbol) ?? {}
    current[interval] = compact(series.bars)
    current[`${interval}Range`] = series.range
    intradayBySymbol.set(symbol, current)
  }

  await rm(tickerDir, { recursive: true, force: true })
  await mkdir(tickerDir, { recursive: true })

  const index = []
  const seriesBySymbol = {}

  for (const [symbol, bars] of Object.entries(yahoo.series)) {
    seriesBySymbol[symbol] = bars
    const meta = sleeveBySymbol.get(symbol) ?? { sleeve: "US", group: "US", assetClass: "us_equities" }
    const payload = {
      symbol,
      ...meta,
      source: "library_yahoo_10y.json",
      note: yahoo.note,
      daily: compact(bars),
      intraday: intradayBySymbol.get(symbol) ?? null,
    }
    await writeFile(path.join(tickerDir, `${symbol}.json`), JSON.stringify(payload))
    index.push({
      ...summaryFromDaily(symbol, meta, bars),
      hasIntraday: intradayBySymbol.has(symbol),
      source: "yahoo",
    })
  }

  for (const [symbol, bars] of Object.entries(kraken.series)) {
    seriesBySymbol[symbol] = bars
    const meta = { sleeve: "Crypto", group: "Crypto", assetClass: "crypto" }
    const payload = {
      symbol,
      ...meta,
      source: "library_kraken_daily.json",
      note: kraken.note,
      daily: compact(bars),
      intraday: intradayBySymbol.get(symbol) ?? null,
    }
    await writeFile(path.join(tickerDir, `${symbol}.json`), JSON.stringify(payload))
    index.push({
      ...summaryFromDaily(symbol, meta, bars),
      hasIntraday: intradayBySymbol.has(symbol),
      source: "kraken",
    })
  }

  const equityCount = index.filter((item) => item.assetClass === "us_equities").length
  const cryptoCount = index.filter((item) => item.assetClass === "crypto").length
  if (equityCount !== 55) {
    throw new Error(`Expected 55 Yahoo symbols, wrote ${equityCount}`)
  }

  await writeFile(
    path.join(outDir, "index.json"),
    JSON.stringify({
      generatedFrom: {
        yahoo: yahoo.note,
        kraken: kraken.note,
        intraday: intraday.note,
        intradayFetchedUnix: intraday.fetched_unix,
      },
      equityCount,
      cryptoCount,
      symbols: index,
    }),
  )

  const corrSymbols = [
    "SPY",
    "QQQ",
    "IWM",
    "NVDA",
    "AAPL",
    "MSFT",
    "AMZN",
    "BTC",
    "ETH",
    "SOL",
    "QTUM",
    "WQTM",
    "CHPX",
    "EFA",
    "EEM",
    "FXI",
    "EWJ",
    "VEA",
  ].filter((symbol) => seriesBySymbol[symbol])

  await writeFile(path.join(outDir, "correlation.json"), JSON.stringify(correlationMatrix(seriesBySymbol, corrSymbols)))

  console.log(`Wrote ${index.length} ticker files (${equityCount} equity/ETF, ${cryptoCount} crypto)`)
}

main().catch((error) => {
  console.error(error)
  process.exit(1)
})
