"use client"

import * as React from "react"
import Link from "next/link"
import Image from "next/image"
import { motion, useScroll, useMotionValueEvent, AnimatePresence } from "framer-motion"

export function Navbar() {
  const { scrollY } = useScroll()
  const [hidden, setHidden] = React.useState(false)
  const [isMenuOpen, setIsMenuOpen] = React.useState(false)

  useMotionValueEvent(scrollY, "change", (latest) => {
    const previous = scrollY.getPrevious()
    if (previous && latest > previous && latest > 150) {
      setHidden(true)
    } else {
      setHidden(false)
    }
  })

  // Prevent scrolling when menu is open
  React.useEffect(() => {
    if (isMenuOpen) {
      document.body.style.overflow = "hidden"
    } else {
      document.body.style.overflow = "unset"
    }
    return () => {
      document.body.style.overflow = "unset"
    }
  }, [isMenuOpen])

  return (
    <>
      <motion.header
        variants={{
          visible: { y: 0 },
          hidden: { y: "-100%" },
        }}
        animate={hidden && !isMenuOpen ? "hidden" : "visible"}
        transition={{ duration: 0.35, ease: "easeInOut" }}
        className="fixed top-0 inset-x-0 z-50 px-8 py-8 flex items-center justify-between text-white"
      >
        {/* LEFT: Logo */}
        <Link href="/" className="flex items-center w-1/4 relative z-50">
          <Image 
            src="/logos/logo.png" 
            alt="ICL Logistics" 
            width={150} 
            height={40} 
            className="object-contain invert brightness-0" 
          />
        </Link>

        {/* CENTER: Links (Desktop) */}
        <nav className="hidden md:flex items-center justify-center gap-12 text-xs font-bold tracking-[0.25em] uppercase w-2/4">
          <Link href="#" className="hover:opacity-70 transition-opacity">Services</Link>
          <Link href="#" className="hover:opacity-70 transition-opacity">Industries</Link>
          <Link href="#" className="hover:opacity-70 transition-opacity">Network</Link>
          <Link href="#" className="hover:opacity-70 transition-opacity">Contact</Link>
        </nav>

        {/* RIGHT: Utilities */}
        <div className="flex items-center justify-end w-auto md:w-1/4 gap-6 text-xs font-bold tracking-[0.25em] uppercase relative z-50">
          <button className="cursor-pointer hover:opacity-70 transition-opacity pb-1 border-b border-transparent hover:border-white whitespace-nowrap">
            Get Quote
          </button>
          <button 
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden cursor-pointer hover:opacity-70 transition-opacity flex items-center justify-center"
          >
            {isMenuOpen ? (
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <line x1="18" y1="6" x2="6" y2="18"></line>
                <line x1="6" y1="6" x2="18" y2="18"></line>
              </svg>
            ) : (
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <line x1="3" y1="12" x2="21" y2="12"></line>
                <line x1="3" y1="6" x2="21" y2="6"></line>
                <line x1="3" y1="18" x2="21" y2="18"></line>
              </svg>
            )}
          </button>
        </div>
      </motion.header>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-40 bg-gradient-to-br from-[#0A192F] to-[#020C1B] flex flex-col items-center justify-center text-white md:hidden"
          >
            <nav className="flex flex-col items-center justify-center gap-12 text-lg font-black tracking-[0.2em] uppercase">
              <Link href="#" onClick={() => setIsMenuOpen(false)} className="hover:opacity-70 transition-opacity">Services</Link>
              <Link href="#" onClick={() => setIsMenuOpen(false)} className="hover:opacity-70 transition-opacity">Industries</Link>
              <Link href="#" onClick={() => setIsMenuOpen(false)} className="hover:opacity-70 transition-opacity">Network</Link>
              <Link href="#" onClick={() => setIsMenuOpen(false)} className="hover:opacity-70 transition-opacity">Contact</Link>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
