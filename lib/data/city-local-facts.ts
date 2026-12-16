import type { CityEnrichment } from "./city-enrichment"
import { CITY_ENRICHMENT } from "./city-enrichment"

/**
 * Industries and colleges for cities the location-database export left blank.
 * Public colleges are named only where a campus exists; "(nearby)" means the
 * campus serves the county but is not inside the city limits.
 * Industries are the established local base (healthcare, tourism, agriculture, and so on),
 * not invented employer counts.
 */
export const CITY_LOCAL_FACTS: Record<string, Pick<CityEnrichment, "majorIndustries" | "universities">> = {
  "bradenton-fl": {
    majorIndustries: ["Healthcare", "Tourism", "Manufacturing", "Education"],
    universities: ["State College of Florida, Manatee-Sarasota", "Keiser University (Bradenton)"],
  },
  "hollywood-fl": {
    majorIndustries: ["Tourism", "Healthcare", "Hospitality", "Retail"],
    universities: ["Broward College", "Nova Southeastern University (nearby)"],
  },
  "homestead-fl": {
    majorIndustries: ["Agriculture", "Aviation", "Tourism", "Retail"],
    universities: ["Miami Dade College Homestead Campus"],
  },
  "kissimmee-fl": {
    majorIndustries: ["Tourism", "Hospitality", "Retail", "Construction"],
    universities: ["Valencia College Osceola Campus", "University of Central Florida (nearby)"],
  },
  "lauderhill-fl": {
    majorIndustries: ["Healthcare", "Retail", "Professional services", "Construction"],
    universities: ["Broward College (nearby)", "Nova Southeastern University (nearby)"],
  },
  "miami-beach-fl": {
    majorIndustries: ["Tourism", "Hospitality", "Real estate", "Retail"],
    universities: ["Florida International University (nearby)", "Miami Dade College (nearby)"],
  },
  "ocala-fl": {
    majorIndustries: ["Equine", "Healthcare", "Distribution", "Manufacturing"],
    universities: ["College of Central Florida"],
  },
  "palm-bay-fl": {
    majorIndustries: ["Aerospace", "Healthcare", "Manufacturing", "Retail"],
    universities: ["Eastern Florida State College"],
  },
  "palm-coast-fl": {
    majorIndustries: ["Healthcare", "Construction", "Tourism", "Retail"],
    universities: ["Daytona State College Palm Coast Campus"],
  },
  "plantation-fl": {
    majorIndustries: ["Healthcare", "Professional services", "Retail", "Finance"],
    universities: ["Nova Southeastern University (nearby)", "Broward College (nearby)"],
  },
  "port-st-lucie-fl": {
    majorIndustries: ["Healthcare", "Life sciences", "Construction", "Retail"],
    universities: ["Indian River State College", "Keiser University (Port St. Lucie)"],
  },
  "sunrise-fl": {
    majorIndustries: ["Retail", "Healthcare", "Hospitality", "Professional services"],
    universities: ["Broward College (nearby)"],
  },
  "aripeka-fl": {
    majorIndustries: ["Fishing", "Tourism", "Retail"],
    universities: ["Pasco-Hernando State College (nearby)"],
  },
  "bardmoor-fl": {
    majorIndustries: ["Healthcare", "Retail", "Residential services"],
    universities: ["St. Petersburg College (nearby)"],
  },
  "bay-pines-fl": {
    majorIndustries: ["Healthcare", "Government", "Retail"],
    universities: ["St. Petersburg College (nearby)"],
  },
  "bayonet-point-fl": {
    majorIndustries: ["Healthcare", "Retail", "Residential services"],
    universities: ["Pasco-Hernando State College (nearby)"],
  },
  "beacon-square-fl": {
    majorIndustries: ["Retail", "Healthcare", "Construction"],
    universities: ["Pasco-Hernando State College (nearby)"],
  },
  "belleair-fl": {
    majorIndustries: ["Real estate", "Professional services", "Healthcare", "Retail"],
    universities: ["St. Petersburg College (nearby)"],
  },
  "belleair-beach-fl": {
    majorIndustries: ["Tourism", "Real estate", "Marine services"],
    universities: ["St. Petersburg College (nearby)"],
  },
  "belleair-bluffs-fl": {
    majorIndustries: ["Retail", "Real estate", "Professional services"],
    universities: ["St. Petersburg College (nearby)"],
  },
  "brooksville-fl": {
    majorIndustries: ["Healthcare", "County government", "Retail", "Construction"],
    universities: ["Pasco-Hernando State College (Brooksville)"],
  },
  "crystal-river-fl": {
    majorIndustries: ["Tourism", "Healthcare", "Utilities", "Retail"],
    universities: ["College of Central Florida (Citrus campus, nearby)"],
  },
  "dade-city-fl": {
    majorIndustries: ["Agriculture", "County government", "Tourism", "Healthcare"],
    universities: ["Pasco-Hernando State College (Dade City)"],
  },
  "dunedin-fl": {
    majorIndustries: ["Tourism", "Healthcare", "Retail", "Marine services"],
    universities: ["St. Petersburg College (nearby)"],
  },
  "east-lake-fl": {
    majorIndustries: ["Professional services", "Healthcare", "Retail"],
    universities: ["St. Petersburg College (nearby)"],
  },
  "elfers-fl": {
    majorIndustries: ["Retail", "Healthcare", "Construction"],
    universities: ["Pasco-Hernando State College (nearby)"],
  },
  "floral-city-fl": {
    majorIndustries: ["Agriculture", "Tourism", "Retail"],
    universities: ["College of Central Florida (Citrus campus, nearby)"],
  },
  "holiday-fl": {
    majorIndustries: ["Retail", "Healthcare", "Tourism"],
    universities: ["Pasco-Hernando State College (nearby)"],
  },
  "hudson-fl": {
    majorIndustries: ["Healthcare", "Tourism", "Fishing", "Retail"],
    universities: ["Pasco-Hernando State College (nearby)"],
  },
  "indian-rocks-beach-fl": {
    majorIndustries: ["Tourism", "Hospitality", "Real estate", "Marine services"],
    universities: ["St. Petersburg College (nearby)"],
  },
  "indian-shores-fl": {
    majorIndustries: ["Tourism", "Real estate", "Hospitality"],
    universities: ["St. Petersburg College (nearby)"],
  },
  "inverness-fl": {
    majorIndustries: ["Healthcare", "County government", "Tourism", "Retail"],
    universities: ["College of Central Florida (Citrus campus, nearby)"],
  },
  "kenneith-city-fl": {
    majorIndustries: ["Retail", "Healthcare", "Residential services"],
    universities: ["St. Petersburg College (nearby)"],
  },
  "land-o-lakes-fl": {
    majorIndustries: ["Construction", "Healthcare", "Retail", "Professional services"],
    universities: ["Pasco-Hernando State College (nearby)"],
  },
  "lutz-fl": {
    majorIndustries: ["Healthcare", "Education", "Retail", "Construction"],
    universities: ["Hillsborough Community College (nearby)", "University of South Florida (nearby)"],
  },
  "madeira-beach-fl": {
    majorIndustries: ["Tourism", "Marine services", "Hospitality", "Charter fishing"],
    universities: ["St. Petersburg College (nearby)"],
  },
  "new-port-richey-fl": {
    majorIndustries: ["Healthcare", "Retail", "Government", "Tourism"],
    universities: ["Pasco-Hernando State College (New Port Richey)"],
  },
  "odessa-fl": {
    majorIndustries: ["Agriculture", "Equestrian", "Construction", "Distribution"],
    universities: ["Hillsborough Community College (nearby)"],
  },
  "oldsmar-fl": {
    majorIndustries: ["Healthcare", "Light manufacturing", "Retail", "Professional services"],
    universities: ["St. Petersburg College (nearby)"],
  },
  "palm-harbor-fl": {
    majorIndustries: ["Healthcare", "Retail", "Professional services", "Marine services"],
    universities: ["St. Petersburg College (nearby)"],
  },
  "pinellas-park-fl": {
    majorIndustries: ["Manufacturing", "Healthcare", "Retail", "Distribution"],
    universities: ["St. Petersburg College (nearby)"],
  },
  "port-richey-fl": {
    majorIndustries: ["Tourism", "Healthcare", "Retail", "Marine services"],
    universities: ["Pasco-Hernando State College (nearby)"],
  },
  "redington-beach-fl": {
    majorIndustries: ["Tourism", "Real estate", "Hospitality"],
    universities: ["St. Petersburg College (nearby)"],
  },
  "redington-shores-fl": {
    majorIndustries: ["Tourism", "Real estate", "Marine services"],
    universities: ["St. Petersburg College (nearby)"],
  },
  "ridgecrest-fl": {
    majorIndustries: ["Healthcare", "Retail", "Residential services"],
    universities: ["St. Petersburg College (nearby)"],
  },
  "safety-harbor-fl": {
    majorIndustries: ["Healthcare", "Tourism", "Retail", "Professional services"],
    universities: ["St. Petersburg College (nearby)"],
  },
  "seminole-fl": {
    majorIndustries: ["Healthcare", "Retail", "Marine services", "Residential services"],
    universities: ["St. Petersburg College Seminole Campus"],
  },
  "spring-hill-fl": {
    majorIndustries: ["Healthcare", "Retail", "Construction"],
    universities: ["Pasco-Hernando State College (Spring Hill)"],
  },
  "st-pete-beach-fl": {
    majorIndustries: ["Tourism", "Hospitality", "Real estate"],
    universities: ["University of South Florida St. Petersburg (nearby)", "St. Petersburg College (nearby)"],
  },
  "tarpon-springs-fl": {
    majorIndustries: ["Tourism", "Marine services", "Healthcare", "Retail"],
    universities: ["St. Petersburg College Tarpon Springs Campus"],
  },
  "treasure-island-fl": {
    majorIndustries: ["Tourism", "Hospitality", "Real estate"],
    universities: ["St. Petersburg College (nearby)"],
  },
  "trinity-fl": {
    majorIndustries: ["Healthcare", "Retail", "Professional services", "Construction"],
    universities: ["Pasco-Hernando State College (nearby)"],
  },
  "wesley-chapel-fl": {
    majorIndustries: ["Healthcare", "Retail", "Construction", "Professional services"],
    universities: ["Pasco-Hernando State College (Wesley Chapel)"],
  },
  "zephyrhills-fl": {
    majorIndustries: ["Healthcare", "Tourism", "Beverage bottling", "Retail"],
    universities: ["Pasco-Hernando State College (nearby)"],
  },
}

export function getCityEnrichment(slug: string): CityEnrichment {
  const base = CITY_ENRICHMENT[slug] ?? {}
  const extra = CITY_LOCAL_FACTS[slug]
  if (!extra) return base
  return {
    ...base,
    majorIndustries: base.majorIndustries?.length ? base.majorIndustries : extra.majorIndustries,
    universities: base.universities?.length ? base.universities : extra.universities,
  }
}
