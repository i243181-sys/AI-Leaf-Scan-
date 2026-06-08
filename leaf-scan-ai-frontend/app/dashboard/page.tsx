import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { DashboardPageContent } from "@/components/dashboard/dashboard-content"

export const metadata = {
  title: "Dashboard - LeafScan AI",
  description: "View sample analytics and history for rice leaf disease scans."
}

export default function DashboardPage() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <main className="pt-28 pb-16">
        <div className="container mx-auto px-4 lg:px-6">
          <DashboardPageContent />
        </div>
      </main>
      <Footer />
    </div>
  )
}
