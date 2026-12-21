import { useEffect, useMemo, useRef, useState, type MouseEvent } from "react"

import { formatPrice, formatUnixEt, formatVolume } from "@/lib/format"
import {
  buildIndicators,
  CHART_STYLES,
  heikinAshi,
  loadTickerFile,
  OVERLAYS,
  sessionDateKey,
  sliceTimeframe,
  TIMEFRAMES,
  type Bar,
  type ChartStyle,
  type DrawTool,
  type IndicatorPack,
  type OverlayId,
  type ScaleMode,
  type Timeframe,
} from "@/lib/market"

interface SuperchartProps {
  symbol: string
  compact?: boolean
  dense?: boolean
  testId?: string
  initialOverlays?: OverlayId[]
  showTools?: boolean
}

interface Drawing {
  id: string
  tool: Exclude<DrawTool, "crosshair">
  a: { index: number; price: number }
  b?: { index: number; price: number }
}

const UP = "#26a69a"
const DOWN = "#ef5350"
const GRID = "rgba(148,163,184,0.12)"
const MUTED = "#8b97a8"

export function Superchart({
  symbol,
  compact = false,
  dense = false,
  testId = "superchart",
  initialOverlays,
  showTools,
}: SuperchartProps) {
  const toolsOn = showTools ?? !compact
  const wrapRef = useRef<HTMLDivElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const [width, setWidth] = useState(720)
  const [timeframe, setTimeframe] = useState<Timeframe>(compact ? "1Y" : "1Y")
  const [style, setStyle] = useState<ChartStyle>("candle")
  const [overlays, setOverlays] = useState<OverlayId[]>(initialOverlays ?? (compact ? ["volume"] : ["volume", "sma"]))
  const [scale, setScale] = useState<ScaleMode>("linear")
  const [tool, setTool] = useState<DrawTool>("crosshair")
  const [drawings, setDrawings] = useState<Drawing[]>([])
  const [pending, setPending] = useState<{ index: number; price: number } | null>(null)
  const [compare, setCompare] = useState<string[]>([])
  const [compareDraft, setCompareDraft] = useState("")
  const [fileBars, setFileBars] = useState<Bar[] | null>(null)
  const [sourceLabel, setSourceLabel] = useState("")
  const [fallback, setFallback] = useState<string | null>(null)
  const [intraday, setIntraday] = useState(false)
  const [indicators, setIndicators] = useState<IndicatorPack | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [viewStart, setViewStart] = useState(0)
  const [viewCount, setViewCount] = useState(0)
  const [hover, setHover] = useState<number | null>(null)
  const dragRef = useRef<{ x: number; start: number } | null>(null)
  const [compareSeries, setCompareSeries] = useState<Array<{ symbol: string; values: Array<number | null> }>>([])

  useEffect(() => {
    let cancelled = false
    setError(null)
    setFileBars(null)
    loadTickerFile(symbol)
      .then((file) => {
        if (cancelled) return
        if (!file) {
          setError(`No OHLCV file for ${symbol}`)
          return
        }
        const slice = sliceTimeframe(file, timeframe)
        setFileBars(slice.bars)
        setSourceLabel(`${slice.intervalLabel} · ${slice.sourceLabel}`)
        setFallback(slice.fallbackNote)
        setIntraday(slice.intraday)
        setIndicators(buildIndicators(slice.sourceBars, slice.bars, slice.intraday))
        setViewStart(0)
        setViewCount(slice.bars.length)
        setDrawings([])
        setPending(null)
      })
      .catch((err: unknown) => {
        if (!cancelled) setError(err instanceof Error ? err.message : "Chart failed to load")
      })
    return () => {
      cancelled = true
    }
  }, [symbol, timeframe])

  useEffect(() => {
    let cancelled = false
    if (!fileBars || compare.length === 0) {
      setCompareSeries([])
      return
    }
    Promise.all(compare.map((item) => loadTickerFile(item))).then((files) => {
      if (cancelled) return
      const base = fileBars[0]?.close ?? 0
      setCompareSeries(
        files.map((file, index) => {
          const daily = file?.daily ?? []
          const byTime = new Map(daily.map((row) => [sessionDateKey(row[0]), row[4]]))
          const first = fileBars.map((bar) => byTime.get(sessionDateKey(bar.time))).find((value) => value !== undefined) ?? null
          return {
            symbol: compare[index],
            values: fileBars.map((bar) => {
              const close = byTime.get(sessionDateKey(bar.time))
              if (close === undefined || first === null || first === 0 || base === 0) return null
              return ((close - first) / first) * 100
            }),
          }
        }),
      )
    })
    return () => {
      cancelled = true
    }
  }, [compare, fileBars])

  const bars = fileBars ?? []
  const count = viewCount || bars.length
  const start = Math.min(viewStart, Math.max(0, bars.length - 1))
  const visible = bars.slice(start, start + count)
  const visibleIndicators = useMemo(() => slicePack(indicators, start, start + count), [indicators, start, count])
  const drawn = style === "heikin" ? heikinAshi(visible) : visible

  const showVolume = overlays.includes("volume")
  const showRsi = overlays.includes("rsi")
  const showMacd = overlays.includes("macd")
  const showAtr = overlays.includes("atr")
  const priceHeight = dense ? 210 : compact ? 260 : 340
  const pane = 68
  const height = priceHeight + (showVolume ? pane : 0) + (showRsi ? pane : 0) + (showMacd ? pane : 0) + (showAtr ? pane : 0) + 22

  useEffect(() => {
    const node = wrapRef.current
    if (!node) return
    const observer = new ResizeObserver((entries) => {
      const next = entries[0]?.contentRect.width
      if (next) setWidth(Math.max(260, Math.floor(next)))
    })
    observer.observe(node)
    setWidth(Math.max(260, Math.floor(node.clientWidth)))
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const onWheel = (event: WheelEvent) => {
      event.preventDefault()
    }
    canvas.addEventListener("wheel", onWheel, { passive: false })
    return () => canvas.removeEventListener("wheel", onWheel)
  }, [fileBars])

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas || !visibleIndicators) return
    const dpr = window.devicePixelRatio || 1
    canvas.width = Math.floor(width * dpr)
    canvas.height = Math.floor(height * dpr)
    canvas.style.width = `${width}px`
    canvas.style.height = `${height}px`
    const ctx = canvas.getContext("2d")
    if (!ctx) return
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    paint(ctx, {
      width,
      height,
      priceHeight,
      bars: drawn,
      raw: visible,
      indicators: visibleIndicators,
      style,
      overlays,
      scale: compare.length > 0 ? "percent" : scale,
      hover,
      drawings,
      pending,
      viewStart: start,
      compareSeries: compareSeries.map((series) => ({
        symbol: series.symbol,
        values: series.values.slice(start, start + count),
      })),
      intraday,
      showVolume,
      showRsi,
      showMacd,
      showAtr,
      pane,
    })
  }, [
    compare.length,
    compareSeries,
    count,
    drawings,
    drawn,
    height,
    hover,
    intraday,
    overlays,
    pane,
    pending,
    priceHeight,
    scale,
    showAtr,
    showMacd,
    showRsi,
    showVolume,
    start,
    style,
    visible,
    visibleIndicators,
    width,
  ])

  const hoverBar = hover !== null ? visible[hover] : visible[visible.length - 1]
  const hoverPrev = hover !== null && hover > 0 ? visible[hover - 1] : null
  const hoverChange = hoverBar && hoverPrev ? ((hoverBar.close - hoverPrev.close) / hoverPrev.close) * 100 : null

  function locate(event: MouseEvent<HTMLCanvasElement>) {
    const rect = event.currentTarget.getBoundingClientRect()
    const x = event.clientX - rect.left
    const y = event.clientY - rect.top
    const padL = compact ? 4 : 36
    const padR = 62
    const plot = Math.max(1, width - padL - padR)
    const slot = plot / Math.max(1, visible.length)
    const index = Math.min(visible.length - 1, Math.max(0, Math.floor((x - padL) / slot)))
    return { x, y, index, padL, padR }
  }

  function priceAt(y: number) {
    if (visible.length === 0) return 0
    const min = Math.min(...visible.map((bar) => bar.low))
    const max = Math.max(...visible.map((bar) => bar.high))
    const pad = (max - min) * 0.08 || 1
    const yMin = min - pad
    const yMax = max + pad
    const t = (y - 8) / Math.max(1, priceHeight - 16)
    return yMax - t * (yMax - yMin)
  }

  function toggleOverlay(id: OverlayId) {
    setOverlays((current) => (current.includes(id) ? current.filter((item) => item !== id) : [...current, id]))
  }

  function zoom(factor: number) {
    if (bars.length === 0) return
    const next = Math.min(bars.length, Math.max(20, Math.round(count * factor)))
    const center = start + count / 2
    const nextStart = Math.max(0, Math.min(bars.length - next, Math.round(center - next / 2)))
    setViewCount(next)
    setViewStart(nextStart)
  }

  return (
    <div className="flex min-h-0 flex-col bg-[#0c1018]" data-testid={testId}>
      <div className="flex flex-wrap items-center gap-1 border-b border-[#1c2533] px-2 py-1.5">
        {TIMEFRAMES.map((item) => (
          <button
            key={item}
            type="button"
            data-testid={`tf-${item}`}
            className={`px-1.5 py-0.5 font-mono text-[10px] ${timeframe === item ? "bg-[#f59e0b] text-black" : "text-[#9ca3af] hover:text-white"}`}
            onClick={() => setTimeframe(item)}
          >
            {item}
          </button>
        ))}
        <span className="mx-1 h-3 w-px bg-[#1c2533]" />
        {CHART_STYLES.map((item) => (
          <button
            key={item.id}
            type="button"
            data-testid={`style-${item.id}`}
            className={`px-1.5 py-0.5 text-[10px] ${style === item.id ? "bg-[#38bdf8] text-black" : "text-[#9ca3af] hover:text-white"}`}
            onClick={() => setStyle(item.id)}
          >
            {item.label}
          </button>
        ))}
        <span className="mx-1 h-3 w-px bg-[#1c2533]" />
        {(["linear", "log", "percent"] as const).map((item) => (
          <button
            key={item}
            type="button"
            data-testid={`scale-${item}`}
            className={`px-1.5 py-0.5 font-mono text-[10px] uppercase ${scale === item ? "text-[#f59e0b]" : "text-[#6b7280]"}`}
            onClick={() => setScale(item)}
          >
            {item === "percent" ? "%" : item}
          </button>
        ))}
        <button type="button" className="px-1.5 font-mono text-[10px] text-[#9ca3af]" onClick={() => zoom(0.7)} data-testid="zoom-in">
          Zoom+
        </button>
        <button type="button" className="px-1.5 font-mono text-[10px] text-[#9ca3af]" onClick={() => zoom(1.35)} data-testid="zoom-out">
          Zoom-
        </button>
        <button
          type="button"
          className="px-1.5 font-mono text-[10px] text-[#38bdf8]"
          data-testid="chart-reset"
          onClick={() => {
            setViewStart(0)
            setViewCount(bars.length)
          }}
        >
          Reset
        </button>
      </div>

      <div className="flex flex-wrap gap-1 border-b border-[#1c2533] px-2 py-1">
        {OVERLAYS.map((item) => {
          const disabled = Boolean(item.intradayOnly && !intraday)
          return (
            <button
              key={item.id}
              type="button"
              disabled={disabled}
              data-testid={`ind-${item.id}`}
              className={`px-1.5 py-0.5 text-[10px] disabled:opacity-30 ${overlays.includes(item.id) ? "bg-[#38bdf8]/20 text-[#38bdf8]" : "text-[#8b97a8]"}`}
              onClick={() => toggleOverlay(item.id)}
            >
              {item.label}
            </button>
          )
        })}
        <label className="ml-auto flex items-center gap-1 text-[10px] text-[#8b97a8]">
          Compare
          <input
            value={compareDraft}
            onChange={(event) => setCompareDraft(event.target.value.toUpperCase())}
            onKeyDown={(event) => {
              if (event.key !== "Enter") return
              const next = compareDraft.trim().toUpperCase()
              if (!next || next === symbol || compare.includes(next) || compare.length >= 3) return
              setCompare((current) => [...current, next])
              setCompareDraft("")
            }}
            placeholder="SPY"
            className="h-6 w-16 border border-[#1c2533] bg-[#06080d] px-1 font-mono text-[10px] text-white outline-none"
            data-testid="compare-input"
            aria-label="Compare ticker"
          />
        </label>
        {compare.map((item) => (
          <button
            key={item}
            type="button"
            className="font-mono text-[10px] text-[#f59e0b]"
            onClick={() => setCompare((current) => current.filter((symbolItem) => symbolItem !== item))}
          >
            {item} ×
          </button>
        ))}
      </div>

      <div className="flex min-h-0 flex-col md:flex-row">
        {toolsOn ? (
          <div className="flex flex-row gap-1 border-b border-[#1c2533] bg-[#0a0e16] px-1 py-1 md:w-9 md:flex-col md:border-b-0 md:border-r md:px-0" data-testid="draw-rail">
            {(
              [
                ["crosshair", "✛"],
                ["trend", "╱"],
                ["hline", "─"],
                ["fib", "Fib"],
                ["measure", "Δ"],
              ] as const
            ).map(([id, label]) => (
              <button
                key={id}
                type="button"
                title={id}
                data-testid={`draw-${id}`}
                className={`min-w-8 px-1 py-1 font-mono text-[10px] md:mx-1 ${tool === id ? "bg-[#f59e0b] text-black" : "text-[#9ca3af]"}`}
                onClick={() => {
                  setTool(id)
                  setPending(null)
                }}
              >
                {label}
              </button>
            ))}
            <button
              type="button"
              className="min-w-8 px-1 py-1 font-mono text-[9px] text-[#ef5350] md:mx-1"
              data-testid="draw-clear"
              onClick={() => {
                setDrawings([])
                setPending(null)
              }}
            >
              Clr
            </button>
          </div>
        ) : null}

        <div ref={wrapRef} className="relative min-w-0 flex-1">
          {error ? <p className="p-3 text-xs text-[#ef5350]">{error}</p> : null}
          {!fileBars && !error ? <p className="p-3 text-xs text-[#8b97a8]">Loading {symbol}…</p> : null}
          {hoverBar ? (
            <div className="border-b border-[#1c2533] px-2 py-1 font-mono text-[10px] leading-4 text-[#d1d5db]" data-testid="chart-hud">
              <span className="text-[#f59e0b]">{symbol}</span>{" "}
              <span className="text-[#8b97a8]">{formatUnixEt(hoverBar.time, intraday)}</span>
              <span className="ml-2">O {formatPrice(hoverBar.open)}</span>
              <span className="ml-2">H {formatPrice(hoverBar.high)}</span>
              <span className="ml-2">L {formatPrice(hoverBar.low)}</span>
              <span className="ml-2">C {formatPrice(hoverBar.close)}</span>
              <span className={`ml-2 ${hoverChange !== null && hoverChange < 0 ? "text-[#ef5350]" : "text-[#26a69a]"}`}>
                {hoverChange === null ? "" : `${hoverChange > 0 ? "+" : ""}${hoverChange.toFixed(2)}%`}
              </span>
              <span className="ml-2">Vol {formatVolume(hoverBar.volume)}</span>
              {visibleIndicators && hover !== null ? (
                <span className="ml-2 text-[#38bdf8]">
                  {overlays.includes("sma") && visibleIndicators.sma20[hover] !== null ? `SMA20 ${formatPrice(visibleIndicators.sma20[hover]!)} ` : ""}
                  {overlays.includes("rsi") && visibleIndicators.rsi[hover] !== null ? `RSI ${visibleIndicators.rsi[hover]!.toFixed(1)}` : ""}
                </span>
              ) : null}
            </div>
          ) : null}
          <canvas
            ref={canvasRef}
            className="block w-full cursor-crosshair"
            onMouseLeave={() => {
              setHover(null)
              dragRef.current = null
            }}
            onMouseDown={(event) => {
              const loc = locate(event)
              if (tool === "crosshair") {
                dragRef.current = { x: loc.x, start }
                return
              }
              const point = { index: start + loc.index, price: priceAt(loc.y) }
              if (tool === "hline") {
                setDrawings((current) => [...current, { id: `${Date.now()}`, tool, a: point }])
                return
              }
              if (!pending) {
                setPending(point)
                return
              }
              setDrawings((current) => [...current, { id: `${Date.now()}`, tool, a: pending, b: point }])
              setPending(null)
            }}
            onMouseMove={(event) => {
              if (visible.length === 0) return
              const loc = locate(event)
              setHover(loc.index)
              if (dragRef.current && tool === "crosshair") {
                const slot = Math.max(1, (width - 98) / Math.max(1, count))
                const delta = Math.round((dragRef.current.x - loc.x) / slot)
                const nextStart = Math.max(0, Math.min(bars.length - count, dragRef.current.start + delta))
                setViewStart(nextStart)
              }
            }}
            onWheel={(event) => {
              zoom(event.deltaY > 0 ? 1.12 : 0.88)
            }}
          />
          <p className="px-2 pb-1 font-mono text-[10px] text-[#6b7280]">
            {sourceLabel} · {visible.length}/{bars.length} bars
            {fallback ? ` · ${fallback}` : ""}
            {compare.length > 0 ? " · compare uses daily closes aligned by timestamp, normalized to %" : ""}
          </p>
        </div>
      </div>
    </div>
  )
}

