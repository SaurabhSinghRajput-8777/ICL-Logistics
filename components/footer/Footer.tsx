import * as React from "react"
import Link from "next/link"

export function Footer() {
  return (
    <footer className="w-full bg-gradient-to-br from-[#0A192F] to-[#020C1B] text-[#EAEAEA] pt-40 pb-12 px-8 md:px-16 flex flex-col justify-between min-h-[70vh]">
      
      <div className="flex flex-col md:flex-row justify-between items-start gap-12 mb-32">
        <div className="flex flex-col gap-4 text-sm tracking-[0.2em] font-semibold uppercase">
          <Link href="#" className="hover:opacity-50 transition-opacity">Company</Link>
          <Link href="#" className="hover:opacity-50 transition-opacity">Services</Link>
          <Link href="#" className="hover:opacity-50 transition-opacity">Network</Link>
          <Link href="#" className="hover:opacity-50 transition-opacity">Contact</Link>
        </div>

        <div className="flex flex-col md:text-right gap-4 text-sm tracking-[0.2em] font-semibold uppercase opacity-60">
          <p>Global Headquarters</p>
          <p>Gurugram, Haryana</p>
          <p>+91 124 2468053</p>
          <p>info@icl-india.com</p>
        </div>
      </div>

      <div className="flex flex-col">
        <h2 className="text-[12vw] leading-[0.8] font-black tracking-tighter uppercase whitespace-nowrap overflow-hidden">
          ICL LOGISTICS
        </h2>
        <div className="flex justify-between items-center mt-8 text-xs tracking-[0.2em] uppercase opacity-50 border-t border-white/10 pt-8">
          <p>© 2026 ICL LOGISTICS. ALL RIGHTS RESERVED.</p>
          <p>BUILT FOR GLOBAL TRADE.</p>
        </div>
      </div>

    </footer>
  )
}
