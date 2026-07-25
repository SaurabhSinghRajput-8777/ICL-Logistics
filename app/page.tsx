import { Navbar } from "@/components/navigation/Navbar"
import { Hero } from "@/components/hero/Hero"
import { About } from "@/components/about/About"
import { Philosophy } from "@/components/about/Philosophy"
import { Services } from "@/components/services/Services"
import { WhyICL } from "@/components/about/WhyICL"
import { Industries } from "@/components/industries/Industries"
import { Footer } from "@/components/footer/Footer"

export default function Home() {
  return (
    <main className="bg-[#EAEAEA] min-h-screen">
      <Navbar />
      <Hero />
      <About />
      <Philosophy />
      <Services />
      <WhyICL />
      <Industries />
      <Footer />
    </main>
  )
}
