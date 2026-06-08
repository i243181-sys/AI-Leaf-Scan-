import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { GuidePageContent } from "@/components/guide/guide-content"

export const metadata = {
  title: "Rice Disease Guide - LeafScan AI",
  description: "Browse supported rice disease classes with symptoms, prevention notes, and Bayer product guidance priorities."
}

export default function GuidePage() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <main className="pt-28 pb-16">
        <div className="container mx-auto px-4 lg:px-6">
          <GuidePageContent />
        </div>
      </main>
      <Footer />
    </div>
  )
}
