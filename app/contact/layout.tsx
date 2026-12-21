import type { Metadata } from "next"
import { asset } from "@/lib/media"

export const metadata: Metadata = {
  title: "Contact Us - Free Estimates",
  description:
    "Contact Hooper & Sons for free concrete estimates. 24-hour response. Call (352) 234-4191. Serving all Florida.",
  openGraph: {
    title: "Contact Hooper & Sons - Free Concrete Estimates",
    description:
      "Contact Florida's premier concrete company. Free estimates, 24-hour response. Serving all of Florida.",
    url: "https://www.hooperandsonsconcrete.com/contact",
    images: [
      {
        url: asset("/retail-construction.png"),
        width: 1200,
        height: 630,
        alt: "Contact Hooper & Sons",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Contact Hooper & Sons - Free Concrete Estimates",
    description:
      "Contact Florida's premier concrete company. Free estimates, 24-hour response.",
    images: [asset("/retail-construction.png")],
  },
  alternates: {
  canonical: "https://www.hooperandsonsconcrete.com/contact",
  },
}

export default function ContactLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const contactSchema = {
    "@context": "https://schema.org",
    "@type": "ContactPage",
    "@id": "https://www.hooperandsonsconcrete.com/contact#contactpage",
    name: "Contact Hooper & Sons",
    description: "Contact Florida's premier concrete construction company for free estimates and consultations.",
    url: "https://www.hooperandsonsconcrete.com/contact",
    mainEntity: {
      "@type": "LocalBusiness",
      "@id": "https://www.hooperandsonsconcrete.com/#organization",
      name: "Hooper & Sons",
      image: "https://www.hooperandsonsconcrete.com/Hooper-and-Sons-Concrete-01.png",
      logo: "https://www.hooperandsonsconcrete.com/Hooper-and-Sons-Concrete-01.png",
      telephone: "(352) 234-4191",
      email: "estimating@hooperandsonsconcrete.com",
      address: {
        "@type": "PostalAddress",
        streetAddress: "16297 Cortez Blvd",
        addressLocality: "Brooksville",
        addressRegion: "FL",
        postalCode: "34601",
        addressCountry: "US",
      },
      openingHours: ["Mo-Fr 07:00-17:00", "Sa 08:00-14:00"],
      serviceArea: {
        "@type": "State",
        name: "Florida",
      },
    },
  }

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: "How can I contact Hooper & Sons for a concrete project?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "You can contact Hooper & Sons by calling (352) 234-4191, emailing estimating@hooperandsonsconcrete.com, or filling out our online contact form. We provide free consultations and estimates for all concrete construction projects throughout Florida.",
        },
      },
      {
        "@type": "Question",
        name: "How quickly will Hooper & Sons respond to my quote request?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "We respond to all quote requests within 24 hours. For urgent projects, you can call us directly at (352) 234-4191 for immediate assistance and faster response times.",
        },
      },
      {
        "@type": "Question",
        name: "What information should I include when requesting a concrete construction quote?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Please include your project type (commercial or residential), location in Florida, project size, timeline, and any specific requirements. The more details you provide, the more accurate your estimate will be.",
        },
      },
      {
        "@type": "Question",
        name: "Does Hooper & Sons provide free estimates for concrete projects?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Yes, we provide free, no-obligation estimates for all concrete construction projects throughout Florida. Contact us by phone, email, or our online form to schedule your free consultation.",
        },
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
        name: "Contact Us",
        item: "https://www.hooperandsonsconcrete.com/contact",
      },
    ],
  }

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(contactSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      {children}
    </>
  )
}
