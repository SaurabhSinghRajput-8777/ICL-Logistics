"use client"

import * as React from "react"
import Image from "next/image"
import { motion } from "framer-motion"

const SERVICES = [
  {
    title: "AIR FREIGHT",
    image: "https://images.unsplash.com/photo-1436491865332-7a61a109cc05?q=80&w=2600&auto=format&fit=crop",
  },
  {
    title: "OCEAN FREIGHT",
    image: "https://images.unsplash.com/photo-1559297434-fae8a1916a79?q=80&w=2600&auto=format&fit=crop",
  },
  {
    title: "WAREHOUSING",
    image: "https://images.unsplash.com/photo-1587293852726-70cdb56c2866?q=80&w=2600&auto=format&fit=crop",
  }
]

export function Services() {
  return (
    <section className="w-full bg-[#EAEAEA] py-16 px-8 md:px-16 overflow-hidden">
      
      <p className="text-sm tracking-[0.3em] font-semibold uppercase mb-12">
        Core Services
      </p>

      <div className="flex flex-col gap-6">
        {SERVICES.map((service, index) => (
          <motion.div 
            key={index}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
            className="group relative w-full h-[30vh] md:h-[40vh] cursor-pointer overflow-hidden"
          >
            {/* The Huge Image */}
            <Image
              src={service.image}
              alt={service.title}
              fill
              className="object-cover object-center transition-transform duration-[2s] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105 grayscale-[30%]"
              unoptimized
            />
            
            <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors duration-700"></div>

            {/* The Text Overlay */}
            <div className="absolute inset-0 flex items-center justify-between p-8 md:p-12">
              <h3 className="text-4xl md:text-[64px] leading-[0.85] font-black tracking-tighter text-white uppercase">
                {service.title}
              </h3>
              
              <div className="text-white transform transition-transform duration-500 group-hover:translate-x-4">
                <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="square" strokeLinejoin="miter">
                  <path d="M5 12h14"></path>
                  <path d="m12 5 7 7-7 7"></path>
                </svg>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

    </section>
  )
}
