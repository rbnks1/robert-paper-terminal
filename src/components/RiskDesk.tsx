import { Badge } from "@/components/ui/badge"
import {
  alpacaVenue,
  config,
  dailyLossUsd,
  deskBudget,
  exposure,
  maxDrawdownUsd,
  maxExposureUsd,
  maxPositionUsd,
  pipeline,
  state,
  tradingHoursLabel,
} from "@/lib/desk"
import { receipts, riskMd } from "@/lib/deskIntel"
import { formatEt, formatUsd } from "@/lib/format"
import { MarkdownView } from "@/components/MarkdownView"

const caps = [
  { id: "max-position", label: "Max position", pct: config.operator_limits.MAX_POSITION_PCT, usd: maxPositionUsd },
  { id: "max-exposure", label: "Max exposure", pct: config.operator_limits.MAX_EXPOSURE_PCT, usd: maxExposureUsd },
  { id: "daily-loss", label: "Daily loss limit", pct: config.operator_limits.DAILY_LOSS_LIMIT.pct_of_account, usd: dailyLossUsd },
  { id: "max-drawdown", label: "Max drawdown", pct: config.operator_limits.MAX_DRAWDOWN_PCT, usd: maxDrawdownUsd },
]

export function RiskDesk({ compact = false }: { compact?: boolean }) {
  const latest = receipts[receipts.length - 1]
  const alpacaAccess = alpacaVenue && "access" in alpacaVenue ? alpacaVenue.access : "no order record in config.json"

  return (
    <section className="border border-[#1c2533] bg-[#0c1018]" data-testid="risk-desk">
      <header className="border-b border-[#1c2533] px-3 py-2">
        <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#f59e0b]">RISK</p>
        <h2 className="text-[14px] font-semibold text-white">Risk caps & six-agent pipeline</h2>
        <p className="text-[11px] text-[#8b97a8]">
          {formatUsd(deskBudget)} paper · {config.operator_limits.MAX_POSITION_PCT}% / {formatUsd(maxPositionUsd)} ·{" "}
          {config.operator_limits.MAX_EXPOSURE_PCT}% / {formatUsd(maxExposureUsd)} ·{" "}
          {config.operator_limits.DAILY_LOSS_LIMIT.pct_of_account}% / {formatUsd(dailyLossUsd)} ·{" "}
          {config.operator_limits.MAX_DRAWDOWN_PCT}% / {formatUsd(maxDrawdownUsd)}
        </p>
        <p className="text-[11px] text-[#8b97a8]" data-testid="risk-hours">
          New trades: {tradingHoursLabel}
        </p>
      </header>
      <div className="grid gap-px bg-[#1c2533] sm:grid-cols-2 xl:grid-cols-4">
        {caps.map((cap) => (
          <div key={cap.id} className="bg-[#111622] px-3 py-2" data-testid={`risk-${cap.id}`}>
            <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#8b97a8]">{cap.label}</p>
            <p className="mt-1 font-mono text-[18px] text-white">{formatUsd(cap.usd)}</p>
            <p className="font-mono text-[11px] text-[#f59e0b]">
              {cap.pct}% of {formatUsd(deskBudget)}
            </p>
          </div>
        ))}
      </div>
      <div className="grid gap-px bg-[#1c2533] md:grid-cols-3">
        <div className="bg-[#0c1018] px-3 py-2" data-testid="exposure-card">
          <p className="font-mono text-[10px] uppercase text-[#8b97a8]">Exposure</p>
          <p className="font-mono text-[16px] text-white">{exposure.current_exposure_pct}%</p>
          <p className="mt-1 text-[11px] leading-4 text-[#8b97a8]">{exposure.note}</p>
        </div>
        <div className="bg-[#0c1018] px-3 py-2" data-testid="positions-card">
          <p className="font-mono text-[10px] uppercase text-[#8b97a8]">Open positions</p>
          <p className="text-[13px] text-white">0 open positions</p>
          <p className="mt-1 text-[11px] text-[#8b97a8]">config.account.open_positions and exposure.json are empty.</p>
        </div>
        <div className="bg-[#0c1018] px-3 py-2" data-testid="fills-card">
          <p className="font-mono text-[10px] uppercase text-[#8b97a8]">Paper fills</p>
          <p className="text-[13px] text-white">0 paper fills</p>
          <p className="mt-1 text-[11px] text-[#8b97a8]">
            paper_fills = {String(config.account.paper_fills)} · {alpacaAccess}
          </p>
        </div>
      </div>
      <div className="border-t border-[#1c2533] p-2" data-testid="pipeline-strip">
        <p className="px-1 pb-2 text-[11px] text-[#8b97a8]">
          state.json updated {formatEt(state.updated_at)} · latest receipt {latest?.reason ?? "none"} · orders_sent{" "}
          {latest?.result.orders_sent ?? "—"}
        </p>
        <div className="grid gap-1 md:grid-cols-2 xl:grid-cols-6">
          {pipeline.map((agent) => {
            const blocked = agent.detail.toLowerCase().includes("blocked")
            const done = agent.detail.toLowerCase().includes("done")
            return (
              <div key={agent.id} className="border border-[#1c2533] bg-[#111622] p-2" data-testid={`agent-${agent.id}`}>
                <div className="flex items-center justify-between gap-2">
                  <p className="text-[12px] font-semibold text-white">{agent.name}</p>
                  <Badge variant={blocked ? "blocked" : done ? "pass" : "idle"}>
                    {blocked ? "BLOCKED" : done ? "DONE" : agent.id === "executor" ? "TICKET-ONLY" : "NO RECORD"}
                  </Badge>
                </div>
                <p className="mt-1 text-[11px] leading-4 text-[#8b97a8]">{agent.detail}</p>
              </div>
            )
          })}
        </div>
      </div>
      {!compact ? (
        <div className="max-h-[50vh] overflow-auto border-t border-[#1c2533] p-3">
          <p className="mb-2 text-[11px] leading-4 text-[#8b97a8]">
            Current caps above are computed from config.json. The risk.md review below is the prior desk record and still
            quotes the $5,000 figures from that run.
          </p>
          <MarkdownView source={riskMd} />
        </div>
      ) : null}
    </section>
  )
}
