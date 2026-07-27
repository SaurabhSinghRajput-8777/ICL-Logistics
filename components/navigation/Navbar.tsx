"use client"

import * as React from "react"
import Link from "next/link"
import Image from "next/image"
import { motion, AnimatePresence, Variants } from "framer-motion"
import { usePathname } from "next/navigation"

const navLinks = [
  { name: "Home", href: "/" },
  { name: "About", href: "/about" },
  { 
    name: "Services", 
    href: "/services",
    subItems: [
      { name: "Air Freight", href: "/services/air-freight" },
      { name: "Ocean Freight", href: "/services/ocean-freight" },
      { name: "Warehousing & Distribution", href: "/services/warehousing-and-distribution" },
      { name: "Customs Clearance", href: "/services/customs-clearance" },
      { name: "Road and Rail Freight", href: "/services/road-and-rail-freight" },
      { name: "Buyers Consolidation", href: "/services/buyers-consolidation" },
      { name: "Intermodal & Multimodal Transport", href: "/services/intermodal-multimodal-transport" },
      { name: "Trade Fairs & Events", href: "/services/trade-fairs-events" },
      { name: "Transportation Management", href: "/services/transportation-management" },
      { name: "Lead Logistics Provider (LLP)", href: "/services/lead-logistics-provider" },
      { name: "Aid & Relief Services", href: "/services/aid-relief-services" },
      { name: "Cross Country Trade", href: "/services/cross-country-trade" },
    ]
  },
  { name: "Industries", href: "/industries" },
]

