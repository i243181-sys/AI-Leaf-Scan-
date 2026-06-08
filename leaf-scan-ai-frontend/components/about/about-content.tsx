"use client"

import { motion } from "framer-motion"
import { 
  Lightbulb, 
  Brain, 
  Database, 
  AlertCircle
} from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

export function AboutPageContent() {
  const sections = [
    {
      id: "problem",
      icon: AlertCircle,
      title: "Problem Statement",
      content: "Rice leaf disease symptoms can be difficult to separate by eye, especially when farmers need quick guidance before field losses increase. The app helps users screen visible leaf symptoms and organize the next advisory step."
    },
    {
      id: "solution",
      icon: Lightbulb,
      title: "Proposed Solution",
      content: "LeafScan AI lets the user upload a rice leaf image, receive a Roboflow-powered disease detection result, and review symptoms, prevention notes, treatment guidance, and Bayer Pakistan product suggestions."
    },
    {
      id: "model",
      icon: Brain,
      title: "AI Integration",
      content: "The backend calls the Roboflow Rice Leaf Disease Detection model through a secure server-side API key. The browser never receives the key, and results are normalized into a simple diagnosis format."
    },
    {
      id: "guidance",
      icon: Database,
      title: "Product Guidance",
      content: "After diagnosis, the app maps disease categories to Bayer Pakistan crop product guidance. Fungicide suggestions are shown for fungal-style findings, insecticide/vector options for Tungro, and no automatic product is suggested for bacterial leaf blight."
    }
  ]

  const limitations = [
    "Works best on clear rice leaf images with good lighting",
    "Non-rice images may return no useful detection",
    "Prediction depends on Roboflow model classes only",
    "Expert confirmation may still be needed for serious crop issues",
    "Product suggestions require official label and local agronomist confirmation"
  ]

  return (
    <div className="space-y-8">
      <div className="text-center">
        <h1 className="text-3xl md:text-4xl font-bold mb-4">
          About <span className="text-primary">LeafScan AI</span>
        </h1>
        <p className="text-muted-foreground max-w-3xl mx-auto leading-relaxed">
          LeafScan AI is a rice leaf disease screening system. It combines a hosted Roboflow
          detection model with practical disease guidance and Bayer Pakistan product suggestions,
          while keeping chemical advice cautious and label-dependent.
        </p>
      </div>

      {/* Main Sections */}
      <div className="grid md:grid-cols-2 gap-6">
        {sections.map((section, index) => (
          <motion.div
            key={section.id}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: index * 0.1 }}
          >
            <Card className="h-full hover:shadow-lg hover:border-primary/30 transition-all duration-300">
              <CardHeader>
                <CardTitle className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
                    <section.icon className="w-6 h-6 text-primary" />
                  </div>
                  {section.title}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground leading-relaxed">{section.content}</p>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      {/* Limitations */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.5 }}
      >
        <Card className="border-warning/30 bg-warning/5">
          <CardHeader>
            <CardTitle className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl bg-warning/20 flex items-center justify-center">
                <AlertCircle className="w-6 h-6 text-warning" />
              </div>
              Current Limitations
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="grid sm:grid-cols-2 gap-3">
              {limitations.map((limitation, index) => (
                <li key={index} className="flex items-start gap-3 text-muted-foreground">
                  <span className="w-1.5 h-1.5 rounded-full bg-warning mt-2 shrink-0" />
                  <span className="leading-relaxed">{limitation}</span>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>
      </motion.div>

    </div>
  )
}