function slicePack(pack: IndicatorPack | null, start: number, end: number): IndicatorPack | null {
  if (!pack) return null
  const cut = <T,>(values: T[]) => values.slice(start, end)
  return {
    sma20: cut(pack.sma20),
    sma50: cut(pack.sma50),
    sma200: cut(pack.sma200),
    ema9: cut(pack.ema9),
    ema21: cut(pack.ema21),
    bbMid: cut(pack.bbMid),
    bbUpper: cut(pack.bbUpper),
    bbLower: cut(pack.bbLower),
    vwap: cut(pack.vwap),
    rsi: cut(pack.rsi),
    macd: cut(pack.macd),
    macdSignal: cut(pack.macdSignal),
    macdHist: cut(pack.macdHist),
    donchianHigh: cut(pack.donchianHigh),
    donchianLow: cut(pack.donchianLow),
    atr: cut(pack.atr),
  }
}

function paint(
  ctx: CanvasRenderingContext2D,
  args: {
    width: number
    height: number
    priceHeight: number
    bars: Bar[]
    raw: Bar[]
    indicators: IndicatorPack
    style: ChartStyle
    overlays: OverlayId[]
    scale: ScaleMode
    hover: number | null
    drawings: Drawing[]
    pending: { index: number; price: number } | null
    viewStart: number
    compareSeries: Array<{ symbol: string; values: Array<number | null> }>
    intraday: boolean
    showVolume: boolean
    showRsi: boolean
    showMacd: boolean
    showAtr: boolean
    pane: number
  },
) {
  const { width, height, priceHeight, bars, indicators, style, overlays, scale } = args
  ctx.clearRect(0, 0, width, height)
  ctx.fillStyle = "#0c1018"
  ctx.fillRect(0, 0, width, height)
  if (bars.length === 0) return

  const padL = 36
  const padR = 62
  const plotW = width - padL - padR
  const slot = plotW / bars.length
  const xAt = (index: number) => padL + slot * index + slot / 2

  const transform = (price: number) => {
    if (scale === "log") return Math.log(Math.max(price, 1e-9))
    if (scale === "percent") return ((price - bars[0].close) / bars[0].close) * 100
    return price
  }

  const values: number[] = []
  for (const bar of bars) values.push(transform(bar.high), transform(bar.low), transform(bar.close))
  if (overlays.includes("sma")) push(values, indicators.sma20, indicators.sma50, indicators.sma200, transform)
  if (overlays.includes("ema")) push(values, indicators.ema9, indicators.ema21, undefined, transform)
  if (overlays.includes("bollinger")) push(values, indicators.bbUpper, indicators.bbLower, undefined, transform)
  if (overlays.includes("donchian")) push(values, indicators.donchianHigh, indicators.donchianLow, undefined, transform)
  if (overlays.includes("vwap")) push(values, indicators.vwap, undefined, undefined, transform)
  for (const series of args.compareSeries) {
    for (const value of series.values) if (value !== null) values.push(value)
  }

  let yMin = Math.min(...values)
  let yMax = Math.max(...values)
  const pad = (yMax - yMin) * 0.06 || 1
  yMin -= pad
  yMax += pad
  const yAt = (price: number) => 18 + ((yMax - transform(price)) / (yMax - yMin)) * (priceHeight - 28)
  const yRaw = (value: number) => 18 + ((yMax - value) / (yMax - yMin)) * (priceHeight - 28)

  ctx.strokeStyle = GRID
  ctx.lineWidth = 1
  ctx.font = "10px IBM Plex Mono, monospace"
  for (let step = 0; step < 5; step += 1) {
    const y = 18 + ((priceHeight - 28) * step) / 4
    ctx.beginPath()
    ctx.moveTo(padL, y)
    ctx.lineTo(width - padR, y)
    ctx.stroke()
    const raw = yMax - ((yMax - yMin) * step) / 4
    const label = scale === "log" ? formatPrice(Math.exp(raw)) : scale === "percent" ? `${raw.toFixed(1)}%` : formatPrice(raw)
    ctx.fillStyle = MUTED
    ctx.fillText(label, width - padR + 6, y + 3)
  }

  if (overlays.includes("bollinger")) {
    stroke(ctx, indicators.bbUpper, xAt, yAt, "#38bdf8", 1)
    stroke(ctx, indicators.bbLower, xAt, yAt, "#38bdf8", 1)
    stroke(ctx, indicators.bbMid, xAt, yAt, "rgba(56,189,248,0.55)", 1)
  }
  if (overlays.includes("donchian")) {
    stroke(ctx, indicators.donchianHigh, xAt, yAt, "#f59e0b", 1)
    stroke(ctx, indicators.donchianLow, xAt, yAt, "#f59e0b", 1)
  }
  if (overlays.includes("sma")) {
    stroke(ctx, indicators.sma20, xAt, yAt, "#38bdf8", 1.2)
    stroke(ctx, indicators.sma50, xAt, yAt, "#f59e0b", 1.2)
    stroke(ctx, indicators.sma200, xAt, yAt, "#c084fc", 1.2)
  }
  if (overlays.includes("ema")) {
    stroke(ctx, indicators.ema9, xAt, yAt, "#fb923c", 1.2)
    stroke(ctx, indicators.ema21, xAt, yAt, "#22d3ee", 1.2)
  }
  if (overlays.includes("vwap")) stroke(ctx, indicators.vwap, xAt, yAt, "#f472b6", 1.2)

  if (args.compareSeries.length > 0) {
    const colors = ["#f59e0b", "#38bdf8", "#c084fc"]
    args.compareSeries.forEach((series, seriesIndex) => {
      ctx.strokeStyle = colors[seriesIndex] ?? "#fff"
      ctx.beginPath()
      let started = false
      series.values.forEach((value, index) => {
        if (value === null) {
          started = false
          return
        }
        const x = xAt(index)
        const y = yRaw(value)
        if (!started) {
          ctx.moveTo(x, y)
          started = true
        } else ctx.lineTo(x, y)
      })
      ctx.stroke()
    })
  }

  switch (style) {
    case "area":
      drawArea(ctx, bars, xAt, yAt, priceHeight, scale)
      break
    case "baseline":
      drawBaseline(ctx, bars, xAt, yAt, priceHeight)
      break
    case "candle":
      drawCandles(ctx, bars, xAt, yAt, slot, false)
      break
    case "hollow":
      drawCandles(ctx, bars, xAt, yAt, slot, true)
      break
    case "heikin":
      drawCandles(ctx, bars, xAt, yAt, slot, false)
      break
    case "ohlc":
      drawOhlc(ctx, bars, xAt, yAt, slot)
      break
    default: {
      const exhaustive: never = style
      return exhaustive
    }
  }

  for (const drawing of args.drawings) {
    drawShape(ctx, drawing, args.viewStart, xAt, yAt, priceHeight, padL, width - padR)
  }
  if (args.pending) {
    ctx.fillStyle = "#f59e0b"
    const local = args.pending.index - args.viewStart
    if (local >= 0 && local < bars.length) {
      ctx.beginPath()
      ctx.arc(xAt(local), yAt(args.pending.price), 3, 0, Math.PI * 2)
      ctx.fill()
    }
  }

  let top = priceHeight
  if (args.showVolume) {
    drawVolume(ctx, args.raw, xAt, slot, top, args.pane, width, padR)
    top += args.pane
  }
  if (args.showRsi) {
    drawLinePane(ctx, indicators.rsi, xAt, top, args.pane, width, padL, padR, 0, 100, "RSI", [30, 70])
    top += args.pane
  }
  if (args.showMacd) {
    drawMacd(ctx, indicators, xAt, slot, top, args.pane, width, padR)
    top += args.pane
  }
  if (args.showAtr) {
    const atrVals = indicators.atr.filter((value): value is number => value !== null)
    const maxAtr = Math.max(...atrVals, 0.0001)
    drawLinePane(ctx, indicators.atr, xAt, top, args.pane, width, padL, padR, 0, maxAtr, "ATR", [])
  }

  if (args.hover !== null && bars[args.hover]) {
    const x = xAt(args.hover)
    ctx.strokeStyle = "rgba(245,158,11,0.55)"
    ctx.beginPath()
    ctx.moveTo(x, 0)
    ctx.lineTo(x, height - 16)
    ctx.stroke()
  }

  ctx.fillStyle = MUTED
  ctx.font = "10px IBM Plex Mono, monospace"
  ctx.fillText(formatUnixEt(bars[0].time, args.intraday), padL, height - 6)
  ctx.textAlign = "right"
  ctx.fillText(formatUnixEt(bars[bars.length - 1].time, args.intraday), width - padR, height - 6)
  ctx.textAlign = "left"
}

