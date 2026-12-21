const ET = "America/New_York"

export function formatUsd(value: number, digits = 0): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: digits,
    maximumFractionDigits: digits,
  }).format(value)
}

export function formatPct(value: number, digits = 1): string {
  const sign = value > 0 ? "+" : ""
  return `${sign}${value.toFixed(digits)}%`
}

export function formatNumber(value: number, digits = 2): string {
  return new Intl.NumberFormat("en-US", {
    minimumFractionDigits: digits,
    maximumFractionDigits: digits,
  }).format(value)
}

export function formatPrice(value: number): string {
  const abs = Math.abs(value)
  const digits = abs >= 1000 ? 2 : abs >= 1 ? 2 : abs >= 0.1 ? 4 : 6
  return new Intl.NumberFormat("en-US", {
    minimumFractionDigits: digits,
    maximumFractionDigits: digits,
  }).format(value)
}

export function formatVolume(value: number): string {
  const abs = Math.abs(value)
  if (abs >= 1_000_000_000) return `${(value / 1_000_000_000).toFixed(2)}B`
  if (abs >= 1_000_000) return `${(value / 1_000_000).toFixed(2)}M`
  if (abs >= 1_000) return `${(value / 1_000).toFixed(1)}K`
  return formatNumber(value, abs >= 10 ? 0 : 2)
}

export function formatEt(value: string | null | undefined): string {
  if (!value) return "Not recorded"
  const parsed = Date.parse(value)
  if (Number.isNaN(parsed)) {
    return value.includes("ET") ? value : `${value} ET`
  }
  const formatted = new Intl.DateTimeFormat("en-US", {
    timeZone: ET,
    year: "numeric",
    month: "short",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: false,
  }).format(new Date(parsed))
  return `${formatted} ET`
}

export function formatUnixEt(unixSeconds: number, withTime = true): string {
  const formatted = new Intl.DateTimeFormat("en-US", {
    timeZone: ET,
    year: "numeric",
    month: "short",
    day: "2-digit",
    ...(withTime
      ? {
          hour: "2-digit",
          minute: "2-digit",
          hour12: false,
        }
      : {}),
  }).format(new Date(unixSeconds * 1000))
  return `${formatted} ET`
}

export function etDateKey(unixSeconds: number): string {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: ET,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(new Date(unixSeconds * 1000))
}

export function nowEtLabel(date = new Date()): string {
  const formatted = new Intl.DateTimeFormat("en-US", {
    timeZone: ET,
    weekday: "short",
    year: "numeric",
    month: "short",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: false,
  }).format(date)
  return `${formatted} ET`
}

export function verdictTone(verdict: string): "pass" | "weak" | "fail" | "inconclusive" {
  if (verdict.startsWith("PASS")) return "pass"
  if (verdict.startsWith("WEAK")) return "weak"
  if (verdict.startsWith("INCONCLUSIVE")) return "inconclusive"
  return "fail"
}

export function changeTone(value: number | null | undefined): string {
  if (value === null || value === undefined || value === 0) return "text-[#e8edf5]"
  return value > 0 ? "text-[#26a69a]" : "text-[#ef5350]"
}
