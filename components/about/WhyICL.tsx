"use client"

import * as React from "react"
import { motion } from "framer-motion"

const REASONS = [
  {
    title: "RELIABLE.",
    desc: "BECAUSE DELAYS COST BUSINESSES MILLIONS.",
  },
  {
    title: "FAST.",
    desc: "EVERY SHIPMENT TRACKED END-TO-END.",
  },
  {
    title: "TRANSPARENT.",
    desc: "NO HIDDEN COSTS. EVER.",
  },
]

export function WhyICL() {
  return (
    <section className="w-full bg-gradient-to-br from-[#0A192F] to-[#020C1B] text-[#EAEAEA] py-16 md:py-20 px-8 md:px-16 overflow-hidden">
      
      <p className="text-sm tracking-[0.3em] font-semibold uppercase mb-12 md:mb-20 opacity-50">
        The ICL Standard
      </p>

      <div className="flex flex-col">
        {REASONS.map((reason, index) => (
          <motion.div 
            key={index}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
            className="border-t border-white/10 pt-10 pb-10 last:pb-0 flex flex-col md:flex-row md:items-baseline gap-6 md:gap-16"
          >
            <h3 className="text-4xl md:text-[72px] leading-[0.85] font-black tracking-tighter uppercase w-full md:w-1/2">
              {reason.title}
            </h3>
            
            <p className="text-xl md:text-3xl font-medium tracking-tight uppercase w-full md:w-1/2 opacity-70">
              {reason.desc}
            </p>
          </motion.div>
        ))}
      </div>

    </section>
  )
}
