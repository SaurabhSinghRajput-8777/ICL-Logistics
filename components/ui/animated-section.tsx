"use client"

import * as React from "react"
import { motion, useInView, Variants, HTMLMotionProps } from "framer-motion"

export interface AnimatedSectionProps extends HTMLMotionProps<"div"> {
  children: React.ReactNode
  animation?: "fadeUp" | "fadeIn" | "slideUp" | "scale" | "stagger"
  delay?: number
  once?: boolean
}

export function AnimatedSection({
  children,
  animation = "fadeUp",
  delay = 0,
  once = true,
  className,
  ...props
}: AnimatedSectionProps) {
  const ref = React.useRef(null)
  const isInView = useInView(ref, { once, margin: "-100px" })

  const variants: Record<string, Variants> = {
    fadeUp: {
      hidden: { opacity: 0, y: 40 },
      visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut", delay } },
    },
    fadeIn: {
      hidden: { opacity: 0 },
      visible: { opacity: 1, transition: { duration: 0.8, ease: "easeOut", delay } },
    },
    slideUp: {
      hidden: { opacity: 0, y: 100 },
      visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1], delay } },
    },
    scale: {
      hidden: { opacity: 0, scale: 0.95 },
      visible: { opacity: 1, scale: 1, transition: { duration: 0.5, ease: "easeOut", delay } },
    },
    stagger: {
      hidden: { opacity: 0 },
      visible: {
        opacity: 1,
        transition: {
          staggerChildren: 0.1,
          delayChildren: delay,
        },
      },
    },
  }

  return (
    <motion.div
      ref={ref}
      variants={variants[animation]}
      initial="hidden"
      animate={isInView ? "visible" : "hidden"}
      className={className}
      {...props}
    >
      {children}
    </motion.div>
  )
}

export function AnimatedItem({ children, className, ...props }: HTMLMotionProps<"div">) {
  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
  }
  
  return (
    <motion.div variants={itemVariants} className={className} {...props}>
      {children}
    </motion.div>
  )
}
