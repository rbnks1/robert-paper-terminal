import { useEffect, useState, type ReactNode } from "react"

import { Badge } from "@/components/ui/badge"
import { alpacaVenue, config, deskBudget, state } from "@/lib/desk"
import { formatEt, formatUsd, nowEtLabel } from "@/lib/format"

export function StatusBar() {
  const [clock, setClock] = useState(() => nowEtLabel())

  useEffect(() => {
    const timer = window.setInterval(() => setClock(nowEtLabel()), 1000)
    return () => window.clearInterval(timer)
  }, [])

  const paper = config.account.mode === "paper" && config.account.live_trading_enabled === false
  const killActive = state.kill_switch.active
  const scanner = config.paper_trading.scanner_routine

  return (
    <header className="border-b border-[#1c2533] bg-[#0a0e16]">
      <div className="flex flex-col gap-2 px-3 py-2 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-wrap items-center gap-2">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#f59e0b]">Robert Broccoli · six-agent desk</p>
            <h1 className="text-[16px] font-semibold tracking-tight text-white">Paper Trading Terminal</h1>
          </div>
          {paper ? (
            <Badge variant="paper" data-testid="paper-badge" className="rounded-sm px-2.5 py-1 text-[12px]">
              PAPER
            </Badge>
          ) : null}
          <Badge variant="view" data-testid="view-only-badge" className="rounded-sm px-2.5 py-1 text-[10px]">
            VIEW-ONLY · NO ORDER EXECUTION
          </Badge>
        </div>

        <div className="grid grid-cols-2 gap-1 text-xs sm:grid-cols-3 xl:grid-cols-6">
          <StatusChip label="Desk budget" value={formatUsd(deskBudget)} testId="desk-budget" />
          <StatusChip label="Alpaca Paper" value={alpacaVenue?.status ?? "Venue record missing"} testId="alpaca-status" />
          <StatusChip label="Kill switch" value={killActive ? "ACTIVE" : "Inactive"} testId="kill-switch" />
          <StatusChip label="Scanner" value={scanner.startsWith("paused") ? "paused" : scanner} testId="scanner-state" />
          <StatusChip label="Desk state" value={formatEt(state.updated_at)} testId="state-timestamp" />
          <StatusChip label="Terminal clock" value={clock} testId="terminal-clock" />
        </div>
      </div>
    </header>
  )
}

function StatusChip({ label, value, testId }: { label: string; value: string; icon?: ReactNode; testId: string }) {
  return (
    <div className="border border-[#1c2533] bg-[#111622] px-2 py-1" data-testid={testId}>
      <p className="font-mono text-[9px] uppercase tracking-[0.14em] text-[#6b7280]">{label}</p>
      <p className="mt-0.5 truncate font-mono text-[11px] leading-4 text-[#e8edf5]">{value}</p>
    </div>
  )
}
