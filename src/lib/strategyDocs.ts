import docsJson from "@/data/strategies_docs.json"
import { deskBudget, maxPositionUsd, notes } from "@/lib/desk"
import { formatUsd } from "@/lib/format"
import type { StrategySpec } from "@/lib/types"

const docs = docsJson as Record<string, string>

export interface StrategyRules {
  idea: string
  entry: string
  stop: string
  exit: string
  sizing: string
  why: string | null
  sourceFile: string
  markdown: string
}

export function strategyDoc(strategy: StrategySpec): StrategyRules {
  const fileName = strategy.spec_file.replace(/^strategies\//, "")
  const markdown = docs[fileName] ?? ""
  const rules = section(markdown, "Rules")
  return {
    idea: section(markdown, "Idea") || strategy.summary,
    entry: plain(ruleValue(rules, "Entry") || strategy.entry),
    stop: plain(ruleValue(rules, "Stop") || strategy.stop),
    exit: plain(ruleValue(rules, "Exit") || strategy.exit),
    sizing: plain(sizingFrom(markdown)),
    why: section(markdown, "Why it is well known") || strategy.why_popular || null,
    sourceFile: fileName,
    markdown,
  }
}

function sizingFrom(markdown: string): string {
  const fromDoc = ruleValue(section(markdown, "Rules"), "Size") || ruleValue(section(markdown, "Rules"), "Sizing")
  if (fromDoc) return fromDoc
  const match = notes.strategy.match(/## Size\n+([\s\S]*?)(?:\n## |\n*$)/)
  if (match) return match[1].trim()
  return `At most the operator cap: 5% of ACCOUNT_EQUITY. On the current ${formatUsd(deskBudget)} paper account that is ${formatUsd(maxPositionUsd)}. Risk must still enforce venue minimums and may only reduce or block.`
}

function section(markdown: string, heading: string): string {
  const pattern = new RegExp(`## ${heading}\\n+([\\s\\S]*?)(?:\\n## |$)`)
  const match = markdown.match(pattern)
  return match ? match[1].trim() : ""
}

function ruleValue(rules: string, label: string): string {
  const pattern = new RegExp(`\\*\\*${label}:\\*\\*\\s*(.+)`)
  const match = rules.match(pattern)
  return match ? match[1].trim() : ""
}

function plain(value: string): string {
  return value.replace(/\*\*/g, "").trim()
}
