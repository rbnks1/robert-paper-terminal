import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react"

import { TickerModal } from "@/components/TickerModal"
import { loadMarketIndex, loadTickerFile, normalizeSymbol, type MarketIndex, type MarketIndexSymbol, type TickerFile } from "@/lib/market"

interface MarketContextValue {
  index: MarketIndex | null
  indexError: string | null
  lookup: (symbol: string) => MarketIndexSymbol | undefined
  openTicker: (symbol: string) => void
  closeTicker: () => void
  activeSymbol: string | null
  ticker: TickerFile | null
  tickerLoading: boolean
  tickerError: string | null
}

const MarketContext = createContext<MarketContextValue | null>(null)

export function MarketProvider({ children }: { children: ReactNode }) {
  const [index, setIndex] = useState<MarketIndex | null>(null)
  const [indexError, setIndexError] = useState<string | null>(null)
  const [activeSymbol, setActiveSymbol] = useState<string | null>(null)
  const [ticker, setTicker] = useState<TickerFile | null>(null)
  const [tickerLoading, setTickerLoading] = useState(false)
  const [tickerError, setTickerError] = useState<string | null>(null)

  useEffect(() => {
    let cancelled = false
    loadMarketIndex()
      .then((payload) => {
        if (!cancelled) setIndex(payload)
      })
      .catch((error: unknown) => {
        if (!cancelled) setIndexError(error instanceof Error ? error.message : "Market index failed to load")
      })
    return () => {
      cancelled = true
    }
  }, [])

  const bySymbol = useMemo(() => {
    const map = new Map<string, MarketIndexSymbol>()
    for (const item of index?.symbols ?? []) map.set(item.symbol, item)
    return map
  }, [index])

  const lookup = useCallback((symbol: string) => bySymbol.get(normalizeSymbol(symbol)), [bySymbol])

  const openTicker = useCallback((symbol: string) => {
    setActiveSymbol(normalizeSymbol(symbol))
  }, [])

  const closeTicker = useCallback(() => {
    setActiveSymbol(null)
    setTicker(null)
    setTickerError(null)
    setTickerLoading(false)
  }, [])

  useEffect(() => {
    if (!activeSymbol) return
    let cancelled = false
    setTickerLoading(true)
    setTickerError(null)
    setTicker(null)
    const known = bySymbol.has(activeSymbol)
    if (!known && index) {
      setTickerLoading(false)
      return
    }
    if (!index) return
    loadTickerFile(activeSymbol)
      .then((file) => {
        if (cancelled) return
        setTicker(file)
        setTickerLoading(false)
      })
      .catch((error: unknown) => {
        if (cancelled) return
        setTickerError(error instanceof Error ? error.message : "Ticker file failed to load")
        setTickerLoading(false)
      })
    return () => {
      cancelled = true
    }
  }, [activeSymbol, bySymbol, index])

  const value = useMemo(
    () => ({
      index,
      indexError,
      lookup,
      openTicker,
      closeTicker,
      activeSymbol,
      ticker,
      tickerLoading,
      tickerError,
    }),
    [index, indexError, lookup, openTicker, closeTicker, activeSymbol, ticker, tickerLoading, tickerError],
  )

  return (
    <MarketContext.Provider value={value}>
      {children}
      <TickerModal />
    </MarketContext.Provider>
  )
}

export function useMarket() {
  const value = useContext(MarketContext)
  if (!value) throw new Error("useMarket must be used within MarketProvider")
  return value
}
