"use client"

import * as React from "react"
import { Navbar } from "@/components/navigation/Navbar"
import { Footer } from "@/components/footer/Footer"
import Image from "next/image"
import Link from "next/link"
import { motion, useInView } from "framer-motion"

const ALL_SERVICES = [
  {
    title: "Air Freight",
    slug: "air-freight",
    description: "Fast, reliable, and secure air freight solutions across the globe.",
    image: "/Assets/Services/Air Freight.jpg"
  },
  {
    title: "Ocean Freight",
    slug: "ocean-freight",
    description: "Cost-effective ocean freight forwarding for large volume cargo.",
    image: "/Assets/Services/Ocean Freight.jpg"
  },
  {
    title: "Warehousing & Distribution",
    slug: "warehousing-and-distribution",
    description: "Strategic storage and distribution hubs designed to optimize your supply chain.",
    image: "/Assets/Services/Warehousing.png"
  },
  {
    title: "Customs Clearance",
    slug: "customs-clearance",
    description: "Expert customs clearance ensuring compliant and smooth border crossings.",
    image: "/Assets/Services/Custom Clearance.jpg"
  },
  {
    title: "Road and Rail Freight",
    slug: "road-and-rail-freight",
    description: "Seamless inland transportation for complete end-to-end delivery.",
    image: "/Assets/Services/Road and Rail.jpg"
  },
  {
    title: "Buyers Consolidation",
    slug: "buyers-consolidation",
    description: "Optimized cargo consolidation to reduce costs and improve transit times.",
    image: "/Assets/Services/Buyers Consolidation.jpg"
  },
  {
    title: "Intermodal & Multimodal Transport",
    slug: "intermodal-multimodal-transport",
    description: "Integrated transport solutions maximizing efficiency and flexibility.",
    image: "/Assets/Services/Intermodal and multimodal transports.jpg"
  },
  {
    title: "Trade Fairs & Events",
    slug: "trade-fairs-events",
    description: "Specialized logistics for exhibitions, trade fairs, and global events.",
    image: "/Assets/Services/trade fares.jpg"
  },
  {
    title: "Transportation Management",
    slug: "transportation-management",
    description: "Strategic management of your entire transportation network.",
    image: "/Assets/Services/transportation management.jpg"
  },
  {
    title: "Lead Logistics Provider (LLP)",
    slug: "lead-logistics-provider",
    description: "Comprehensive 4PL solutions managing your entire supply chain.",
    image: "/Assets/Services/lead logistics provider.jpg"
  },
  {
    title: "Aid & Relief Services",
    slug: "aid-relief-services",
    description: "Time-critical logistics support for humanitarian aid and relief operations.",
    image: "/Assets/Services/aid and relief.jpg"
  },
  {
    title: "Cross Country Trade",
    slug: "cross-country-trade",
    description: "Facilitating complex international trade between multiple countries.",
    image: "/Assets/Services/Cross country trade.jpg"
  }
]

function ServiceCard({ service, index }: { service: any, index: number }) {
  const ref = React.useRef(null)
  const isInView = useInView(ref, { margin: "-49% 0px -49% 0px" })

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.6, delay: (index % 3) * 0.1, ease: "easeOut" }}
    >
      <Link 
        ref={ref}
        href={`/services/${service.slug}`} 
        className="group relative block w-full h-[280px] overflow-hidden rounded-sm bg-[#020C1B]"
      >
        <Image
          src={service.image}
          alt={service.title}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className={`object-cover transition-all duration-1000 md:scale-100 md:opacity-60 md:group-hover:scale-110 md:group-hover:opacity-30 ${isInView ? "scale-110 opacity-30" : "scale-100 opacity-60"}`}
        />
        
        <div className="absolute inset-0 flex flex-col justify-end p-8">
          <h3 className={`text-2xl font-black tracking-tight text-white uppercase mb-4 transform transition-all duration-500 md:translate-y-0 md:group-hover:-translate-y-4 ${isInView ? "-translate-y-4" : "translate-y-0"}`}>
            {service.title}
          </h3>
          
          <div className="overflow-hidden">
            <p className={`text-gray-300 text-sm font-medium leading-relaxed transition-all duration-500 md:opacity-0 md:translate-y-8 md:max-h-0 md:group-hover:opacity-100 md:group-hover:translate-y-0 md:group-hover:max-h-40 ${isInView ? "opacity-100 translate-y-0 max-h-40" : "opacity-0 translate-y-8 max-h-0"}`}>
              {service.description}
            </p>
          </div>
          
          <div className={`absolute top-6 right-6 md:top-8 md:right-8 text-white transform transition-all duration-500 md:opacity-0 md:translate-x-4 md:group-hover:opacity-100 md:group-hover:translate-x-0 ${isInView ? "opacity-100 translate-x-0" : "opacity-0 translate-x-4"}`}>
            <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </div>
        </div>
      </Link>
    </motion.div>
  )
}

export default function ServicesPage() {
  return (
    <main className="bg-[#EAEAEA] min-h-screen">
      <Navbar />
      
      {/* Hero Section */}
      <section className="relative w-full h-[60vh] flex items-center justify-center overflow-hidden bg-[#020C1B]">
        <Image
          src="/Assets/Services/banner.jpg"
          alt="Our Services"
          fill
          className="object-cover opacity-40"
          priority
        />
        <div className="relative z-10 text-center px-6 max-w-4xl mx-auto pt-14 md:pt-24">
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="text-[12vw] md:text-7xl font-black tracking-tighter text-white uppercase mb-2 md:mb-6 leading-[0.9]"
          >
            Our Services
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
            className="text-lg md:text-xl text-gray-300 font-medium max-w-2xl mx-auto leading-relaxed"
          >
            From international freight forwarding to complete supply chain management, we provide end-to-end logistics solutions tailored to your business needs.
          </motion.p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-16 md:py-24 px-8 md:px-16 max-w-[1600px] mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {ALL_SERVICES.map((service, index) => (
            <ServiceCard key={service.slug} service={service} index={index} />
          ))}
        </div>
      </section>

      <Footer />
    </main>
  )
}
