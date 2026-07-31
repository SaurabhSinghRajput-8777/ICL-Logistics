import * as React from "react"
import Link from "next/link"

export function Footer() {
  return (
    <footer className="w-full bg-gradient-to-br from-[#0A192F] to-[#020C1B] text-[#EAEAEA] pt-16 md:pt-32 pb-12 px-8 md:px-16 flex flex-col justify-between min-h-[70vh]">
      
      {/* 4-Column Content Layout */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8 mb-8">
        
        {/* Column 1: About Us */}
        <div className="flex flex-col">
          <h4 className="text-lg tracking-widest font-bold uppercase mb-6">About Us</h4>
          <p className="text-sm text-gray-400 font-medium leading-relaxed mb-8 max-w-sm">
            Info Capital & Logistics is India's foremost global logistics and supply chain partner, delivering excellence across industries, through an integration of empowered people, processes and technology.
          </p>
          <div className="flex items-center gap-4 text-gray-400">
            <Link href="#" className="hover:text-white transition-colors p-2 bg-white/5 rounded-full hover:bg-white/10">
              <svg viewBox="0 0 24 24" width="18" height="18" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round"><path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"/></svg>
            </Link>
            <Link href="#" className="hover:text-white transition-colors p-2 bg-white/5 rounded-full hover:bg-white/10">
              <svg viewBox="0 0 24 24" width="18" height="18" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>
            </Link>
            <Link href="#" className="hover:text-white transition-colors p-2 bg-white/5 rounded-full hover:bg-white/10">
              <svg viewBox="0 0 24 24" width="18" height="18" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/></svg>
            </Link>
            <Link href="#" className="hover:text-white transition-colors p-2 bg-white/5 rounded-full hover:bg-white/10">
              <svg viewBox="0 0 24 24" width="18" height="18" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg>
            </Link>
          </div>
        </div>

        {/* Column 2: Quick Links */}
        <div className="flex flex-col lg:pl-12">
          <h4 className="text-lg tracking-widest font-bold uppercase mb-6">Quick Links</h4>
          <div className="flex flex-col gap-4 text-sm text-gray-400 tracking-[0.1em] font-semibold">
            <Link href="/" className="hover:text-white transition-colors w-fit">Home</Link>
            <Link href="/about" className="hover:text-white transition-colors w-fit">About Us</Link>
            <Link href="/services" className="hover:text-white transition-colors w-fit">Services Offered</Link>
            <Link href="/industries" className="hover:text-white transition-colors w-fit">Industries Served</Link>
            <Link href="/contact" className="hover:text-white transition-colors w-fit">Contact Us</Link>
          </div>
        </div>

        {/* Column 3: Corporate Office */}
        <div className="flex flex-col">
          <h4 className="text-lg tracking-widest font-bold uppercase mb-6">Info</h4>
          <div className="flex flex-col text-sm text-gray-400 font-medium leading-relaxed gap-6">
            <div>
              <p className="font-bold text-white mb-2 italic">Corporate Office – Gurgaon</p>
              <p>Q10- Phase II, Near Royal Oak</p>
              <p>International School New Palam</p>
              <p>Vihar, Gurgaon Haryana – 122 017</p>
            </div>
            <div className="space-y-1">
              <p><span className="text-white font-bold">Tel:</span> + 91 124 2468053</p>
              <p><span className="text-white font-bold">Fax:</span> + 91 124 2468710</p>
              <p><span className="text-white font-bold">Working Hours:</span> 24 X 7 Services</p>
            </div>
          </div>
        </div>

        {/* Column 4: Regional Office */}
        <div className="flex flex-col">
          <h4 className="text-lg tracking-widest font-bold uppercase mb-6 opacity-0 hidden lg:block">Info (Spacer)</h4>
          <div className="flex flex-col text-sm text-gray-400 font-medium leading-relaxed gap-6">
            <div>
              <p className="font-bold text-white mb-2 italic">Regional Office – Delhi</p>
              <p>C-53, 3rd Floor, Shashi Garden,</p>
              <p>Opp. Dena Bank (Pocket-V), Mayur</p>
              <p>Vihar, Phase-I, New Delhi-110091</p>
            </div>
            <div className="space-y-1">
              <p><span className="text-white font-bold">Tel:</span> 011-22756640</p>
              <p><span className="text-white font-bold">Email:</span> <a href="mailto:info@icl-india.com" className="hover:text-white transition-colors">info@icl-india.com</a></p>
            </div>
            <div className="mt-2">
              <p className="font-bold text-white mb-2 italic">Regional Office – Dadri</p>
              <p>INFO CAPITAL & LOGISTICS CO</p>
              <p>A110 C SIDE VIP COLONY</p>
              <p>NEAR TILAPTA CHOCK DADRI 201306</p>
            </div>
            <div className="space-y-1">
              <p><span className="text-white font-bold">Mob:</span> 7838590862</p>
            </div>
          </div>
        </div>

      </div>

      {/* Massive Brand Typeface & Copyright */}
      <div className="flex flex-col">
        <h2 className="text-[28vw] md:text-[6.5vw] leading-[0.8] font-black tracking-tighter uppercase whitespace-nowrap overflow-hidden">
          <span className="block md:hidden">ICL</span>
          <span className="hidden md:block">INFO CAPITAL & LOGISTICS</span>
        </h2>
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mt-8 text-xs tracking-[0.2em] uppercase opacity-50 border-t border-white/10 pt-8">
          <p>Copyright © ICL (Info Capital & Logistics Co) {new Date().getFullYear()}.</p>
          <p>BUILT FOR GLOBAL TRADE.</p>
        </div>
      </div>

    </footer>
  )
}
