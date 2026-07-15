import * as React from "react"
import { cn } from "@/lib/utils"

export interface SectionHeadingProps extends React.HTMLAttributes<HTMLHeadingElement> {
  as?: "h1" | "h2" | "h3" | "h4" | "h5" | "h6"
  align?: "left" | "center" | "right"
}

export function SectionHeading({ 
  className, 
  as: Component = "h2",
  align = "left",
  ...props 
}: SectionHeadingProps) {
  const alignmentClass = {
    left: "text-left",
    center: "text-center mx-auto",
    right: "text-right ml-auto",
  }[align]

  return (
    <Component
      className={cn(
        "text-4xl md:text-5xl font-bold tracking-tight text-foreground mb-6",
        alignmentClass,
        className
      )}
      {...props}
    />
  )
}
