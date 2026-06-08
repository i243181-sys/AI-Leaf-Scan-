"use client"

import { useState, useCallback } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Upload, Image as ImageIcon, Camera, X, AlertTriangle, CheckCircle2, Download, RefreshCw, Save, ExternalLink, PackageCheck } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"
import { type PredictionResult, type SeverityLevel } from "@/lib/mock-data"
import { requestPrediction, uploadScanImage } from "@/lib/api"
import { DiseaseDetailsAccordion } from "./disease-details"

interface ImageUploadProps {
  onImageSelect: (file: File) => void
  selectedImage: string | null
  isAnalyzing: boolean
  onClear: () => void
}

export function ImageUpload({ onImageSelect, selectedImage, isAnalyzing, onClear }: ImageUploadProps) {
  const [isDragging, setIsDragging] = useState(false)

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(true)
  }, [])

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(false)
  }, [])

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(false)
    const file = e.dataTransfer.files[0]
    if (file && file.type.startsWith("image/")) {
      onImageSelect(file)
    }
  }, [onImageSelect])

  const handleFileChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      onImageSelect(file)
    }
  }, [onImageSelect])

  return (
    <Card className="overflow-hidden">
      <CardHeader className="pb-4">
        <CardTitle className="flex items-center gap-2">
          <Upload className="w-5 h-5 text-primary" />
          Upload Rice Leaf Image
        </CardTitle>
      </CardHeader>
      <CardContent>
        {!selectedImage ? (
          <div
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onDrop={handleDrop}
            className={cn(
              "relative border-2 border-dashed rounded-2xl p-8 text-center transition-all duration-300 cursor-pointer",
              isDragging
                ? "border-primary bg-primary/5"
                : "border-border hover:border-primary/50 hover:bg-secondary/50"
            )}
          >
            <input
              type="file"
              accept="image/jpeg,image/jpg,image/png"
              onChange={handleFileChange}
              className="absolute inset-0 opacity-0 cursor-pointer"
              aria-label="Upload image"
            />
            <div className="space-y-4">
              <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto">
                <Camera className="w-8 h-8 text-primary" />
              </div>
              <div>
                <p className="text-lg font-medium text-foreground">
                  Drag and drop a rice leaf image here
                </p>
                <p className="text-sm text-muted-foreground mt-1">
                  or choose an image from your device
                </p>
              </div>
              <Button className="rounded-xl bg-primary hover:bg-primary/90">
                <ImageIcon className="w-4 h-4 mr-2" />
                Choose Image
              </Button>
              <p className="text-xs text-muted-foreground">
                Supported formats: JPG, JPEG, PNG
              </p>
            </div>
          </div>
        ) : (
          <div className="relative rounded-2xl overflow-hidden bg-secondary/20">
            <img
              src={selectedImage}
              alt="Uploaded rice leaf"
              className="w-full aspect-square object-cover"
            />
            
            {/* Scanning Animation */}
            <AnimatePresence>
              {isAnalyzing && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="absolute inset-0 bg-background/60 flex flex-col items-center justify-center"
                >
                  {/* Scan Line */}
                  <motion.div
                    className="absolute left-0 right-0 h-1 bg-gradient-to-r from-transparent via-accent to-transparent shadow-lg shadow-accent/50"
                    animate={{ top: ["0%", "100%", "0%"] }}
                    transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                  />
                  
                  {/* Corner Brackets */}
                  <div className="absolute top-4 left-4 w-8 h-8 border-t-2 border-l-2 border-accent rounded-tl-lg" />
                  <div className="absolute top-4 right-4 w-8 h-8 border-t-2 border-r-2 border-accent rounded-tr-lg" />
                  <div className="absolute bottom-4 left-4 w-8 h-8 border-b-2 border-l-2 border-accent rounded-bl-lg" />
                  <div className="absolute bottom-4 right-4 w-8 h-8 border-b-2 border-r-2 border-accent rounded-br-lg" />
                  
                  <div className="text-center z-10">
                    <div className="w-12 h-12 rounded-full border-4 border-accent border-t-transparent animate-spin mx-auto" />
                    <p className="mt-4 font-medium text-foreground">AI is analyzing your leaf...</p>
                    <p className="text-sm text-muted-foreground">Roboflow is checking rice disease regions</p>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Clear Button */}
            {!isAnalyzing && (
              <button
                onClick={onClear}
                className="absolute top-3 right-3 w-8 h-8 rounded-full bg-destructive/90 text-destructive-foreground flex items-center justify-center hover:bg-destructive transition-colors"
                aria-label="Remove image"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
        )}
      </CardContent>
    </Card>
  )
}

function getSeverityColor(severity: SeverityLevel) {
  switch (severity) {
    case "High":
      return "bg-destructive text-destructive-foreground"
    case "Medium":
      return "bg-warning text-warning-foreground"
    case "Low":
      return "bg-success/80 text-success-foreground"
    case "None":
      return "bg-success text-success-foreground"
    default:
      return "bg-muted text-muted-foreground"
  }
}

function getStatusColor(status: string) {
  if (status.includes("Action") || status.includes("Immediate")) {
    return "text-destructive"
  }
  if (status === "Monitor") {
    return "text-warning"
  }
  if (status === "Healthy") {
    return "text-success"
  }
  return "text-muted-foreground"
}

type PdfLine = {
  text?: string
  style?: "title" | "heading" | "normal" | "muted"
  spacer?: boolean
}

function escapePdfText(value: string) {
  return value
    .replace(/[^\x20-\x7E]/g, "?")
    .replace(/\\/g, "\\\\")
    .replace(/\(/g, "\\(")
    .replace(/\)/g, "\\)")
}

function wrapText(value: string, maxLength = 88) {
  const words = value.trim().split(/\s+/).filter(Boolean)
  const lines: string[] = []
  let currentLine = ""

  for (const word of words) {
    if (word.length > maxLength) {
      if (currentLine) {
        lines.push(currentLine)
        currentLine = ""
      }
      for (let index = 0; index < word.length; index += maxLength) {
        lines.push(word.slice(index, index + maxLength))
      }
      continue
    }

    const nextLine = currentLine ? `${currentLine} ${word}` : word
    if (nextLine.length > maxLength) {
      lines.push(currentLine)
      currentLine = word
    } else {
      currentLine = nextLine
    }
  }

  if (currentLine) {
    lines.push(currentLine)
  }

  return lines.length ? lines : [""]
}

function pushSection(lines: PdfLine[], title: string, items: string[] = []) {
  if (items.length === 0) return
  lines.push({ spacer: true }, { text: title, style: "heading" })
  items.forEach((item) => lines.push({ text: `- ${item}` }))
}

function buildReportLines(result: PredictionResult): PdfLine[] {
  const generatedAt = new Intl.DateTimeFormat("en", {
    dateStyle: "medium",
    timeStyle: "short",
  }).format(new Date())

  const lines: PdfLine[] = [
    { text: "LeafScan AI Rice Leaf Diagnosis Report", style: "title" },
    { text: `Generated: ${generatedAt}`, style: "muted" },
    { spacer: true },
    { text: "Diagnosis Summary", style: "heading" },
    { text: `Crop: ${result.crop}` },
    { text: `Disease: ${result.disease}` },
    { text: `Confidence: ${result.confidence}%` },
    { text: `Severity: ${result.severity}` },
    { text: `Status: ${result.status}` },
  ]

  if (result.message) {
    lines.push({ text: `Message: ${result.message}` })
  }

  if (result.model) {
    lines.push({ text: `Model: ${result.model.provider} (${result.model.modelId})` })
  }

  if (result.detections && result.detections.length > 0) {
    lines.push({ spacer: true }, { text: "Detected Regions", style: "heading" })
    result.detections.slice(0, 8).forEach((detection, index) => {
      lines.push({
        text: `${index + 1}. ${detection.className} - ${detection.confidence}% confidence, box ${Math.round(detection.width)}x${Math.round(detection.height)} at (${Math.round(detection.x)}, ${Math.round(detection.y)})`,
      })
    })
  }

  pushSection(lines, "Symptoms", result.symptoms)
  pushSection(lines, "Possible Causes", result.causes)
  pushSection(lines, "Treatment Suggestions", result.treatment)
  pushSection(lines, "Prevention Tips", result.prevention)

  if (result.productRecommendationNote || result.productRecommendations?.length) {
    lines.push({ spacer: true }, { text: "Bayer Pakistan Product Guidance", style: "heading" })
    if (result.productRecommendationNote) {
      lines.push({ text: result.productRecommendationNote })
    }
    if (result.productRecommendationSource) {
      lines.push({ text: `Source: ${result.productRecommendationSource}` })
    }
    result.productRecommendations?.forEach((product, index) => {
      lines.push(
        { spacer: true },
        { text: `${index + 1}. ${product.name}`, style: "heading" },
        { text: `Company: ${product.company}` },
        { text: `Category: ${product.category}` },
        { text: `Application: ${product.application}` },
        { text: `Relevance: ${product.relevance}` },
        { text: `Reason: ${product.reason}` },
        { text: `Safety: ${product.safetyNote}` },
      )
    })
  }

  lines.push(
    { spacer: true },
    { text: "Important Safety Note", style: "heading" },
    {
      text: "This report is informational and does not replace local agronomist advice. Confirm diagnosis, product label, crop registration, dosage, timing, pre-harvest interval, and local regulations before applying any product.",
    },
  )

  return lines
}

function createPdfBlob(reportLines: PdfLine[]) {
  const pageWidth = 612
  const pageHeight = 792
  const marginX = 54
  const marginY = 54
  const pages: string[][] = [[]]
  let y = pageHeight - marginY

  function currentPage() {
    return pages[pages.length - 1]
  }

  function addPage() {
    pages.push([])
    y = pageHeight - marginY
  }

  function addText(text: string, style: PdfLine["style"] = "normal") {
    const font = style === "title" || style === "heading" ? "F2" : "F1"
    const size = style === "title" ? 18 : style === "heading" ? 13 : style === "muted" ? 9 : 10
    const lineHeight = style === "title" ? 24 : style === "heading" ? 18 : 14
    const maxLength = style === "title" ? 64 : 92

    for (const line of wrapText(text, maxLength)) {
      if (y < marginY + lineHeight) {
        addPage()
      }
      currentPage().push(`BT /${font} ${size} Tf ${marginX} ${y} Td (${escapePdfText(line)}) Tj ET`)
      y -= lineHeight
    }
  }

  for (const line of reportLines) {
    if (line.spacer) {
      y -= 8
      if (y < marginY) addPage()
      continue
    }
    if (line.text) {
      addText(line.text, line.style)
    }
  }

  const objects: string[] = []
  const fontObjectStart = 3 + pages.length * 2
  const fontRegularObject = fontObjectStart
  const fontBoldObject = fontObjectStart + 1
  const pageObjectNumbers = pages.map((_, index) => 3 + index * 2)

  objects.push("<< /Type /Catalog /Pages 2 0 R >>")
  objects.push(`<< /Type /Pages /Kids [${pageObjectNumbers.map((number) => `${number} 0 R`).join(" ")}] /Count ${pages.length} >>`)

  pages.forEach((pageCommands, index) => {
    const pageObjectNumber = 3 + index * 2
    const contentObjectNumber = pageObjectNumber + 1
    const stream = pageCommands.join("\n")

    objects.push(`<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${pageWidth} ${pageHeight}] /Resources << /Font << /F1 ${fontRegularObject} 0 R /F2 ${fontBoldObject} 0 R >> >> /Contents ${contentObjectNumber} 0 R >>`)
    objects.push(`<< /Length ${stream.length} >>\nstream\n${stream}\nendstream`)
  })

  objects.push("<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>")
  objects.push("<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >>")

  let pdf = "%PDF-1.4\n"
  const offsets = [0]

  objects.forEach((object, index) => {
    offsets.push(pdf.length)
    pdf += `${index + 1} 0 obj\n${object}\nendobj\n`
  })

  const xrefOffset = pdf.length
  pdf += `xref\n0 ${objects.length + 1}\n`
  pdf += "0000000000 65535 f \n"
  offsets.slice(1).forEach((offset) => {
    pdf += `${String(offset).padStart(10, "0")} 00000 n \n`
  })
  pdf += `trailer\n<< /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xrefOffset}\n%%EOF`

  return new Blob([pdf], { type: "application/pdf" })
}

function downloadPredictionReport(result: PredictionResult) {
  const pdfBlob = createPdfBlob(buildReportLines(result))
  const url = URL.createObjectURL(pdfBlob)
  const link = document.createElement("a")
  const dateStamp = new Date().toISOString().slice(0, 10)

  link.href = url
  link.download = `leafscan-rice-report-${dateStamp}.pdf`
  document.body.appendChild(link)
  link.click()
  link.remove()
  window.setTimeout(() => URL.revokeObjectURL(url), 100)
}

interface PredictionResultCardProps {
  result: PredictionResult | null
  isLoading: boolean
  message: string | null
  onScanAnother: () => void
}

export function PredictionResultCard({ result, isLoading, message, onScanAnother }: PredictionResultCardProps) {
  if (isLoading) {
    return (
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <div className="w-5 h-5 rounded-full border-2 border-primary border-t-transparent animate-spin" />
            Analyzing...
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="h-6 bg-secondary rounded animate-pulse" />
            <div className="h-4 bg-secondary rounded w-3/4 animate-pulse" />
            <div className="h-4 bg-secondary rounded w-1/2 animate-pulse" />
          </div>
        </CardContent>
      </Card>
    )
  }

  if (!result) {
    return (
      <Card className="h-full flex flex-col">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <CheckCircle2 className="w-5 h-5 text-primary" />
            Diagnosis Result
          </CardTitle>
        </CardHeader>
        <CardContent className="flex-1 flex items-center justify-center">
          {message ? (
            <div className="text-center text-muted-foreground max-w-sm">
              <AlertTriangle className="w-16 h-16 mx-auto mb-4 text-warning" />
              <p className="font-medium text-foreground">Prediction Unavailable</p>
              <p className="text-sm mt-2">{message}</p>
            </div>
          ) : (
            <div className="text-center text-muted-foreground">
              <ImageIcon className="w-16 h-16 mx-auto mb-4 opacity-30" />
              <p>Upload a leaf image to see the diagnosis result</p>
            </div>
          )}
        </CardContent>
      </Card>
    )
  }

  const isLowConfidence = result.confidence < 60
  const isHealthy = result.severity === "None"

  return (
    <Card className={cn(
      "transition-all duration-300",
      isLowConfidence && "border-warning/50",
      isHealthy && "border-success/50"
    )}>
      <CardHeader>
        <CardTitle className="flex items-center justify-between">
          <span className="flex items-center gap-2">
            {isHealthy ? (
              <CheckCircle2 className="w-5 h-5 text-success" />
            ) : isLowConfidence ? (
              <AlertTriangle className="w-5 h-5 text-warning" />
            ) : (
              <AlertTriangle className="w-5 h-5 text-destructive" />
            )}
            Diagnosis Result
          </span>
          <Badge className={getSeverityColor(result.severity)}>
            {result.severity === "None" ? "Healthy" : result.severity}
          </Badge>
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Low Confidence Warning */}
        {isLowConfidence && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="p-4 rounded-xl bg-warning/10 border border-warning/30"
          >
            <div className="flex items-start gap-3">
              <AlertTriangle className="w-5 h-5 text-warning shrink-0 mt-0.5" />
              <div>
                <p className="font-medium text-warning">Low Confidence Warning</p>
                <p className="text-sm text-muted-foreground mt-1">
                  Prediction confidence is low. Please upload a clearer image with good lighting and a visible single leaf.
                </p>
              </div>
            </div>
          </motion.div>
        )}

        {/* Main Result */}
        <div className="grid grid-cols-2 gap-4">
          <div className="p-4 rounded-xl bg-secondary/50">
            <p className="text-sm text-muted-foreground">Crop</p>
            <p className="text-lg font-semibold text-foreground">{result.crop}</p>
          </div>
          <div className="p-4 rounded-xl bg-secondary/50">
            <p className="text-sm text-muted-foreground">Disease</p>
            <p className={cn(
              "text-lg font-semibold",
              isHealthy ? "text-success" : "text-destructive"
            )}>
              {result.disease}
            </p>
          </div>
        </div>

        {/* Confidence Score */}
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-sm text-muted-foreground">Confidence Score</span>
            <span className={cn(
              "text-sm font-semibold",
              result.confidence >= 80 ? "text-success" : result.confidence >= 60 ? "text-warning" : "text-destructive"
            )}>
              {result.confidence}%
            </span>
          </div>
          <Progress 
            value={result.confidence} 
            className="h-2"
          />
        </div>

        {/* Status */}
        <div className="p-4 rounded-xl bg-secondary/30 border border-border">
          <p className="text-sm text-muted-foreground mb-1">Status</p>
          <p className={cn("font-semibold", getStatusColor(result.status))}>
            {result.status}
          </p>
        </div>

        {result.detections && result.detections.length > 0 && (
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <p className="text-sm font-medium text-foreground">Detected Regions</p>
              <Badge variant="secondary">{result.detections.length}</Badge>
            </div>
            <div className="space-y-2">
              {result.detections.slice(0, 3).map((detection, index) => (
                <div
                  key={`${detection.className}-${index}`}
                  className="flex items-center justify-between gap-3 rounded-xl border border-border bg-secondary/20 px-3 py-2"
                >
                  <span className="min-w-0 truncate text-sm font-medium text-foreground">
                    {detection.className}
                  </span>
                  <span className="shrink-0 text-sm font-semibold text-primary">
                    {detection.confidence}%
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}

        {(result.productRecommendations?.length || result.productRecommendationNote) && (
          <div className="space-y-3 rounded-xl border border-border bg-secondary/20 p-4">
            <div className="flex items-start gap-3">
              <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-primary/10">
                <PackageCheck className="h-5 w-5 text-primary" />
              </div>
              <div className="min-w-0 flex-1">
                <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                  <p className="font-semibold text-foreground">Bayer Product Guidance</p>
                  {result.productRecommendationSource && (
                    <a
                      href={result.productRecommendationSource}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 text-sm font-medium text-primary hover:underline"
                    >
                      Product list
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  )}
                </div>
                {result.productRecommendationNote && (
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {result.productRecommendationNote}
                  </p>
                )}
              </div>
            </div>

            {result.productRecommendations && result.productRecommendations.length > 0 && (
              <div className="space-y-2">
                {result.productRecommendations.slice(0, 3).map((product) => (
                  <div key={product.name} className="rounded-lg border border-border bg-background/60 p-3">
                    <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
                      <div className="min-w-0">
                        <p className="font-medium text-foreground">{product.name}</p>
                        <p className="mt-1 text-sm text-muted-foreground">{product.relevance}</p>
                      </div>
                      <Badge variant="secondary">{product.category}</Badge>
                    </div>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                      {product.reason}
                    </p>
                    <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
                      {product.safetyNote}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* AI Recommendation */}
        {!isLowConfidence && result.treatment.length > 0 && (
          <div className="p-4 rounded-xl bg-primary/5 border border-primary/20">
            <p className="text-sm font-medium text-primary mb-2">AI Recommendation</p>
            <p className="text-sm text-muted-foreground leading-relaxed">
              The uploaded rice leaf image shows {isHealthy ? "no signs of disease. Continue regular monitoring and maintenance." : `possible symptoms of ${result.crop} ${result.disease}. ${result.treatment[0]} ${result.treatment[1]}`}
            </p>
          </div>
        )}

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-3">
          <Button variant="outline" className="flex-1 rounded-xl" onClick={onScanAnother}>
            <RefreshCw className="w-4 h-4 mr-2" />
            Scan Another
          </Button>
          <Button variant="outline" className="flex-1 rounded-xl" onClick={() => downloadPredictionReport(result)}>
            <Download className="w-4 h-4 mr-2" />
            Download Report
          </Button>
          <Button variant="outline" className="flex-1 rounded-xl" disabled>
            <Save className="w-4 h-4 mr-2" />
            Saved to History
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}

export function ScanPageContent() {
  const [selectedImage, setSelectedImage] = useState<string | null>(null)
  const [isAnalyzing, setIsAnalyzing] = useState(false)
  const [result, setResult] = useState<PredictionResult | null>(null)
  const [message, setMessage] = useState<string | null>(null)

  const handleImageSelect = useCallback((file: File) => {
    const reader = new FileReader()
    reader.onload = async (e) => {
      setSelectedImage(e.target?.result as string)
      setResult(null)
      setMessage(null)
      setIsAnalyzing(true)

      try {
        const uploadResponse = await uploadScanImage(file)

        if (!uploadResponse.success || !uploadResponse.data?.scanImage.id) {
          setMessage(uploadResponse.message)
          return
        }

        const predictionResponse = await requestPrediction({
          scanImageId: uploadResponse.data.scanImage.id,
        })

        if (!predictionResponse.success) {
          setMessage(predictionResponse.message)
          return
        }

        if (predictionResponse.data?.prediction) {
          setResult(predictionResponse.data.prediction)
          setMessage(predictionResponse.data.prediction.message ?? null)
          return
        }

        setMessage("The backend completed the request but did not return a prediction.")
      } catch {
        setMessage("Unable to reach the backend. Please make sure the API server is running.")
      } finally {
        setIsAnalyzing(false)
      }
    }
    reader.readAsDataURL(file)
  }, [])

  const handleClear = useCallback(() => {
    setSelectedImage(null)
    setResult(null)
    setMessage(null)
    setIsAnalyzing(false)
  }, [])

  return (
    <div className="space-y-8">
      <div className="text-center">
        <h1 className="text-3xl md:text-4xl font-bold mb-4">
          Scan Your <span className="text-primary">Rice Leaf</span>
        </h1>
        <p className="text-muted-foreground max-w-2xl mx-auto">
          Upload a clear rice leaf image to detect supported rice diseases. The result includes
          confidence, disease guidance, and Bayer Pakistan product suggestions where appropriate.
        </p>
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        <ImageUpload
          onImageSelect={handleImageSelect}
          selectedImage={selectedImage}
          isAnalyzing={isAnalyzing}
          onClear={handleClear}
        />
        <PredictionResultCard
          result={result}
          isLoading={isAnalyzing}
          message={message}
          onScanAnother={handleClear}
        />
      </div>

      {/* Disease Details Section */}
      {result && !isAnalyzing && result.severity !== "None" && (
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <DiseaseDetailsAccordion result={result} />
        </motion.div>
      )}
    </div>
  )
}
