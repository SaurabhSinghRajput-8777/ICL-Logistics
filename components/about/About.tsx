"use client"

import * as React from "react"
import Image from "next/image"
import Link from "next/link"
import { motion } from "framer-motion"

export function About() {
  return (
    <section className="w-full bg-[#EAEAEA] pt-40 pb-20 px-8 md:px-16 overflow-hidden">
      
      <div className="flex flex-col lg:flex-row justify-between gap-12">
        {/* Left Side: Typography */}
        <div className="w-full lg:w-[40%] flex flex-col justify-start max-w-4xl">

          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
            className="text-6xl md:text-[80px] lg:text-[85px] leading-[0.9] font-black tracking-tighter uppercase mb-8 text-[#0A192F]"
          >
            Welcome<br/>
            To ICL
          </motion.h2>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 0.3 }}
            className="max-w-xl space-y-6"
          >
            <p className="text-xl md:text-2xl font-extrabold leading-snug text-black tracking-tight">
              Established in Gurgaon, IC Logistics is India's foremost global logistics and supply chain partner.
            </p>
            <p className="text-lg font-medium leading-relaxed text-black/70">
              We deliver excellence across industries through an integration of empowered people, processes, and technology. At IC Logistics, we enable our client's businesses by aligning the strategic and the operational perspectives.
            </p>
            <p className="text-lg font-medium leading-relaxed text-black/70">
              We understand that global supply chain management involves planning, implementing and controlling a series of complex tasks performed by persons of different nationalities and cultures and with varying language capabilities.
            </p>
            <Link 
              href="/about" 
              className="group inline-flex items-center gap-2 mt-6 text-xs tracking-[0.2em] font-bold uppercase hover:opacity-70 transition-opacity"
            >
              <span className="border-b-2 border-black pb-1">Discover Our Story</span>
              <svg 
                className="w-4 h-4 transform transition-transform duration-300 group-hover:translate-x-1" 
                fill="none" 
                viewBox="0 0 24 24" 
                stroke="currentColor"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </Link>
          </motion.div>
        </div>

        {/* Right Side: Image matching content height */}
        <div className="w-full lg:w-[60%] flex items-stretch mt-16 lg:mt-0">
          <motion.div
            initial={{ scale: 1.05, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
            className="relative w-full h-[60vh] lg:h-full min-h-[500px]"
          >
            <Image
              src="https://images.unsplash.com/photo-1578575437130-527eed3abbec?q=80&w=2600&auto=format&fit=crop"
              alt="Logistics Warehouse"
              fill
              className="object-cover object-center grayscale-[30%]"
              unoptimized
            />
          </motion.div>
        </div>
      </div>

    </section>
  )
}
