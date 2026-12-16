export interface FloridaCity {
  slug: string
  city: string
  state: string
  lat: number
  lng: number
  zipCode: string
  population?: number
  county?: string
  landmarks?: string[]
}

export interface KeywordData {
  keyword: string
  painPoints: string[]
  benefits: string[]
  localVariations?: string[]
}

export interface CommercialService {
  id: string
  name: string
  keywords: (KeywordData | string)[] // Temporary: allow both types during migration
  description?: string
  averageProjectSize?: string
  typicalClients?: string[]
}

export interface ResidentialService {
  id: string
  name: string
  keywords: (KeywordData | string)[] // Temporary: allow both types during migration
  description?: string
  averageProjectSize?: string
  typicalUseCase?: string[]
}

// Helper function to normalize keywords
export function getKeywordString(keyword: KeywordData | string): string {
  return typeof keyword === 'string' ? keyword : keyword.keyword
}

export function getKeywordData(keyword: KeywordData | string): KeywordData | null {
  return typeof keyword === 'string' ? null : keyword
}

export const COMMERCIAL_CITIES: FloridaCity[] = [
  { 
    slug: "boca-raton-fl", 
    city: "Boca Raton", 
    state: "FL", 
    lat: 26.3683, 
    lng: -80.1289, 
    zipCode: "33431",
    population: 97422,
    county: "Palm Beach County",
    landmarks: ["Town Center at Boca Raton", "Florida Atlantic University", "Boca Raton Airport"]
  },
  { 
    slug: "boynton-beach-fl", 
    city: "Boynton Beach", 
    state: "FL", 
    lat: 26.5318, 
    lng: -80.0906, 
    zipCode: "33435",
    population: 78060,
    county: "Palm Beach County",
    landmarks: ["Boynton Beach Mall", "Oceanfront Park", "Intracoastal Waterway"]
  },
  { 
    slug: "bradenton-fl", 
    city: "Bradenton", 
    state: "FL", 
    lat: 27.4989, 
    lng: -82.5748, 
    zipCode: "34205",
    population: 59439,
    county: "Manatee County",
    landmarks: ["IMG Academy", "Village of the Arts", "Riverwalk"]
  },
  { slug: "cape-coral-fl", city: "Cape Coral", state: "FL", lat: 26.5629, lng: -81.9495, zipCode: "33990" },
  { slug: "clearwater-fl", city: "Clearwater", state: "FL", lat: 27.9659, lng: -82.8001, zipCode: "33755" },
  { slug: "coral-springs-fl", city: "Coral Springs", state: "FL", lat: 26.2712, lng: -80.2706, zipCode: "33071" },
  { slug: "davie-fl", city: "Davie", state: "FL", lat: 26.0765, lng: -80.2331, zipCode: "33314" },
  { slug: "deerfield-beach-fl", city: "Deerfield Beach", state: "FL", lat: 26.3184, lng: -80.0998, zipCode: "33441" },
  { slug: "delray-beach-fl", city: "Delray Beach", state: "FL", lat: 26.4615, lng: -80.0728, zipCode: "33444" },
  { slug: "deltona-fl", city: "Deltona", state: "FL", lat: 28.9005, lng: -81.2637, zipCode: "32725" },
  { slug: "fort-lauderdale-fl", city: "Fort Lauderdale", state: "FL", lat: 26.1224, lng: -80.1373, zipCode: "33301" },
  { slug: "fort-myers-fl", city: "Fort Myers", state: "FL", lat: 26.6406, lng: -81.8723, zipCode: "33901" },
  { slug: "gainesville-fl", city: "Gainesville", state: "FL", lat: 29.6516, lng: -82.3248, zipCode: "32601" },
  { slug: "hialeah-fl", city: "Hialeah", state: "FL", lat: 25.8576, lng: -80.2781, zipCode: "33010" },
  { slug: "hollywood-fl", city: "Hollywood", state: "FL", lat: 26.0112, lng: -80.1495, zipCode: "33019" },
  { slug: "homestead-fl", city: "Homestead", state: "FL", lat: 25.4687, lng: -80.4776, zipCode: "33030" },
  { slug: "jacksonville-fl", city: "Jacksonville", state: "FL", lat: 30.3322, lng: -81.6557, zipCode: "32099" },
  { slug: "kissimmee-fl", city: "Kissimmee", state: "FL", lat: 28.2916, lng: -81.4077, zipCode: "34741" },
  { slug: "lakeland-fl", city: "Lakeland", state: "FL", lat: 28.0395, lng: -81.9498, zipCode: "33801" },
  { slug: "largo-fl", city: "Largo", state: "FL", lat: 27.9095, lng: -82.7873, zipCode: "33770" },
  { slug: "lauderhill-fl", city: "Lauderhill", state: "FL", lat: 26.1403, lng: -80.2131, zipCode: "33313" },
  { slug: "melbourne-fl", city: "Melbourne", state: "FL", lat: 28.0836, lng: -80.6081, zipCode: "32901" },
  { slug: "miami-fl", city: "Miami", state: "FL", lat: 25.7617, lng: -80.1918, zipCode: "33101" },
  { slug: "miami-beach-fl", city: "Miami Beach", state: "FL", lat: 25.7907, lng: -80.13, zipCode: "33139" },
  { slug: "miami-gardens-fl", city: "Miami Gardens", state: "FL", lat: 25.942, lng: -80.2456, zipCode: "33169" },
  { slug: "miramar-fl", city: "Miramar", state: "FL", lat: 25.9723, lng: -80.232, zipCode: "33025" },
  { slug: "ocala-fl", city: "Ocala", state: "FL", lat: 29.1872, lng: -82.1401, zipCode: "34470" },
  { slug: "orlando-fl", city: "Orlando", state: "FL", lat: 28.5383, lng: -81.3792, zipCode: "32801" },
  { slug: "palm-bay-fl", city: "Palm Bay", state: "FL", lat: 28.0345, lng: -80.5887, zipCode: "32905" },
  { slug: "palm-coast-fl", city: "Palm Coast", state: "FL", lat: 29.5845, lng: -81.2078, zipCode: "32137" },
  { slug: "pembroke-pines-fl", city: "Pembroke Pines", state: "FL", lat: 26.002, lng: -80.2962, zipCode: "33024" },
  { slug: "plantation-fl", city: "Plantation", state: "FL", lat: 26.1267, lng: -80.2331, zipCode: "33324" },
  { slug: "pompano-beach-fl", city: "Pompano Beach", state: "FL", lat: 26.2379, lng: -80.1248, zipCode: "33060" },
  { slug: "port-st-lucie-fl", city: "Port St. Lucie", state: "FL", lat: 27.273, lng: -80.3582, zipCode: "34952" },
  { slug: "st-petersburg-fl", city: "St. Petersburg", state: "FL", lat: 27.7676, lng: -82.6403, zipCode: "33701" },
  { slug: "sunrise-fl", city: "Sunrise", state: "FL", lat: 26.1669, lng: -80.2567, zipCode: "33323" },
  { slug: "tallahassee-fl", city: "Tallahassee", state: "FL", lat: 30.4518, lng: -84.2807, zipCode: "32301" },
  { slug: "tampa-fl", city: "Tampa", state: "FL", lat: 27.9506, lng: -82.4572, zipCode: "33602" },
  { slug: "west-palm-beach-fl", city: "West Palm Beach", state: "FL", lat: 26.7153, lng: -80.0534, zipCode: "33401" },
]

