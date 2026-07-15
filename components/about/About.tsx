"use client"

import * as React from "react"
import Image from "next/image"
import { motion } from "framer-motion"

export function About() {
  return (
    <section className="w-full bg-[#EAEAEA] pt-40 pb-20 px-8 md:px-16 overflow-hidden">
      
      <div className="flex flex-col lg:flex-row justify-between gap-12">
        {/* Left Side: Typography */}
        <div className="w-full lg:w-[40%] flex flex-col justify-start max-w-4xl">
          <p className="text-sm tracking-[0.3em] font-semibold uppercase mb-6">
            About ICL
          </p>
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
            className="text-6xl md:text-[80px] lg:text-[85px] leading-[0.9] font-black tracking-tighter uppercase"
          >
            Your<br />
            Trusted<br />
            Supply<br />
            Chain<br />
            Partner
          </motion.h2>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 0.3 }}
            className="max-w-sm mt-4"
          >
            <p className="text-lg font-medium leading-relaxed text-black/80">
              From international freight forwarding to customs clearance and domestic transportation, we provide complete logistics solutions designed to help businesses grow faster while reducing operational complexity.
            </p>
            <button className="mt-6 text-xs tracking-[0.2em] font-bold uppercase border-b-2 border-black pb-1 hover:opacity-50 transition-opacity">
              Discover Our Story
            </button>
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
