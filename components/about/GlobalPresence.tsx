import * as React from "react"
import Image from "next/image"
import { Container } from "@/components/layout/Container"
import { Section } from "@/components/layout/Section"
import { AnimatedSection } from "@/components/ui/animated-section"
import { SectionHeading } from "@/components/ui/section-heading"
import { PLACEHOLDERS } from "@/constants"

export function GlobalPresence() {
  return (
    <Section className="bg-secondary/5 overflow-hidden">
      <Container>
        <div className="flex flex-col items-center mb-16 max-w-2xl mx-auto text-center relative z-20">
          <SectionHeading align="center">
            Roaring Globally
          </SectionHeading>
          <p className="text-xl text-muted-foreground mt-4">
            Our expansive network ensures your cargo reaches any destination worldwide, seamlessly.
          </p>
        </div>

        <AnimatedSection animation="scale" className="relative w-full h-[400px] md:h-[600px] lg:h-[800px] rounded-3xl overflow-hidden bg-white shadow-sm border border-border">
          <Image
            src={PLACEHOLDERS.worldMap}
            alt="Global Network Map"
            fill
            className="object-contain p-8 md:p-12 lg:p-20"
          />
        </AnimatedSection>
      </Container>
    </Section>
  )
}
