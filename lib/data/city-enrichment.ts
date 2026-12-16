export interface CityEnrichment {
  county?: string
  metro?: string
  region?: string
  division?: string
  lat?: number
  lng?: number
  population?: number
  medianHouseholdIncome?: number
  landmarks?: string[]
  majorIndustries?: string[]
  universities?: string[]
  wikipediaUrl?: string
  officialWebsite?: string
}

export const CITY_ENRICHMENT: Record<string, CityEnrichment> = {
  "boca-raton-fl": {
    "county": "Palm Beach",
    "metro": "Miami–Fort Lauderdale–Pompano Beach",
    "region": "South",
    "division": "South Atlantic",
    "lat": 26.3752,
    "lng": -80.108,
    "population": 100234,
    "medianHouseholdIncome": 106273,
    "landmarks": [
      "Mizner Park",
      "Boca Raton Resort",
      "Gumbo Limbo Nature Center"
    ],
    "majorIndustries": [
      "Technology",
      "Finance",
      "Education",
      "Tourism"
    ],
    "universities": [
      "Florida Atlantic University",
      "Lynn University"
    ],
    "wikipediaUrl": "https://en.wikipedia.org/wiki/Boca_Raton,_Florida",
    "officialWebsite": "https://www.myboca.us"
  },
  "boynton-beach-fl": {
    "county": "Palm Beach",
    "metro": "Miami-Fort Lauderdale-Pompano Beach",
    "region": "South",
    "division": "South Atlantic",
    "lat": 26.5281,
    "lng": -80.0811,
    "population": 81435,
    "medianHouseholdIncome": 70074,
    "landmarks": [
      "Boynton Beach Oceanfront Park",
      "Mangrove Park",
      "Schoolhouse Children's Museum"
    ],
    "majorIndustries": [
      "Healthcare",
      "Retail",
      "Tourism",
      "Construction"
    ],
    "universities": [
      "South Florida State College (nearby)"
    ],
    "wikipediaUrl": "https://en.wikipedia.org/wiki/Boynton_Beach,_Florida",
    "officialWebsite": "https://www.boynton-beach.org"
  },
  "bradenton-fl": {
    "county": "Manatee",
    "region": "South",
    "division": "South Atlantic",
    "lat": 27.4901,
    "lng": -82.5757,
    "population": 57014,
    "medianHouseholdIncome": 60822
  },
  "cape-coral-fl": {
    "county": "Lee",
    "metro": "Cape Coral–Fort Myers",
    "region": "South",
    "division": "South Atlantic",
    "lat": 26.6443,
    "lng": -81.9957,
    "population": 215536,
    "medianHouseholdIncome": 78104,
    "landmarks": [
      "Four Mile Cove Ecological Preserve",
      "Sun Splash Water Park"
    ],
    "majorIndustries": [
      "Construction",
      "Tourism",
      "Healthcare",
      "Retail"
    ],
    "universities": [
      "Florida SouthWestern State College"
    ],
    "wikipediaUrl": "https://en.wikipedia.org/wiki/Cape_Coral,_Florida",
    "officialWebsite": "https://www.capecoral.gov"
  },
  "clearwater-fl": {
    "county": "Pinellas",
    "metro": "Tampa–St. Petersburg–Clearwater",
    "region": "South",
    "division": "South Atlantic",
    "lat": 27.979,
    "lng": -82.7623,
    "population": 117247,
    "medianHouseholdIncome": 66381,
    "landmarks": [
      "Clearwater Beach",
      "Pier 60",
      "Clearwater Marine Aquarium"
    ],
    "majorIndustries": [
      "Tourism",
      "Healthcare",
      "Technology",
      "Retail"
    ],
    "universities": [
      "Clearwater Christian (former)"
    ],
    "wikipediaUrl": "https://en.wikipedia.org/wiki/Clearwater,_Florida",
    "officialWebsite": "https://www.myclearwater.com"
  },
  "coral-springs-fl": {
    "county": "Broward",
    "metro": "Miami–Fort Lauderdale–Pompano Beach",
    "region": "South",
    "division": "South Atlantic",
    "lat": 26.2702,
    "lng": -80.2591,
    "population": 136103,
    "medianHouseholdIncome": 93602,
    "landmarks": [
      "Coral Springs Museum of Art",
      "Sportsplex at Coral Springs"
    ],
    "majorIndustries": [
      "Retail",
      "Healthcare",
      "Education",
      "Finance"
    ],
    "universities": [
      "Broward College (nearby)"
    ],
    "wikipediaUrl": "https://en.wikipedia.org/wiki/Coral_Springs,_Florida",
    "officialWebsite": "https://www.coralsprings.gov"
  },
  "davie-fl": {
    "county": "Broward",
    "metro": "Miami–Fort Lauderdale–Pompano Beach",
    "region": "South",
    "division": "South Atlantic",
    "lat": 26.0789,
    "lng": -80.287,
    "population": 108346,
    "medianHouseholdIncome": 87250,
    "landmarks": [
      "Flamingo Gardens",
      "Robbins Preserve",
      "Bergeron Rodeo Grounds"
    ],
    "majorIndustries": [
      "Education",
      "Healthcare",
      "Agriculture",
      "Retail"
    ],
    "universities": [
      "Nova Southeastern University",
      "Broward College Central"
    ],
    "wikipediaUrl": "https://en.wikipedia.org/wiki/Davie,_Florida",
    "officialWebsite": "https://www.davie-fl.gov"
  },
  "deerfield-beach-fl": {
    "county": "Broward",
    "metro": "Miami-Fort Lauderdale-Pompano Beach",
    "region": "South",
    "division": "South Atlantic",
    "lat": 26.305,
    "lng": -80.1277,
    "population": 88093,
    "medianHouseholdIncome": 59730,
    "landmarks": [
      "Deerfield Beach Pier",
      "Quiet Waters Park",
      "Deerfield Island Park"
    ],
    "majorIndustries": [
      "Tourism",
      "Retail",
      "Healthcare",
      "Construction"
    ],
    "universities": [
      "Broward College (nearby)"
    ],
    "wikipediaUrl": "https://en.wikipedia.org/wiki/Deerfield_Beach,_Florida",
    "officialWebsite": "https://www.deerfield-beach.com"
  },
  "delray-beach-fl": {
    "county": "Palm Beach",
    "metro": "Miami-Fort Lauderdale-Pompano Beach",
    "region": "South",
    "division": "South Atlantic",
    "lat": 26.455,
    "lng": -80.0905,
    "population": 67979,
    "medianHouseholdIncome": 82041,
    "landmarks": [
      "Atlantic Avenue",
      "Morikami Museum",
      "Delray Municipal Beach"
    ],
    "majorIndustries": [
      "Tourism",
      "Retail",
      "Healthcare",
      "Hospitality"
    ],
    "universities": [
      "Palm Beach State College (nearby)"
    ],
    "wikipediaUrl": "https://en.wikipedia.org/wiki/Delray_Beach,_Florida",
    "officialWebsite": "https://www.delraybeachfl.gov"
  },
  "deltona-fl": {
    "county": "Volusia",
    "metro": "Deltona–Daytona Beach–Ormond Beach",
    "region": "South",
    "division": "South Atlantic",
    "lat": 28.905,
    "lng": -81.2137,
    "population": 97334,
    "medianHouseholdIncome": 76924,
    "landmarks": [
      "Lake Monroe",
      "Gemini Springs Park",
      "Green Springs Park"
    ],
    "majorIndustries": [
      "Retail",
      "Healthcare",
      "Construction",
      "Services"
    ],
    "universities": [
      "Daytona State College (nearby)"
    ],
    "wikipediaUrl": "https://en.wikipedia.org/wiki/Deltona,_Florida",
    "officialWebsite": "https://www.deltonafl.gov"
  },
  "fort-lauderdale-fl": {
    "county": "Broward",
    "metro": "Miami–Fort Lauderdale–Pompano Beach",
    "region": "South",
    "division": "South Atlantic",
    "lat": 26.1412,
    "lng": -80.1464,
    "population": 185604,
    "medianHouseholdIncome": 83130,
    "landmarks": [
      "Las Olas Boulevard",
      "Fort Lauderdale Beach",
      "Bonnet House"
    ],
    "majorIndustries": [
      "Tourism",
      "Marine",
      "Finance",
      "Technology"
    ],
    "universities": [
      "Broward College"
    ],
    "wikipediaUrl": "https://en.wikipedia.org/wiki/Fort_Lauderdale,_Florida",
    "officialWebsite": "https://www.fortlauderdale.gov"
  },
  "fort-myers-fl": {
    "county": "Lee",
    "metro": "Cape Coral–Fort Myers",
    "region": "South",
    "division": "South Atlantic",
    "lat": 26.6194,
    "lng": -81.8302,
    "population": 95051,
    "medianHouseholdIncome": 63732,
    "landmarks": [
      "Edison and Ford Winter Estates",
      "McGregor Boulevard",
      "Centennial Park"
    ],
    "majorIndustries": [
      "Tourism",
      "Healthcare",
      "Construction",
      "Retail"
    ],
    "universities": [
      "Florida SouthWestern State College"
    ],
    "wikipediaUrl": "https://en.wikipedia.org/wiki/Fort_Myers,_Florida",
    "officialWebsite": "https://www.cityftmyers.com"
  },
  "gainesville-fl": {
    "county": "Alachua",
    "metro": "Gainesville",
    "region": "South",
    "division": "South Atlantic",
    "lat": 29.6804,
    "lng": -82.3459,
    "population": 145702,
    "medianHouseholdIncome": 46195,
    "landmarks": [
      "Devil's Millhopper",
      "Kanapaha Botanical Gardens",
      "Florida Museum of Natural History"
    ],
    "majorIndustries": [
      "Education",
      "Healthcare",
      "Research",
      "Technology"
    ],
    "universities": [
      "University of Florida"
    ],
    "wikipediaUrl": "https://en.wikipedia.org/wiki/Gainesville,_Florida",
    "officialWebsite": "https://www.cityofgainesville.org"
  },
  "hialeah-fl": {
    "county": "Miami-Dade",
    "metro": "Miami–Fort Lauderdale–Pompano Beach",
    "region": "South",
    "division": "South Atlantic",
    "lat": 25.8696,
    "lng": -80.3045,
    "population": 226165,
    "medianHouseholdIncome": 55594,
    "landmarks": [
      "Hialeah Park Racing",
      "Amelia Earhart Park",
      "Milander Park"
    ],
    "majorIndustries": [
      "Manufacturing",
      "Retail",
      "Aviation",
      "Logistics"
    ],
    "universities": [
      "Miami Dade College Hialeah"
    ],
    "wikipediaUrl": "https://en.wikipedia.org/wiki/Hialeah,_Florida",
    "officialWebsite": "https://www.hialeahfl.gov"
  },
  "hollywood-fl": {
    "county": "Broward",
    "region": "South",
    "division": "South Atlantic",
    "lat": 26.0293,
    "lng": -80.1679,
    "population": 155082,
    "medianHouseholdIncome": 67203
  },
  "homestead-fl": {
    "county": "Miami-Dade",
    "region": "South",
    "division": "South Atlantic",
    "lat": 25.4665,
    "lng": -80.4472,
    "population": 82807,
    "medianHouseholdIncome": 65423
  },
  "jacksonville-fl": {
    "county": "Duval",
    "metro": "Jacksonville",
    "region": "South",
    "division": "South Atlantic",
    "lat": 30.3322,
    "lng": -81.6749,
    "population": 977670,
    "medianHouseholdIncome": 69872,
    "landmarks": [
      "Jacksonville Beach",
      "Friendship Fountain",
      "TIAA Bank Field"
    ],
    "majorIndustries": [
      "Finance",
      "Logistics",
      "Healthcare",
      "Military"
    ],
    "universities": [
      "University of North Florida",
      "Jacksonville University"
    ],
    "wikipediaUrl": "https://en.wikipedia.org/wiki/Jacksonville,_Florida",
    "officialWebsite": "https://www.jacksonville.gov"
  },
  "kissimmee-fl": {
    "county": "Osceola",
    "region": "South",
    "division": "South Atlantic",
    "lat": 28.3041,
    "lng": -81.4169,
    "population": 81479,
    "medianHouseholdIncome": 53758
  },
  "lakeland-fl": {
    "county": "Polk",
    "metro": "Lakeland–Winter Haven",
    "region": "South",
    "division": "South Atlantic",
    "lat": 28.0557,
    "lng": -81.9545,
    "population": 119961,
    "medianHouseholdIncome": 64185,
    "landmarks": [
      "Frank Lloyd Wright Campus",
      "Hollis Garden",
      "Lake Mirror"
    ],
    "majorIndustries": [
      "Logistics",
      "Healthcare",
      "Aviation",
      "Retail"
    ],
    "universities": [
      "Florida Southern College"
    ],
    "wikipediaUrl": "https://en.wikipedia.org/wiki/Lakeland,_Florida",
    "officialWebsite": "https://www.lakelandgov.net"
  },
  "largo-fl": {
    "county": "Pinellas",
    "metro": "Tampa-St. Petersburg-Clearwater",
    "region": "South",
    "division": "South Atlantic",
    "lat": 27.9088,
    "lng": -82.7712,
    "population": 82617,
    "medianHouseholdIncome": 62096,
    "landmarks": [
      "Florida Botanical Gardens",
      "Largo Central Park",
      "Pinellas County Heritage Village"
    ],
    "majorIndustries": [
      "Healthcare",
      "Retail",
      "Manufacturing",
      "Services"
    ],
    "universities": [
      "St. Petersburg College (Largo)"
    ],
    "wikipediaUrl": "https://en.wikipedia.org/wiki/Largo,_Florida",
    "officialWebsite": "https://www.largo.com"
  },
  "lauderhill-fl": {
    "county": "Broward",
    "region": "South",
    "division": "South Atlantic",
    "lat": 26.1605,
    "lng": -80.2241,
    "population": 74896,
    "medianHouseholdIncome": 51165
  },
  "melbourne-fl": {
    "county": "Brevard",
    "metro": "Palm Bay-Melbourne-Titusville",
    "region": "South",
    "division": "South Atlantic",
    "lat": 28.1086,
    "lng": -80.6627,
    "population": 86576,
    "medianHouseholdIncome": 66991,
    "landmarks": [
      "Brevard Zoo",
      "Downtown Melbourne",
      "Front Street Park"
    ],
    "majorIndustries": [
      "Aerospace",
      "Technology",
      "Healthcare",
      "Tourism"
    ],
    "universities": [
      "Florida Institute of Technology",
      "Eastern Florida State College"
    ],
    "wikipediaUrl": "https://en.wikipedia.org/wiki/Melbourne,_Florida",
    "officialWebsite": "https://www.melbourneflorida.org"
  },
  "miami-fl": {
    "county": "Miami-Dade",
    "metro": "Miami–Fort Lauderdale–Pompano Beach",
    "region": "South",
    "division": "South Atlantic",
    "lat": 25.784,
    "lng": -80.2101,
    "population": 459745,
    "medianHouseholdIncome": 62462,
    "landmarks": [
      "South Beach",
      "Vizcaya Museum",
      "Wynwood Walls"
    ],
    "majorIndustries": [
      "Tourism",
      "Finance",
      "International Trade",
      "Media"
    ],
    "universities": [
      "University of Miami",
      "Florida International University"
    ],
    "wikipediaUrl": "https://en.wikipedia.org/wiki/Miami",
    "officialWebsite": "https://www.miamigov.com"
  },
  "miami-beach-fl": {
    "county": "Miami-Dade",
    "region": "South",
    "division": "South Atlantic",
    "lat": 25.8171,
    "lng": -80.1396,
    "population": 82031,
    "medianHouseholdIncome": 72856
  },
  "miami-gardens-fl": {
    "county": "Miami-Dade",
    "metro": "Miami–Fort Lauderdale–Pompano Beach",
    "region": "South",
    "division": "South Atlantic",
    "lat": 25.9433,
    "lng": -80.2426,
    "population": 113177,
    "medianHouseholdIncome": 63627,
    "landmarks": [
      "Hard Rock Stadium",
      "Calder Casino",
      "Rock Island Park"
    ],
    "majorIndustries": [
      "Sports",
      "Retail",
      "Healthcare",
      "Logistics"
    ],
    "universities": [
      "Florida Memorial University",
      "St. Thomas University"
    ],
    "wikipediaUrl": "https://en.wikipedia.org/wiki/Miami_Gardens,_Florida",
    "officialWebsite": "https://www.miamigardens-fl.gov"
  },
  "miramar-fl": {
    "county": "Broward",
    "metro": "Miami–Fort Lauderdale–Pompano Beach",
    "region": "South",
    "division": "South Atlantic",
    "lat": 25.9773,
    "lng": -80.3351,
    "population": 138600,
    "medianHouseholdIncome": 89125,
    "landmarks": [
      "Miramar Regional Park",
      "Ansin Sports Complex"
    ],
    "majorIndustries": [
      "Aviation",
      "Healthcare",
      "Technology",
      "Retail"
    ],
    "universities": [
      "Broward College (nearby)"
    ],
    "wikipediaUrl": "https://en.wikipedia.org/wiki/Miramar,_Florida",
    "officialWebsite": "https://www.miramarfl.gov"
  },
  "ocala-fl": {
    "county": "Marion",
    "region": "South",
    "division": "South Atlantic",
    "lat": 29.178,
    "lng": -82.1511,
    "population": 66584,
    "medianHouseholdIncome": 56376
  },
  "orlando-fl": {
    "county": "Orange",
    "metro": "Orlando–Kissimmee–Sanford",
    "region": "South",
    "division": "South Atlantic",
    "lat": 28.4773,
    "lng": -81.337,
    "population": 319758,
    "medianHouseholdIncome": 72336,
    "landmarks": [
      "Walt Disney World",
      "Universal Orlando",
      "Lake Eola Park"
    ],
    "majorIndustries": [
      "Tourism",
      "Technology",
      "Aerospace",
      "Film"
    ],
    "universities": [
      "University of Central Florida"
    ],
    "wikipediaUrl": "https://en.wikipedia.org/wiki/Orlando,_Florida",
    "officialWebsite": "https://www.orlando.gov"
  },
  "palm-bay-fl": {
    "county": "Brevard",
    "region": "South",
    "division": "South Atlantic",
    "lat": 27.9631,
    "lng": -80.6593,
    "population": 130132,
    "medianHouseholdIncome": 72614
  },
  "palm-coast-fl": {
    "county": "Flagler",
    "region": "South",
    "division": "South Atlantic",
    "lat": 29.5389,
    "lng": -81.2457,
    "population": 98258,
    "medianHouseholdIncome": 77350
  },
  "pembroke-pines-fl": {
    "county": "Broward",
    "metro": "Miami–Fort Lauderdale–Pompano Beach",
    "region": "South",
    "division": "South Atlantic",
    "lat": 26.0128,
    "lng": -80.3382,
    "population": 173194,
    "medianHouseholdIncome": 85104,
    "landmarks": [
      "C.B. Smith Park",
      "Pembroke Lakes Mall"
    ],
    "majorIndustries": [
      "Healthcare",
      "Retail",
      "Education",
      "Finance"
    ],
    "universities": [
      "Broward College South"
    ],
    "wikipediaUrl": "https://en.wikipedia.org/wiki/Pembroke_Pines,_Florida",
    "officialWebsite": "https://www.ppines.com"
  },
  "plantation-fl": {
    "county": "Broward",
    "region": "South",
    "division": "South Atlantic",
    "lat": 26.1259,
    "lng": -80.2617,
    "population": 96293,
    "medianHouseholdIncome": 92541
  },
  "pompano-beach-fl": {
    "county": "Broward",
    "metro": "Miami–Fort Lauderdale–Pompano Beach",
    "region": "South",
    "division": "South Atlantic",
    "lat": 26.2428,
    "lng": -80.1312,
    "population": 114147,
    "medianHouseholdIncome": 67195,
    "landmarks": [
      "Pompano Beach Pier",
      "Hillsboro Inlet Lighthouse",
      "Fern Forest Nature Center"
    ],
    "majorIndustries": [
      "Tourism",
      "Marine",
      "Retail",
      "Construction"
    ],
    "universities": [
      "Broward College (nearby)"
    ],
    "wikipediaUrl": "https://en.wikipedia.org/wiki/Pompano_Beach,_Florida",
    "officialWebsite": "https://www.pompanobeachfl.gov"
  },
  "port-st-lucie-fl": {
    "county": "St. Lucie",
    "region": "South",
    "division": "South Atlantic",
    "lat": 27.2796,
    "lng": -80.3884,
    "population": 232491,
    "medianHouseholdIncome": 80648
  },
  "st-petersburg-fl": {
    "county": "Pinellas",
    "metro": "Tampa–St. Petersburg–Clearwater",
    "region": "South",
    "division": "South Atlantic",
    "lat": 27.7931,
    "lng": -82.6652,
    "population": 262732,
    "medianHouseholdIncome": 75192,
    "landmarks": [
      "The Dali Museum",
      "St. Pete Pier",
      "Sunken Gardens"
    ],
    "majorIndustries": [
      "Tourism",
      "Healthcare",
      "Marine Science",
      "Finance"
    ],
    "universities": [
      "University of South Florida St. Petersburg"
    ],
    "wikipediaUrl": "https://en.wikipedia.org/wiki/St._Petersburg,_Florida",
    "officialWebsite": "https://www.stpete.org"
  },
  "sunrise-fl": {
    "county": "Broward",
    "region": "South",
    "division": "South Atlantic",
    "lat": 26.1547,
    "lng": -80.2997,
    "population": 97918,
    "medianHouseholdIncome": 77652
  },
  "tallahassee-fl": {
    "county": "Leon",
    "metro": "Tallahassee",
    "region": "South",
    "division": "South Atlantic",
    "lat": 30.4551,
    "lng": -84.2527,
    "population": 201875,
    "medianHouseholdIncome": 57409,
    "landmarks": [
      "Florida State Capitol",
      "Cascades Park",
      "Alfred B. Maclay Gardens"
    ],
    "majorIndustries": [
      "Government",
      "Education",
      "Healthcare",
      "Research"
    ],
    "universities": [
      "Florida State University",
      "Florida A&M University"
    ],
    "wikipediaUrl": "https://en.wikipedia.org/wiki/Tallahassee,_Florida",
    "officialWebsite": "https://www.talgov.com"
  },
  "tampa-fl": {
    "county": "Hillsborough",
    "metro": "Tampa–St. Petersburg–Clearwater",
    "region": "South",
    "division": "South Atlantic",
    "lat": 27.9945,
    "lng": -82.4447,
    "population": 401618,
    "medianHouseholdIncome": 75475,
    "landmarks": [
      "Busch Gardens",
      "Ybor City",
      "Tampa Riverwalk"
    ],
    "majorIndustries": [
      "Finance",
      "Tourism",
      "Healthcare",
      "Technology"
    ],
    "universities": [
      "University of South Florida",
      "University of Tampa"
    ],
    "wikipediaUrl": "https://en.wikipedia.org/wiki/Tampa,_Florida",
    "officialWebsite": "https://www.tampa.gov"
  },
  "west-palm-beach-fl": {
    "county": "Palm Beach",
    "metro": "Miami–Fort Lauderdale–Pompano Beach",
    "region": "South",
    "division": "South Atlantic",
    "lat": 26.7469,
    "lng": -80.132,
    "population": 122290,
    "medianHouseholdIncome": 73446,
    "landmarks": [
      "Clematis Street",
      "Norton Museum of Art",
      "Palm Beach Zoo"
    ],
    "majorIndustries": [
      "Finance",
      "Tourism",
      "Healthcare",
      "Real Estate"
    ],
    "universities": [
      "Palm Beach Atlantic University"
    ],
    "wikipediaUrl": "https://en.wikipedia.org/wiki/West_Palm_Beach,_Florida",
    "officialWebsite": "https://www.wpb.org"
  },
  "aripeka-fl": {
    "county": "Pasco",
    "region": "South",
    "division": "South Atlantic",
    "lat": 28.4308,
    "lng": -82.6668,
    "population": 258,
    "medianHouseholdIncome": 128878
  },
  "bardmoor-fl": {
    "county": "Pinellas",
    "region": "South",
    "division": "South Atlantic",
    "lat": 27.8574,
    "lng": -82.7534,
    "population": 10292,
    "medianHouseholdIncome": 89400
  },
  "bay-pines-fl": {
    "county": "Pinellas",
    "region": "South",
    "division": "South Atlantic",
    "lat": 27.8139,
    "lng": -82.7748,
    "population": 2519,
    "medianHouseholdIncome": 68214
  },
  "bayonet-point-fl": {
    "county": "Pasco",
    "region": "South",
    "division": "South Atlantic",
    "lat": 28.3254,
    "lng": -82.6834,
    "population": 23822,
    "medianHouseholdIncome": 42524
  },
  "beacon-square-fl": {
    "county": "Pasco",
    "region": "South",
    "division": "South Atlantic",
    "lat": 28.2118,
    "lng": -82.7504,
    "population": 7895,
    "medianHouseholdIncome": 56650
  },
  "belleair-fl": {
    "county": "Pinellas",
    "region": "South",
    "division": "South Atlantic",
    "lat": 27.9365,
    "lng": -82.8114,
    "population": 4428,
    "medianHouseholdIncome": 117083
  },
  "belleair-beach-fl": {
    "county": "Pinellas",
    "region": "South",
    "division": "South Atlantic",
    "lat": 27.9242,
    "lng": -82.8359,
    "population": 1526,
    "medianHouseholdIncome": 164063
  },
  "belleair-bluffs-fl": {
    "county": "Pinellas",
    "region": "South",
    "division": "South Atlantic",
    "lat": 27.9198,
    "lng": -82.8191,
    "population": 2070,
    "medianHouseholdIncome": 58953
  },
  "brooksville-fl": {
    "county": "Hernando",
    "region": "South",
    "division": "South Atlantic",
    "lat": 28.5404,
    "lng": -82.3903,
    "population": 9457,
    "medianHouseholdIncome": 54926
  },
  "crystal-river-fl": {
    "county": "Citrus",
    "region": "South",
    "division": "South Atlantic",
    "lat": 28.8964,
    "lng": -82.5991,
    "population": 3638,
    "medianHouseholdIncome": 54405
  },
  "dade-city-fl": {
    "county": "Pasco",
    "region": "South",
    "division": "South Atlantic",
    "lat": 28.3565,
    "lng": -82.1942,
    "population": 8152,
    "medianHouseholdIncome": 70107
  },
  "dunedin-fl": {
    "county": "Pinellas",
    "region": "South",
    "division": "South Atlantic",
    "lat": 28.0329,
    "lng": -82.7862,
    "population": 36062,
    "medianHouseholdIncome": 74477
  },
  "east-lake-fl": {
    "county": "Pinellas",
    "region": "South",
    "division": "South Atlantic",
    "lat": 28.1206,
    "lng": -82.6868,
    "population": 33283,
    "medianHouseholdIncome": 99333
  },
  "elfers-fl": {
    "county": "Pasco",
    "region": "South",
    "division": "South Atlantic",
    "lat": 28.214,
    "lng": -82.723,
    "population": 15006,
    "medianHouseholdIncome": 56054
  },
  "floral-city-fl": {
    "county": "Citrus",
    "region": "South",
    "division": "South Atlantic",
    "lat": 28.7065,
    "lng": -82.309,
    "population": 5437,
    "medianHouseholdIncome": 62025
  },
  "holiday-fl": {
    "county": "Pasco",
    "region": "South",
    "division": "South Atlantic",
    "lat": 28.1864,
    "lng": -82.7429,
    "population": 22785,
    "medianHouseholdIncome": 48186
  },
  "hudson-fl": {
    "county": "Pasco",
    "region": "South",
    "division": "South Atlantic",
    "lat": 28.3595,
    "lng": -82.6894,
    "population": 11254,
    "medianHouseholdIncome": 51513
  },
  "indian-rocks-beach-fl": {
    "county": "Pinellas",
    "region": "South",
    "division": "South Atlantic",
    "lat": 27.8961,
    "lng": -82.8444,
    "population": 3664,
    "medianHouseholdIncome": 98611
  },
  "indian-shores-fl": {
    "county": "Pinellas",
    "region": "South",
    "division": "South Atlantic",
    "lat": 27.8536,
    "lng": -82.8438,
    "population": 1243,
    "medianHouseholdIncome": 109125
  },
  "inverness-fl": {
    "county": "Citrus",
    "region": "South",
    "division": "South Atlantic",
    "lat": 28.8416,
    "lng": -82.3418,
    "population": 7770,
    "medianHouseholdIncome": 43523
  },
  "kenneith-city-fl": {
    "county": "Pinellas",
    "region": "South",
    "division": "South Atlantic",
    "lat": 27.8156,
    "lng": -82.7162,
    "population": 5012,
    "medianHouseholdIncome": 49347
  },
  "land-o-lakes-fl": {
    "county": "Pasco",
    "region": "South",
    "division": "South Atlantic",
    "lat": 28.2075,
    "lng": -82.4476,
    "population": 38910,
    "medianHouseholdIncome": 98568
  },
  "lutz-fl": {
    "county": "Hillsborough",
    "region": "South",
    "division": "South Atlantic",
    "lat": 28.1396,
    "lng": -82.4467,
    "population": 27106,
    "medianHouseholdIncome": 120031
  },
  "madeira-beach-fl": {
    "county": "Pinellas",
    "region": "South",
    "division": "South Atlantic",
    "lat": 27.7985,
    "lng": -82.7887,
    "population": 3953,
    "medianHouseholdIncome": 75781
  },
  "new-port-richey-fl": {
    "county": "Pasco",
    "region": "South",
    "division": "South Atlantic",
    "lat": 28.2468,
    "lng": -82.717,
    "population": 17425,
    "medianHouseholdIncome": 47606
  },
  "odessa-fl": {
    "county": "Pasco",
    "region": "South",
    "division": "South Atlantic",
    "lat": 28.1821,
    "lng": -82.553,
    "population": 8381,
    "medianHouseholdIncome": 117806
  },
  "oldsmar-fl": {
    "county": "Pinellas",
    "region": "South",
    "division": "South Atlantic",
    "lat": 28.0506,
    "lng": -82.6698,
    "population": 14904,
    "medianHouseholdIncome": 88333
  },
  "palm-harbor-fl": {
    "county": "Pinellas",
    "region": "South",
    "division": "South Atlantic",
    "lat": 28.0847,
    "lng": -82.7481,
    "population": 61512,
    "medianHouseholdIncome": 78935
  },
  "pinellas-park-fl": {
    "county": "Pinellas",
    "region": "South",
    "division": "South Atlantic",
    "lat": 27.8589,
    "lng": -82.7078,
    "population": 53560,
    "medianHouseholdIncome": 63432
  },
  "port-richey-fl": {
    "county": "Pasco",
    "region": "South",
    "division": "South Atlantic",
    "lat": 28.2759,
    "lng": -82.7254,
    "population": 3364,
    "medianHouseholdIncome": 51121
  },
  "redington-beach-fl": {
    "county": "Pinellas",
    "region": "South",
    "division": "South Atlantic",
    "lat": 27.8128,
    "lng": -82.8096,
    "population": 1271,
    "medianHouseholdIncome": 104803
  },
  "redington-shores-fl": {
    "county": "Pinellas",
    "region": "South",
    "division": "South Atlantic",
    "lat": 27.8293,
    "lng": -82.8277,
    "population": 2009,
    "medianHouseholdIncome": 106250
  },
  "ridgecrest-fl": {
    "county": "Pinellas",
    "region": "South",
    "division": "South Atlantic",
    "lat": 27.8923,
    "lng": -82.8074,
    "population": 3571,
    "medianHouseholdIncome": 50428
  },
  "safety-harbor-fl": {
    "county": "Pinellas",
    "region": "South",
    "division": "South Atlantic",
    "lat": 28.008,
    "lng": -82.6964,
    "population": 17033,
    "medianHouseholdIncome": 106830
  },
  "seminole-fl": {
    "county": "Pinellas",
    "region": "South",
    "division": "South Atlantic",
    "lat": 27.8435,
    "lng": -82.784,
    "population": 19396,
    "medianHouseholdIncome": 75774
  },
  "spring-hill-fl": {
    "county": "Hernando",
    "region": "South",
    "division": "South Atlantic",
    "lat": 28.4798,
    "lng": -82.53,
    "population": 119983,
    "medianHouseholdIncome": 68432
  },
  "st-pete-beach-fl": {
    "county": "Pinellas",
    "region": "South",
    "division": "South Atlantic",
    "lat": 27.7235,
    "lng": -82.7387,
    "population": 8805,
    "medianHouseholdIncome": 114583
  },
  "tarpon-springs-fl": {
    "county": "Pinellas",
    "region": "South",
    "division": "South Atlantic",
    "lat": 28.1493,
    "lng": -82.7623,
    "population": 25791,
    "medianHouseholdIncome": 79529
  },
  "treasure-island-fl": {
    "county": "Pinellas",
    "region": "South",
    "division": "South Atlantic",
    "lat": 27.774,
    "lng": -82.7663,
    "population": 6553,
    "medianHouseholdIncome": 87107
  },
  "trinity-fl": {
    "county": "Pasco",
    "region": "South",
    "division": "South Atlantic",
    "lat": 28.1809,
    "lng": -82.6582,
    "population": 18907,
    "medianHouseholdIncome": 113580
  },
  "wesley-chapel-fl": {
    "county": "Pasco",
    "region": "South",
    "division": "South Atlantic",
    "lat": 28.2106,
    "lng": -82.3238,
    "population": 76011,
    "medianHouseholdIncome": 107504
  },
  "zephyrhills-fl": {
    "county": "Pasco",
    "region": "South",
    "division": "South Atlantic",
    "lat": 28.2409,
    "lng": -82.1797,
    "population": 19668,
    "medianHouseholdIncome": 52108
  }
}
