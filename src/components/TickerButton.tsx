import type { ButtonHTMLAttributes, ReactNode } from "react"

import { useMarket } from "@/components/MarketContext"
import { normalizeSymbol } from "@/lib/market"
import { cn } from "@/lib/utils"

interface TickerButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  symbol: string
  children?: ReactNode
}

export function TickerButton({ symbol, children, className, ...props }: TickerButtonProps) {
  const { openTicker } = useMarket()
  const normalized = normalizeSymbol(symbol)

  return (
    <button
      type="button"
      data-testid={`ticker-${normalized}`}
      className={cn(
        "inline-flex items-center rounded-md px-1 font-medium tracking-tight text-[#f5f5f7] underline-offset-2 transition-colors hover:bg-white/8 hover:text-white",
        className,
      )}
      onClick={(event) => {
        event.stopPropagation()
        openTicker(normalized)
      }}
      {...props}
    >
      {children ?? normalized}
    </button>
  )
}
