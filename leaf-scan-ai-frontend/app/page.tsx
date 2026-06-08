import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { HeroSection, FeaturesSection, HowItWorksSection } from "@/components/home/hero"

export default function HomePage() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <main>
        <HeroSection />
        <FeaturesSection />
        <HowItWorksSection />
      </main>
      <Footer />
    </div>
  )
}