export const COMMERCIAL_SERVICES: CommercialService[] = [
  {
    id: "commercial-concrete",
    name: "Commercial Concrete",
    description: "Professional commercial concrete construction for office buildings, retail spaces, warehouses, and industrial facilities.",
    averageProjectSize: "$50,000 - $2,000,000",
    typicalClients: ["Property Developers", "General Contractors", "Retail Chains", "Industrial Companies"],
    keywords: [
      {
        keyword: "commercial concrete",
        painPoints: [
          "Need fast turnaround for commercial deadlines",
          "Require high-strength concrete for heavy loads", 
          "Must meet strict building codes and regulations",
          "Need experienced crews for large-scale projects"
        ],
        benefits: [
          "Licensed commercial concrete specialists",
          "Fast project completion with quality results",
          "Compliant with all Florida building codes",
          "Experienced with large commercial projects"
        ],
      },
      {
        keyword: "commercial concrete contractors",
        painPoints: [
          "Finding reliable contractors for large projects",
          "Ensuring proper licensing and insurance",
          "Getting competitive pricing for commercial work",
          "Need contractors who understand commercial timelines"
        ],
        benefits: [
          "Fully licensed and insured commercial specialists",
          "Competitive pricing with transparent quotes",
          "Proven track record with major developments",
          "Understanding of commercial project requirements"
        ],
      }
    ],
  },
  {
    id: "cement-contractors",
    name: "Cement Contractors",
    description:
      "Licensed commercial cement and concrete placement for pads, structural pours, and site concrete across Florida.",
    averageProjectSize: "$15,000 - $750,000",
    typicalClients: ["General Contractors", "Developers", "Industrial Owners", "Retail Operators"],
    keywords: [
      {
        keyword: "commercial cement contractors",
        painPoints: [
          "Need a cement crew that can hit commercial schedules without sacrificing mix design or joint layout",
          "Previous contractors placed cement too wet or skipped proper cure — surfaces failed under forklift loads",
          "Permitting and special inspections in your county feel like a black box on structural cement work",
          "Bids that lump prep, reinforcement, and pump logistics into one vague line item",
        ],
        benefits: [
          "Commercial cement specialists with engineered mixes, reinforcement schedules, and documented cure plans",
          "Itemized quotes covering sub-base, forms, PSI, joints, and inspection milestones",
          "Experience coordinating with GCs, MEP trades, and inspectors across Florida counties",
          "Licensed (SCC131153462), insured, and staffed for pours from small pads to large continuous placements",
        ],
      },
    ],
  },
  {
    id: "commercial-cement-flooring",
    name: "Commercial Cement Flooring",
    description: "Premium commercial concrete and cement flooring installation, polishing, and finishing for retail spaces, offices, warehouses, and industrial facilities.",
    averageProjectSize: "$20,000 - $400,000",
    typicalClients: ["Retail Chains", "Office Building Managers", "Warehouse Operators", "Restaurant Owners"],
    keywords: [
      {
        keyword: "commercial concrete flooring",
        painPoints: [
          "Current flooring can't withstand heavy foot traffic and is cracking or chipping",
          "Need a floor that looks professional while handling commercial-grade use",
          "Concerned about finding a contractor who can match specific design specifications",
          "Existing epoxy or tile floors are failing and need a more durable replacement"
        ],
        benefits: [
          "High-performance flooring systems rated for 10,000+ PSI commercial loads",
          "Polished concrete options that deliver a showroom finish at a fraction of tile costs",
          "Custom color, aggregate, and finish options to match your brand aesthetic",
          "25+ year lifespan with minimal maintenance compared to tile or epoxy alternatives"
        ],
        localVariations: ["concrete commercial flooring", "commercial polished concrete flooring", "polished concrete commercial flooring"]
      },
      "commercial cement flooring",
      "commercial concrete floor contractors",
      "commercial concrete flooring contractors",
      "industrial concrete flooring"
    ],
  },
  {
    id: "cement-services",
    name: "Cement Services",
    keywords: ["commercial cement services"],
  },
  {
    id: "commercial-cement-slab",
    name: "Commercial Cement Slab",
    description: "Precision commercial concrete slab construction including reinforced slabs, post-tension slabs, and elevated deck systems for Florida commercial buildings.",
    averageProjectSize: "$20,000 - $800,000",
    typicalClients: ["General Contractors", "Warehouse Builders", "Retail Developers", "Industrial Facility Owners"],
    keywords: [
      {
        keyword: "commercial concrete slab",
        painPoints: [
          "Need a slab that can handle heavy equipment and racking loads without cracking",
          "Florida's expansive soil conditions require specialized slab engineering",
          "Previous slabs developed cracks within the first year due to poor joint design",
          "Tight schedule requires large-area pours completed without cold joints"
        ],
        benefits: [
          "Engineered slab-on-grade and elevated slab systems rated for extreme loads",
          "Proper joint layout and reinforcement design to prevent premature cracking",
          "Capable of 300+ cubic yard continuous pours with laser screed finishing",
          "Post-tension slab expertise for long-span parking decks and elevated structures"
        ],
      },
      "commercial cement slab",
      "commercial concrete slab cost",
      "commercial slab"
    ],
  },
  {
    id: "commercial-concrete-construction",
    name: "Commercial Concrete Construction",
    description: "Full-service commercial concrete construction including structural work, site concrete, and specialty pours for new commercial developments across Florida.",
    averageProjectSize: "$100,000 - $5,000,000",
    typicalClients: ["General Contractors", "Commercial Developers", "Property Investment Groups", "Government Agencies"],
    keywords: [
      {
        keyword: "commercial concrete construction",
        painPoints: [
          "Need a concrete subcontractor who can scale for large multi-phase projects",
          "Tight deadlines on commercial builds require reliable scheduling",
          "Must meet Florida Building Code and ACI standards for structural concrete",
          "Coordinating concrete pours with other trades is causing project delays"
        ],
        benefits: [
          "Crews capable of 500+ cubic yard pours for large-scale commercial projects",
          "Dedicated project manager for scheduling coordination with other trades",
          "All structural work designed to meet or exceed ACI 318 and Florida Building Code",
          "20+ year track record of on-time delivery for commercial general contractors"
        ],
      },
      "commercial concrete construction companies"
    ],
  },
  {
    id: "commercial-concrete-curbing",
    name: "Commercial Concrete Curbing",
    keywords: ["commercial concrete curbing"],
  },
  {
    id: "commercial-concrete-cutting",
    name: "Commercial Concrete Cutting",
    keywords: ["commercial concrete cutting"],
  },
  {
    id: "commercial-concrete-demolition",
    name: "Commercial Concrete Demolition",
    description: "Safe and efficient commercial concrete demolition services including selective demolition, slab removal, and structural tear-outs for Florida renovation projects.",
    averageProjectSize: "$10,000 - $250,000",
    typicalClients: ["General Contractors", "Property Developers", "Renovation Companies", "Environmental Remediation Firms"],
    keywords: [
      {
        keyword: "commercial concrete demolition",
        painPoints: [
          "Need precise selective demolition without damaging adjacent structures",
          "Tight urban site with noise, dust, and access restrictions",
          "Existing concrete contains rebar and post-tension cables requiring specialized cutting",
          "Strict environmental regulations for concrete debris disposal and recycling"
        ],
        benefits: [
          "Precision sawing, coring, and robotic demolition to protect surrounding structures",
          "Dust suppression systems and sound barriers for urban commercial sites",
          "Licensed operators trained in post-tension cable detection and safe removal",
          "Full concrete recycling and disposal with environmental compliance documentation"
        ],
      }
    ],
  },
  {
    id: "commercial-concrete-driveways",
    name: "Commercial Concrete Driveways",
    description: "Heavy-duty commercial concrete driveways and aprons designed for truck traffic, fire lanes, and commercial vehicle access across Florida.",
    averageProjectSize: "$15,000 - $200,000",
    typicalClients: ["Commercial Property Owners", "Hotel Chains", "Auto Dealerships", "Fire Departments"],
    keywords: [
      {
        keyword: "commercial concrete driveways",
        painPoints: [
          "Standard residential-grade concrete can't withstand commercial truck and delivery traffic",
          "Existing driveway apron is settling and creating a bump that damages vehicles",
          "Need fire lane concrete that meets local fire code thickness and load requirements",
          "Drainage runoff from driveway causing flooding on adjacent commercial properties"
        ],
        benefits: [
          "8-inch reinforced slabs with doweled joints rated for heavy truck traffic",
          "Proper sub-base preparation and compaction to prevent settlement",
          "Fire lane compliant designs meeting Florida Fire Prevention Code requirements",
          "Integrated drainage solutions to manage stormwater runoff"
        ],
      }
    ],
  },
  {
    id: "commercial-concrete-forming",
    name: "Commercial Concrete Forming",
    keywords: ["commercial concrete forming"],
  },
  {
    id: "commercial-concrete-foundation",
    name: "Commercial Concrete Foundation",
    description: "Engineered commercial concrete foundations including spread footings, mat foundations, grade beams, and deep foundation systems for Florida commercial construction.",
    averageProjectSize: "$50,000 - $1,500,000",
    typicalClients: ["Commercial Developers", "General Contractors", "Structural Engineers", "Industrial Builders"],
    keywords: [
      {
        keyword: "commercial concrete foundation",
        painPoints: [
          "Florida's sandy soil and high water table create foundation engineering challenges",
          "Need a contractor experienced with deep foundations and auger-cast piles",
          "Foundation failures on previous projects are causing structural concerns",
          "Strict load-bearing requirements for multi-story commercial buildings"
        ],
        benefits: [
          "Engineers on staff who understand Florida soil conditions and geotechnical requirements",
          "Experienced with spread footings, mat slabs, grade beams, and auger-cast pile caps",
          "Third-party structural inspections included at every critical pour stage",
          "Designed to meet or exceed Florida Building Code wind uplift and bearing requirements"
        ],
      },
      "commercial foundation contractors"
    ],
  },
  {
    id: "commercial-concrete-installation",
    name: "Commercial Concrete Installation",
    keywords: ["commercial concrete installation"],
  },
  {
    id: "commercial-concrete-leveling",
    name: "Commercial Concrete Leveling",
    description: "Professional commercial concrete leveling and slab jacking services to restore uneven floors, sidewalks, and parking areas for Florida businesses.",
    averageProjectSize: "$3,000 - $75,000",
    typicalClients: ["Property Managers", "Warehouse Operators", "Retail Store Owners", "Office Building Managers"],
    keywords: [
      {
        keyword: "commercial concrete leveling",
        painPoints: [
          "Uneven concrete creating trip hazards and ADA compliance violations",
          "Settling slabs causing racking damage and forklift operation issues in warehouses",
          "Full slab replacement quotes are too expensive for the budget",
          "Previous mudjacking repairs sank again within months"
        ],
        benefits: [
          "Polyurethane foam injection leveling — lifts slabs in hours, not days",
          "70-80% less expensive than full concrete slab replacement",
          "Minimal business disruption with same-day results and light traffic within 15 minutes",
          "Permanent fix with lightweight, waterproof foam that won't wash out or compress"
        ],
      }
    ],
  },
  {
    id: "commercial-concrete-paving",
    name: "Commercial Concrete Paving",
    description: "Commercial concrete paving for parking lots, loading docks, drive lanes, and sidewalks built to withstand Florida's heavy traffic and climate.",
    averageProjectSize: "$25,000 - $500,000",
    typicalClients: ["Shopping Center Owners", "Hotel Operators", "Office Complex Managers", "Municipal Agencies"],
    keywords: [
      {
        keyword: "commercial concrete paving",
        painPoints: [
          "Asphalt parking lots deteriorating rapidly under Florida heat and heavy loads",
          "Need a long-lasting paving solution that minimizes ongoing maintenance costs",
          "ADA accessibility requirements for parking lots and pedestrian walkways",
          "Drainage issues causing standing water and accelerated surface deterioration"
        ],
        benefits: [
          "Concrete paving lasts 2-3x longer than asphalt in Florida's climate",
          "Proper grading and drainage design eliminates standing water issues",
          "Full ADA-compliant detectable warnings, ramps, and accessible routes",
          "Reflective concrete surfaces reduce lighting costs and urban heat island effect"
        ],
      },
      "commercial paving and concrete"
    ],
  },
  {
    id: "commercial-concrete-pouring",
    name: "Commercial Concrete Pouring",
    keywords: ["commercial concrete pouring"],
  },
  {
    id: "commercial-concrete-prices",
    name: "Commercial Concrete Prices",
    keywords: ["commercial concrete prices"],
  },
  {
    id: "commercial-concrete-stairs",
    name: "Commercial Concrete Stairs",
    keywords: ["commercial concrete stairs"],
  },
  {
    id: "commercial-paving-slabs",
    name: "Commercial Paving Slabs",
    keywords: ["commercial paving slabs"],
  },
  {
    id: "industrial-concrete",
    name: "Industrial Concrete",
    description: "Heavy-duty industrial concrete solutions for manufacturing plants, distribution centers, and large-scale industrial facilities across Florida.",
    averageProjectSize: "$75,000 - $3,000,000",
    typicalClients: ["Manufacturing Companies", "Distribution Centers", "Industrial Developers", "Logistics Companies"],
    keywords: [
      {
        keyword: "industrial concrete contractor",
        painPoints: [
          "Need a contractor experienced with heavy-load bearing slabs and reinforced concrete",
          "Concerned about finding a crew that understands industrial-grade specifications",
          "Require fast turnaround to avoid costly production downtime",
          "Must comply with strict OSHA and Florida industrial building codes"
        ],
        benefits: [
          "Specialized in high-strength industrial concrete rated for extreme loads",
          "Licensed and insured with 20+ years of industrial construction experience",
          "On-time project delivery to keep your operations running smoothly",
          "Full compliance with OSHA safety standards and Florida industrial regulations"
        ],
      },
      "industrial concrete company",
      "industrial concrete construction"
    ],
  },
  {
    id: "tilt-up-concrete-construction",
    name: "Tilt-Up Concrete Construction",
    description: "Expert tilt-up concrete panel construction for warehouses, distribution centers, retail buildings, and commercial facilities throughout Florida.",
    averageProjectSize: "$200,000 - $5,000,000",
    typicalClients: ["Warehouse Developers", "Retail Chains", "Distribution Companies", "Commercial Real Estate Developers"],
    keywords: [
      {
        keyword: "tilt-up concrete construction",
        painPoints: [
          "Finding contractors experienced with tilt-up panel casting, lifting, and bracing",
          "Concerned about project timelines for large-scale tilt-up buildings",
          "Need crews who understand Florida wind load requirements for tilt-up walls",
          "Worried about cost overruns on complex tilt-up projects"
        ],
        benefits: [
          "Specialized crews for tilt-up panel casting and erection",
          "30-50% faster construction timeline compared to traditional masonry",
          "All tilt-up designs engineered for Florida hurricane wind load codes",
          "Transparent fixed-price bidding with no hidden cost overruns"
        ],
        localVariations: ["tilt up concrete panel construction", "concrete tilt up wall construction", "tilt-up wall contractor"]
      }
    ],
  },
  {
    id: "warehouse-concrete-floor",
    name: "Warehouse Concrete Flooring",
    description: "High-performance warehouse concrete flooring systems including polished floors, sealed slabs, and heavy-duty industrial floor coatings for Florida warehouses.",
    averageProjectSize: "$30,000 - $500,000",
    typicalClients: ["Warehouse Operators", "Logistics Companies", "E-Commerce Fulfillment Centers", "Cold Storage Facilities"],
    keywords: [
      {
        keyword: "warehouse concrete floor",
        painPoints: [
          "Existing warehouse floor is cracking under forklift and pallet jack traffic",
          "Need a floor that withstands heavy racking loads without settling",
          "Concerned about dust from untreated concrete affecting inventory and air quality",
          "Looking for a low-maintenance floor that reduces long-term operating costs"
        ],
        benefits: [
          "Engineered slab designs rated for 10,000+ PSI to handle heavy warehouse loads",
          "Polished concrete and sealed floor options that eliminate dusting",
          "Joint layout planning that minimizes cracking under rolling loads",
          "20-year floor performance warranties backed by licensed Florida contractors"
        ],
        localVariations: ["concrete warehouse floor", "warehouse floor contractor", "polished concrete warehouse floor"]
      }
    ],
  },
  {
    id: "commercial-concrete-repair",
    name: "Commercial Concrete Repair",
    description: "Expert commercial concrete repair services including crack repair, spalling repair, joint restoration, and structural repairs for Florida businesses.",
    averageProjectSize: "$5,000 - $150,000",
    typicalClients: ["Property Managers", "Shopping Center Owners", "Office Building Managers", "Industrial Facility Operators"],
    keywords: [
      {
        keyword: "commercial concrete repair",
        painPoints: [
          "Cracked and deteriorating concrete creating liability and safety hazards",
          "Need repairs done quickly to minimize business disruption and lost revenue",
          "Previous patch jobs failed within months — need a permanent solution",
          "Concerned about ADA compliance on damaged commercial walkways and ramps"
        ],
        benefits: [
          "Permanent repair solutions using epoxy injection, carbon fiber, and polymer-modified concrete",
          "Minimal business disruption with night and weekend scheduling available",
          "All repairs backed by a written 5-year structural warranty",
          "ADA-compliant repairs that restore both function and appearance"
        ],
        localVariations: ["commercial concrete crack repair", "commercial concrete floor repair", "commercial concrete repair contractor"]
      }
    ],
  },
  {
    id: "commercial-concrete-resurfacing",
    name: "Commercial Concrete Resurfacing",
    description: "Professional commercial concrete resurfacing services that restore worn, stained, or damaged concrete surfaces to like-new condition across Florida.",
    averageProjectSize: "$10,000 - $200,000",
    typicalClients: ["Retail Centers", "Hotels & Hospitality", "Office Building Managers", "Restaurant Owners"],
    keywords: [
      {
        keyword: "commercial concrete resurfacing",
        painPoints: [
          "Concrete surfaces look worn and outdated but full replacement is too expensive",
          "Surface damage creating trip hazards and liability exposure",
          "Need a solution that improves appearance without weeks of downtime",
          "Previous coatings peeled or bubbled within the first year"
        ],
        benefits: [
          "Restore surfaces at 40-60% the cost of full concrete replacement",
          "Most resurfacing projects completed in 2-5 days with minimal disruption",
          "Premium polymer overlays rated for 15+ years of commercial foot traffic",
          "Decorative finish options to match your brand aesthetic"
        ],
        localVariations: ["concrete resurfacing commercial", "commercial concrete overlay"]
      }
    ],
  },
]

