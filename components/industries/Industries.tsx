"use client"

import * as React from "react"
import Image from "next/image"
import Link from "next/link"
import { motion, AnimatePresence, useInView } from "framer-motion"

const INDUSTRIES = [
  { name: "HEALTHCARE", image: "/Assets/Home Page/Healthcare.jpg" },
  { name: "AUTOMOTIVE & MOBILITY", image: "/Assets/Home Page/Automotive.jpg" },
  { name: "RETAIL", image: "/Assets/Home Page/Retail.jpg" },
  { name: "ELECTRONICS", image: "/Assets/Home Page/electronics.jpg" },
]

function IndustryRow({ industry, index, activeIndex, setActiveIndex }: { industry: any, index: number, activeIndex: number, setActiveIndex: (i: number) => void }) {
  const ref = React.useRef(null)
  // Create a 10% detection band in the exact center of the screen
  const isInView = useInView(ref, { margin: "-45% 0px -45% 0px" })

  React.useEffect(() => {
    // Only apply the scroll-jacking highlight on mobile screens
    if (isInView && window.innerWidth < 768) {
      setActiveIndex(index)
    }
  }, [isInView, index, setActiveIndex])

  return (
    <motion.div 
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.8, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
      onMouseEnter={() => setActiveIndex(index)}
      className="relative border-none md:border-b md:border-white/20 py-12 md:py-6 cursor-pointer group overflow-hidden md:overflow-visible flex items-center justify-center md:justify-start"
    >
      {/* Mobile Image Background */}
      <div className="absolute inset-0 z-0 block md:hidden">
        <Image
          src={industry.image}
          alt={industry.name}
          fill
          className="object-cover grayscale-[30%]"
          unoptimized
        />
        <div className="absolute inset-0 bg-[#020C1B]/70"></div>
      </div>

      <h3 className={`relative z-10 text-4xl md:text-[85px] leading-[0.85] font-black tracking-tighter uppercase transform transition-all duration-700 text-center md:text-left w-full px-4 md:px-0 ${
        activeIndex === index ? 'md:translate-x-8 opacity-100' : 'opacity-40 hover:opacity-70'
      }`}>
        {industry.name}
      </h3>
    </motion.div>
  )
}

export function Industries() {
  const [activeIndex, setActiveIndex] = React.useState<number>(0)
  const [isHovered, setIsHovered] = React.useState<boolean>(false)

  React.useEffect(() => {
    if (isHovered) return

    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % INDUSTRIES.length)
    }, 4000)

    return () => clearInterval(interval)
  }, [isHovered])

  return (
    <section 
      className="relative w-full bg-[#020C1B] py-16 md:py-32 px-8 md:px-16 overflow-hidden"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onTouchStart={() => setIsHovered(true)}
    >
      
      <p className="text-sm tracking-[0.3em] font-semibold uppercase mb-16 relative z-20 text-white">
        Industries
      </p>

      {/* Hover Image Background (Desktop Only) */}
      <div className="hidden md:block">
        <AnimatePresence>
          <motion.div 
            key={activeIndex}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1, ease: "easeInOut" }}
            className="absolute inset-0 z-0 pointer-events-none"
          >
            <Image
              src={INDUSTRIES[activeIndex].image}
              alt={INDUSTRIES[activeIndex].name}
              fill
              className="object-cover grayscale-[20%]"
              unoptimized
            />
            <div className="absolute inset-0 bg-[#020C1B]/70"></div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* List of Industries */}
      <div className="flex flex-col relative z-20 text-white gap-4 md:gap-0">
        {INDUSTRIES.map((industry, index) => (
          <IndustryRow 
            key={index} 
            industry={industry} 
            index={index} 
            activeIndex={activeIndex} 
            setActiveIndex={setActiveIndex} 
          />
        ))}
      </div>

      {/* View All Button */}
      <div className="relative z-20 mt-16 md:mt-24 flex justify-center md:justify-start">
        <Link 
          href="/industries"
          className="group flex items-center gap-4 text-white hover:text-gray-300 transition-colors"
        >
          <span className="text-sm tracking-[0.3em] font-bold uppercase underline underline-offset-8 decoration-white/50 group-hover:decoration-white transition-colors">Explore All Industries</span>
          <svg className="w-6 h-6 transform transition-transform duration-500 group-hover:translate-x-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
          </svg>
        </Link>
      </div>

    </section>
  )
}
