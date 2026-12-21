import { Dialog } from "radix-ui"
import { X } from "lucide-react"

import { useMarket } from "@/components/MarketContext"
import { RangeBar } from "@/components/Sparkline"
import { Superchart } from "@/components/Superchart"
import { TickerButton } from "@/components/TickerButton"
import { Badge } from "@/components/ui/badge"
import { evaluationsForTicker, portfolioHitsForTicker, strategyEval } from "@/lib/eval"
import { changeTone, formatPct, formatPrice, formatUnixEt, formatVolume } from "@/lib/format"
import { krakenSnapshot } from "@/lib/deskIntel"

export function TickerModal() {
  const { activeSymbol, closeTicker, ticker, tickerLoading, tickerError, lookup } = useMarket()
  const summary = activeSymbol ? lookup(activeSymbol) : undefined
  const evals = activeSymbol ? evaluationsForTicker(activeSymbol) : []
  const portfolios = activeSymbol ? portfolioHitsForTicker(activeSymbol) : []
  const kraken = activeSymbol ? krakenSnapshot(activeSymbol) : null
  const sleeve = ticker?.sleeve ?? summary?.sleeve ?? (activeSymbol ? "Eval only" : "")
  const group = ticker?.group ?? summary?.group ?? "—"

  return (
    <Dialog.Root open={activeSymbol !== null} onOpenChange={(open) => !open && closeTicker()}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-40 bg-black/70" />
        <Dialog.Content
          className="fixed inset-2 z-50 flex flex-col overflow-hidden border border-[#1c2533] bg-[#0c1018] shadow-2xl outline-none md:inset-6"
          data-testid="ticker-modal"
        >
          <div className="flex items-start justify-between gap-4 border-b border-[#1c2533] px-3 py-2">
            <div>
              <Dialog.Title className="flex flex-wrap items-center gap-2 text-[18px] font-semibold text-white">
                <span data-testid="ticker-modal-symbol">{activeSymbol}</span>
                <Badge variant="idle">{group}</Badge>
                <Badge variant="research">{sleeve}</Badge>
                <Badge variant="paper">PAPER</Badge>
              </Dialog.Title>
              <Dialog.Description className="mt-1 text-[11px] text-[#8b97a8]">
                In-app Superchart · view-only · timestamps in America/New_York
              </Dialog.Description>
            </div>
            <Dialog.Close
              className="border border-[#1c2533] p-2 text-[#d1d5db] hover:bg-white/8"
              aria-label="Close ticker chart"
              data-testid="ticker-modal-close"
            >
              <X className="h-4 w-4" />
            </Dialog.Close>
          </div>

          <div className="min-h-0 flex-1 overflow-y-auto" data-testid="ticker-modal-scroll">
            {tickerLoading ? <p className="px-3 py-2 text-sm text-[#8b97a8]">Loading {activeSymbol} bars…</p> : null}
            {tickerError ? <p className="px-3 py-2 text-sm text-[#ef5350]">{tickerError}</p> : null}

            {!tickerLoading && !ticker ? (
              <div className="m-3 border border-[#1c2533] bg-[#111622] px-3 py-4 text-sm text-[#d1d5db]" data-testid="ticker-no-ohlcv">
                No OHLCV file is attached for {activeSymbol}. Today’s strategy evaluation can still be shown below. Bars were not invented.
              </div>
            ) : null}

            {summary ? (
              <div className="grid gap-px border-b border-[#1c2533] bg-[#1c2533] sm:grid-cols-2 lg:grid-cols-4">
                <div className="bg-[#0c1018] px-3 py-2">
                  <p className="font-mono text-[28px] text-white" data-testid="ticker-last-price">
                    {formatPrice(summary.last)}
                  </p>
                  <p className={`font-mono text-[13px] ${changeTone(summary.changePct)}`} data-testid="ticker-period-change">
                    {summary.change === null ? "—" : `${summary.change > 0 ? "+" : ""}${formatPrice(summary.change)}`}{" "}
                    {summary.changePct === null ? "" : `(${formatPct(summary.changePct)})`}
                  </p>
                  <p className="mt-1 font-mono text-[10px] text-[#8b97a8]">Last daily bar {formatUnixEt(summary.lastTime, false)}</p>
                </div>
                <div className="grid grid-cols-2 gap-x-3 gap-y-1 bg-[#0c1018] px-3 py-2 text-[12px]">
                  <Stat label="Open" value={formatPrice(summary.open)} />
                  <Stat label="High" value={formatPrice(summary.high)} />
                  <Stat label="Low" value={formatPrice(summary.low)} />
                  <Stat label="Close" value={formatPrice(summary.last)} />
                  <Stat label="Volume" value={formatVolume(summary.volume)} />
                  <Stat label="ATR(14)" value={summary.atr14 === null ? "Need 15 bars" : formatPrice(summary.atr14)} testId="ticker-atr" />
                  <Stat label="RSI(14)" value={summary.rsi14 === null ? "—" : summary.rsi14.toFixed(1)} testId="ticker-rsi" />
                  <Stat
                    label="SMA 50/200"
                    value={
                      summary.trend === "sma50_above" ? "SMA50 above 200" : summary.trend === "sma50_below" ? "SMA50 below 200" : "Insufficient"
                    }
                  />
                </div>
                <div className="bg-[#0c1018] px-3 py-2">
                  <p className="font-mono text-[10px] uppercase text-[#8b97a8]">52W high / low</p>
                  <p className="font-mono text-[12px] text-white">
                    {formatPrice(summary.high52)} / {formatPrice(summary.low52)}
                  </p>
                  <div className="mt-2">
                    <RangeBar pct={summary.range52Pct} />
                  </div>
                  <p className="mt-1 text-[10px] text-[#8b97a8]">{summary.week52Bars} bars in the 52-week window</p>
                </div>
                <div className="bg-[#0c1018] px-3 py-2">
                  <p className="font-mono text-[10px] uppercase text-[#8b97a8]">Source</p>
                  <p className="text-[12px] text-white">
                    {summary.source} daily library · {summary.bars} bars
                  </p>
                  {kraken ? (
                    <p className="mt-2 text-[11px] leading-4 text-[#8b97a8]">
                      Kraken snapshot {kraken.pair} last {formatPrice(kraken.last)}
                      {kraken.changePct === null ? "" : ` · ${formatPct(kraken.changePct, 2)} vs snapshot open`} · fetched{" "}
                      {kraken.fetchedAt ?? "time not recorded"}
                    </p>
                  ) : (
                    <p className="mt-2 text-[11px] text-[#8b97a8]">No equity snapshot is present in tickers.json. Daily library close is shown.</p>
                  )}
                </div>
              </div>
            ) : null}

            {activeSymbol && ticker ? (
              <Superchart
                key={activeSymbol}
                symbol={activeSymbol}
                testId="modal-superchart"
                initialOverlays={["volume", "sma", "bollinger", "rsi"]}
                showTools
              />
            ) : null}

            <section className="border-t border-[#1c2533] px-3 py-3" data-testid="ticker-eval-section">
              <h3 className="text-[14px] font-semibold text-white">Today’s strategy evaluations</h3>
              <p className="mt-1 text-[11px] text-[#8b97a8]">
                strategy_library_eval.json · {strategyEval.generated_at} · informational only
              </p>
              {evals.length === 0 && portfolios.length === 0 ? (
                <p className="mt-3 border border-[#1c2533] bg-[#111622] px-3 py-3 text-[13px] text-[#9ca3af]">
                  No evaluation row for this symbol in today’s file.
                </p>
              ) : (
                <div className="mt-3 space-y-2">
                  {evals.map((row) => (
                    <div key={`${row.signalId}-${row.strategy}`} className="border border-[#1c2533] bg-[#111622] px-3 py-2">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <p className="text-[13px] font-medium text-white">
                          {row.strategy} · {row.name ?? row.strategy}
                        </p>
                        <Badge variant={evalTone(row.state, row.status, row.entry_signal_latest_close)}>
                          {row.status ?? row.state ?? "evaluated"}
                        </Badge>
                      </div>
                      <p className="mt-1 text-[12px] text-[#8b97a8]">
                        {row.signalId}
                        {row.last_close !== undefined ? ` · last close ${formatPrice(row.last_close)}` : ""}
                        {row.atr14 !== undefined ? ` · ATR ${formatPrice(row.atr14)}` : ""}
                        {row.entry_signal_latest_close ? " · entry signal on latest close" : ""}
                        {row.bars !== undefined ? ` · ${row.bars} bars, needed ${row.needed}` : ""}
                      </p>
                    </div>
                  ))}
                  {portfolios.map((item) => (
                    <div key={item.strategy} className="border border-[#1c2533] bg-[#111622] px-3 py-2">
                      <p className="text-[13px] font-medium text-white">{item.strategy} · portfolio target</p>
                      <p className="mt-1 text-[12px] text-[#8b97a8]">
                        Decision date {item.decision_date} · holdings{" "}
                        {Object.entries(item.target_holdings).map(([symbol, weight]) => (
                          <span key={symbol} className="mr-2">
                            <TickerButton symbol={symbol} /> {(weight * 100).toFixed(1)}%
                          </span>
                        ))}
                      </p>
                    </div>
                  ))}
                </div>
              )}
            </section>
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  )
}

function Stat({ label, value, testId }: { label: string; value: string; testId?: string }) {
  return (
    <div>
      <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#8b97a8]">{label}</p>
      <p className="font-mono text-[12px] text-white" data-testid={testId}>
        {value}
      </p>
    </div>
  )
}

function evalTone(state: string | undefined, status: string | undefined, entry: boolean | undefined) {
  if (status === "insufficient_history") return "inconclusive" as const
  if (entry || state === "ENTER_NEXT_OPEN") return "pass" as const
  if (state === "EXIT_NEXT_OPEN") return "weak" as const
  if (state === "HOLD_LONG") return "active" as const
  return "idle" as const
}
