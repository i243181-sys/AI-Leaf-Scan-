import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { ScanPageContent } from "@/components/scan/scan-content"

export const metadata = {
  title: "Scan Rice Leaf - LeafScan AI",
  description: "Upload a rice leaf image for Roboflow disease detection and Bayer Pakistan product guidance."
}

export default function ScanPage() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <main className="pt-28 pb-16">
        <div className="container mx-auto px-4 lg:px-6">
          <ScanPageContent />
        </div>
      </main>
      <Footer />
    </div>
  )
}
