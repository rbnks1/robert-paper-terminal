import type { ReactNode } from "react"

function inline(text: string): ReactNode[] {
  const parts = text.split(/(\*\*[^*]+\*\*|`[^`]+`|\[[^\]]+\]\([^)]+\))/g)
  return parts.map((part, index) => {
    if (part.startsWith("**") && part.endsWith("**")) {
      return (
        <strong key={index} className="font-semibold text-slate-100">
          {part.slice(2, -2)}
        </strong>
      )
    }
    if (part.startsWith("`") && part.endsWith("`")) {
      return (
        <code key={index} className="rounded-sm bg-slate-900 px-1 font-mono text-[11px] text-emerald-200">
          {part.slice(1, -1)}
        </code>
      )
    }
    const link = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/)
    if (link) {
      return (
        <a key={index} href={link[2]} className="text-emerald-300 underline-offset-2 hover:underline" target="_blank" rel="noreferrer">
          {link[1]}
        </a>
      )
    }
    return <span key={index}>{part}</span>
  })
}

export function MarkdownView({ source }: { source: string }) {
  const lines = source.replace(/\r\n/g, "\n").split("\n")
  const blocks: ReactNode[] = []
  let index = 0

  while (index < lines.length) {
    const line = lines[index]

    if (line.startsWith("```")) {
      const fence: string[] = []
      index += 1
      while (index < lines.length && !lines[index].startsWith("```")) {
        fence.push(lines[index])
        index += 1
      }
      blocks.push(
        <pre key={blocks.length} className="overflow-x-auto rounded-sm border border-slate-800 bg-[#080b10] p-3 font-mono text-[11px] leading-5 text-slate-300">
          {fence.join("\n")}
        </pre>,
      )
      index += 1
      continue
    }

    if (line.startsWith("|")) {
      const table: string[] = []
      while (index < lines.length && lines[index].startsWith("|")) {
        table.push(lines[index])
        index += 1
      }
      const rows = table
        .filter((row) => !/^\|\s*-+/.test(row))
        .map((row) =>
          row
            .split("|")
            .slice(1, -1)
            .map((cell) => cell.trim()),
        )
      const [header, ...body] = rows
      blocks.push(
        <div key={blocks.length} className="overflow-x-auto">
          <table className="w-full min-w-[640px] border-collapse text-left text-[11px]">
            <thead>
              <tr className="border-b border-slate-800 text-slate-500">
                {header?.map((cell) => (
                  <th key={cell} className="px-2 py-1.5 font-medium">
                    {cell}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {body.map((row, rowIndex) => (
                <tr key={rowIndex} className="border-b border-slate-800/70">
                  {row.map((cell, cellIndex) => (
                    <td key={cellIndex} className="px-2 py-1.5 align-top text-slate-300">
                      {inline(cell)}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>,
      )
      continue
    }

    if (line.startsWith("# ")) {
      blocks.push(
        <h2 key={blocks.length} className="text-lg font-semibold text-white">
          {line.slice(2)}
        </h2>,
      )
      index += 1
      continue
    }
    if (line.startsWith("## ")) {
      blocks.push(
        <h3 key={blocks.length} className="pt-2 text-sm font-semibold text-slate-100">
          {line.slice(3)}
        </h3>,
      )
      index += 1
      continue
    }
    if (line.startsWith("### ")) {
      blocks.push(
        <h4 key={blocks.length} className="text-sm font-medium text-slate-200">
          {line.slice(4)}
        </h4>,
      )
      index += 1
      continue
    }
    if (line.startsWith("- ")) {
      const items: string[] = []
      while (index < lines.length && lines[index].startsWith("- ")) {
        items.push(lines[index].slice(2))
        index += 1
      }
      blocks.push(
        <ul key={blocks.length} className="list-disc space-y-1 pl-5 text-xs leading-5 text-slate-300">
          {items.map((item) => (
            <li key={item}>{inline(item)}</li>
          ))}
        </ul>,
      )
      continue
    }
    if (line.trim() === "" || line.trim() === "---") {
      index += 1
      continue
    }

    blocks.push(
      <p key={blocks.length} className="text-xs leading-5 text-slate-300">
        {inline(line)}
      </p>,
    )
    index += 1
  }

  return <div className="space-y-3">{blocks}</div>
}
