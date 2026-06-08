"use client"

import { motion } from "framer-motion"
import { AlertTriangle, CheckCircle2, PackageCheck, ShieldCheck } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { bayerProductCatalog, diseaseGuide, supportedCrops } from "@/lib/mock-data"
import Link from "next/link"

export function CropsPageContent() {
  const crop = supportedCrops[0]

  return (
    <div className="space-y-8">
      <div className="text-center">
        <h1 className="text-3xl md:text-4xl font-bold mb-4">
          Detection <span className="text-primary">Scope</span>
        </h1>
        <p className="text-muted-foreground max-w-2xl mx-auto">
          LeafScan AI is currently configured for rice leaf disease detection with Roboflow.
          Product guidance is limited to Bayer Pakistan crop products that fit the disease category.
        </p>
      </div>

      <div className="grid lg:grid-cols-[1fr_1.4fr] gap-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
        >
          <Card className="h-full overflow-hidden border-primary/20">
            <CardContent className="p-6">
              <div className="flex items-start justify-between gap-4">
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-primary/10 to-success/10 flex items-center justify-center text-3xl">
                  {crop.icon}
                </div>
                <Badge variant="outline" className="border-primary/30 text-primary">
                  Active model
                </Badge>
              </div>

              <h2 className="mt-5 text-2xl font-semibold">{crop.name}</h2>
              <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
                {crop.note}
              </p>

              <div className="mt-5 space-y-3 text-sm">
                <div className="flex items-center gap-3 rounded-xl bg-secondary/40 p-3">
                  <CheckCircle2 className="w-5 h-5 text-success" />
                  <span>{crop.diseaseCount} rice disease or finding classes</span>
                </div>
                <div className="flex items-center gap-3 rounded-xl bg-secondary/40 p-3">
                  <ShieldCheck className="w-5 h-5 text-primary" />
                  <span>{crop.provider} hosted inference model</span>
                </div>
                <div className="flex items-center gap-3 rounded-xl bg-secondary/40 p-3">
                  <PackageCheck className="w-5 h-5 text-accent" />
                  <span>Bayer Pakistan guidance after diagnosis</span>
                </div>
              </div>

              <Button asChild className="mt-6 w-full rounded-xl bg-primary hover:bg-primary/90">
                <Link href="/scan">Scan Rice Leaf</Link>
              </Button>
            </CardContent>
          </Card>
        </motion.div>

        <div className="grid sm:grid-cols-2 gap-4">
          {diseaseGuide.map((disease, index) => (
          <motion.div
            key={disease.name}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: index * 0.05 }}
          >
            <Card className="h-full hover:shadow-lg hover:border-primary/30 transition-all duration-300">
              <CardContent className="p-6">
                <div className="flex items-start justify-between gap-4 mb-4">
                  <h3 className="text-lg font-semibold">{disease.name}</h3>
                  <Badge className={disease.severity === "High" ? "bg-destructive text-destructive-foreground" : "bg-secondary text-secondary-foreground"}>
                    {disease.severity}
                  </Badge>
                </div>

                <div className="flex flex-wrap gap-1.5">
                  {disease.symptoms.slice(0, 3).map((symptom) => (
                    <span key={symptom} className="rounded-lg bg-secondary px-2 py-1 text-xs text-secondary-foreground">
                      {symptom}
                    </span>
                  ))}
                </div>

                <div className="mt-4 rounded-xl border border-border bg-secondary/20 p-3">
                  <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">Product priority</p>
                  <p className="mt-1 text-sm font-medium text-foreground">{disease.productPriority}</p>
                </div>
              </CardContent>
            </Card>
          </motion.div>
          ))}
        </div>
      </div>

      <div className="space-y-4">
        <div className="flex items-center gap-3">
          <PackageCheck className="w-6 h-6 text-primary" />
          <h2 className="text-2xl font-semibold">Bayer Pakistan Product Guidance</h2>
        </div>
        <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-4">
          {bayerProductCatalog.map((product, index) => (
            <motion.div
              key={product.name}
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, delay: index * 0.05 }}
            >
              <Card className="h-full">
                <CardContent className="p-5">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <h3 className="font-semibold text-foreground">{product.name}</h3>
                      <p className="text-sm text-muted-foreground">{product.company}</p>
                    </div>
                    <Badge variant="secondary">{product.category}</Badge>
                  </div>
                  <p className="mt-3 text-sm font-medium text-primary">{product.priority}</p>
                  <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{product.suitedFor}</p>
                  <p className="mt-3 text-xs text-muted-foreground leading-relaxed">{product.note}</p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.5 }}
        className="p-6 rounded-2xl bg-warning/5 border border-warning/30"
      >
        <div className="flex items-start gap-4">
          <AlertTriangle className="w-6 h-6 text-warning shrink-0 mt-1" />
          <div>
            <h3 className="text-lg font-semibold">Product safety note</h3>
            <p className="text-sm text-muted-foreground mt-2 leading-relaxed">
              Product suggestions are informational. Always confirm the official label, crop registration,
              target disease or vector, dose, timing, resistance guidance, and local agronomist advice before applying anything.
            </p>
          </div>
        </div>
      </motion.div>
    </div>
  )
}
