"use client"

import * as React from "react"
import { Navbar } from "@/components/navigation/Navbar"
import { Footer } from "@/components/footer/Footer"
import Image from "next/image"
import { motion } from "framer-motion"

const ALL_INDUSTRIES = [
  {
    title: "Automotive",
    description: "Comprehensive supply chain solutions tailored for OEMs, Tier 1 suppliers, and global aftermarket distribution. We optimize inbound manufacturing flows and outbound vehicle logistics to accelerate your time-to-market.",
    image: "https://images.unsplash.com/photo-1617788138017-80ad40651399?q=80&w=2600&auto=format&fit=crop"
  },
  {
    title: "Building Materials",
    description: "Heavy-duty logistics engineered for the construction sector. From raw materials to finished structural components, we ensure your site receives exactly what it needs, exactly when it needs it.",
    image: "https://images.unsplash.com/photo-1541888086925-0c1a01d60f41?q=80&w=2600&auto=format&fit=crop"
  },
  {
    title: "Chemicals",
    description: "Safe, compliant, and highly specialized transport for hazardous and non-hazardous chemical products. Our stringent safety protocols guarantee environmental compliance and secure transit.",
    image: "https://images.unsplash.com/photo-1532187863486-abf9dbad1b69?q=80&w=2600&auto=format&fit=crop"
  },
  {
    title: "Consumer Products",
    description: "High-velocity fulfillment and distribution networks designed to keep pace with dynamic consumer demand, seasonal spikes, and the rigorous demands of modern e-commerce.",
    image: "https://images.unsplash.com/photo-1601598851547-4302969d0614?q=80&w=2600&auto=format&fit=crop"
  },
  {
    title: "Electronics",
    description: "Secure, temperature-controlled, and anti-static logistics for highly sensitive tech components and finished devices, protecting your high-value inventory from origin to destination.",
    image: "https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=2600&auto=format&fit=crop"
  },
  {
    title: "Healthcare",
    description: "Precision cold-chain logistics and GDP-compliant transport ensuring the absolute integrity of critical medical supplies, pharmaceuticals, and life-saving equipment.",
    image: "https://images.unsplash.com/photo-1516549655169-df83a0774514?q=80&w=2600&auto=format&fit=crop"
  },
  {
    title: "Industrial",
    description: "Expert project cargo and heavy-lift logistics for massive machinery, manufacturing equipment, and complex industrial relocations across challenging global terrains.",
    image: "https://images.unsplash.com/photo-1565514020179-026b92b84bb6?q=80&w=2600&auto=format&fit=crop"
  },
  {
    title: "Oil & Gas",
    description: "Rugged, resilient logistics support for upstream, midstream, and downstream energy operations. We deliver critical components to some of the world's most remote locations.",
    image: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?q=80&w=2600&auto=format&fit=crop"
  },
  {
    title: "Retail",
    description: "Omnichannel retail logistics solutions that synchronize your supply chain, ensuring your store shelves are always stocked and your customers remain thoroughly satisfied.",
    image: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?q=80&w=2600&auto=format&fit=crop"
  },
  {
    title: "Telecommunications",
    description: "Rapid deployment logistics for 5G network infrastructure, server racks, and critical telecom equipment, minimizing downtime and accelerating global connectivity.",
    image: "https://images.unsplash.com/photo-1544197150-b99a580bb7a8?q=80&w=2600&auto=format&fit=crop"
  }
]

export default function IndustriesPage() {
  return (
    <main className="bg-[#EAEAEA] min-h-screen">
      <Navbar />
      
      {/* Hero Section */}
      <section className="relative w-full h-[60vh] flex items-center justify-center overflow-hidden bg-[#020C1B]">
        <Image
          src="https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?q=80&w=2600&auto=format&fit=crop"
          alt="Industries We Serve"
          fill
          className="object-cover opacity-40 grayscale-[50%]"
          unoptimized
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#020C1B]/80 via-transparent to-[#020C1B]/80"></div>
        <div className="relative z-10 text-center px-6 max-w-4xl mx-auto mt-20">
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="text-5xl md:text-7xl font-black tracking-tighter text-white uppercase mb-6"
          >
            Industries We Serve
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
            className="text-lg md:text-xl text-gray-300 font-medium max-w-2xl mx-auto leading-relaxed"
          >
            Specialized logistics engineered for the unique demands of global sectors. From healthcare to heavy industry, we deliver absolute reliability.
          </motion.p>
        </div>
      </section>

      {/* Industries Grid */}
      <section className="py-24 px-8 md:px-16 max-w-[1600px] mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {ALL_INDUSTRIES.map((industry, index) => (
            <motion.div
              key={industry.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.7, delay: (index % 3) * 0.15, ease: "easeOut" }}
              className="group relative block w-full h-[280px] overflow-hidden rounded-sm bg-[#020C1B] cursor-pointer"
            >
              <Image
                src={industry.image}
                alt={industry.title}
                fill
                className="object-cover transition-transform duration-1000 group-hover:scale-110 opacity-70 group-hover:opacity-40 grayscale-[20%]"
                unoptimized
              />
              
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent transition-opacity duration-500 group-hover:opacity-80"></div>
              
              <div className="absolute inset-0 flex flex-col justify-end p-6 md:p-8">
                <div className="transform transition-transform duration-500 group-hover:-translate-y-2">
                  <h3 className="text-2xl md:text-3xl font-black tracking-tighter text-white uppercase mb-3">
                    {industry.title}
                  </h3>
                  
                  <div className="overflow-hidden">
                    <p className="text-gray-200 text-sm md:text-base font-medium leading-relaxed opacity-0 translate-y-8 transition-all duration-500 group-hover:opacity-100 group-hover:translate-y-0 h-0 group-hover:h-auto">
                      {industry.description}
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      <Footer />
    </main>
  )
}
