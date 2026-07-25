"use client"

import * as React from "react"
import { Navbar } from "@/components/navigation/Navbar"
import { Footer } from "@/components/footer/Footer"
import Image from "next/image"
import { motion, useScroll, useTransform, animate } from "framer-motion"

function Counter({ from = 0, to, duration = 2 }: { from?: number, to: number, duration?: number }) {
  const nodeRef = React.useRef<HTMLSpanElement>(null)
  
  React.useEffect(() => {
    const node = nodeRef.current
    if (!node) return
    
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          animate(from, to, {
            duration,
            onUpdate(value) {
              node.textContent = Math.round(value).toString()
            }
          })
          observer.disconnect()
        }
      },
      { threshold: 0.5 }
    )
    
    observer.observe(node)
    
    return () => observer.disconnect()
  }, [from, to, duration])

  return <span ref={nodeRef}>{from}</span>
}

export default function AboutPage() {
  const { scrollY } = useScroll()
  const y = useTransform(scrollY, [0, 1000], [0, 300])

  return (
    <main className="bg-[#EAEAEA] min-h-screen">
      <Navbar />
      
      {/* 1. Cinematic Hero Section */}
      <section className="relative h-[60vh] w-full overflow-hidden flex items-center justify-center bg-[#020C1B]">
        <motion.div style={{ y }} className="absolute inset-0 z-0">
          <Image 
            src="https://images.unsplash.com/photo-1578575437130-527eed3abbec?q=80&w=2600&auto=format&fit=crop"
            alt="Global Logistics Hero"
            fill
            className="object-cover object-center grayscale-[40%]"
            unoptimized
          />
          <div className="absolute inset-0 bg-[#0A192F]/60"></div>
        </motion.div>
        
        <div className="relative z-10 text-center px-8 flex flex-col items-center">
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-white text-sm md:text-base tracking-[0.4em] font-semibold uppercase mb-6"
          >
            Established in Gurgaon
          </motion.p>
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.4 }}
            className="text-5xl md:text-[120px] font-black tracking-tighter uppercase leading-[0.9] text-white mix-blend-overlay"
          >
            WE ARE ICL
          </motion.h1>
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.4 }}
            className="text-5xl md:text-[120px] font-black tracking-tighter uppercase leading-[0.9] text-transparent absolute top-[calc(50%+1.5rem)] md:top-[calc(50%+2.5rem)] left-1/2 -translate-x-1/2 -translate-y-1/2 mt-6 w-full"
            style={{ WebkitTextStroke: "1px rgba(255,255,255,0.4)" }}
          >
            WE ARE ICL
          </motion.h1>
        </div>
      </section>

      {/* 2. Trifecta Values Section */}
      <section className="py-24 px-8 md:px-16 max-w-7xl mx-auto relative z-20">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          
          <motion.div 
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="bg-[#0A192F] text-white p-12 flex flex-col items-start gap-6 group hover:-translate-y-2 transition-transform duration-500 shadow-2xl"
          >
            <div className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center group-hover:bg-white group-hover:text-[#0A192F] transition-colors duration-500">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>
            </div>
            <h3 className="text-2xl font-black tracking-widest uppercase">Empowered<br/>People</h3>
            <p className="text-white/60 text-sm leading-relaxed">
              Our multinational team combines varying cultural and language capabilities to seamlessly manage global logistics.
            </p>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="bg-white text-[#0A192F] p-12 flex flex-col items-start gap-6 group hover:-translate-y-2 transition-transform duration-500 shadow-2xl"
          >
            <div className="w-12 h-12 rounded-full border border-[#0A192F]/20 flex items-center justify-center group-hover:bg-[#0A192F] group-hover:text-white transition-colors duration-500">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>
            </div>
            <h3 className="text-2xl font-black tracking-widest uppercase">Optimized<br/>Processes</h3>
            <p className="text-gray-600 text-sm leading-relaxed">
              We align strategic and operational perspectives to plan, implement, and control complex logistics tasks with precision.
            </p>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="bg-[#020C1B] text-white p-12 flex flex-col items-start gap-6 group hover:-translate-y-2 transition-transform duration-500 shadow-2xl"
          >
            <div className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center group-hover:bg-blue-600 transition-colors duration-500 group-hover:border-blue-600">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="3" width="20" height="14" rx="2" ry="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/></svg>
            </div>
            <h3 className="text-2xl font-black tracking-widest uppercase">Latest<br/>Technology</h3>
            <p className="text-white/60 text-sm leading-relaxed">
              Integrating years of expertise with cutting-edge technology to deliver true excellence across all industries.
            </p>
          </motion.div>

        </div>
      </section>

      {/* 4. Dynamic Stats Bar (Moved here) */}
      <section className="bg-[#020C1B] py-24 text-white relative z-10 overflow-hidden">
        <div className="max-w-7xl mx-auto px-8 md:px-16 relative z-10">
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-12 divide-y sm:divide-y-0 sm:divide-x divide-white/10">
            
            <div className="flex flex-col items-center justify-center pt-8 sm:pt-0">
              <div className="text-5xl md:text-6xl lg:text-7xl font-black text-blue-500 mb-2">
                <Counter to={15} />+
              </div>
              <p className="text-xs tracking-[0.2em] uppercase text-white/50 font-bold text-center">Years Experience</p>
            </div>
            
            <div className="flex flex-col items-center justify-center pt-8 sm:pt-0">
              <div className="text-5xl md:text-6xl lg:text-7xl font-black text-blue-500 mb-2">
                <Counter to={50} />+
              </div>
              <p className="text-xs tracking-[0.2em] uppercase text-white/50 font-bold text-center">Countries Served</p>
            </div>

            <div className="flex flex-col items-center justify-center pt-8 sm:pt-0">
              <div className="text-5xl md:text-6xl lg:text-7xl font-black text-blue-500 mb-2">
                <Counter to={99} />%
              </div>
              <p className="text-xs tracking-[0.2em] uppercase text-white/50 font-bold text-center">On-Time Delivery</p>
            </div>

            <div className="flex flex-col items-center justify-center pt-8 sm:pt-0">
              <div className="text-5xl md:text-6xl lg:text-7xl font-black text-blue-500 mb-2">
                <Counter to={500} />+
              </div>
              <p className="text-xs tracking-[0.2em] uppercase text-white/50 font-bold text-center">Global Partners</p>
            </div>

          </div>
        </div>
      </section>

      {/* 3. Asymmetric Magazine-Style Content */}
      <section className="py-24 px-8 md:px-16 max-w-7xl mx-auto overflow-hidden">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 lg:gap-24 items-center">
          
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="md:col-span-5 text-[#0A192F]"
          >
            <h2 className="text-4xl md:text-5xl font-black tracking-tighter uppercase leading-[1] mb-8">
              India's Foremost Global Partner
            </h2>
            <div className="w-16 h-1 bg-blue-600 mb-8"></div>
            <p className="text-lg md:text-xl text-gray-700 leading-relaxed font-medium mb-6">
              IC Logistics is India's foremost global logistics and supply chain partner, delivering excellence across industries, through an integration of empowered people, processes and technology.
            </p>
            <p className="text-gray-600 leading-relaxed">
              At IC Logistics, we enable our client's businesses by aligning the strategic and the operational perspectives. We understand that global supply chain management involves controlling a series of complex tasks performed by persons of different nationalities and cultures.
            </p>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
            className="md:col-span-7 relative h-[500px] md:h-[700px] w-full"
          >
            <Image 
              src="https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?q=80&w=2600&auto=format&fit=crop"
              alt="Global Operations"
              fill
              className="object-cover grayscale-[20%]"
              unoptimized
            />
            {/* Floating accent block */}
            <motion.div 
              initial={{ y: 50, opacity: 0 }}
              whileInView={{ y: -30, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="absolute -bottom-8 -left-8 bg-[#0A192F] p-8 text-white hidden md:block max-w-[280px] shadow-2xl"
            >
              <p className="font-black text-2xl uppercase tracking-widest leading-tight">
                Aligning <br/> Strategy &<br/> Operations
              </p>
              <div className="w-8 h-1 bg-blue-600 mt-6"></div>
            </motion.div>
          </motion.div>

        </div>
      </section>

      <Footer />
    </main>
  )
}
