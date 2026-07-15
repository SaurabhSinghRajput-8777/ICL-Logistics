"use client"

import * as React from "react"
import { Container } from "@/components/layout/Container"
import { AnimatedSection } from "@/components/ui/animated-section"

const STATS = [
  { value: "15+", label: "Years of Experience" },
  { value: "50+", label: "Countries Served" },
  { value: "1,000+", label: "Successful Shipments" },
  { value: "24/7", label: "Customer Support" },
]

export function TrustStrip() {
  return (
    <div className="w-full border-b border-border bg-background py-12 relative z-20">
      <Container>
        <AnimatedSection animation="fadeUp" delay={0.2} className="grid grid-cols-2 md:grid-cols-4 gap-8 divide-x divide-border">
          {STATS.map((stat, index) => (
            <div key={index} className="flex flex-col items-center justify-center text-center px-4">
              <span className="text-4xl md:text-5xl font-bold text-primary mb-2">
                {stat.value}
              </span>
              <span className="text-sm md:text-base font-medium text-muted-foreground uppercase tracking-wider">
                {stat.label}
              </span>
            </div>
          ))}
        </AnimatedSection>
      </Container>
    </div>
  )
}
