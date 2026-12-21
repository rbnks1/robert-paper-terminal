import { useState } from "react"

import { ChartWorkspace } from "@/components/ChartWorkspace"
import { CommandBar, type FunctionCode } from "@/components/CommandBar"
import { CorrelationView } from "@/components/CorrelationView"
import { DeskWorkstation } from "@/components/DeskWorkstation"
import { HeatmapView } from "@/components/HeatmapView"
import { MarketProvider } from "@/components/MarketContext"
import { NewsDesk } from "@/components/NewsDesk"
import { RiskDesk } from "@/components/RiskDesk"
import { ScreenerView } from "@/components/ScreenerView"
import { StatusBar } from "@/components/StatusBar"
import { StrategyLibrary } from "@/components/StrategyLibrary"
import { TickerTape } from "@/components/TickerTape"

export default function App() {
  const [view, setView] = useState<FunctionCode>("DESK")

  return (
    <MarketProvider>
      <div className="min-h-screen bg-[#06080d] text-[#e8edf5]" data-view-only="true">
        <StatusBar />
        <CommandBar view={view} onView={setView} />
        <TickerTape />
        <main className="p-2" data-testid={`view-${view}`}>
          {view === "DESK" ? <DeskWorkstation /> : null}
          {view === "CHART" ? <ChartWorkspace /> : null}
          {view === "HEAT" ? <HeatmapView /> : null}
          {view === "EQS" ? <ScreenerView /> : null}
          {view === "STRAT" ? <StrategyLibrary /> : null}
          {view === "TOP" ? <NewsDesk /> : null}
          {view === "CORR" ? <CorrelationView /> : null}
          {view === "RISK" ? <RiskDesk /> : null}
        </main>
        <footer className="border-t border-[#1c2533] px-3 py-3 text-[11px] leading-5 text-[#6b7280]">
          View-only paper terminal. No order ticket, preview, or send control is present. Figures are loaded from the attached desk
          files. Live trading remains disabled. Timestamps are labeled in America/New_York (ET).
        </footer>
      </div>
    </MarketProvider>
  )
}