function push(
  target: number[],
  a: Array<number | null>,
  b: Array<number | null> | undefined,
  c: Array<number | null> | undefined,
  transform: (price: number) => number,
) {
  for (const series of [a, b, c]) {
    if (!series) continue
    for (const value of series) if (value !== null) target.push(transform(value))
  }
}

function stroke(
  ctx: CanvasRenderingContext2D,
  values: Array<number | null>,
  xAt: (index: number) => number,
  yAt: (price: number) => number,
  color: string,
  width: number,
) {
  ctx.strokeStyle = color
  ctx.lineWidth = width
  ctx.beginPath()
  let started = false
  values.forEach((value, index) => {
    if (value === null) {
      started = false
      return
    }
    const x = xAt(index)
    const y = yAt(value)
    if (!started) {
      ctx.moveTo(x, y)
      started = true
    } else ctx.lineTo(x, y)
  })
  ctx.stroke()
}

function drawCandles(
  ctx: CanvasRenderingContext2D,
  bars: Bar[],
  xAt: (index: number) => number,
  yAt: (price: number) => number,
  slot: number,
  hollow: boolean,
) {
  const bodyW = Math.max(1, Math.min(8, slot * 0.64))
  bars.forEach((bar, index) => {
    const up = bar.close >= bar.open
    const color = up ? UP : DOWN
    const x = xAt(index)
    ctx.strokeStyle = color
    ctx.fillStyle = color
    ctx.beginPath()
    ctx.moveTo(x, yAt(bar.high))
    ctx.lineTo(x, yAt(bar.low))
    ctx.stroke()
    const top = yAt(Math.max(bar.open, bar.close))
    const bot = yAt(Math.min(bar.open, bar.close))
    const h = Math.max(1, bot - top)
    if (hollow && up) ctx.strokeRect(x - bodyW / 2, top, bodyW, h)
    else ctx.fillRect(x - bodyW / 2, top, bodyW, h)
  })
}

