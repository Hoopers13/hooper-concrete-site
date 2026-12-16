// Curated, stable links to industry standards bodies and code/licensing
// authorities. Drawn deterministically per page so the graph never flaps.

import { seededDraw } from "@/lib/seo/pseo-engine"

export interface AuthorityCitation {
  href: string
  label: string
}

const AUTHORITY_CITATIONS: AuthorityCitation[] = [
  { href: "https://www.myfloridalicense.com/wl11.asp", label: "Verify a Florida contractor license (DBPR)" },
  { href: "https://www.floridabuilding.org/", label: "Florida Building Code (Florida Building Commission)" },
  { href: "https://www.concrete.org/", label: "American Concrete Institute (ACI) standards" },
  { href: "https://www.nrmca.org/", label: "National Ready Mixed Concrete Association (NRMCA)" },
  { href: "https://www.acpa.org/", label: "American Concrete Pavement Association (ACPA)" },
  { href: "https://www.cement.org/", label: "Portland Cement Association (PCA) resources" },
  { href: "https://www.osha.gov/concrete-masonry-construction", label: "OSHA concrete & masonry safety standards" },
  { href: "https://www.astm.org/products-services/standards-and-publications/standards/concrete-and-aggregates-standards.html", label: "ASTM concrete & aggregates standards" },
]

export function authorityCitations(seed: string, count = 3): AuthorityCitation[] {
  return seededDraw(AUTHORITY_CITATIONS, count, seed + ":cite")
}
