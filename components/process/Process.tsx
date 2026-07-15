import * as React from "react"
import { Container } from "@/components/layout/Container"
import { Section } from "@/components/layout/Section"
import { AnimatedSection, AnimatedItem } from "@/components/ui/animated-section"
import { SectionHeading } from "@/components/ui/section-heading"

const STEPS = [
  {
    num: "1",
    title: "Request Quote",
    desc: "Tell us about your shipment and logistics requirements.",
  },
  {
    num: "2",
    title: "Planning",
    desc: "Our specialists prepare the most efficient transportation strategy.",
  },
  {
    num: "3",
    title: "Transportation",
    desc: "Your cargo is transported safely through our trusted network.",
  },
  {
    num: "4",
    title: "Delivery",
    desc: "Timely delivery with complete shipment tracking and support.",
  },
]

export function Process() {
  return (
    <Section className="bg-background">
      <Container>
        <div className="flex flex-col items-center mb-20 max-w-2xl mx-auto text-center">
          <div className="text-primary font-semibold tracking-wide uppercase mb-2">
            How We Work
          </div>
          <SectionHeading align="center">
            Our Proven Process
          </SectionHeading>
        </div>

        <AnimatedSection animation="stagger" className="relative">
          {/* Horizontal Line for Desktop */}
          <div className="hidden lg:block absolute top-12 left-0 w-full h-[2px] bg-border z-0"></div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8 relative z-10">
            {STEPS.map((step, index) => (
              <AnimatedItem key={index} className="flex flex-col items-center text-center lg:items-start lg:text-left relative">
                <div className="w-24 h-24 rounded-full bg-background border-4 border-primary text-primary flex items-center justify-center text-4xl font-bold mb-8 shadow-sm">
                  {step.num}
                </div>
                <h3 className="text-2xl font-bold text-foreground mb-4">
                  {step.title}
                </h3>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  {step.desc}
                </p>
                
                {/* Mobile/Tablet Vertical Line */}
                {index !== STEPS.length - 1 && (
                  <div className="block lg:hidden w-[2px] h-12 bg-border my-6"></div>
                )}
              </AnimatedItem>
            ))}
          </div>
        </AnimatedSection>
      </Container>
    </Section>
  )
}