function drawOhlc(
  ctx: CanvasRenderingContext2D,
  bars: Bar[],
  xAt: (index: number) => number,
  yAt: (price: number) => number,
  slot: number,
) {
  const tick = Math.max(2, Math.min(5, slot * 0.35))
  bars.forEach((bar, index) => {
    const x = xAt(index)
    ctx.strokeStyle = bar.close >= bar.open ? UP : DOWN
    ctx.beginPath()
    ctx.moveTo(x, yAt(bar.high))
    ctx.lineTo(x, yAt(bar.low))
    ctx.moveTo(x - tick, yAt(bar.open))
    ctx.lineTo(x, yAt(bar.open))
    ctx.moveTo(x, yAt(bar.close))
    ctx.lineTo(x + tick, yAt(bar.close))
    ctx.stroke()
  })
}

function drawArea(
  ctx: CanvasRenderingContext2D,
  bars: Bar[],
  xAt: (index: number) => number,
  yAt: (price: number) => number,
  priceHeight: number,
  scale: ScaleMode,
) {
  const up = bars[bars.length - 1].close >= bars[0].close
  ctx.beginPath()
  bars.forEach((bar, index) => {
    const y = yAt(bar.close)
    if (index === 0) ctx.moveTo(xAt(index), y)
    else ctx.lineTo(xAt(index), y)
  })
  ctx.strokeStyle = up ? UP : DOWN
  ctx.lineWidth = 1.5
  ctx.stroke()
  ctx.lineTo(xAt(bars.length - 1), priceHeight - 6)
  ctx.lineTo(xAt(0), priceHeight - 6)
  ctx.closePath()
  ctx.fillStyle = up ? "rgba(38,166,154,0.18)" : "rgba(239,83,80,0.18)"
  ctx.fill()
  void scale
}

