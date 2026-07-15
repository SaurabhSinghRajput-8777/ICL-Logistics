import * as React from "react"
import { cn } from "@/lib/utils"

export interface SectionProps extends React.HTMLAttributes<HTMLElement> {
  as?: React.ElementType
}

export function Section({ className, as: Component = "section", ...props }: SectionProps) {
  return (
    <Component
      className={cn("py-20 md:py-32 lg:py-40", className)}
      {...props}
    />
  )
}
