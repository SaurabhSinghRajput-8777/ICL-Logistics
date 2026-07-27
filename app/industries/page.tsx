"use client"

import * as React from "react"
import { Navbar } from "@/components/navigation/Navbar"
import { Footer } from "@/components/footer/Footer"
import Image from "next/image"
import { motion, useInView } from "framer-motion"

const ALL_INDUSTRIES = [
  {
    title: "Automotive",
    description: "Comprehensive supply chain solutions tailored for OEMs, Tier 1 suppliers, and global aftermarket distribution. We optimize inbound manufacturing flows and outbound vehicle logistics to accelerate your time-to-market.",
    image: "/Assets/Industries/Automotive.jpg"
  },
  {
    title: "Building Materials",
    description: "Heavy-duty logistics engineered for the construction sector. From raw materials to finished structural components, we ensure your site receives exactly what it needs, exactly when it needs it.",
    image: "/Assets/Industries/Building material.jpg"
  },
  {
    title: "Chemicals",
    description: "Safe, compliant, and highly specialized transport for hazardous and non-hazardous chemical products. Our stringent safety protocols guarantee environmental compliance and secure transit.",
    image: "/Assets/Industries/Chemical.jpg"
  },
  {
    title: "Consumer Products",
    description: "High-velocity fulfillment and distribution networks designed to keep pace with dynamic consumer demand, seasonal spikes, and the rigorous demands of modern e-commerce.",
    image: "/Assets/Industries/Consumer Products.jpg"
  },
  {
    title: "Electronics",
    description: "Secure, temperature-controlled, and anti-static logistics for highly sensitive tech components and finished devices, protecting your high-value inventory from origin to destination.",
    image: "/Assets/Industries/Electronics.jpg"
  },
  {
    title: "Healthcare",
    description: "Precision cold-chain logistics and GDP-compliant transport ensuring the absolute integrity of critical medical supplies, pharmaceuticals, and life-saving equipment.",
    image: "/Assets/Industries/Healthcare.jpg"
  },
  {
    title: "Industrial",
    description: "Expert project cargo and heavy-lift logistics for massive machinery, manufacturing equipment, and complex industrial relocations across challenging global terrains.",
    image: "/Assets/Industries/Industrial.jpg"
  },
  {
    title: "Oil & Gas",
    description: "Rugged, resilient logistics support for upstream, midstream, and downstream energy operations. We deliver critical components to some of the world's most remote locations.",
    image: "/Assets/Industries/Oil and Gas.jpg"
  },
  {
    title: "Retail",
    description: "Omnichannel retail logistics solutions that synchronize your supply chain, ensuring your store shelves are always stocked and your customers remain thoroughly satisfied.",
    image: "/Assets/Industries/Retail.jpg"
  },
  {
    title: "Telecommunications",
    description: "Rapid deployment logistics for 5G network infrastructure, server racks, and critical telecom equipment, minimizing downtime and accelerating global connectivity.",
    image: "/Assets/Industries/Telecommunication.jpg"
  }
]

function IndustryCard({ industry, index }: { industry: any, index: number }) {
  const ref = React.useRef(null)
  const isInView = useInView(ref, { margin: "-49% 0px -49% 0px" })

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.7, delay: (index % 3) * 0.15, ease: "easeOut" }}
      className="group relative block w-full h-[280px] overflow-hidden rounded-sm bg-[#020C1B] cursor-pointer focus:outline-none"
      tabIndex={0}
    >
      <Image
        src={industry.image}
        alt={industry.title}
        fill
        className={`object-cover transition-all duration-1000 md:scale-100 md:opacity-70 md:group-hover:scale-110 md:group-hover:opacity-40 grayscale-[20%] ${isInView ? "scale-110 opacity-40" : "scale-100 opacity-70"}`}
      />
      
      <div className={`absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent transition-opacity duration-500 md:opacity-100 md:group-hover:opacity-80 ${isInView ? "opacity-80" : "opacity-100"}`}></div>
      
      <div className="absolute inset-0 flex flex-col justify-end p-6 md:p-8">
        <div className={`transform transition-all duration-500 md:translate-y-0 md:group-hover:-translate-y-2 md:group-focus:-translate-y-2 md:group-active:-translate-y-2 ${isInView ? "-translate-y-2" : "translate-y-0"}`}>
          <h3 className="text-2xl md:text-3xl font-black tracking-tighter text-white uppercase mb-3">
            {industry.title}
          </h3>
          
          <div className="overflow-hidden">
            <p className={`text-gray-200 text-sm md:text-base font-medium leading-relaxed transition-all duration-500 md:opacity-0 md:translate-y-8 md:max-h-0 md:group-hover:opacity-100 md:group-hover:translate-y-0 md:group-hover:max-h-[200px] md:group-focus:opacity-100 md:group-focus:translate-y-0 md:group-focus:max-h-[200px] md:group-active:opacity-100 md:group-active:translate-y-0 md:group-active:max-h-[200px] text-justify ${isInView ? "opacity-100 translate-y-0 max-h-[200px]" : "opacity-0 translate-y-8 max-h-0"}`}>
              {industry.description}
            </p>
          </div>
        </div>
      </div>
    </motion.div>
  )
}

export default function IndustriesPage() {
  return (
    <main className="bg-[#EAEAEA] min-h-screen">
      <Navbar />
      
      {/* Hero Section */}
      <section className="relative w-full h-[60vh] flex items-center justify-center overflow-hidden bg-[#020C1B]">
        <Image
          src="/Assets/Industries/Banner.jpg"
          alt="Industries We Serve"
          fill
          className="object-cover opacity-40 grayscale-[50%]"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#020C1B]/80 via-transparent to-[#020C1B]/80"></div>
        <div className="relative z-10 text-center px-6 max-w-4xl mx-auto pt-14 md:pt-24">
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="text-[10vw] md:text-7xl font-black tracking-tighter text-white uppercase mb-2 md:mb-6 leading-[0.9]"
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
      <section className="py-12 md:py-24 px-8 md:px-16 max-w-[1600px] mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {ALL_INDUSTRIES.map((industry, index) => (
            <IndustryCard key={industry.title} industry={industry} index={index} />
          ))}
        </div>
      </section>

      <Footer />
    </main>
  )
}
