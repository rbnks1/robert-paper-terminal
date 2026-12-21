import type { InputHTMLAttributes } from "react"

import { cn } from "@/lib/utils"

function Input({ className, type = "text", ...props }: InputHTMLAttributes<HTMLInputElement>) {
  return (
    <input
      type={type}
      className={cn(
        "h-9 w-full rounded-full border border-white/10 bg-white/5 px-3.5 text-[13px] text-[#f5f5f7] outline-none placeholder:text-[#86868b] focus:border-[#0a84ff]/50",
        className,
      )}
      {...props}
    />
  )
}

export { Input }
