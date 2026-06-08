"use client"

import { motion } from "framer-motion"
import Link from "next/link"
import { Leaf, Zap, Target, Upload, Brain, ClipboardList, ArrowRight, PackageCheck } from "lucide-react"
import { Button } from "@/components/ui/button"

export function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-background to-success/5" />
      
      {/* Floating Leaves */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[
          { x: "10%", y: "20%", rotate: 45 },
          { x: "80%", y: "15%", rotate: 120 },
          { x: "15%", y: "70%", rotate: 200 },
          { x: "85%", y: "60%", rotate: 280 },
          { x: "50%", y: "85%", rotate: 160 },
          { x: "70%", y: "40%", rotate: 320 },
        ].map((pos, i) => (
          <motion.div
            key={i}
            className="absolute opacity-10"
            style={{ left: pos.x, top: pos.y }}
            animate={{
              y: [0, -20, 20, 0],
              rotate: [pos.rotate, pos.rotate + 10, pos.rotate - 10, pos.rotate],
            }}
            transition={{
              duration: 5 + i * 0.5,
              repeat: Infinity,
              ease: "easeInOut",
              delay: i * 0.5
            }}
          >
            <Leaf className="w-12 h-12 md:w-20 md:h-20 text-primary" />
          </motion.div>
        ))}
      </div>

      <div className="container mx-auto px-4 lg:px-6 pt-24 pb-12 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="space-y-6"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium">
              <Zap className="w-4 h-4" />
              AI-Powered Diagnostics
            </div>
            
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight text-balance">
              Rice Leaf{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-success">
                Disease
              </span>{" "}
              Detection
            </h1>
            
            <p className="text-lg text-muted-foreground leading-relaxed max-w-xl">
              Upload a rice leaf image, run the Roboflow detection model, and get disease findings,
              confidence, treatment notes, and Bayer Pakistan product guidance in one workflow.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <Button asChild size="lg" className="rounded-xl bg-primary hover:bg-primary/90 shadow-lg">
                <Link href="/scan">
                  Scan Rice Leaf
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg" className="rounded-xl border-primary/20 hover:bg-primary/5">
                <Link href="/crops">View Detection Scope</Link>
              </Button>
            </div>

            {/* Stats */}
            <div className="flex gap-8 pt-6">
              <div>
                <div className="text-3xl font-bold text-primary">6</div>
                <div className="text-sm text-muted-foreground">Rice Findings</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-primary">1</div>
                <div className="text-sm text-muted-foreground">Supported Crop</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-primary">5</div>
                <div className="text-sm text-muted-foreground">Bayer Options</div>
              </div>
            </div>
          </motion.div>

          {/* Right Content - AI Scanning Visual */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative"
          >
            <div className="relative mx-auto w-full max-w-md aspect-square">
              {/* Outer Ring */}
              <div className="absolute inset-0 rounded-full border-2 border-dashed border-primary/20 animate-spin" style={{ animationDuration: "20s" }} />
              
              {/* Middle Ring */}
              <div className="absolute inset-8 rounded-full border-2 border-primary/30 animate-pulse-ring" />
              
              {/* Inner Ring */}
              <div className="absolute inset-16 rounded-full border-4 border-primary/50" />
              
              {/* Center Leaf Card */}
              <div className="absolute inset-20 rounded-3xl bg-card shadow-2xl overflow-hidden border border-border">
                <div className="absolute inset-0 bg-gradient-to-br from-success/20 to-primary/20" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <Leaf className="w-20 h-20 text-primary" />
                </div>
                {/* Scanning Line */}
                <motion.div
                  className="absolute left-0 right-0 h-1 bg-gradient-to-r from-transparent via-accent to-transparent"
                  animate={{ top: ["0%", "100%", "0%"] }}
                  transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                />
              </div>

              {/* Floating Cards */}
              <motion.div
                className="absolute -top-4 -right-4 px-4 py-2 rounded-xl bg-card shadow-lg border border-border"
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 3, repeat: Infinity }}
              >
                <div className="text-xs text-muted-foreground">Disease</div>
                <div className="text-sm font-semibold text-destructive">Rice Leaf Blast</div>
              </motion.div>

              <motion.div
                className="absolute top-1/4 -left-8 px-4 py-2 rounded-xl bg-card shadow-lg border border-border"
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 2.5, repeat: Infinity, delay: 0.5 }}
              >
                <div className="text-xs text-muted-foreground">Confidence</div>
                <div className="text-sm font-semibold text-primary">82.4%</div>
              </motion.div>

              <motion.div
                className="absolute bottom-8 -right-4 px-4 py-2 rounded-xl bg-card shadow-lg border border-border"
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 2.8, repeat: Infinity, delay: 1 }}
              >
                <div className="text-xs text-muted-foreground">Severity</div>
                <div className="text-sm font-semibold text-warning">High</div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export function FeaturesSection() {
  const features = [
    {
      icon: Zap,
      title: "Rice-Focused Detection",
      description: "Analyze rice leaf images against the active Roboflow Rice Leaf Disease Detection model."
    },
    {
      icon: Target,
      title: "Disease + Confidence",
      description: "See the predicted rice disease, confidence score, detected regions, and severity guidance."
    },
    {
      icon: PackageCheck,
      title: "Bayer Product Guidance",
      description: "Review Bayer Pakistan product suggestions with safety notes and local label-check reminders."
    }
  ]

  return (
    <section className="py-20 bg-card">
      <div className="container mx-auto px-4 lg:px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Why Choose <span className="text-primary">LeafScan AI</span>?
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            The interface is tuned for rice disease screening, then connects each result to practical next steps.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group p-6 rounded-2xl bg-background border border-border hover:border-primary/30 hover:shadow-lg transition-all duration-300"
            >
              <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                <feature.icon className="w-7 h-7 text-primary" />
              </div>
              <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
              <p className="text-muted-foreground leading-relaxed">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

export function HowItWorksSection() {
  const steps = [
    {
      icon: Upload,
      step: "01",
      title: "Upload Rice Leaf",
      description: "Use a clear rice leaf image with the suspected disease area visible and well lit."
    },
    {
      icon: Brain,
      step: "02",
      title: "Roboflow Detects",
      description: "The backend sends the image to Roboflow and receives disease detections with confidence."
    },
    {
      icon: ClipboardList,
      step: "03",
      title: "Review Next Steps",
      description: "Check symptoms, prevention notes, and Bayer Pakistan product guidance before field action."
    }
  ]

  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4 lg:px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            How It <span className="text-primary">Works</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Three simple steps to move from a rice leaf image to diagnosis and product guidance.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {steps.map((step, index) => (
            <motion.div
              key={step.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.15 }}
              className="relative"
            >
              {/* Connector Line */}
              {index < steps.length - 1 && (
                <div className="hidden md:block absolute top-12 left-[60%] w-full h-0.5 bg-gradient-to-r from-primary/30 to-transparent" />
              )}
              
              <div className="relative p-6 rounded-2xl bg-card border border-border text-center">
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-3 py-1 rounded-full bg-primary text-primary-foreground text-sm font-bold">
                  {step.step}
                </div>
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-primary/10 to-success/10 flex items-center justify-center mx-auto mt-4 mb-4">
                  <step.icon className="w-8 h-8 text-primary" />
                </div>
                <h3 className="text-xl font-semibold mb-2">{step.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{step.description}</p>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.5 }}
          className="text-center mt-12"
        >
          <Button asChild size="lg" className="rounded-xl bg-primary hover:bg-primary/90">
            <Link href="/scan">
              Try It Now
              <ArrowRight className="ml-2 w-5 h-5" />
            </Link>
          </Button>
        </motion.div>
      </div>
    </section>
  )
}
