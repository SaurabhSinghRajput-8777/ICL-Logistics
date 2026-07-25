"use client"

import * as React from "react"
import { Navbar } from "@/components/navigation/Navbar"
import { Footer } from "@/components/footer/Footer"
import Image from "next/image"
import Link from "next/link"
import { motion } from "framer-motion"

const ALL_SERVICES = [
  {
    title: "Air Freight",
    slug: "air-freight",
    description: "Fast, reliable, and secure air freight solutions across the globe.",
    image: "https://images.unsplash.com/photo-1436491865332-7a61a109cc05?q=80&w=2600&auto=format&fit=crop"
  },
  {
    title: "Ocean Freight",
    slug: "ocean-freight",
    description: "Cost-effective ocean freight forwarding for large volume cargo.",
    image: "https://images.unsplash.com/photo-1559297434-fae8a1916a79?q=80&w=2600&auto=format&fit=crop"
  },
  {
    title: "Warehousing & Distribution",
    slug: "warehousing-and-distribution",
    description: "Strategic storage and distribution hubs designed to optimize your supply chain.",
    image: "https://images.unsplash.com/photo-1587293852726-70cdb56c2866?q=80&w=2600&auto=format&fit=crop"
  },
  {
    title: "Customs Clearance",
    slug: "customs-clearance",
    description: "Expert customs clearance ensuring compliant and smooth border crossings.",
    image: "https://images.unsplash.com/photo-1586528116311-ad8ed7c83a04?q=80&w=2600&auto=format&fit=crop"
  },
  {
    title: "Road and Rail Freight",
    slug: "road-and-rail-freight",
    description: "Seamless inland transportation for complete end-to-end delivery.",
    image: "https://images.unsplash.com/photo-1519003722824-194d4455a60c?q=80&w=2600&auto=format&fit=crop"
  },
  {
    title: "Buyers Consolidation",
    slug: "buyers-consolidation",
    description: "Optimized cargo consolidation to reduce costs and improve transit times.",
    image: "https://images.unsplash.com/photo-1586528116311-ad8ed7c83a04?q=80&w=2600&auto=format&fit=crop"
  },
  {
    title: "Intermodal & Multimodal Transport",
    slug: "intermodal-multimodal-transport",
    description: "Integrated transport solutions maximizing efficiency and flexibility.",
    image: "https://images.unsplash.com/photo-1494412574643-ff11b0a5c1c3?q=80&w=2600&auto=format&fit=crop"
  },
  {
    title: "Trade Fairs & Events",
    slug: "trade-fairs-events",
    description: "Specialized logistics for exhibitions, trade fairs, and global events.",
    image: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?q=80&w=2600&auto=format&fit=crop"
  },
  {
    title: "Transportation Management",
    slug: "transportation-management",
    description: "Strategic management of your entire transportation network.",
    image: "https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?q=80&w=2600&auto=format&fit=crop"
  },
  {
    title: "Lead Logistics Provider (LLP)",
    slug: "lead-logistics-provider",
    description: "Comprehensive 4PL solutions managing your entire supply chain.",
    image: "https://images.unsplash.com/photo-1566843972142-a7fcb70de55a?q=80&w=2600&auto=format&fit=crop"
  },
  {
    title: "Aid & Relief Services",
    slug: "aid-relief-services",
    description: "Time-critical logistics support for humanitarian aid and relief operations.",
    image: "https://images.unsplash.com/photo-1469571486292-0ba58a3f068b?q=80&w=2600&auto=format&fit=crop"
  },

  {
    title: "Cross Country Trade",
    slug: "cross-country-trade",
    description: "Facilitating complex international trade between multiple countries.",
    image: "https://images.unsplash.com/photo-1578575437130-527eed3abbec?q=80&w=2600&auto=format&fit=crop"
  }
]

export default function ServicesPage() {
  return (
    <main className="bg-[#EAEAEA] min-h-screen">
      <Navbar />
      
      {/* Hero Section */}
      <section className="relative w-full h-[60vh] flex items-center justify-center overflow-hidden bg-[#020C1B]">
        <Image
          src="https://images.unsplash.com/photo-1586528116311-ad8ed7c83a04?q=80&w=2600&auto=format&fit=crop"
          alt="Our Services"
          fill
          className="object-cover opacity-40"
          unoptimized
        />
        <div className="relative z-10 text-center px-6 max-w-4xl mx-auto mt-20">
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="text-5xl md:text-7xl font-black tracking-tighter text-white uppercase mb-6"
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
      <section className="py-24 px-8 md:px-16 max-w-[1600px] mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {ALL_SERVICES.map((service, index) => (
            <motion.div
              key={service.slug}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: (index % 3) * 0.1, ease: "easeOut" }}
            >
              <Link href={`/services/${service.slug}`} className="group relative block w-full h-[280px] overflow-hidden rounded-sm bg-[#020C1B]">
                <Image
                  src={service.image}
                  alt={service.title}
                  fill
                  className="object-cover transition-transform duration-1000 group-hover:scale-110 opacity-60 group-hover:opacity-30"
                  unoptimized
                />
                
                <div className="absolute inset-0 flex flex-col justify-end p-8">
                  <h3 className="text-2xl font-black tracking-tight text-white uppercase mb-4 transform transition-transform duration-500 group-hover:-translate-y-4">
                    {service.title}
                  </h3>
                  
                  <div className="overflow-hidden">
                    <p className="text-gray-300 text-sm font-medium leading-relaxed opacity-0 translate-y-8 transition-all duration-500 group-hover:opacity-100 group-hover:translate-y-0 h-0 group-hover:h-auto">
                      {service.description}
                    </p>
                  </div>
                  
                  <div className="absolute bottom-8 right-8 text-white opacity-0 transform translate-x-4 transition-all duration-500 group-hover:opacity-100 group-hover:translate-x-0">
                    <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                    </svg>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </section>

      <Footer />
    </main>
  )
}