export function Navbar() {
  const pathname = usePathname()
  const [isMenuOpen, setIsMenuOpen] = React.useState(false)
  const [activeItem, setActiveItem] = React.useState("/")
  const [expandedMobileNav, setExpandedMobileNav] = React.useState<string | null>(null)
  
  // Track desktop dropdown state
  const [hoveredNav, setHoveredNav] = React.useState<string | null>(null)

  const [isScrolled, setIsScrolled] = React.useState(false)

  // Track scroll position for dynamic background
  React.useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  React.useEffect(() => {
    if (typeof window !== "undefined") {
      const currentHash = window.location.hash
      if (currentHash && navLinks.some(link => link.href === currentHash)) {
        setActiveItem(currentHash)
      } else {
        setActiveItem(pathname)
      }
    }
  }, [pathname])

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

  const handleLinkClick = (href: string) => {
    setActiveItem(href)
    setIsMenuOpen(false)
    setExpandedMobileNav(null)
  }

  const toggleMobileNav = (name: string, e: React.MouseEvent) => {
    e.preventDefault()
    setExpandedMobileNav(expandedMobileNav === name ? null : name)
  }

  const isActive = (href: string) => {
    if (href === '/') return activeItem === href;
    return activeItem.startsWith(href);
  };

  const menuContainerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.1
      }
    },
    exit: {
      opacity: 0,
      transition: {
        staggerChildren: 0.05,
        staggerDirection: -1
      }
    }
  }

  const menuItemVariants: Variants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.4, ease: "easeOut" } },
    exit: { opacity: 0, y: -20, transition: { duration: 0.3 } }
  }

  const isHome = pathname === '/'
  const showBackground = !isHome || isScrolled

  return (
    <>
      <header className={`fixed top-0 inset-x-0 z-50 flex items-center justify-between text-white transition-all duration-500 px-8 h-16 md:h-20 ${
        showBackground 
          ? 'bg-black/60 backdrop-blur-xl border-b border-white/10' 
          : 'bg-transparent border-transparent'
      }`}>
        {/* LEFT: Logo */}
        <Link 
          href="/" 
          onClick={() => {
            handleLinkClick("/")
            window.scrollTo({ top: 0, behavior: "instant" })
          }} 
          className="flex items-center w-1/3 md:w-1/4 relative z-50"
        >
          <Image 
            src="/logos/ICL Logo bg removed.png" 
            alt="Info, Capital & Logistics" 
            width={300} 
            height={100} 
            className={`h-16 md:h-20 w-auto object-contain transition-all duration-500 ${!showBackground ? 'brightness-0 invert' : ''}`}
            priority
          />
        </Link>

        {/* CENTER: Links (Desktop) */}
        <nav className="hidden md:flex items-center justify-center gap-12 text-sm font-semibold tracking-[0.15em] uppercase w-2/4 h-full relative">
          {navLinks.map((link) => (
            <div 
              key={link.name}
              className="h-full flex items-center relative"
              onMouseEnter={() => setHoveredNav(link.name)}
              onMouseLeave={() => setHoveredNav(null)}
            >
              <Link 
                href={link.href}
                onClick={() => handleLinkClick(link.href)} 
                className="relative group hover:text-gray-300 transition-colors py-1 flex items-center gap-1"
              >
                {link.name}
                {link.subItems && (
                  <svg className={`w-3 h-3 transition-transform duration-300 ${hoveredNav === link.name ? 'rotate-180' : ''}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                )}
                {isActive(link.href) ? (
                  <motion.div
                    layoutId="activeNavUnderline"
                    className="absolute bottom-0 left-0 right-0 h-[2px] bg-white"
                    initial={false}
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                ) : (
                  <span className="absolute bottom-0 left-0 w-0 h-[2px] bg-white transition-all duration-300 group-hover:w-full" />
                )}
              </Link>

              {/* Desktop Dropdown Menu */}
              {link.subItems && (
                <AnimatePresence>
                  {hoveredNav === link.name && (
                    <motion.div
                      initial={{ opacity: 0, y: 15 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 15 }}
                      transition={{ duration: 0.3, ease: "easeOut" }}
                      className="absolute top-[80px] left-1/2 -translate-x-1/2 w-72 bg-[#020C1B]/95 backdrop-blur-2xl border border-white/10 rounded-b-lg shadow-2xl overflow-hidden py-2 z-50"
                    >
                      <div className="flex flex-col">
                        {link.subItems.map((subItem) => (
                          <Link
                            key={subItem.name}
                            href={subItem.href}
                            onClick={() => handleLinkClick(subItem.href)}
                            className={`px-6 py-3 text-xs font-semibold tracking-wider transition-all w-full text-left ${
                              isActive(subItem.href)
                                ? 'text-white bg-white/10 border-l-2 border-white'
                                : 'text-gray-300 hover:text-white hover:bg-white/5 border-l-2 border-transparent'
                            }`}
                          >
                            {subItem.name}
                          </Link>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              )}
            </div>
          ))}
        </nav>

        {/* RIGHT: Utilities */}
        <div className="flex items-center justify-end w-auto md:w-1/4 gap-6 text-sm font-semibold tracking-[0.15em] uppercase relative z-50">
          <Link href="/contact" className="hidden md:block bg-white text-black px-6 py-2.5 rounded hover:bg-gray-200 transition-colors whitespace-nowrap text-center">
            Get Quote
          </Link>
          
          <button 
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden flex flex-col justify-center items-center gap-1.5 w-10 h-10 relative z-50"
            aria-label="Toggle menu"
          >
            <motion.span
              animate={isMenuOpen ? { rotate: 45, y: 8 } : { rotate: 0, y: 0 }}
              className="w-6 h-0.5 bg-white block transition-all duration-300"
            />
            <motion.span
              animate={isMenuOpen ? { opacity: 0 } : { opacity: 1 }}
              className="w-6 h-0.5 bg-white block transition-all duration-300"
            />
            <motion.span
              animate={isMenuOpen ? { rotate: -45, y: -8 } : { rotate: 0, y: 0 }}
              className="w-6 h-0.5 bg-white block transition-all duration-300"
            />
          </button>
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            className="fixed inset-0 z-40 bg-gradient-to-br from-[#0A192F] to-[#020C1B] flex flex-col items-center justify-center text-white md:hidden overflow-y-auto"
          >
            <div className="min-h-screen w-full flex flex-col items-center py-24 px-6">
              <motion.nav 
                variants={menuContainerVariants}
                initial="hidden"
                animate="visible"
                exit="exit"
                className="flex flex-col items-center justify-start gap-8 text-xl font-black tracking-[0.2em] uppercase w-full"
              >
                {navLinks.map((link) => (
                  <motion.div key={link.name} variants={menuItemVariants} className="w-full flex flex-col items-center">
                    <div className="flex items-center justify-center relative w-full group">
                      <Link 
                        href={link.href} 
                        onClick={(e) => {
                          if (link.subItems) {
                            toggleMobileNav(link.name, e)
                          } else {
                            handleLinkClick(link.href)
                          }
                        }} 
                        className="relative hover:text-gray-300 transition-colors py-2 flex items-center gap-2"
                      >
                        {link.name}
                        {link.subItems && (
                          <svg className={`w-5 h-5 transition-transform duration-300 ${expandedMobileNav === link.name ? 'rotate-180' : ''}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M19 9l-7 7-7-7" />
                          </svg>
                        )}
                        {isActive(link.href) && !link.subItems ? (
                          <motion.div
                            layoutId="activeNavUnderlineMobile"
                            className="absolute bottom-0 left-0 right-0 h-0.5 bg-white"
                            initial={false}
                            transition={{ type: "spring", stiffness: 380, damping: 30 }}
                          />
                        ) : (
                          <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-white transition-all duration-300 group-hover:w-full" />
                        )}
                      </Link>
                    </div>

                    {/* Mobile Submenu Accordion */}
                    {link.subItems && (
                      <AnimatePresence>
                        {expandedMobileNav === link.name && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.3 }}
                            className="overflow-hidden w-full flex flex-col items-center mt-4 border-l-2 border-white/20 pl-4 space-y-4"
                          >
                            {link.subItems.map(subItem => (
                              <Link
                                key={subItem.name}
                                href={subItem.href}
                                onClick={() => handleLinkClick(subItem.href)}
                                className={`text-sm font-semibold tracking-wider transition-colors ${
                                  isActive(subItem.href)
                                    ? 'text-white underline underline-offset-4'
                                    : 'text-gray-400 hover:text-white'
                                }`}
                              >
                                {subItem.name}
                              </Link>
                            ))}
                          </motion.div>
                        )}
                      </AnimatePresence>
                    )}
                  </motion.div>
                ))}
                <motion.div variants={menuItemVariants} className="mt-8">
                  <Link 
                    href="/contact"
                    onClick={() => setIsMenuOpen(false)}
                    className="inline-block bg-white text-black px-8 py-3 rounded hover:bg-gray-200 transition-colors text-sm font-bold tracking-[0.25em]"
                  >
                    Get Quote
                  </Link>
                </motion.div>
              </motion.nav>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
