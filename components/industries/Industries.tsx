"use client"

import * as React from "react"
import Image from "next/image"
import { motion, AnimatePresence } from "framer-motion"

const INDUSTRIES = [
  { name: "HEALTHCARE", image: "https://images.unsplash.com/photo-1516549655169-df83a0774514?q=80&w=2600&auto=format&fit=crop" },
  { name: "AUTOMOTIVE", image: "https://images.unsplash.com/photo-1580273916550-e323be2ae537?q=80&w=2600&auto=format&fit=crop" },
  { name: "RETAIL", image: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?q=80&w=2600&auto=format&fit=crop" },
  { name: "MANUFACTURING", image: "https://images.unsplash.com/photo-1565514020179-026b92b84bb6?q=80&w=2600&auto=format&fit=crop" },
]

export function Industries() {
  const [hoveredIndex, setHoveredIndex] = React.useState<number | null>(null)

  return (
    <section className="relative w-full bg-[#EAEAEA] py-32 px-8 md:px-16 overflow-hidden">
      
      <p className="text-sm tracking-[0.3em] font-semibold uppercase mb-16 relative z-20">
        Industries
      </p>

      {/* Hover Image Background (Desktop Only) */}
      <div className="hidden md:block">
        <AnimatePresence>
          {hoveredIndex !== null && (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.5 }}
              className="absolute inset-0 z-0 pointer-events-none"
            >
              <Image
                src={INDUSTRIES[hoveredIndex].image}
                alt={INDUSTRIES[hoveredIndex].name}
                fill
                className="object-cover grayscale-[20%]"
                unoptimized
              />
              <div className="absolute inset-0 bg-black/40"></div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* List of Industries */}
      <div className="flex flex-col relative z-20 md:mix-blend-difference text-white gap-4 md:gap-0">
        {INDUSTRIES.map((industry, index) => (
          <motion.div 
            key={index}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.8, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
            onMouseEnter={() => setHoveredIndex(index)}
            onMouseLeave={() => setHoveredIndex(null)}
            className="relative border-none md:border-b md:border-white/20 py-16 md:py-6 cursor-pointer group overflow-hidden md:overflow-visible flex items-center justify-center md:justify-start"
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
              <div className="absolute inset-0 bg-black/50"></div>
            </div>

            <h3 className="relative z-10 text-4xl md:text-[85px] leading-[0.85] font-black tracking-tighter uppercase transform transition-transform duration-500 md:group-hover:translate-x-8 text-center md:text-left w-full px-4 md:px-0">
              {industry.name}
            </h3>
          </motion.div>
        ))}
      </div>

    </section>
  )
}
