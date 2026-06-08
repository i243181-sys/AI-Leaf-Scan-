import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { AboutPageContent } from "@/components/about/about-content"

export const metadata = {
  title: "About - LeafScan AI",
  description: "Learn about LeafScan AI, the Roboflow rice disease model, and Bayer Pakistan product guidance."
}

export default function AboutPage() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <main className="pt-28 pb-16">
        <div className="container mx-auto px-4 lg:px-6">
          <AboutPageContent />
        </div>
      </main>
      <Footer />
    </div>
  )
}
