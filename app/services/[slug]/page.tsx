"use client"

import * as React from "react"
import { useParams, notFound } from "next/navigation"
import Image from "next/image"
import Link from "next/link"
import { motion } from "framer-motion"
import { Navbar } from "@/components/navigation/Navbar"
import { Footer } from "@/components/footer/Footer"
import { servicesData } from "@/lib/data/servicesData"

export default function ServiceDetail() {
  const params = useParams()
  const slug = params.slug as string
  
  const service = servicesData[slug]
  
  if (!service) {
    return notFound()
  }

  return (
    <main className="bg-[#EAEAEA] min-h-screen">
      <Navbar />
      
      {/* Cinematic Hero Section (Matches About and Services Hub) */}
      <section className="relative h-[60vh] w-full overflow-hidden flex items-center justify-center bg-[#020C1B]">
        <motion.div 
          initial={{ scale: 1.1 }}
          animate={{ scale: 1 }}
          transition={{ duration: 1.5, ease: "easeOut" }}
          className="absolute inset-0 z-0"
        >
          <Image 
            src={service.bannerImage}
            alt={service.title}
            fill
            className="object-cover object-center grayscale-[40%] opacity-40"
            priority
          />
          <div className="absolute inset-0 bg-[#0A192F]/60"></div>
        </motion.div>
        
        <div className="relative z-10 text-center px-8 flex flex-col items-center pt-14 md:pt-24">
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="text-sm tracking-[0.3em] font-semibold text-gray-300 uppercase mb-6"
          >
            ICL Offers
          </motion.p>
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
            className="text-[10vw] md:text-7xl font-black tracking-tighter text-white uppercase leading-[0.9]"
          >
            {service.title}
          </motion.h1>
        </div>
      </section>

      {/* Two Column Content Layout */}
      <section className="py-16 md:py-24 px-8 md:px-16 max-w-[1600px] mx-auto">
        <div className="flex flex-col lg:flex-row gap-8 md:gap-16 lg:gap-24 items-start">
          
          {/* Left Column: Rich Text Content */}
          <div className="w-full lg:w-2/3">
            <div className="prose prose-xl max-w-none text-gray-700">
              {service.sections.map((section, idx) => (
                <React.Fragment key={idx}>
                  
                  {/* Inject Inline Image before the 2nd section to break up text */}
                  {idx === 1 && (
                    <motion.div 
                      initial={{ opacity: 0, scale: 0.95 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true, margin: "-100px" }}
                      transition={{ duration: 0.8, ease: "easeOut" }}
                      className="w-full h-[300px] md:h-[450px] relative mb-8 md:mb-16 rounded-sm overflow-hidden shadow-2xl"
                    >
                      <Image 
                        src={service.contentImage || service.bannerImage} 
                        alt={`${service.title} detail`} 
                        fill 
                        sizes="(max-width: 1200px) 100vw, 1200px"
                        className="object-cover hover:scale-105 transition-transform duration-[2s]"
                      />
                    </motion.div>
                  )}

                  <motion.div 
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.8, delay: idx * 0.1, ease: "easeOut" }}
                    className="mb-8 md:mb-16"
                  >
                    {section.heading && (
                      <div className="mb-8">
                        <div className="w-12 h-1 bg-[#0A192F] mb-6"></div>
                        <h2 className="text-3xl md:text-4xl font-black tracking-tight text-[#0A192F] uppercase">
                          {section.heading}
                        </h2>
                      </div>
                    )}
                    
                    <div className="space-y-6 md:space-y-8">
                      {section.paragraphs.map((para, pIdx) => {
                        // Check if the paragraph is a bullet point
                        if (para.trim().startsWith("•")) {
                          return (
                            <div key={pIdx} className="flex items-start gap-4 bg-white p-6 shadow-sm border-l-4 border-[#0A192F]">
                              <svg className="w-6 h-6 text-[#0A192F] flex-shrink-0 mt-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                              </svg>
                              <p className="text-lg leading-relaxed m-0">
                                {para.replace("•", "").trim()}
                              </p>
                            </div>
                          )
                        }
                        
                        // Apply Drop Cap to the very first paragraph of the page
                        const isFirstParagraph = idx === 0 && pIdx === 0;
                        
                        let dropCapElement = null;
                        let remainingText = para;
                        
                        if (isFirstParagraph) {
                          const firstSpaceIndex = para.indexOf(" ");
                          const firstWord = firstSpaceIndex !== -1 ? para.slice(0, firstSpaceIndex) : para;
                          
                          if (firstWord.length <= 3) {
                            // If the first word is short (e.g. "If", "A", "Air"), make the whole word the Drop Cap
                            dropCapElement = firstWord;
                            remainingText = firstSpaceIndex !== -1 ? para.slice(firstSpaceIndex) : "";
                          } else {
                            // Otherwise, just make the first letter the Drop Cap
                            dropCapElement = para.charAt(0);
                            remainingText = para.slice(1);
                          }
                        }
                        
                        return (
                          <React.Fragment key={pIdx}>
                            {/* Inject Inline Image if the service ONLY has 1 section, to ensure an image always appears */}
                            {idx === 0 && service.sections.length === 1 && pIdx === 2 && (
                              <motion.div 
                                initial={{ opacity: 0, scale: 0.95 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                viewport={{ once: true, margin: "-100px" }}
                                transition={{ duration: 0.8, ease: "easeOut" }}
                                className="w-full h-[300px] md:h-[450px] relative my-8 md:my-16 rounded-sm overflow-hidden shadow-2xl"
                              >
                                <Image 
                                  src={service.contentImage || service.bannerImage} 
                                  alt={`${service.title} detail`} 
                                  fill 
                                  sizes="(max-width: 1200px) 100vw, 1200px"
                                  className="object-cover hover:scale-105 transition-transform duration-[2s]"
                                />
                              </motion.div>
                            )}

                            <p className="text-lg md:text-xl leading-[1.8] whitespace-pre-wrap text-gray-600 font-medium text-justify">
                              {isFirstParagraph && dropCapElement && (
                                <span className="text-6xl md:text-7xl font-black text-[#0A192F] mr-3 float-left leading-[0.8] mt-1.5">
                                  {dropCapElement}
                                </span>
                              )}
                              {remainingText}
                            </p>
                          </React.Fragment>
                        )
                      })}
                    </div>
                  </motion.div>
                </React.Fragment>
              ))}
            </div>
          </div>

          {/* Right Column: Sticky CTA Sidebar */}
          <div className="w-full lg:w-1/3 lg:sticky lg:top-32">
            <motion.div 
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
              className="bg-[#020C1B] p-10 shadow-2xl rounded-sm text-white"
            >
              <h3 className="text-2xl font-black tracking-tight uppercase mb-4">
                Need {service.title}?
              </h3>
              <p className="text-gray-400 font-medium mb-8 leading-relaxed">
                Get in touch with our logistics experts today for a customized quote tailored to your specific supply chain requirements.
              </p>
              
              <Link 
                href="/contact" 
                className="group flex items-center justify-between w-full bg-white text-[#0A192F] px-8 py-5 text-sm font-bold tracking-[0.2em] uppercase hover:bg-gray-200 transition-colors"
              >
                Get A Quote
                <svg className="w-5 h-5 transform transition-transform duration-300 group-hover:translate-x-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </Link>
              
              <div className="mt-8 pt-8 border-t border-gray-800">
                <p className="text-sm text-gray-500 uppercase tracking-widest mb-2">Or call us directly</p>
                <p className="text-xl font-bold text-white tracking-wider">7838590862</p>
                <p className="text-xl font-bold text-white tracking-wider">+ 91 124 2468053</p>
                <p className="text-xl font-bold text-white tracking-wider">011-22756640</p>
              </div>
            </motion.div>
          </div>

        </div>
      </section>

      <Footer />
    </main>
  )
}
