"use client"

import * as React from "react"
import { motion, HTMLMotionProps } from "framer-motion"
import { cn } from "@/lib/utils"

export interface PageWrapperProps extends HTMLMotionProps<"main"> {}

export function PageWrapper({ className, children, ...props }: PageWrapperProps) {
  return (
    <motion.main
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 20 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className={cn("flex-1", className)}
      {...props}
    >
      {children}
    </motion.main>
  )
}
