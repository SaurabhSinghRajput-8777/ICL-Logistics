"use client"

import * as React from "react"
import Image from "next/image"
import Link from "next/link"
import { motion } from "framer-motion"

export function Hero() {
  return (
    <section className="relative w-full h-[95vh] min-h-[700px] md:h-screen md:min-h-[800px] flex items-center justify-center overflow-hidden bg-[#EAEAEA]">

      {/* Complete Hero Section Background Image */}
      <motion.div
        initial={{ scale: 1.05, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
        className="absolute inset-0 w-full h-full z-0 pointer-events-none"
      >
        {/* Desktop Image */}
        <Image
          src="/hero_backgrounds/bg-1.png"
          alt="Hero Background Desktop"
          fill
          sizes="(max-width: 768px) 0vw, 100vw"
          className="hidden md:block object-cover object-center"
          priority
        />
        {/* Mobile Image */}
        <Image
          src="/hero_backgrounds/bg-2.png"
          alt="Hero Background Mobile"
          fill
          sizes="(max-width: 768px) 100vw, 0vw"
          className="block md:hidden object-cover object-top"
          priority
        />
        {/* Dark overlay to ensure text readability */}
        <div className="absolute inset-0 bg-black/40" />
      </motion.div>



      {/* Foreground Typography */}
      <div className="relative z-20 w-full h-full flex flex-col justify-end px-8 md:px-16 pb-12 md:pb-24 pointer-events-none">
        <div className="pointer-events-auto text-white max-w-4xl">
          
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
          >
            <h2 className="text-[13vw] md:text-[100px] leading-[0.85] font-black tracking-tighter uppercase">
              Moving <br />
              Businesses <br />
              Forward.
            </h2>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="mt-4 md:mt-8 max-w-lg"
          >
            <p className="text-xl md:text-2xl font-medium leading-relaxed opacity-80">
              A modern logistics partner delivering freight across the globe.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 1 }}
            className="flex flex-wrap items-center gap-10 mt-6 md:mt-8 text-xs md:text-sm tracking-[0.2em] uppercase font-bold"
          >
            <Link href="/contact" className="pb-2 border-b-2 border-white hover:opacity-70 transition-opacity inline-block">
              Get Quote
            </Link>
            <Link href="/services" className="pb-2 border-b-2 border-transparent hover:border-white transition-all text-white/70 hover:text-white inline-block">
              Explore Services
            </Link>
          </motion.div>

        </div>
      </div>

    </section>
  )
}
