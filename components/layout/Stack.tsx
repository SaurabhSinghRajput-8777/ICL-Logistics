import * as React from "react"
import { cn } from "@/lib/utils"

export interface StackProps extends React.HTMLAttributes<HTMLDivElement> {
  as?: React.ElementType
  direction?: "row" | "col"
  align?: "start" | "center" | "end" | "stretch" | "baseline"
  justify?: "start" | "center" | "end" | "between" | "around" | "evenly"
  gap?: "none" | "sm" | "md" | "lg" | "xl"
  wrap?: boolean
}

export function Stack({ 
  className, 
  as: Component = "div",
  direction = "col",
  align = "stretch",
  justify = "start",
  gap = "md",
  wrap = false,
  ...props 
}: StackProps) {
  const stackDirection = {
    row: "flex-row",
    col: "flex-col",
  }[direction]

  const stackAlign = {
    start: "items-start",
    center: "items-center",
    end: "items-end",
    stretch: "items-stretch",
    baseline: "items-baseline",
  }[align]

  const stackJustify = {
    start: "justify-start",
    center: "justify-center",
    end: "justify-end",
    between: "justify-between",
    around: "justify-around",
    evenly: "justify-evenly",
  }[justify]

  const stackGap = {
    none: "gap-0",
    sm: "gap-2 md:gap-4",
    md: "gap-4 md:gap-8",
    lg: "gap-8 md:gap-12",
    xl: "gap-12 md:gap-16",
  }[gap]

  return (
    <Component
      className={cn(
        "flex", 
        stackDirection, 
        stackAlign, 
        stackJustify, 
        stackGap, 
        wrap && "flex-wrap",
        className
      )}
      {...props}
    />
  )
}
