"use client"

import * as React from "react"
import Image from "next/image"
import Link from "next/link"
import { motion } from "framer-motion"

const SERVICES = [
  {
    title: "AIR FREIGHT",
    slug: "air-freight",
    description: "Rapid, secure, and time-critical global air transport for your most urgent cargo needs.",
    image: "https://images.unsplash.com/photo-1436491865332-7a61a109cc05?q=80&w=2600&auto=format&fit=crop",
  },
  {
    title: "OCEAN FREIGHT",
    slug: "ocean-freight",
    description: "Cost-effective, high-volume marine shipping solutions connecting major global ports.",
    image: "https://images.unsplash.com/photo-1559297434-fae8a1916a79?q=80&w=2600&auto=format&fit=crop",
  },
  {
    title: "WAREHOUSING",
    slug: "warehousing-and-distribution",
    description: "Strategic storage and distribution hubs designed to optimize your supply chain flow.",
    image: "https://images.unsplash.com/photo-1587293852726-70cdb56c2866?q=80&w=2600&auto=format&fit=crop",
  },
  {
    title: "CUSTOMS CLEARANCE",
    slug: "customs-clearance",
    description: "Seamless border transitions with expert handling of international trade compliance.",
    image: "https://images.unsplash.com/photo-1586528116311-ad8ed7c83a04?q=80&w=2600&auto=format&fit=crop",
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
          <Link href={`/services/${service.slug}`} key={index} className="block w-full">
            <motion.div 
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
              
              <div className="absolute inset-0 bg-black/20 group-hover:bg-black/60 transition-colors duration-700"></div>

              {/* The Text Overlay */}
              <div className="absolute inset-0 p-8 md:p-12 flex items-center justify-between">
                
                <div className="flex flex-col justify-center max-w-3xl relative transform transition-transform duration-700 group-hover:-translate-y-6">
                  <h3 className="text-4xl md:text-[64px] leading-[0.85] font-black tracking-tighter text-white uppercase transition-transform duration-700">
                    {service.title}
                  </h3>
                  <div className="absolute top-full left-0 mt-6 w-full pr-8">
                    <p className="text-white/90 text-lg md:text-xl font-medium opacity-0 group-hover:opacity-100 transition-all duration-700 transform translate-y-4 group-hover:translate-y-0">
                      {service.description}
                    </p>
                  </div>
                </div>
                
                <div className="text-white transform transition-transform duration-500 group-hover:translate-x-4">
                  <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="square" strokeLinejoin="miter">
                    <path d="M5 12h14"></path>
                    <path d="m12 5 7 7-7 7"></path>
                  </svg>
                </div>
              </div>
            </motion.div>
          </Link>
        ))}
      </div>

      <div className="mt-16 flex justify-center">
        <Link 
          href="/services" 
          className="group flex items-center gap-4 bg-[#0A192F] text-white px-10 py-5 text-sm font-bold tracking-[0.2em] uppercase hover:bg-blue-600 transition-colors"
        >
          See All Services
          <svg className="w-5 h-5 transform transition-transform duration-300 group-hover:translate-x-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
          </svg>
        </Link>
      </div>

    </section>
  )
}
