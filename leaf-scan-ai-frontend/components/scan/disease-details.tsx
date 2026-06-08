"use client"

import { motion } from "framer-motion"
import { AlertCircle, Bug, Pill, Shield, ChevronDown } from "lucide-react"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { type PredictionResult } from "@/lib/mock-data"

interface DiseaseDetailsAccordionProps {
  result: PredictionResult
}

export function DiseaseDetailsAccordion({ result }: DiseaseDetailsAccordionProps) {
  const sections = [
    {
      id: "symptoms",
      icon: AlertCircle,
      title: "Symptoms",
      color: "text-destructive",
      bgColor: "bg-destructive/10",
      items: result.symptoms
    },
    {
      id: "causes",
      icon: Bug,
      title: "Possible Causes",
      color: "text-warning",
      bgColor: "bg-warning/10",
      items: result.causes
    },
    {
      id: "treatment",
      icon: Pill,
      title: "Treatment Suggestions",
      color: "text-accent",
      bgColor: "bg-accent/10",
      items: result.treatment
    },
    {
      id: "prevention",
      icon: Shield,
      title: "Prevention Tips",
      color: "text-success",
      bgColor: "bg-success/10",
      items: result.prevention
    }
  ]

  return (
    <Card>
      <CardHeader>
        <CardTitle>Disease Information</CardTitle>
      </CardHeader>
      <CardContent>
        <Accordion type="multiple" defaultValue={["symptoms", "treatment"]} className="space-y-3">
          {sections.map((section, index) => (
            section.items.length > 0 && (
              <motion.div
                key={section.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: index * 0.1 }}
              >
                <AccordionItem
                  value={section.id}
                  className="border border-border rounded-xl overflow-hidden"
                >
                  <AccordionTrigger className="px-4 py-3 hover:bg-secondary/50 hover:no-underline">
                    <div className="flex items-center gap-3">
                      <div className={`w-10 h-10 rounded-xl ${section.bgColor} flex items-center justify-center`}>
                        <section.icon className={`w-5 h-5 ${section.color}`} />
                      </div>
                      <span className="font-semibold text-foreground">{section.title}</span>
                    </div>
                  </AccordionTrigger>
                  <AccordionContent className="px-4 pb-4">
                    <ul className="space-y-2 pt-2">
                      {section.items.map((item, i) => (
                        <li key={i} className="flex items-start gap-3 text-muted-foreground">
                          <span className={`w-1.5 h-1.5 rounded-full ${section.color.replace("text-", "bg-")} mt-2 shrink-0`} />
                          <span className="leading-relaxed">{item}</span>
                        </li>
                      ))}
                    </ul>
                  </AccordionContent>
                </AccordionItem>
              </motion.div>
            )
          ))}
        </Accordion>
      </CardContent>
    </Card>
  )
}
