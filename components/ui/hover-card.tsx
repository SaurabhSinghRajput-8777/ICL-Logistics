"use client"

import * as React from "react"
import { motion, HTMLMotionProps } from "framer-motion"
import { cn } from "@/lib/utils"

export interface HoverCardProps extends HTMLMotionProps<"div"> {
  children: React.ReactNode
}

export function HoverCard({ className, children, ...props }: HoverCardProps) {
  return (
    <motion.div
      whileHover={{ y: -8 }}
      transition={{ duration: 0.3, ease: "easeOut" }}
      className={cn(
        "bg-card text-card-foreground rounded-2xl border border-border shadow-sm",
        "transition-shadow hover:shadow-md",
        className
      )}
      {...props}
    >
      {children}
    </motion.div>
  )
}
