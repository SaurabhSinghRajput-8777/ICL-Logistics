"use client"

import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import Image from "next/image"

const PHRASES = [
  "Reliability Over Shortcuts",
  "People Before Paperwork",
  "Partnership, Not Just Transactions"
]

export function Philosophy() {
  const [phraseIndex, setPhraseIndex] = useState(0)

  useEffect(() => {
    const timer = setInterval(() => {
      setPhraseIndex((prev) => (prev + 1) % PHRASES.length)
    }, 4000)
    return () => clearInterval(timer)
  }, [])
  return (
    <section className="w-full bg-white py-12 md:py-24 px-8 md:px-16 overflow-hidden">
      
      <div className="flex flex-col lg:flex-row-reverse justify-between gap-8 lg:gap-12">
        
        {/* Right Side: Typography and Text */}
        <div className="w-full lg:w-1/2 flex flex-col justify-start max-w-4xl lg:pl-12">
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-sm tracking-[0.3em] font-semibold uppercase mb-6 text-blue-600"
          >
            Our Philosophy
          </motion.p>
          
          <motion.h2 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-4xl md:text-[65px] font-black tracking-tighter text-[#0A192F] uppercase leading-[1.05] mb-12"
          >
            Precision in Motion. <br/>
            Trust in Delivery.
          </motion.h2>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 0.3 }}
            className="space-y-6"
          >
            <div className="flex items-center gap-4 pb-2">
              <div className="h-[2px] w-12 bg-blue-600 flex-shrink-0"></div>
              <div className="relative h-10 md:h-6 flex items-center w-full">
                <AnimatePresence mode="wait">
                  <motion.p
                    key={phraseIndex}
                    initial={{ y: 15, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: -15, opacity: 0 }}
                    transition={{ duration: 0.4, ease: "easeInOut" }}
                    className="text-xs md:text-sm tracking-[0.1em] md:tracking-[0.25em] font-bold uppercase text-gray-500 absolute w-full md:whitespace-nowrap leading-snug"
                  >
                    {PHRASES[phraseIndex]}
                  </motion.p>
                </AnimatePresence>
              </div>
            </div>

            <p className="text-xl md:text-2xl font-extrabold leading-snug text-black tracking-tight">
              We believe that logistics is more than just moving freight—it is the vital pulse that connects global commerce and empowers human progress.
            </p>
            <p className="text-lg font-medium leading-relaxed text-black/70">
              At Info, Capital & Logistics, our core philosophy is rooted in uncompromising integrity, relentless innovation, and a deeply personalized approach to every supply chain challenge. We don't just execute shipments; we architect resilient solutions that scale alongside our clients' ambitions.
            </p>
            <p className="text-lg font-medium leading-relaxed text-black/70">
              By merging asset-led infrastructure with cutting-edge technology and human expertise, we transform complexity into seamless momentum.
            </p>
          </motion.div>
        </div>

        {/* Left Side: Image matching content height */}
        <div className="w-full lg:w-1/2 flex items-stretch mt-4 lg:mt-0">
          <motion.div
            initial={{ scale: 1.05, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
            className="relative w-full h-[50vh] md:h-[60vh] lg:h-full min-h-[350px] md:min-h-[500px]"
          >
            <Image
              src="/Assets/Home Page/Philosophy.jpg"
              alt="Info, Capital & Logistics Operations"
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
