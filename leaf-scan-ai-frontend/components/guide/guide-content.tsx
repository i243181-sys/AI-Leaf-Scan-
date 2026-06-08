"use client"

import { useState, useMemo } from "react"
import { motion } from "framer-motion"
import { Search, Filter, AlertTriangle, PackageCheck } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { diseaseGuide } from "@/lib/mock-data"
import { cn } from "@/lib/utils"

function getSeverityColor(severity: string) {
  switch (severity) {
    case "High":
      return "bg-destructive text-destructive-foreground"
    case "Medium":
      return "bg-warning text-warning-foreground"
    case "Low":
      return "bg-success/80 text-success-foreground"
    default:
      return "bg-muted text-muted-foreground"
  }
}

export function GuidePageContent() {
  const [searchQuery, setSearchQuery] = useState("")
  const [priorityFilter, setPriorityFilter] = useState<string>("all")

  const priorities = useMemo(() => {
    const uniquePriorities = [...new Set(diseaseGuide.map(d => d.productPriority))]
    return uniquePriorities.sort()
  }, [])

  const filteredDiseases = useMemo(() => {
    return diseaseGuide.filter(disease => {
      const matchesSearch = 
        disease.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        disease.productPriority.toLowerCase().includes(searchQuery.toLowerCase()) ||
        disease.suggestedProducts.some((product) => product.toLowerCase().includes(searchQuery.toLowerCase()))
      const matchesPriority = priorityFilter === "all" || disease.productPriority === priorityFilter
      return matchesSearch && matchesPriority
    })
  }, [searchQuery, priorityFilter])

  return (
    <div className="space-y-8">
      <div className="text-center">
        <h1 className="text-3xl md:text-4xl font-bold mb-4">
          Disease <span className="text-primary">Guide</span>
        </h1>
        <p className="text-muted-foreground max-w-2xl mx-auto">
          Review the rice disease classes supported by the current model, the visible symptoms to compare,
          and the Bayer Pakistan product priority shown after diagnosis.
        </p>
      </div>

      {/* Search and Filter */}
      <div className="flex flex-col sm:flex-row gap-4 max-w-2xl mx-auto">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
          <Input
            placeholder="Search disease, priority, or product..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10 rounded-xl"
          />
        </div>
        <Select value={priorityFilter} onValueChange={setPriorityFilter}>
          <SelectTrigger className="w-full sm:w-64 rounded-xl">
            <Filter className="w-4 h-4 mr-2" />
            <SelectValue placeholder="Filter by product priority" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Priorities</SelectItem>
            {priorities.map(priority => (
              <SelectItem key={priority} value={priority}>{priority}</SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {/* Results count */}
      <div className="text-sm text-muted-foreground text-center">
        Showing {filteredDiseases.length} of {diseaseGuide.length} rice disease classes
      </div>

      {/* Disease Cards */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredDiseases.map((disease, index) => (
          <motion.div
            key={disease.id}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: index * 0.05 }}
          >
            <Card className="h-full hover:shadow-lg hover:border-primary/30 transition-all duration-300">
              <CardContent className="p-6 flex flex-col h-full">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h3 className="text-lg font-semibold text-foreground">{disease.name}</h3>
                    <p className="text-sm text-muted-foreground">Rice leaf detection</p>
                  </div>
                  <Badge className={getSeverityColor(disease.severity)}>
                    {disease.severity}
                  </Badge>
                </div>

                <div className="space-y-3 flex-1">
                  <div>
                    <p className="text-xs font-medium text-muted-foreground uppercase tracking-wide mb-2">
                      Common Symptoms
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {disease.symptoms.map((symptom, i) => (
                        <span
                          key={i}
                          className="text-xs px-2 py-1 rounded-lg bg-secondary text-secondary-foreground"
                        >
                          {symptom}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div>
                    <p className="text-xs font-medium text-muted-foreground uppercase tracking-wide mb-2">
                      Field Guidance
                    </p>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {disease.prevention}
                    </p>
                  </div>

                  <div>
                    <p className="text-xs font-medium text-muted-foreground uppercase tracking-wide mb-2">
                      Bayer Product Priority
                    </p>
                    <div className="rounded-xl border border-border bg-secondary/20 p-3">
                      <div className="flex items-start gap-2">
                        <PackageCheck className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                        <div>
                          <p className="text-sm font-medium text-foreground">{disease.productPriority}</p>
                          {disease.suggestedProducts.length > 0 ? (
                            <p className="text-xs text-muted-foreground mt-1">
                              {disease.suggestedProducts.join(", ")}
                            </p>
                          ) : (
                            <p className="text-xs text-muted-foreground mt-1">
                              Use non-product controls and local expert confirmation.
                            </p>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      {filteredDiseases.length === 0 && (
        <div className="text-center py-12">
          <AlertTriangle className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
          <h3 className="text-lg font-semibold mb-2">No diseases found</h3>
          <p className="text-muted-foreground">
            Try adjusting your search or filter criteria
          </p>
        </div>
      )}
    </div>
  )
}
