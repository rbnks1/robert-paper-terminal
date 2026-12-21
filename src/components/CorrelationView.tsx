import { useEffect, useState } from "react"

import { TickerButton } from "@/components/TickerButton"
import { loadCorrelation, type CorrelationFile } from "@/lib/market"

export function CorrelationView() {
  const [data, setData] = useState<CorrelationFile | null>(null)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    let cancelled = false
    loadCorrelation()
      .then((payload) => {
        if (!cancelled) setData(payload)
      })
      .catch((err: unknown) => {
        if (!cancelled) setError(err instanceof Error ? err.message : "Correlation failed to load")
      })
    return () => {
      cancelled = true
    }
  }, [])

  return (
    <section className="border border-[#1c2533] bg-[#0c1018]" data-testid="correlation-view">
      <header className="border-b border-[#1c2533] px-3 py-2">
        <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#f59e0b]">CORR</p>
        <h2 className="text-[14px] font-semibold text-white">Return correlation matrix</h2>
        <p className="text-[11px] text-[#8b97a8]">
          Pearson correlation of daily returns, aligned by session date. Minimum overlap {data?.minOverlap ?? 30} sessions.
          Yahoo and Kraken bars are matched on calendar session, not raw unix time.
        </p>
      </header>
      {error ? <p className="px-3 py-2 text-xs text-[#ef5350]">{error}</p> : null}
      {!data && !error ? <p className="px-3 py-2 text-xs text-[#8b97a8]">Loading correlation.json…</p> : null}
      {data ? (
        <div className="overflow-x-auto p-2">
          <table className="border-collapse">
            <thead>
              <tr>
                <th className="px-1 py-1" />
                {data.symbols.map((symbol) => (
                  <th key={symbol} className="px-1 py-1 font-mono text-[10px] text-[#f59e0b]">
                    <TickerButton symbol={symbol} className="font-mono text-[10px] text-[#f59e0b]" />
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {data.symbols.map((rowSymbol, rowIndex) => (
                <tr key={rowSymbol}>
                  <th className="px-1 py-1 text-left font-mono text-[10px] text-[#f59e0b]">
                    <TickerButton symbol={rowSymbol} className="font-mono text-[10px] text-[#f59e0b]" />
                  </th>
                  {data.matrix[rowIndex].map((value, colIndex) => (
                    <td
                      key={`${rowSymbol}-${data.symbols[colIndex]}`}
                      className="h-8 w-12 text-center font-mono text-[10px] text-white"
                      style={{ background: corrColor(value) }}
                      title={`${rowSymbol} / ${data.symbols[colIndex]}`}
                    >
                      {value === null ? "—" : value.toFixed(2)}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : null}
    </section>
  )
}

function corrColor(value: number | null): string {
  if (value === null) return "#1a2230"
  if (value >= 0) return `rgba(38,166,154,${0.15 + Math.min(1, value) * 0.75})`
  return `rgba(239,83,80,${0.15 + Math.min(1, Math.abs(value)) * 0.75})`
}
