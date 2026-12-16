import type { CityEnrichment } from "@/lib/data/city-enrichment"
import type { FloridaCity } from "@/lib/data/florida-data"
import type { SlotContext } from "@/lib/seo/pseo-engine"


export function buildPseoContext(params: {
  keyword: string
  serviceName: string
  city: FloridaCity
  enrich: CityEnrichment
  audience: "business owners" | "homeowners"
}): SlotContext {
  const { keyword, serviceName, city, enrich, audience } = params
  const rawCounty = city.county ?? enrich.county
  const cityCounty = rawCounty ? rawCounty.replace(/\s+County$/i, "") : undefined
  const landmarks = (city.landmarks?.length ? city.landmarks : enrich.landmarks) ?? []
  const industries = enrich.majorIndustries ?? []
  const universities = enrich.universities ?? []
  const population = city.population ?? enrich.population

  return {
    keyword,
    keywordCap: keyword.charAt(0).toUpperCase() + keyword.slice(1),
    service: serviceName,
    city: city.city,
    county: cityCounty ? `${cityCounty} County` : city.state,
    state: city.state,
    zip: city.zipCode,
    population: population?.toLocaleString() ?? (audience === "homeowners" ? "25,000+" : "50,000+"),
    audience,
    landmark: landmarks[0] ?? `downtown ${city.city}`,
    companyPhrase: "Hooper & Sons",
    metro: enrich.metro ?? "",
    region: enrich.region ?? "Florida",
    medianIncome: enrich.medianHouseholdIncome
      ? `$${enrich.medianHouseholdIncome.toLocaleString()}`
      : "",
    majorIndustries: industries.slice(0, 4).join(", "),
    primaryIndustry: industries[0] ?? "",
    secondaryIndustry: industries[1] ?? "",
    universities: universities.slice(0, 3).join(", "),
    primaryUniversity: universities[0] ?? "",
    landmarksList: landmarks.slice(0, 4).join(", "),
  }
}
