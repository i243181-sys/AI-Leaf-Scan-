import Link from "next/link"
import { Leaf, Github, Instagram, Mail } from "lucide-react"

export function Footer() {
  return (
    <footer className="bg-card border-t border-border">
      <div className="container mx-auto px-4 lg:px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="space-y-4">
            <Link href="/" className="flex items-center gap-2">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary to-success flex items-center justify-center">
                <Leaf className="w-6 h-6 text-primary-foreground" />
              </div>
              <span className="text-xl font-bold">
                Leaf<span className="text-primary">Scan</span> AI
              </span>
            </Link>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Rice leaf disease screening with Roboflow detection and Bayer Pakistan product guidance.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold mb-4 text-foreground">Quick Links</h4>
            <ul className="space-y-2">
              <li>
                <Link href="/scan" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                  Scan Rice Leaf
                </Link>
              </li>
              <li>
                <Link href="/crops" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                  Detection Scope
                </Link>
              </li>
              <li>
                <Link href="/guide" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                  Rice Disease Guide
                </Link>
              </li>
              <li>
                <Link href="/dashboard" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                  Dashboard
                </Link>
              </li>
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h4 className="font-semibold mb-4 text-foreground">Resources</h4>
            <ul className="space-y-2">
              <li>
                <Link href="/about" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                  About Project
                </Link>
              </li>
              <li>
                <span className="text-sm text-muted-foreground">
                  Roboflow Rice Model
                </span>
              </li>
              <li>
                <span className="text-sm text-muted-foreground">
                  Bayer Pakistan Products
                </span>
              </li>
              <li>
                <span className="text-sm text-muted-foreground">
                  Label-Check Safety Notes
                </span>
              </li>
            </ul>
          </div>

          {/* Connect */}
          <div>
            <h4 className="font-semibold mb-4 text-foreground">Connect</h4>
            <div className="flex gap-3">
              <a
                href="https://github.com/i243181-sys/first.git"
                target="_blank"
                rel="noreferrer"
                className="w-10 h-10 rounded-xl bg-secondary flex items-center justify-center text-muted-foreground hover:text-primary hover:bg-primary/10 transition-all"
                aria-label="GitHub"
              >
                <Github className="w-5 h-5" />
              </a>
              <a
                href="https://www.instagram.com/"
                target="_blank"
                rel="noreferrer"
                className="w-10 h-10 rounded-xl bg-secondary flex items-center justify-center text-muted-foreground hover:text-primary hover:bg-primary/10 transition-all"
                aria-label="Instagram"
              >
                <Instagram className="w-5 h-5" />
              </a>
              <a
                href="https://mail.google.com/mail/?view=cm&fs=1&to=mugheesh90%40gmail.com&su=LeafScan%20AI%20Inquiry"
                target="_blank"
                rel="noreferrer"
                className="w-10 h-10 rounded-xl bg-secondary flex items-center justify-center text-muted-foreground hover:text-primary hover:bg-primary/10 transition-all"
                aria-label="Email"
              >
                <Mail className="w-5 h-5" />
              </a>
            </div>
            <p className="text-sm text-muted-foreground mt-4">
              Have questions? Reach out to Mughees Haider.
            </p>
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-12 pt-8 border-t border-border flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-muted-foreground">
            © 2026 LeafScan AI. All rights reserved.
          </p>
          <p className="text-sm text-muted-foreground">
            Developed by Mughees Haider.
          </p>
        </div>
      </div>
    </footer>
  )
}
