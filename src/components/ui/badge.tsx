import { cva, type VariantProps } from "class-variance-authority"
import type { HTMLAttributes } from "react"

import { cn } from "@/lib/utils"

const badgeVariants = cva(
  "inline-flex items-center rounded-full border px-2 py-0.5 text-[10px] font-semibold uppercase tracking-[0.12em]",
  {
    variants: {
      variant: {
        paper: "border-[#f59e0b] bg-[#f59e0b] text-black",
        view: "border-white/15 bg-white/5 text-[#f5f5f7]",
        pass: "border-[#30d158]/30 bg-[#30d158]/12 text-[#30d158]",
        weak: "border-[#ffd60a]/30 bg-[#ffd60a]/12 text-[#ffd60a]",
        fail: "border-[#ff453a]/30 bg-[#ff453a]/12 text-[#ff453a]",
        inconclusive: "border-white/10 bg-white/5 text-[#a1a1a6]",
        active: "border-[#30d158]/30 bg-[#30d158]/12 text-[#30d158]",
        research: "border-white/10 bg-white/5 text-[#a1a1a6]",
        paused: "border-[#ffd60a]/30 bg-[#ffd60a]/12 text-[#ffd60a]",
        idle: "border-white/10 bg-white/5 text-[#d2d2d7]",
        blocked: "border-[#ff453a]/30 bg-[#ff453a]/12 text-[#ff453a]",
      },
    },
    defaultVariants: {
      variant: "idle",
    },
  },
)

type BadgeProps = HTMLAttributes<HTMLSpanElement> & VariantProps<typeof badgeVariants>

function Badge({ className, variant, ...props }: BadgeProps) {
  return <span className={cn(badgeVariants({ variant }), className)} {...props} />
}

export { Badge, badgeVariants }
