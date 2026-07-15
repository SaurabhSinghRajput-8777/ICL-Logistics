"use client"

import * as React from "react"
import { Container } from "@/components/layout/Container"
import { Section } from "@/components/layout/Section"
import { AnimatedSection, AnimatedItem } from "@/components/ui/animated-section"
import { SectionHeading } from "@/components/ui/section-heading"
import { Quote } from "lucide-react"

const TESTIMONIALS = [
  {
    quote: "ICL Logistics has consistently delivered our international shipments on time with exceptional professionalism.",
    author: "Manufacturing Client",
  },
  {
    quote: "Their customs clearance process is incredibly smooth and has significantly reduced our delivery delays.",
    author: "Export Business",
  },
]

export function Testimonials() {
  return (
    <Section className="bg-background">
      <Container>
        <div className="flex flex-col items-center mb-16 max-w-2xl mx-auto text-center">
          <SectionHeading align="center">
            What Our Clients Say
          </SectionHeading>
        </div>

        <AnimatedSection animation="stagger" className="grid md:grid-cols-2 gap-8">
          {TESTIMONIALS.map((testimonial, index) => (
            <AnimatedItem key={index}>
              <div className="p-10 md:p-14 bg-secondary/5 rounded-3xl border border-border flex flex-col h-full">
                <Quote className="w-12 h-12 text-primary/20 mb-8" />
                <p className="text-2xl md:text-3xl font-medium text-foreground leading-snug mb-10 flex-1">
                  "{testimonial.quote}"
                </p>
                <div className="text-lg text-muted-foreground font-semibold uppercase tracking-wider">
                  — {testimonial.author}
                </div>
              </div>
            </AnimatedItem>
          ))}
        </AnimatedSection>
      </Container>
    </Section>
  )
}