function drawBaseline(
  ctx: CanvasRenderingContext2D,
  bars: Bar[],
  xAt: (index: number) => number,
  yAt: (price: number) => number,
  priceHeight: number,
) {
  const base = bars[0].close
  const baseY = yAt(base)
  ctx.strokeStyle = "rgba(245,158,11,0.7)"
  ctx.beginPath()
  ctx.moveTo(xAt(0), baseY)
  ctx.lineTo(xAt(bars.length - 1), baseY)
  ctx.stroke()
  ctx.beginPath()
  bars.forEach((bar, index) => {
    const y = yAt(bar.close)
    if (index === 0) ctx.moveTo(xAt(index), y)
    else ctx.lineTo(xAt(index), y)
  })
  ctx.strokeStyle = "#e5e7eb"
  ctx.stroke()
  void priceHeight
}

function drawVolume(
  ctx: CanvasRenderingContext2D,
  bars: Bar[],
  xAt: (index: number) => number,
  slot: number,
  top: number,
  height: number,
  width: number,
  padR: number,
) {
  ctx.strokeStyle = GRID
  ctx.beginPath()
  ctx.moveTo(0, top)
  ctx.lineTo(width, top)
  ctx.stroke()
  const maxVol = Math.max(...bars.map((bar) => bar.volume), 1)
  const bodyW = Math.max(1, Math.min(8, slot * 0.64))
  bars.forEach((bar, index) => {
    const h = (bar.volume / maxVol) * (height - 14)
    ctx.fillStyle = bar.close >= bar.open ? "rgba(38,166,154,0.7)" : "rgba(239,83,80,0.7)"
    ctx.fillRect(xAt(index) - bodyW / 2, top + height - 6 - h, bodyW, h)
  })
  ctx.fillStyle = MUTED
  ctx.fillText("VOL", width - padR + 6, top + 12)
}

