/** Service hubs that earn their own URL. Every other location URL 308s to a parent. */
export const KEEP_COMMERCIAL_HUBS = new Set([
  "commercial-cement-flooring",
  "commercial-concrete-leveling",
  "commercial-concrete-repair",
  "tilt-up-concrete-construction",
  "warehouse-concrete-floor",
])

export function commercialHubTarget(serviceId?: string): string {
  if (serviceId && KEEP_COMMERCIAL_HUBS.has(serviceId)) {
    return `/commercial-locations/${serviceId}`
  }
  return "/commercial-concrete"
}
