import { useMemo, useState } from "react"

import { MarkdownView } from "@/components/MarkdownView"
import { TickerButton } from "@/components/TickerButton"
import { analysisMd, coingecko, newsFile, receipts, riskMd, skepticMd } from "@/lib/deskIntel"
import { formatEt, formatPct, formatPrice, formatVolume } from "@/lib/format"

type IntelTab = "wire" | "analysis" | "skeptic" | "risk" | "receipts" | "crypto"

export function NewsDesk({ compact = false }: { compact?: boolean }) {
  const [tab, setTab] = useState<IntelTab>("wire")
  const [query, setQuery] = useState("")
  const [source, setSource] = useState("all")

  const items = useMemo(() => {
    return newsFile.items.filter((item) => {
      if (source !== "all" && item.source_id !== source) return false
      if (!query) return true
      const hay = `${item.title} ${item.summary} ${item.assets_mentioned.join(" ")}`.toLowerCase()
      return hay.includes(query.toLowerCase())
    })
  }, [query, source])

  return (
    <section className="border border-[#1c2533] bg-[#0c1018]" data-testid="news-desk">
      <header className="border-b border-[#1c2533] px-3 py-2">
        <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#f59e0b]">TOP</p>
        <h2 className="text-[14px] font-semibold text-white">News wire & desk intelligence</h2>
        <p className="text-[11px] text-[#8b97a8]">
          news.json fetched {formatEt(newsFile.fetched_at)} · {newsFile.items.length} articles · {newsFile.note}
        </p>
      </header>
      {!compact ? (
        <div className="flex flex-wrap gap-1 border-b border-[#1c2533] px-2 py-1.5">
          {(
            [
              ["wire", "Wire"],
              ["analysis", "Analysis"],
              ["skeptic", "Skeptic"],
              ["risk", "Risk"],
              ["receipts", "Receipts"],
              ["crypto", "CoinGecko"],
            ] as const
          ).map(([id, label]) => (
            <button
              key={id}
              type="button"
              data-testid={`intel-${id}`}
              className={`px-2 py-0.5 font-mono text-[11px] ${tab === id ? "bg-[#f59e0b] text-black" : "text-[#9ca3af]"}`}
              onClick={() => setTab(id)}
            >
              {label}
            </button>
          ))}
        </div>
      ) : null}

      {(compact || tab === "wire") && (
        <div>
          {!compact ? (
            <div className="flex flex-wrap gap-2 border-b border-[#1c2533] px-3 py-2">
              <input
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search wire"
                aria-label="Search news wire"
                data-testid="news-search"
                className="h-7 min-w-[180px] flex-1 border border-[#1c2533] bg-[#06080d] px-2 font-mono text-[11px] text-white outline-none"
              />
              <select
                value={source}
                onChange={(event) => setSource(event.target.value)}
                aria-label="Filter news source"
                className="h-7 border border-[#1c2533] bg-[#06080d] px-2 font-mono text-[11px] text-white"
              >
                <option value="all">All sources</option>
                {newsFile.feeds.map((feed) => (
                  <option key={feed.id} value={feed.id}>
                    {feed.name}
                  </option>
                ))}
              </select>
            </div>
          ) : null}
          <div className={`divide-y divide-[#1c2533] ${compact ? "max-h-[280px] overflow-auto" : "max-h-[70vh] overflow-auto"}`}>
            {items.slice(0, compact ? 8 : items.length).map((item) => (
              <article key={`${item.link}-${item.published_at}`} className="px-3 py-2">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="bg-[#f59e0b]/15 px-1.5 py-0.5 font-mono text-[10px] text-[#f59e0b]">{item.source_name}</span>
                  <span className="font-mono text-[10px] text-[#8b97a8]">{formatEt(item.published_at)}</span>
                </div>
                <a href={item.link} target="_blank" rel="noreferrer" className="mt-1 block text-[13px] text-white hover:text-[#38bdf8]">
                  {item.title}
                </a>
                {!compact && item.summary ? <p className="mt-1 text-[12px] leading-5 text-[#9ca3af]">{item.summary}</p> : null}
                {item.assets_mentioned.length > 0 ? (
                  <div className="mt-1 flex flex-wrap gap-1">
                    {item.assets_mentioned.map((asset) => (
                      <TickerButton key={asset} symbol={asset} className="font-mono text-[11px] text-[#38bdf8]" />
                    ))}
                  </div>
                ) : null}
              </article>
            ))}
          </div>
        </div>
      )}

      {!compact && tab === "analysis" ? (
        <div className="max-h-[70vh] overflow-auto p-3" data-testid="intel-analysis-body">
          <p className="mb-2 text-[11px] leading-4 text-[#8b97a8]">
            analysis.md is the prior desk review and still quotes the $5,000 figures from that run. Current capital and
            caps are read from config.json.
          </p>
          <MarkdownView source={analysisMd} />
        </div>
      ) : null}
      {!compact && tab === "skeptic" ? (
        <div className="max-h-[70vh] overflow-auto p-3" data-testid="intel-skeptic-body">
          <MarkdownView source={skepticMd} />
        </div>
      ) : null}
      {!compact && tab === "risk" ? (
        <div className="max-h-[70vh] overflow-auto p-3" data-testid="intel-risk-body">
          <p className="mb-2 text-[11px] leading-4 text-[#8b97a8]">
            risk.md is the prior desk review and still quotes the $5,000 figures from that run. Current capital and caps
            are read from config.json.
          </p>
          <MarkdownView source={riskMd} />
        </div>
      ) : null}
      {!compact && tab === "receipts" ? (
        <div className="space-y-2 p-3" data-testid="intel-receipts-body">
          {receipts.map((receipt) => (
            <article key={receipt.hash} className="border border-[#1c2533] bg-[#111622] px-3 py-2">
              <p className="font-mono text-[11px] text-[#f59e0b]">
                {receipt.event} · {receipt.reason}
              </p>
              <p className="mt-1 font-mono text-[10px] text-[#8b97a8]">hash {receipt.hash}</p>
              <p className="mt-1 text-[12px] text-[#d1d5db]">
                orders_sent {receipt.result.orders_sent ?? "—"} · fills_simulated {receipt.result.fills_simulated ?? "—"} · skeptic_kill{" "}
                {receipt.result.skeptic_kill ?? "—"} · skeptic_pass {receipt.result.skeptic_pass ?? "—"} · risk{" "}
                {receipt.result.risk_status ?? "—"}
              </p>
            </article>
          ))}
        </div>
      ) : null}
      {!compact && tab === "crypto" ? (
        <div className="overflow-x-auto p-2" data-testid="coingecko-table">
          <p className="px-1 pb-2 text-[11px] text-[#8b97a8]">
            CoinGecko top 20 by volume · fetched {formatEt(coingecko.meta.fetched_at)} · {coingecko.meta.source}
          </p>
          <table className="w-full min-w-[640px] text-left">
            <thead>
              <tr className="border-b border-[#1c2533] font-mono text-[10px] uppercase text-[#8b97a8]">
                <th className="px-2 py-1">Rank</th>
                <th className="px-2 py-1">Symbol</th>
                <th className="px-2 py-1">Price</th>
                <th className="px-2 py-1">24h</th>
                <th className="px-2 py-1">Volume</th>
                <th className="px-2 py-1">Mkt cap</th>
              </tr>
            </thead>
            <tbody>
              {coingecko.rows.map((row) => (
                <tr key={row.id} className="border-b border-[#1c2533]/70">
                  <td className="px-2 py-1 font-mono text-[12px]">{row.rank_by_volume}</td>
                  <td className="px-2 py-1">
                    <TickerButton symbol={row.symbol} className="font-mono text-[12px]" />
                    <span className="ml-2 text-[11px] text-[#8b97a8]">{row.name}</span>
                  </td>
                  <td className="px-2 py-1 font-mono text-[12px]">{formatPrice(row.current_price)}</td>
                  <td className={`px-2 py-1 font-mono text-[12px] ${row.price_change_pct_24h < 0 ? "text-[#ef5350]" : "text-[#26a69a]"}`}>
                    {formatPct(row.price_change_pct_24h, 2)}
                  </td>
                  <td className="px-2 py-1 font-mono text-[12px]">{formatVolume(row.total_volume)}</td>
                  <td className="px-2 py-1 font-mono text-[12px]">{formatVolume(row.market_cap)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : null}
    </section>
  )
}