function drawLinePane(
  ctx: CanvasRenderingContext2D,
  values: Array<number | null>,
  xAt: (index: number) => number,
  top: number,
  height: number,
  width: number,
  padL: number,
  padR: number,
  min: number,
  max: number,
  label: string,
  guides: number[],
) {
  ctx.strokeStyle = GRID
  ctx.beginPath()
  ctx.moveTo(0, top)
  ctx.lineTo(width, top)
  ctx.stroke()
  const yAt = (value: number) => top + 8 + ((max - value) / (max - min || 1)) * (height - 16)
  ctx.strokeStyle = "rgba(148,163,184,0.25)"
  for (const guide of guides) {
    ctx.beginPath()
    ctx.moveTo(padL, yAt(guide))
    ctx.lineTo(width - padR, yAt(guide))
    ctx.stroke()
  }
  stroke(ctx, values, xAt, yAt, "#38bdf8", 1.2)
  ctx.fillStyle = MUTED
  ctx.fillText(label, width - padR + 6, top + 12)
}

function drawMacd(
  ctx: CanvasRenderingContext2D,
  indicators: IndicatorPack,
  xAt: (index: number) => number,
  slot: number,
  top: number,
  height: number,
  width: number,
  padR: number,
) {
  ctx.strokeStyle = GRID
  ctx.beginPath()
  ctx.moveTo(0, top)
  ctx.lineTo(width, top)
  ctx.stroke()
  const nums: number[] = []
  for (const series of [indicators.macd, indicators.macdSignal, indicators.macdHist]) {
    for (const value of series) if (value !== null) nums.push(Math.abs(value))
  }
  const maxAbs = Math.max(...nums, 0.0001)
  const yAt = (value: number) => top + height / 2 - (value / maxAbs) * ((height - 14) / 2)
  const bodyW = Math.max(1, Math.min(6, slot * 0.5))
  indicators.macdHist.forEach((value, index) => {
    if (value === null) return
    const y = yAt(value)
    const zero = yAt(0)
    ctx.fillStyle = value >= 0 ? "rgba(38,166,154,0.75)" : "rgba(239,83,80,0.75)"
    ctx.fillRect(xAt(index) - bodyW / 2, Math.min(y, zero), bodyW, Math.max(1, Math.abs(zero - y)))
  })
  stroke(ctx, indicators.macd, xAt, yAt, "#38bdf8", 1.1)
  stroke(ctx, indicators.macdSignal, xAt, yAt, "#f59e0b", 1.1)
  ctx.fillStyle = MUTED
  ctx.fillText("MACD", width - padR + 6, top + 12)
}

