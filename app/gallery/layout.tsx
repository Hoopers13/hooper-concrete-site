import type { Metadata } from "next"
import { asset } from "@/lib/media"

export const metadata: Metadata = {
  title: "Project Gallery",
  description:
    "Concrete construction portfolio: tilt-up buildings, driveways, foundations, decorative concrete. 20+ years of Florida projects.",
  openGraph: {
    title: "Project Gallery | Hooper & Sons Concrete",
    description:
      "Concrete construction portfolio: tilt-up buildings, driveways, foundations across Florida.",
    url: "https://www.hooperandsonsconcrete.com/gallery",
    images: [
      {
        url: asset("/modern-warehouse-tilt-up.png"),
        width: 1200,
        height: 630,
        alt: "Hooper & Sons Concrete Construction Projects",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Project Gallery | Hooper & Sons Concrete",
    description:
      "Concrete construction portfolio: tilt-up buildings, driveways, foundations.",
    images: [asset("/modern-warehouse-tilt-up.png")],
  },
  alternates: {
    canonical: "https://www.hooperandsonsconcrete.com/gallery",
  },
}

export default function GalleryLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const imageGallerySchema = {
    "@context": "https://schema.org",
    "@type": "ImageGallery",
    "@id": "https://www.hooperandsonsconcrete.com/gallery#imagegallery",
    name: "Hooper & Sons Project Gallery",
    description: "Portfolio of completed concrete construction projects across Florida",
    url: "https://www.hooperandsonsconcrete.com/gallery",
    publisher: {
      "@type": "LocalBusiness",
      "@id": "https://www.hooperandsonsconcrete.com/#organization",
      name: "Hooper & Sons",
      image: ["https://www.hooperandsonsconcrete.com/retail-construction.png"],
      logo: "https://www.hooperandsonsconcrete.com/Hooper-and-Sons-Concrete-01.png",
      telephone: "(352) 234-4191",
    },
    image: [
      {
        "@type": "ImageObject",
        url: "https://www.hooperandsonsconcrete.com/modern-warehouse-tilt-up.png",
        name: "Distribution Center Tilt-Up Construction - Tampa",
        description: "200,000 sq ft tilt-up warehouse with specialized loading dock construction",
        contentLocation: { "@type": "Place", name: "Tampa, Florida" },
      },
      {
        "@type": "ImageObject",
        url: "https://www.hooperandsonsconcrete.com/stamped-concrete-driveway-home.png",
        name: "Stamped Concrete Driveway - Jacksonville",
        description: "Custom stamped concrete driveway with decorative border and integrated walkway design",
        contentLocation: { "@type": "Place", name: "Jacksonville, Florida" },
      },
      {
        "@type": "ImageObject",
        url: "https://www.hooperandsonsconcrete.com/pool-deck-concrete-patio-outdoor-living.png",
        name: "Pool Deck and Patio - Fort Lauderdale",
        description: "Slip-resistant pool deck with integrated patio area and decorative concrete features",
        contentLocation: { "@type": "Place", name: "Fort Lauderdale, Florida" },
      },
    ],
  }

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: "https://www.hooperandsonsconcrete.com",
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Project Gallery",
        item: "https://www.hooperandsonsconcrete.com/gallery",
      },
    ],
  }

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(imageGallerySchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      {children}
    </>
  )
}
