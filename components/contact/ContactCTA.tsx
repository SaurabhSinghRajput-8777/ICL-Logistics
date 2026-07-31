"use client"

import * as React from "react"
import { Container } from "@/components/layout/Container"
import { Section } from "@/components/layout/Section"
import { AnimatedSection, AnimatedItem } from "@/components/ui/animated-section"
import { SectionHeading } from "@/components/ui/section-heading"
import { Button } from "@/components/ui/button"

export function ContactCTA() {
  return (
    <Section className="bg-primary overflow-hidden">
      <Container>
        <AnimatedSection animation="fadeUp" className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          
          {/* Left Text */}
          <div className="flex flex-col gap-6 text-primary-foreground">
            <SectionHeading as="h2" className="text-primary-foreground text-5xl md:text-6xl lg:text-7xl mb-0">
              Ready to Move Your Cargo?
            </SectionHeading>
            <p className="text-xl md:text-2xl text-primary-foreground/80 leading-relaxed font-medium">
              Whether you're shipping locally or internationally, our logistics experts are ready to provide the right solution for your business.
            </p>
          </div>

          {/* Right Form placeholder */}
          <div className="bg-background rounded-3xl p-8 md:p-12 shadow-2xl">
            <AnimatedSection animation="stagger" className="flex flex-col gap-6">
              <AnimatedItem>
                <div className="text-2xl font-bold text-foreground mb-1">
                  Get a Free Quote
                </div>
                <div className="text-sm text-foreground/70 mb-4">
                  Or call us directly: <span className="font-bold">7838590862</span>
                </div>
              </AnimatedItem>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <AnimatedItem>
                  <input type="text" placeholder="Full Name" className="w-full h-14 px-6 rounded-full border-2 border-input bg-transparent focus:border-primary focus:outline-none transition-colors" />
                </AnimatedItem>
                <AnimatedItem>
                  <input type="text" placeholder="Company Name" className="w-full h-14 px-6 rounded-full border-2 border-input bg-transparent focus:border-primary focus:outline-none transition-colors" />
                </AnimatedItem>
                <AnimatedItem className="md:col-span-2">
                  <input type="email" placeholder="Email Address" className="w-full h-14 px-6 rounded-full border-2 border-input bg-transparent focus:border-primary focus:outline-none transition-colors" />
                </AnimatedItem>
                <AnimatedItem className="md:col-span-2">
                  <input type="text" placeholder="Service Required" className="w-full h-14 px-6 rounded-full border-2 border-input bg-transparent focus:border-primary focus:outline-none transition-colors" />
                </AnimatedItem>
              </div>
              <AnimatedItem className="pt-4">
                <Button size="lg" className="w-full h-14 text-lg">
                  Request a Quote
                </Button>
              </AnimatedItem>
            </AnimatedSection>
          </div>

        </AnimatedSection>
      </Container>
    </Section>
  )
}