function drawShape(
  ctx: CanvasRenderingContext2D,
  drawing: Drawing,
  viewStart: number,
  xAt: (index: number) => number,
  yAt: (price: number) => number,
  priceHeight: number,
  left: number,
  right: number,
) {
  const ax = xAt(drawing.a.index - viewStart)
  const ay = yAt(drawing.a.price)
  ctx.strokeStyle = "#f59e0b"
  ctx.fillStyle = "#f59e0b"
  ctx.lineWidth = 1
  if (drawing.tool === "hline") {
    ctx.beginPath()
    ctx.moveTo(left, ay)
    ctx.lineTo(right, ay)
    ctx.stroke()
    ctx.font = "10px IBM Plex Mono, monospace"
    ctx.fillText(formatPrice(drawing.a.price), left + 4, ay - 3)
    return
  }
  if (!drawing.b) return
  const bx = xAt(drawing.b.index - viewStart)
  const by = yAt(drawing.b.price)
  if (drawing.tool === "trend") {
    ctx.beginPath()
    ctx.moveTo(ax, ay)
    ctx.lineTo(bx, by)
    ctx.stroke()
    return
  }
  if (drawing.tool === "measure") {
    ctx.strokeRect(Math.min(ax, bx), Math.min(ay, by), Math.abs(bx - ax), Math.abs(by - ay))
    const delta = drawing.b.price - drawing.a.price
    const pct = drawing.a.price !== 0 ? (delta / drawing.a.price) * 100 : 0
    const bars = Math.abs(drawing.b.index - drawing.a.index)
    ctx.font = "10px IBM Plex Mono, monospace"
    ctx.fillText(`${delta >= 0 ? "+" : ""}${formatPrice(delta)}  ${pct.toFixed(2)}%  ${bars} bars`, Math.min(ax, bx), Math.min(ay, by) - 4)
    return
  }
  if (drawing.tool === "fib") {
    const high = Math.max(drawing.a.price, drawing.b.price)
    const low = Math.min(drawing.a.price, drawing.b.price)
    const levels = [0, 0.236, 0.382, 0.5, 0.618, 1]
    ctx.font = "10px IBM Plex Mono, monospace"
    for (const level of levels) {
      const price = high - (high - low) * level
      const y = yAt(price)
      ctx.beginPath()
      ctx.moveTo(left, y)
      ctx.lineTo(right, y)
      ctx.stroke()
      ctx.fillText(`${(level * 100).toFixed(1)}%  ${formatPrice(price)}`, right - 92, y - 2)
    }
  }
  void priceHeight
}
