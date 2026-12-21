"use client"

import Link from "next/link"
import { useState, useEffect, type ReactNode } from "react"
import { usePathname } from "next/navigation"
import { Button } from "@/components/ui/button"
import { asset } from "@/lib/media"

/* Inline icons (lucide "truck" / "arrow-up-right" paths) so the cross-site link
   costs no extra bundle weight. */
function IconBase({ className, children }: { className?: string; children: ReactNode }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      {children}
    </svg>
  )
}

function TruckIcon({ className }: { className?: string }) {
  return (
    <IconBase className={className}>
      <path d="M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2" />
      <path d="M15 18H9" />
      <path d="M19 18h2a1 1 0 0 0 1-1v-3.65a1 1 0 0 0-.22-.624l-3.48-4.35A1 1 0 0 0 17.52 8H14" />
      <circle cx="17" cy="18" r="2" />
      <circle cx="7" cy="18" r="2" />
    </IconBase>
  )
}

function ArrowUpRightIcon({ className }: { className?: string }) {
  return (
    <IconBase className={className}>
      <path d="M7 7h10v10" />
      <path d="M7 17 17 7" />
    </IconBase>
  )
}

export function Navigation() {
  const [isOpen, setIsOpen] = useState(false)
  const pathname = usePathname()

  useEffect(() => {
    setIsOpen(false)
    window.scrollTo(0, 0)
  }, [pathname])

  return (
    <nav className="bg-background border-b border-border">
      {/* Cross-site bar: sister company (dumpster rental / demolition / site work).
          Desktop only — on mobile this link folds into the hamburger menu below. */}
      <div className="hidden md:block bg-primary text-primary-foreground">
        <div className="container mx-auto px-4">
          <div className="flex h-9 items-center justify-end">
            <a
              href="https://hooper-services.com"
              target="_blank"
              rel="noopener"
              className="group inline-flex items-center gap-1.5 whitespace-nowrap text-xs text-primary-foreground/85 hover:text-primary-foreground transition-colors"
            >
              <TruckIcon className="h-3.5 w-3.5 shrink-0" />
              <span className="hidden lg:inline">Need dumpster rental, demolition, or site work?</span>
              <span className="font-semibold underline decoration-primary-foreground/30 underline-offset-2 transition-colors group-hover:decoration-current">
                Visit Hoopers Construction Services
              </span>
              <ArrowUpRightIcon className="h-3.5 w-3.5 shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4">
      <div className="flex items-center justify-between">
                <Link href="/" className="flex items-center pr-4">
                <div className="flex items-center">
                              <img
                                src={asset("/Hooper-and-Sons-Concrete-01.png")}
                                alt="Hooper & Sons logo"
                                className="w-[144px] md:w-[200px] lg:w-[300px] h-auto object-contain aspect-[3/1]"
                              />
                </div>
                </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            <Link href="/" className="text-foreground hover:text-primary transition-colors">
              Home
            </Link>
            <Link href="/commercial-concrete" className="text-foreground hover:text-primary transition-colors">
              Commercial
            </Link>
            <Link href="/residential-concrete" className="text-foreground hover:text-primary transition-colors">
              Residential
            </Link>
            <Link href="/gallery" className="text-foreground hover:text-primary transition-colors">
              Gallery
            </Link>
            <Link href="/testimonials" className="text-foreground hover:text-primary transition-colors">
              Why Choose Us
            </Link>
            <Link href="/about" className="text-foreground hover:text-primary transition-colors">
              About
            </Link>
            <Link href="/contact" className="text-foreground hover:text-primary transition-colors">
              Contact
            </Link>
            <Button asChild className="bg-accent hover:bg-accent/90">
              <Link href="/contact">Get Quote</Link>
            </Button>
          </div>

          {/* Mobile menu button */}
          <button className="md:hidden" onClick={() => setIsOpen(!isOpen)} aria-label="Toggle menu">
            <div className="w-6 h-6 flex flex-col justify-center items-center">
              <span
                className={`bg-foreground block transition-all duration-300 ease-out h-0.5 w-6 rounded-sm ${isOpen ? "rotate-45 translate-y-1" : "-translate-y-0.5"}`}
              ></span>
              <span
                className={`bg-foreground block transition-all duration-300 ease-out h-0.5 w-6 rounded-sm my-0.5 ${isOpen ? "opacity-0" : "opacity-100"}`}
              ></span>
              <span
                className={`bg-foreground block transition-all duration-300 ease-out h-0.5 w-6 rounded-sm ${isOpen ? "-rotate-45 -translate-y-1" : "translate-y-0.5"}`}
              ></span>
            </div>
          </button>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="md:hidden py-4 border-t border-border">
            <div className="flex flex-col space-y-4">
              <Link href="/" className="text-foreground hover:text-primary transition-colors">
                Home
              </Link>
              <Link href="/commercial-concrete" className="text-foreground hover:text-primary transition-colors">
                Commercial
              </Link>
              <Link href="/residential-concrete" className="text-foreground hover:text-primary transition-colors">
                Residential
              </Link>
              <Link href="/gallery" className="text-foreground hover:text-primary transition-colors">
                Gallery
              </Link>
              <Link href="/testimonials" className="text-foreground hover:text-primary transition-colors">
                Why Choose Us
              </Link>
              <Link href="/about" className="text-foreground hover:text-primary transition-colors">
                About
              </Link>
              <Link href="/contact" className="text-foreground hover:text-primary transition-colors">
                Contact
              </Link>
              <Button asChild className="bg-accent hover:bg-accent/90 w-fit">
                <Link href="/contact">Get Quote</Link>
              </Button>

              {/* Sister company — desktop shows this in the bar above the nav */}
              <a
                href="https://hooper-services.com"
                target="_blank"
                rel="noopener"
                className="group flex items-start gap-2 border-t border-border pt-4 text-foreground hover:text-primary transition-colors"
              >
                <TruckIcon className="h-4 w-4 shrink-0 mt-0.5" />
                <span className="flex-1">
                  Visit <span className="font-semibold">Hoopers Construction Services</span>
                  <span className="block text-xs text-muted-foreground">
                    Dumpster rental · demolition · site work
                  </span>
                </span>
                <ArrowUpRightIcon className="h-4 w-4 shrink-0 mt-0.5 opacity-60" />
              </a>
            </div>
          </div>
        )}
      </div>
    </nav>
  )
}
