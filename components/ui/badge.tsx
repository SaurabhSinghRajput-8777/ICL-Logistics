import * as React from "react"
import { cn } from "@/lib/utils"

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: "default" | "secondary" | "outline"
}

export function Badge({ 
  className, 
  variant = "default",
  ...props 
}: BadgeProps) {
  const variantClass = {
    default: "bg-primary/10 text-primary border-primary/20",
    secondary: "bg-secondary/10 text-secondary border-secondary/20",
    outline: "border-border text-foreground",
  }[variant]

  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border px-3 py-1 text-sm font-medium tracking-wide transition-colors",
        variantClass,
        className
      )}
      {...props}
    />
  )
}
