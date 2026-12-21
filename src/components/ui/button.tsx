import { cva, type VariantProps } from "class-variance-authority"
import { Slot } from "radix-ui"
import type { ButtonHTMLAttributes } from "react"

import { cn } from "@/lib/utils"

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-1.5 whitespace-nowrap rounded-full border text-[12px] font-medium tracking-tight transition-colors disabled:pointer-events-none disabled:opacity-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0a84ff]/60",
  {
    variants: {
      variant: {
        default: "border-white/10 bg-white/8 text-[#f5f5f7] hover:bg-white/12",
        ghost: "border-transparent bg-transparent text-[#a1a1a6] hover:bg-white/6 hover:text-[#f5f5f7]",
        outline: "border-white/10 bg-transparent text-[#d2d2d7] hover:border-white/20 hover:bg-white/5",
        active: "border-transparent bg-[#f5f5f7] text-black",
      },
      size: {
        default: "h-8 px-3.5",
        sm: "h-7 px-2.5",
        icon: "h-8 w-8",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  },
)

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> &
  VariantProps<typeof buttonVariants> & {
    asChild?: boolean
  }

function Button({ className, variant, size, asChild = false, type = "button", ...props }: ButtonProps) {
  const Comp = asChild ? Slot.Root : "button"
  return <Comp type={asChild ? undefined : type} className={cn(buttonVariants({ variant, size }), className)} {...props} />
}

export { Button, buttonVariants }
