"use client"

import * as React from "react"
import { useState } from "react"
import { Container } from "@/components/layout/Container"
import { Section } from "@/components/layout/Section"
import { AnimatedSection, AnimatedItem } from "@/components/ui/animated-section"
import { SectionHeading } from "@/components/ui/section-heading"
import { Button } from "@/components/ui/button"

export function ContactCTA() {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle')

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus('idle');

    const formData = new FormData(e.currentTarget);
    // Split full name into first and last
    const fullName = formData.get('fullName') as string || '';
    const nameParts = fullName.trim().split(' ');
    const firstName = nameParts[0] || '';
    const lastName = nameParts.length > 1 ? nameParts.slice(1).join(' ') : '';

    const data = {
      firstName,
      lastName,
      email: formData.get('email'),
      companyName: formData.get('companyName'),
      serviceRequired: formData.get('serviceRequired'),
    };

    try {
      const response = await fetch('/api/quote', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });

      if (response.ok) {
        setSubmitStatus('success');
        (e.target as HTMLFormElement).reset();
      } else {
        setSubmitStatus('error');
      }
    } catch (error) {
      setSubmitStatus('error');
    } finally {
      setIsSubmitting(false);
    }
  }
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
              {submitStatus === 'success' ? (
                <div className="flex flex-col items-center justify-center py-12 text-center">
                  <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mb-6">
                    <svg className="w-10 h-10 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7"></path>
                    </svg>
                  </div>
                  <h3 className="text-3xl font-bold text-foreground mb-4">Request Submitted!</h3>
                  <p className="text-foreground/70 text-lg max-w-sm mx-auto">Thank you for reaching out. Our experts will be in touch shortly to assist you.</p>
                </div>
              ) : (
              <form onSubmit={handleSubmit} className="flex flex-col gap-6">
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
                    <input name="fullName" type="text" placeholder="Full Name" required className="w-full h-14 px-6 rounded-full border-2 border-input bg-transparent focus:border-primary focus:outline-none transition-colors" />
                  </AnimatedItem>
                  <AnimatedItem>
                    <input name="companyName" type="text" placeholder="Company Name" className="w-full h-14 px-6 rounded-full border-2 border-input bg-transparent focus:border-primary focus:outline-none transition-colors" />
                  </AnimatedItem>
                  <AnimatedItem className="md:col-span-2">
                    <input name="email" type="email" placeholder="Email Address" required className="w-full h-14 px-6 rounded-full border-2 border-input bg-transparent focus:border-primary focus:outline-none transition-colors" />
                  </AnimatedItem>
                  <AnimatedItem className="md:col-span-2">
                    <input name="serviceRequired" type="text" placeholder="Service Required" className="w-full h-14 px-6 rounded-full border-2 border-input bg-transparent focus:border-primary focus:outline-none transition-colors" />
                  </AnimatedItem>
                </div>
                <AnimatedItem className="pt-4">
                  <Button type="submit" size="lg" disabled={isSubmitting} className="w-full h-14 text-lg flex items-center justify-center gap-3">
                    {isSubmitting ? (
                      <>
                        <svg className="animate-spin h-5 w-5 text-current" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                        </svg>
                        Submitting...
                      </>
                    ) : (
                      'Request a Quote'
                    )}
                  </Button>
                  {submitStatus === 'error' && (
                    <p className="text-red-500 font-bold mt-4 text-center">There was an error submitting your request. Please try again.</p>
                  )}
                </AnimatedItem>
              </form>
              )}
            </AnimatedSection>
          </div>

        </AnimatedSection>
      </Container>
    </Section>
  )
}
