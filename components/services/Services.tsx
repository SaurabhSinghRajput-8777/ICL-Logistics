"use client"

import * as React from "react"
import Image from "next/image"
import Link from "next/link"
import { motion, useInView } from "framer-motion"

const SERVICES = [
  {
    title: "AIR FREIGHT",
    slug: "air-freight",
    description: "Rapid, secure, and time-critical global air transport for your most urgent cargo needs.",
    image: "/Assets/Home Page/Air Freight.jpg",
  },
  {
    title: "OCEAN FREIGHT",
    slug: "ocean-freight",
    description: "Cost-effective, high-volume marine shipping solutions connecting major global ports.",
    image: "/Assets/Home Page/Ocean Freight.jpg",
  },
  {
    title: "WAREHOUSING",
    slug: "warehousing-and-distribution",
    description: "Strategic storage and distribution hubs designed to optimize your supply chain flow.",
    image: "/Assets/Home Page/Warehousing.jpg",
  },
  {
    title: "CUSTOMS CLEARANCE",
    slug: "customs-clearance",
    description: "Seamless border transitions with expert handling of international trade compliance.",
    image: "/Assets/Home Page/Custom Clearance.jpg",
  }
]

function CoreServiceCard({ service }: { service: any }) {
  const ref = React.useRef(null)
  const isInView = useInView(ref, { margin: "-49% 0px -49% 0px" })

  return (
    <Link ref={ref} href={`/services/${service.slug}`} className="block w-full">
      <motion.div 
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
        className="group relative w-full h-[30vh] md:h-[40vh] cursor-pointer overflow-hidden"
      >
        <Image
          src={service.image}
          alt={service.title}
          fill
          className={`object-cover object-center transition-transform duration-[2s] ease-[cubic-bezier(0.16,1,0.3,1)] md:scale-100 md:group-hover:scale-105 grayscale-[30%] ${isInView ? "scale-105" : "scale-100"}`}
          unoptimized
        />
        
        <div className={`absolute inset-0 transition-colors duration-700 md:bg-black/20 md:group-hover:bg-black/60 ${isInView ? "bg-black/60" : "bg-black/20"}`}></div>

        <div className="absolute inset-0 p-6 md:p-12 flex flex-col justify-end md:justify-center">
          
          <div className="absolute top-6 right-6 md:top-1/2 md:-translate-y-1/2 md:right-12 text-white transform transition-transform duration-500 md:group-hover:translate-x-4">
            <svg className="w-6 h-6 md:w-8 md:h-8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="square" strokeLinejoin="miter">
              <path d="M5 12h14"></path>
              <path d="m12 5 7 7-7 7"></path>
            </svg>
          </div>

          <div className="flex flex-col relative transform transition-transform duration-700 md:translate-y-0 md:group-hover:-translate-y-6 max-w-[90%] md:max-w-3xl">
            <h3 className="text-2xl md:text-[64px] leading-tight md:leading-[0.85] font-black tracking-tighter text-white uppercase transition-transform duration-700 mb-0">
              {service.title}
            </h3>
            
            <div className={`relative md:absolute md:top-full left-0 md:mt-6 w-full md:pr-8 overflow-hidden transition-all duration-700 md:opacity-0 md:translate-y-4 md:max-h-none md:group-hover:opacity-100 md:group-hover:translate-y-0 ${isInView ? "opacity-100 max-h-[200px] translate-y-0 pt-2 md:pt-0" : "opacity-0 max-h-0 translate-y-4 pt-0"}`}>
              <p className="text-white/90 text-sm md:text-xl font-medium line-clamp-3 md:line-clamp-none">
                {service.description}
              </p>
            </div>
          </div>

        </div>
      </motion.div>
    </Link>
  )
}

export function Services() {
  return (
    <section className="w-full bg-[#EAEAEA] py-16 px-8 md:px-16 overflow-hidden">
      
      <p className="text-sm tracking-[0.3em] font-semibold uppercase mb-12">
        Core Services
      </p>

      <div className="flex flex-col gap-6">
        {SERVICES.map((service, index) => (
          <CoreServiceCard key={index} service={service} />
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
