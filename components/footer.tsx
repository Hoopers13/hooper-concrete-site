import Link from "next/link"
import { asset } from "@/lib/media"

export function Footer() {
  return (
    <footer className="bg-card border-t border-border">
  <div className="container mx-auto px-4 py-6">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center justify-center mb-4">
                <div className="flex items-center">
                  <img
                      src={asset("/Hooper-and-Sons-Concrete-01.png")}
                      alt="Hooper & Sons logo"
                      className="w-[144px] md:w-[200px] lg:w-[300px] h-auto object-contain aspect-[3/1]"
                    />
                </div>
              </div>
              <p className="text-muted-foreground mb-4 text-center">
                Florida concrete construction for commercial and residential projects.
              </p>
              <p className="text-sm text-muted-foreground text-center">Licensed & Insured</p>
            </div>

          <div>
            <h4 className="font-semibold mb-4">Services</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link
                  href="/commercial-concrete"
                  className="text-muted-foreground hover:text-primary transition-colors"
                >
                  Commercial Concrete
                </Link>
              </li>
              <li>
                <Link
                  href="/residential-concrete"
                  className="text-muted-foreground hover:text-primary transition-colors"
                >
                  Residential Concrete
                </Link>
              </li>
              <li>
                <Link href="/gallery" className="text-muted-foreground hover:text-primary transition-colors">
                  Project Gallery
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Company</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/about" className="text-muted-foreground hover:text-primary transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/testimonials" className="text-muted-foreground hover:text-primary transition-colors">
                  Why Choose Us
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-muted-foreground hover:text-primary transition-colors">
                  Contact
                </Link>
              </li>
              <li>
                <Link href="/privacy" className="text-muted-foreground hover:text-primary transition-colors">
                  Privacy Policy
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Service Areas</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>
                <Link href="/commercial-concrete" className="hover:text-primary transition-colors">
                  Commercial Concrete
                </Link>
              </li>
              <li>
                <Link href="/residential-concrete" className="hover:text-primary transition-colors">
                  Residential Concrete
                </Link>
              </li>
              <li>
                <Link href="/concrete-contractor-tampa" className="hover:text-primary transition-colors">
                  Tampa
                </Link>
              </li>
              <li>
                <Link href="/sitemap.xml" className="hover:text-primary transition-colors">
                  Sitemap
                </Link>
              </li>
            </ul>
            <div className="mt-4">
              <p className="text-sm font-medium">Call Today</p>
              <p className="text-lg font-bold text-primary">(352) 234-4191</p>
            </div>
          </div>
        </div>

        <div className="mt-1 text-center">

        </div>
        <div className="border-t border-border pt-1 text-center">
                    <div className="text-sm text-muted-foreground leading-relaxed mb-1">
            16297 Cortez Blvd, Brooksville, FL 34601 | LIC SCC131153462<br />
          </div>
          <p className="text-sm text-muted-foreground">
            © {new Date().getFullYear()} Hooper & Sons Concrete Construction. All rights reserved. Site by <a href="https://lessermedia.com">Lesser Media</a>
          </p>
        </div>
      </div>
    </footer>
  )
}
