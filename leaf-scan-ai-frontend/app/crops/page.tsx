import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { CropsPageContent } from "@/components/crops/crops-content"

export const metadata = {
  title: "Detection Scope - LeafScan AI",
  description: "Review the supported rice crop scope, rice disease classes, and Bayer Pakistan product guidance."
}

export default function CropsPage() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <main className="pt-28 pb-16">
        <div className="container mx-auto px-4 lg:px-6">
          <CropsPageContent />
        </div>
      </main>
      <Footer />
    </div>
  )
}
