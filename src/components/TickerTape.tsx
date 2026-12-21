import { useMarket } from "@/components/MarketContext"
import { TickerButton } from "@/components/TickerButton"
import { formatPct, formatPrice } from "@/lib/format"
import type { MarketIndexSymbol } from "@/lib/market"

const TAPE_GROUPS: Array<{ label: string; symbols: string[] }> = [
  { label: "US", symbols: ["SPY", "QQQ", "IWM", "DIA", "NVDA", "AAPL", "MSFT", "TSLA", "AMZN", "META"] },
  { label: "Quantum", symbols: ["QTUM", "WQTM", "CHPX", "QTUP", "XQBT"] },
  { label: "Intl", symbols: ["EFA", "EEM", "FXI", "EWJ", "VEA", "TSM", "BABA"] },
  { label: "Crypto", symbols: ["BTC", "ETH", "SOL", "XRP", "HYPE", "LINK", "DOGE"] },
]

export function TickerTape() {
  const { lookup } = useMarket()
  const items = TAPE_GROUPS.flatMap((group) =>
    group.symbols.map((symbol) => ({ group: group.label, row: lookup(symbol), symbol })),
  )
  const loop = [...items, ...items]

  return (
    <div className="overflow-hidden border-b border-[#1c2533] bg-[#080b12]" data-testid="ticker-tape">
      <div className="tape-track">
        {loop.map((item, index) => (
          <TapeItem key={`${item.symbol}-${index}`} group={item.group} symbol={item.symbol} row={item.row} />
        ))}
      </div>
    </div>
  )
}

function TapeItem({ group, symbol, row }: { group: string; symbol: string; row: MarketIndexSymbol | undefined }) {
  const change = row?.changePct ?? null
  return (
    <div className="flex items-center gap-2 border-r border-[#1c2533] px-3 py-1.5">
      <span className="font-mono text-[9px] uppercase tracking-[0.14em] text-[#f59e0b]">{group}</span>
      <TickerButton symbol={symbol} className="font-mono text-[11px] text-white" />
      <span className="font-mono text-[11px] text-[#e8edf5]">{row ? formatPrice(row.last) : "—"}</span>
      <span className={`font-mono text-[11px] ${change !== null && change < 0 ? "text-[#ef5350]" : "text-[#26a69a]"}`}>
        {change === null ? "—" : formatPct(change, 2)}
      </span>
    </div>
  )
}
