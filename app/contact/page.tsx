"use client"

import * as React from "react"
import { useState } from "react"
import { Navbar } from "@/components/navigation/Navbar"
import { Footer } from "@/components/footer/Footer"
import Image from "next/image"
import { motion } from "framer-motion"

export default function ContactPage() {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle')

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus('idle');

    const formData = new FormData(e.currentTarget);
    const data = {
      firstName: formData.get('firstName'),
      lastName: formData.get('lastName'),
      email: formData.get('email'),
      phone: formData.get('phone'),
      companyName: formData.get('companyName'),
      serviceRequired: formData.get('serviceRequired'),
      message: formData.get('message'),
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
    <main className="bg-[#EAEAEA] min-h-screen">
      <Navbar />
      
      {/* Hero Section */}
      <section className="relative w-full h-[50vh] flex items-center justify-center overflow-hidden bg-[#020C1B]">
        <Image
          src="/Assets/banner-getaquote.jpg"
          alt="Contact Info Capital & Logistics"
          fill
          className="object-cover opacity-30 grayscale-[50%]"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#020C1B]/80 via-transparent to-[#020C1B]/80"></div>
        <div className="relative z-10 text-center px-6 max-w-4xl mx-auto mt-20">
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="text-5xl md:text-7xl font-black tracking-tighter text-white uppercase mb-6"
          >
            Get a Quote
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
            className="text-lg md:text-xl text-gray-300 font-medium max-w-2xl mx-auto leading-relaxed"
          >
            Partner with India's foremost global logistics network. Reach out to our team to streamline your supply chain today.
          </motion.p>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-24 px-8 md:px-16 max-w-[1600px] mx-auto flex flex-col gap-16 lg:gap-24">
        
        {/* Layout Container: Flex-col on Mobile (for ordering), Grid on Desktop */}
        <div className="flex flex-col lg:grid lg:grid-cols-2 gap-16 lg:gap-24">
          
          {/* BLOCK 1: Why Choose Us (Mobile Order: 1, Desktop: Top Left) */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="order-1 lg:col-start-1 lg:row-start-1 text-[#020C1B] pt-8"
          >
            <h2 className="text-3xl font-black tracking-tighter uppercase mb-8">Why You Choose Us</h2>
            <div className="flex flex-col gap-6">
              
              <div className="border-l-4 border-[#020C1B] pl-6 py-1">
                <h4 className="text-lg font-black tracking-tight uppercase mb-2">Free Estimate</h4>
                <p className="text-gray-600 font-medium">Contact us and get free estimation about your shifting.</p>
              </div>

              <div className="border-l-4 border-[#020C1B] pl-6 py-1">
                <h4 className="text-lg font-black tracking-tight uppercase mb-2">24/7 Services</h4>
                <p className="text-gray-600 font-medium">24/7 Customer Support services call any time from anywhere.</p>
              </div>

              <div className="border-l-4 border-[#020C1B] pl-6 py-1">
                <h4 className="text-lg font-black tracking-tight uppercase mb-2">Flat Rate Fees</h4>
                <p className="text-gray-600 font-medium">Fixed and reasonable prices with no hidden costs.</p>
              </div>

            </div>
          </motion.div>

          {/* BLOCK 2: Form (Mobile Order: 2, Desktop: Right side spanning full height) */}
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="order-2 lg:col-start-2 lg:row-start-1 lg:row-span-2 flex flex-col justify-end"
          >
            <div className="bg-white p-8 md:p-12 shadow-2xl rounded-sm">
              <h2 className="text-3xl font-black tracking-tighter uppercase text-[#020C1B] mb-2">Request Pricing</h2>
              <p className="text-sm font-bold tracking-[0.2em] uppercase text-gray-500 mb-8">Or call us: 7838590862</p>
              
              {submitStatus === 'success' ? (
                <div className="flex flex-col items-center justify-center py-12 text-center">
                  <div className="w-20 h-20 bg-[#0A192F]/10 rounded-full flex items-center justify-center mb-6">
                    <svg className="w-10 h-10 text-[#0A192F]" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7"></path>
                    </svg>
                  </div>
                  <h3 className="text-3xl font-black tracking-tight uppercase text-[#020C1B] mb-4">Request Submitted</h3>
                  <p className="text-gray-600 font-medium text-lg max-w-sm">Thank you for reaching out. Our team will get back to you shortly with your customized quote.</p>
                </div>
              ) : (
                <form className="space-y-6" onSubmit={handleSubmit}>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-bold uppercase tracking-wider text-gray-500">First Name</label>
                    <input name="firstName" type="text" className="w-full bg-gray-50 border-b-2 border-gray-200 px-4 py-3 focus:outline-none focus:border-[#020C1B] transition-colors" placeholder="Rahul" required />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-bold uppercase tracking-wider text-gray-500">Last Name</label>
                    <input name="lastName" type="text" className="w-full bg-gray-50 border-b-2 border-gray-200 px-4 py-3 focus:outline-none focus:border-[#020C1B] transition-colors" placeholder="Sharma" required />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-bold uppercase tracking-wider text-gray-500">Email Address</label>
                    <input name="email" type="email" className="w-full bg-gray-50 border-b-2 border-gray-200 px-4 py-3 focus:outline-none focus:border-[#020C1B] transition-colors" placeholder="rahul@company.in" required />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-bold uppercase tracking-wider text-gray-500">Phone Number</label>
                    <input name="phone" type="tel" className="w-full bg-gray-50 border-b-2 border-gray-200 px-4 py-3 focus:outline-none focus:border-[#020C1B] transition-colors" placeholder="+91 98765 XXXXX" />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-bold uppercase tracking-wider text-gray-500">Company Name</label>
                  <input name="companyName" type="text" className="w-full bg-gray-50 border-b-2 border-gray-200 px-4 py-3 focus:outline-none focus:border-[#020C1B] transition-colors" placeholder="Bharat Logistics Pvt. Ltd." required />
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-bold uppercase tracking-wider text-gray-500">Service Required</label>
                  <select name="serviceRequired" className="w-full bg-gray-50 border-b-2 border-gray-200 px-4 py-3 focus:outline-none focus:border-[#020C1B] transition-colors text-gray-700">
                    <option value="">Select a service...</option>
                    <option value="air-freight">Air Freight</option>
                    <option value="ocean-freight">Ocean Freight</option>
                    <option value="warehousing">Warehousing & Distribution</option>
                    <option value="customs">Customs Clearance</option>
                    <option value="other">Other / Multi-modal</option>
                  </select>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-bold uppercase tracking-wider text-gray-500">Message / Requirements</label>
                  <textarea name="message" rows={4} className="w-full bg-gray-50 border-b-2 border-gray-200 px-4 py-3 focus:outline-none focus:border-[#020C1B] transition-colors resize-none" placeholder="Tell us about your cargo volume, origin, and destination..."></textarea>
                </div>

                <button type="submit" disabled={isSubmitting} className="w-full bg-[#020C1B] text-white font-bold tracking-[0.2em] uppercase py-5 hover:bg-[#0A192F] transition-colors mt-4 rounded-sm cursor-pointer disabled:opacity-50 flex items-center justify-center gap-3">
                  {isSubmitting ? (
                    <>
                      <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                      </svg>
                      Submitting...
                    </>
                  ) : (
                    'Submit Request'
                  )}
                </button>
                {submitStatus === 'error' && (
                  <p className="text-red-600 font-bold mt-4 text-center">There was an error submitting your request. Please try again.</p>
                )}
              </form>
              )}
            </div>
          </motion.div>

          {/* BLOCK 3: Offices (Mobile Order: 3, Desktop: Bottom Left) */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="order-3 lg:col-start-1 lg:row-start-2 text-[#020C1B] border-t border-gray-300 pt-16 lg:pt-0 lg:border-none"
          >
            <div className="grid grid-cols-1 xl:grid-cols-2 gap-12">
              
              {/* Corporate Office */}
              <div>
                <h3 className="text-xs font-bold tracking-[0.2em] uppercase text-gray-500 mb-4">Global Headquarters</h3>
                <h2 className="text-2xl font-black tracking-tight uppercase mb-4">Corporate Office</h2>
                <div className="text-base font-medium leading-relaxed opacity-80 mb-6">
                  <p>Q10- Phase II, Near Royal Oak</p>
                  <p>International School New Palam</p>
                  <p>Vihar, Gurgaon Haryana – 122 017</p>
                </div>
                <div className="space-y-1 text-base font-bold">
                  <p>T: + 91 124 2468053</p>
                  <p>F: + 91 124 2468710</p>
                  <p className="text-[#0A192F]">E: info@icl-india.com</p>
                </div>
              </div>

              {/* Delhi Office */}
              <div>
                <h3 className="text-xs font-bold tracking-[0.2em] uppercase text-gray-500 mb-4">Regional Hub</h3>
                <h2 className="text-2xl font-black tracking-tight uppercase mb-4">Delhi Office</h2>
                <div className="text-base font-medium leading-relaxed opacity-80 mb-6">
                  <p>C-53, 3rd Floor, Shashi Garden,</p>
                  <p>Opp. Dena Bank (Pocket-V), Mayur</p>
                  <p>Vihar, Phase-I, New Delhi-110091</p>
                </div>
                <div className="space-y-1 text-base font-bold">
                  <p>T: 011-22756640</p>
                  <p className="text-[#0A192F]">E: info@icl-india.com</p>
                </div>
              </div>

              {/* Dadri Office */}
              <div>
                <h3 className="text-xs font-bold tracking-[0.2em] uppercase text-gray-500 mb-4">Regional Hub</h3>
                <h2 className="text-2xl font-black tracking-tight uppercase mb-4">Dadri Office</h2>
                <div className="text-base font-medium leading-relaxed opacity-80 mb-6">
                  <p>INFO CAPITAL & LOGISTICS CO</p>
                  <p>A110 C SIDE VIP COLONY</p>
                  <p>NEAR TILAPTA CHOCK DADRI 201306</p>
                </div>
                <div className="space-y-1 text-base font-bold">
                  <p>Mob: 7838590862</p>
                  <p className="text-[#0A192F]">E: info@icl-india.com</p>
                </div>
              </div>

            </div>
          </motion.div>

        </div>

        {/* BOTTOM: Operating Hours (Full Width) */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.7 }}
          className="bg-[#020C1B] text-white p-12 md:p-16 rounded-sm w-full flex flex-col md:flex-row items-center justify-between gap-8 shadow-2xl"
        >
          <div>
            <h4 className="text-sm font-bold tracking-[0.3em] uppercase text-gray-400 mb-3">Our Promise</h4>
            <h2 className="text-4xl md:text-5xl font-black tracking-tighter uppercase">Operating Hours</h2>
          </div>
          <div className="md:text-right border-t md:border-t-0 md:border-l border-white/20 pt-8 md:pt-0 md:pl-12">
            <p className="text-2xl md:text-3xl font-medium text-white/90 leading-tight">24 X 7 Services.</p>
            <p className="text-xl md:text-2xl font-medium text-white/50">We never stop moving.</p>
          </div>
        </motion.div>

      </section>

      <Footer />
    </main>
  )
}