export const RESIDENTIAL_CITIES: FloridaCity[] = [
  { slug: "aripeka-fl", city: "Aripeka", state: "FL", lat: 28.4361, lng: -82.6651, zipCode: "34679" },
  { slug: "bardmoor-fl", city: "Bardmoor", state: "FL", lat: 27.9167, lng: -82.7334, zipCode: "33777" },
  { slug: "bay-pines-fl", city: "Bay Pines", state: "FL", lat: 27.8167, lng: -82.7834, zipCode: "33744" },
  { slug: "bayonet-point-fl", city: "Bayonet Point", state: "FL", lat: 28.3278, lng: -82.6868, zipCode: "34667" },
  { slug: "beacon-square-fl", city: "Beacon Square", state: "FL", lat: 28.2167, lng: -82.6834, zipCode: "34652" },
  { slug: "belleair-fl", city: "Belleair", state: "FL", lat: 27.9367, lng: -82.8084, zipCode: "33756" },
  { slug: "belleair-beach-fl", city: "Belleair Beach", state: "FL", lat: 27.9267, lng: -82.8384, zipCode: "33786" },
  { slug: "belleair-bluffs-fl", city: "Belleair Bluffs", state: "FL", lat: 27.9367, lng: -82.8184, zipCode: "33770" },
  { slug: "brooksville-fl", city: "Brooksville", state: "FL", lat: 28.5553, lng: -82.3879, zipCode: "34601" },
  { slug: "clearwater-fl", city: "Clearwater", state: "FL", lat: 27.9659, lng: -82.8001, zipCode: "33755" },
  { slug: "crystal-river-fl", city: "Crystal River", state: "FL", lat: 28.9014, lng: -82.5951, zipCode: "34428" },
  { slug: "dade-city-fl", city: "Dade City", state: "FL", lat: 28.3647, lng: -82.1962, zipCode: "33525" },
  { slug: "dunedin-fl", city: "Dunedin", state: "FL", lat: 28.0197, lng: -82.7718, zipCode: "34698" },
  { slug: "east-lake-fl", city: "East Lake", state: "FL", lat: 28.1167, lng: -82.6834, zipCode: "34677" },
  { slug: "elfers-fl", city: "Elfers", state: "FL", lat: 28.2167, lng: -82.7334, zipCode: "34652" },
  { slug: "floral-city-fl", city: "Floral City", state: "FL", lat: 28.7389, lng: -82.2951, zipCode: "34436" },
  { slug: "holiday-fl", city: "Holiday", state: "FL", lat: 28.1889, lng: -82.7401, zipCode: "34691" },
  { slug: "hudson-fl", city: "Hudson", state: "FL", lat: 28.3639, lng: -82.6929, zipCode: "34667" },
  {
    slug: "indian-rocks-beach-fl",
    city: "Indian Rocks Beach",
    state: "FL",
    lat: 27.8967,
    lng: -82.8434,
    zipCode: "33785",
  },
  { slug: "indian-shores-fl", city: "Indian Shores", state: "FL", lat: 27.8767, lng: -82.8434, zipCode: "33785" },
  { slug: "inverness-fl", city: "Inverness", state: "FL", lat: 28.8361, lng: -82.3326, zipCode: "34450" },
  { slug: "kenneith-city-fl", city: "Kenneth City", state: "FL", lat: 27.8167, lng: -82.7134, zipCode: "33709" },
  { slug: "land-o-lakes-fl", city: "Land O' Lakes", state: "FL", lat: 28.2228, lng: -82.4718, zipCode: "34638" },
  { slug: "largo-fl", city: "Largo", state: "FL", lat: 27.9095, lng: -82.7873, zipCode: "33770" },
  { slug: "lutz-fl", city: "Lutz", state: "FL", lat: 28.1539, lng: -82.4618, zipCode: "33549" },
  { slug: "madeira-beach-fl", city: "Madeira Beach", state: "FL", lat: 27.7967, lng: -82.7934, zipCode: "33708" },
  { slug: "new-port-richey-fl", city: "New Port Richey", state: "FL", lat: 28.244, lng: -82.7193, zipCode: "34652" },
  { slug: "odessa-fl", city: "Odessa", state: "FL", lat: 28.1839, lng: -82.5568, zipCode: "33556" },
  { slug: "oldsmar-fl", city: "Oldsmar", state: "FL", lat: 28.0342, lng: -82.6651, zipCode: "34677" },
  { slug: "palm-harbor-fl", city: "Palm Harbor", state: "FL", lat: 28.0778, lng: -82.7623, zipCode: "34684" },
  { slug: "pinellas-park-fl", city: "Pinellas Park", state: "FL", lat: 27.8428, lng: -82.6995, zipCode: "33781" },
  { slug: "port-richey-fl", city: "Port Richey", state: "FL", lat: 28.2689, lng: -82.7193, zipCode: "34668" },
  { slug: "redington-beach-fl", city: "Redington Beach", state: "FL", lat: 27.8167, lng: -82.8134, zipCode: "33708" },
  { slug: "redington-shores-fl", city: "Redington Shores", state: "FL", lat: 27.8267, lng: -82.8234, zipCode: "33708" },
  { slug: "ridgecrest-fl", city: "Ridgecrest", state: "FL", lat: 28.2167, lng: -82.6334, zipCode: "34654" },
  { slug: "safety-harbor-fl", city: "Safety Harbor", state: "FL", lat: 28.0042, lng: -82.6912, zipCode: "34695" },
  { slug: "seminole-fl", city: "Seminole", state: "FL", lat: 27.8389, lng: -82.7912, zipCode: "33772" },
  { slug: "spring-hill-fl", city: "Spring Hill", state: "FL", lat: 28.4722, lng: -82.5262, zipCode: "34606" },
  { slug: "st-pete-beach-fl", city: "St. Pete Beach", state: "FL", lat: 27.7256, lng: -82.7412, zipCode: "33706" },
  { slug: "st-petersburg-fl", city: "St. Petersburg", state: "FL", lat: 27.7676, lng: -82.6403, zipCode: "33701" },
  { slug: "tarpon-springs-fl", city: "Tarpon Springs", state: "FL", lat: 28.1461, lng: -82.7568, zipCode: "34689" },
  { slug: "treasure-island-fl", city: "Treasure Island", state: "FL", lat: 27.7689, lng: -82.769, zipCode: "33706" },
  { slug: "trinity-fl", city: "Trinity", state: "FL", lat: 28.1839, lng: -82.6568, zipCode: "34655" },
  { slug: "wesley-chapel-fl", city: "Wesley Chapel", state: "FL", lat: 28.2417, lng: -82.3276, zipCode: "33544" },
  { slug: "zephyrhills-fl", city: "Zephyrhills", state: "FL", lat: 28.2336, lng: -82.1812, zipCode: "33540" },
]

export const RESIDENTIAL_SERVICES: ResidentialService[] = [
  {
    id: "foundations-and-structural",
    name: "Foundations and Structural",
    description: "Reliable concrete foundations, footers, and structural elements for Florida homes and residential properties.",
    averageProjectSize: "$8,000 - $45,000",
    typicalUseCase: ["New Home Construction", "Home Additions", "Garage Foundations", "Pool Houses"],
    keywords: [
      {
        keyword: "concrete footers",
        painPoints: [
          "Worried about Florida soil conditions affecting foundation stability",
          "Need proper drainage to prevent water damage",
          "Confused about local building codes and permit requirements",
          "Concerned about footer depth for hurricane resistance"
        ],
        benefits: [
          "Expert knowledge of Florida soil and drainage requirements",
          "Fully compliant with Florida building codes and hurricane standards",
          "Proper depth and reinforcement for maximum stability",
          "Professional permit handling and inspections"
        ],
      },
      "building slab cost",
      "cement footers",
      "cement piers",
      "cinder block retaining wall",
      "cinder wall blocks",
      "cmu block retaining wall",
      "cmu block wall",
      "concrete block 4x8x16",
      "concrete block retaining wall blocks",
      "concrete cost per sq ft",
      "concrete deck footings",
      "concrete footers foundation",
      "concrete footers",
      "concrete piers",
      "concrete retaining wall",
      "concrete retaining wall blocks",
      "concrete slab cost per sq ft",
      "concrete sq ft cost",
      "concrete wall blocks",
      "cost of pouring concrete slab",
      "footing slab",
      "interlocking concrete block",
      "interlocking retaining wall blocks",
      "landscaping and retaining walls",
      "large retaining wall blocks",
      "mechanically stabilized earth wall",
      "monolithic concrete slab",
      "monolithic slab",
      "price of concrete per sq ft",
      "retaining wall blocks",
      "retaining wall company",
      "retaining wall contractors",
      "slab cost per sq ft",
      "stem wall footing",
      "walls concrete",
    ],
  },
  {
    id: "new-pours-and-flatwork",
    name: "New Pours and Flatwork",
    keywords: [
      "24x24 concrete pavers",
      "backyard patio designs",
      "brick paver walkway",
      "cement walkway",
      "concrete backyard",
      "concrete base",
      "concrete base for shed",
      "concrete cost per sq ft",
      "concrete cost per square foot",
      "concrete deck",
      "concrete jacking",
      "concrete jacking near me",
      "concrete patio",
      "concrete patio contractors",
      "concrete patio cost",
      "concrete pavers home depot",
      "concrete slab cost",
      "concrete slab cost per square foot",
      "concrete slab for shed",
      "concrete slab near me",
      "concrete slab price",
      "concrete slabs for patio",
      "concrete walkway",
      "cracked garage floor",
      "deck contractors",
      "deck installation",
      "hollow core concrete slab",
      "hollow core slab",
      "laying a paver walkway",
      "lowes concrete pavers",
      "monolithic concrete slab",
      "monolithic slab",
      "outdoor patio designs",
      "pads near me",
      "patio builder",
      "patio builders",
      "patio contractors",
      "patio design",
      "patio drainage",
      "patio installation",
      "pavement blocks",
      "paver installation cost",
      "paver patio cost",
      "paver patio designs",
      "paver patio installation",
      "paver walkway installation",
      "pavers over concrete",
      "porcelain slabs near me",
      "pouring concrete slab",
      "precast concrete slabs",
      "precast floor slabs",
      "precast slabs",
      "price of concrete per square foot",
      "pt slab",
      "shed slab",
      "sidewalk concrete",
      "sidewalk pavers",
      "sidewalk repair",
      "slab cost per square foot",
      "square concrete pavers",
      "stone slabs near me",
      "thin pavers over concrete",
      "concrete slab",
      "deck builders",
      "paver installation",
    ],
  },
  {
    id: "prep-and-related-services",
    name: "Prep and Related Services",
    keywords: [
      "beam rebar arrangement",
      "column rebar arrangement",
      "concrete floor rebar layout",
      "concrete footing rebar placement",
      "concrete pad rebar placement",
      "concrete rebar placement",
      "concrete saw cutting companies",
      "footer rebar placement",
      "footing rebar placement",
      "monolithic slab rebar placement",
      "nudura icf rebar placement",
      "nudura rebar placement",
      "penhall saw cutting",
      "placement of rebar in concrete slab",
      "placing reinforcing bars",
      "proper rebar placement",
      "rebar arrangement in slab",
      "rebar layout for block wall",
      "rebar layout for concrete slab",
      "rebar layout for footings",
      "rebar layout for slab",
      "rebar placement in concrete steps",
      "rebar placement in concrete wall",
      "rebar placement in footing",
      "rebar placement in slab",
      "rebar placement in stem walls",
      "retaining wall rebar placement",
      "wire mesh placement in concrete",
    ],
  },
  {
    id: "residential-concrete",
    name: "Residential Concrete",
    keywords: [
      "best residential concrete companies",
      "concrete arches residential",
      "concrete block residential construction",
      "concrete companies residential",
      "concrete contractor residential",
      "concrete contractors for residential",
      "concrete cutting residential",
      "concrete for residential",
      "concrete for residential construction",
      "concrete residential construction",
      "concrete residential contractors",
      "concrete residential driveway",
      "concrete residential",
      "concrete slab residential construction",
      "concrete walls residential",
      "exterior concrete panels residential",
      "icf residential construction",
      "residential cement",
      "residential cement companies",
      "residential cement contractors",
      "residential concrete",
      "residential concrete companies",
      "residential concrete contractors",
      "residential concrete cost per square foot",
      "residential concrete cutting",
      "residential concrete driveway contractors",
      "residential concrete driveway replacement",
      "residential concrete driveways and paths",
      "residential concrete fencing",
      "residential concrete floor contractors",
      "residential concrete floors in house",
      "residential concrete floors",
      "residential concrete footings",
      "residential concrete forming",
      "residential concrete foundation",
      "residential concrete foundation contractors",
      "residential concrete installation",
      "residential concrete leveling",
      "residential concrete panels",
      "residential concrete patio",
      "residential concrete patio contractors",
      "residential concrete patio installation",
      "residential concrete pouring",
      "residential concrete pouring companies",
      "residential concrete prices",
      "residential concrete pumping",
      "residential concrete services",
      "residential concrete sidewalk contractors",
      "residential concrete sidewalk installation",
      "residential concrete sidewalks",
      "residential concrete slab",
      "residential concrete slab contractors",
      "residential concrete staining",
      "residential concrete stairs",
      "residential concrete steps",
      "residential concrete walkways",
      "residential concrete wall panels",
      "residential concrete workers",
      "residential elevated concrete slab",
      "residential fiber cement",
      "residential fiber concrete",
      "residential foundation contractors",
      "residential icf construction",
      "residential interior concrete floors",
      "residential pavers for driveway",
      "residential poured concrete walls",
      "residential raised slab foundation",
      "residential sidewalk contractors",
      "residential slab construction",
      "residential slab foundation",
      "residential suspended concrete floor",
      "small residential concrete contractors",
      "stair footings",
    ],
  },
]
