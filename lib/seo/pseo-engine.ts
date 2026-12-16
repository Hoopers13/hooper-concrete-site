function cyrb53(str: string, seed = 0): number {
  let h1 = 0xdeadbeef ^ seed
  let h2 = 0x41c6ce57 ^ seed
  for (let i = 0; i < str.length; i++) {
    const ch = str.charCodeAt(i)
    h1 = Math.imul(h1 ^ ch, 2654435761)
    h2 = Math.imul(h2 ^ ch, 1597334677)
  }
  h1 = Math.imul(h1 ^ (h1 >>> 16), 2246822507) ^ Math.imul(h2 ^ (h2 >>> 13), 3266489909)
  h2 = Math.imul(h2 ^ (h2 >>> 16), 2246822507) ^ Math.imul(h1 ^ (h1 >>> 13), 3266489909)
  return 4294967296 * (2097151 & h2) + (h1 >>> 0)
}

function mulberry32(a: number): () => number {
  return () => {
    a |= 0
    a = (a + 0x6d2b79f5) | 0
    let t = Math.imul(a ^ (a >>> 15), 1 | a)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

/**
 * Deterministic, non-repeating draw of `count` items from `pool`, keyed by `seed`.
 * The same seed + pool always yields the same items — pages stay stable per URL.
 */
export function seededDraw<T>(pool: T[], count: number, seed: string): T[] {
  if (count >= pool.length) return [...pool]
  const rand = mulberry32(cyrb53(seed))
  const arr = pool.map((value, index) => ({ value, sort: rand() + index * 1e-9 }))
  arr.sort((a, b) => a.sort - b.sort)
  return arr.slice(0, count).map((x) => x.value)
}

/** Deterministic single pick. */
export function seededPick<T>(pool: T[], seed: string): T {
  return seededDraw(pool, 1, seed)[0]
}

// ---------------------------------------------------------------------------
// 2. Slot fills — Layer 4. Real local data beats synonym spinning.
// ---------------------------------------------------------------------------

export interface SlotContext {
  keyword: string
  keywordCap: string
  service: string
  city: string
  county: string
  state: string
  zip: string
  population: string
  audience: string // "business owners" | "homeowners"
  landmark: string
  companyPhrase: string // e.g. "Hooper & Sons"
  /** Location-database enrichment (optional on hub pages). */
  metro?: string
  region?: string
  medianIncome?: string
  majorIndustries?: string
  primaryIndustry?: string
  secondaryIndustry?: string
  universities?: string
  primaryUniversity?: string
  landmarksList?: string
}

/** `{fieldName, inner template}` — skip paragraph when field is empty. */
export function fillOptionalParagraph(template: string, ctx: SlotContext): string | null {
  const match = template.match(/^\{(\w+),\s*(.+)\}$/)
  if (!match) return fillSlots(template, ctx)
  const [, field, inner] = match
  const value = ctx[field as keyof SlotContext]
  if (value === undefined || value === null || value === "") return null
  return fillSlots(inner, ctx)
}

export function fillSlots(template: string, ctx: SlotContext): string {
  const slots: Record<string, string> = {
    keywordCap: ctx.keywordCap,
    keyword: ctx.keyword,
    service: ctx.service,
    city: ctx.city,
    county: ctx.county,
    state: ctx.state,
    zip: ctx.zip,
    population: ctx.population,
    audience: ctx.audience,
    landmark: ctx.landmark,
    company: ctx.companyPhrase,
    metro: ctx.metro ?? "",
    region: ctx.region ?? "Florida",
    medianIncome: ctx.medianIncome ?? "",
    majorIndustries: ctx.majorIndustries ?? "",
    primaryIndustry: ctx.primaryIndustry ?? "",
    secondaryIndustry: ctx.secondaryIndustry ?? "",
    universities: ctx.universities ?? "",
    primaryUniversity: ctx.primaryUniversity ?? "",
    landmarksList: ctx.landmarksList ?? "",
  }
  return template.replace(/\{(\w+)\}/g, (_, key: string) => slots[key] ?? "")
}

// ---------------------------------------------------------------------------
// 3. Content pools — sized to the 5,000+ page tier (30+ on text-heavy pillars).
//    Slot-templated so a single shared pool serves every service × city.
// ---------------------------------------------------------------------------

const overviewBody: string[] = [
  "{keywordCap} in {city} is more than pouring a slab — it demands correct sub-base preparation, engineered reinforcement, and a concrete mix rated for {state}'s heat, humidity, and storm cycles.",
  "Every {keyword} project {company} completes in {city} starts with a site evaluation: soil bearing capacity, drainage patterns, and the load the finished surface must carry for decades.",
  "Because {city} sits within {county}, local permitting and inspection requirements shape the schedule, and we build those steps into your timeline from day one.",
  "The difference between concrete that cracks in three years and concrete that lasts thirty is control of the water-to-cement ratio, cure time, and joint placement — details we never shortcut on a {keyword} job.",
  "{company} has poured {keyword} across {city} and the wider {county} market, giving our crews first-hand knowledge of the ground conditions and code officials you'll be working with.",
  "For {audience} in {city}, the goal is a surface that performs under real use — vehicle loads, foot traffic, ponding rain, and the freeze-free but sun-baked {state} climate.",
  "We size rebar and mesh to the job rather than a generic default, so your {keyword} carries its intended load without over- or under-building the structure.",
  "Proper drainage design is where most {keyword} failures begin; in {city} we grade and slope every pour so water leaves the surface instead of pooling and undermining the base.",
  "A {keyword} installation is only as strong as what's beneath it — compacted, moisture-controlled sub-base is the quiet 80% of the work that decides how the top 20% holds up.",
  "Control joints, expansion joints, and correct pour sequencing let {city} concrete move with temperature swings instead of fighting them and fracturing.",
  "In {city}, the finish you specify — broom, trowel, exposed aggregate, or polished — changes both the slip resistance and the maintenance your {keyword} will need over its life.",
  "We match the concrete mix to the job: PSI rating, aggregate size, and admixtures are chosen for how your {city} {keyword} will actually be loaded, not a one-size spec.",
  "Vapor barriers and moisture mitigation matter in {state}'s humidity; skipping them is how a good-looking {keyword} traps moisture and fails from underneath.",
  "Every {keyword} pour in {city} is scheduled around weather windows — placing concrete ahead of a {state} storm invites surface scaling and weak spots.",
  "Rebar spacing, dowel placement, and joint layout are engineered before the truck arrives, because you can't fix reinforcement once the concrete is down.",
  "For {audience} in {county}, a durable {keyword} is infrastructure — it either supports the way you use the property or it quietly becomes a liability.",
  "Curing is not waiting; it's an active step. We protect and moisture-cure {city} pours so the concrete reaches its designed strength instead of drying out prematurely.",
  "Edge thickening, proper sub-grade compaction, and correct slab thickness are what separate a {keyword} that carries real loads from one that spiders under them.",
  "Before we quote your {city} {keyword}, we look at access, staging, and how trucks will reach the pour — logistics decide as much of the outcome as the concrete itself.",
  "Concrete in {city} lives outdoors under {state} UV, heat, and rain; the right sealer and jointing plan are what keep the surface tight years after the pour.",
  "We build {keyword} to the load, not to the lowest bid — an under-designed slab saves money once and costs it back every year after.",
  "Grading and slope are engineered so water sheds off your {city} {keyword} toward drainage, never toward the building or back into the sub-base.",
  "A {keyword} that ties correctly into existing structures — footings, walls, adjacent slabs — avoids the differential movement that cracks lesser work.",
  "Our {city} crews sequence demolition, prep, forming, pour, and finish as one plan, so no step is rushed to cover for another that ran long.",
  "Specifying the right joint pattern up front controls where {city} concrete cracks — because concrete will crack; the craft is deciding where.",
  "From the first site walk, we document existing conditions on your {city} property so the finished {keyword} is measured against a clear baseline.",
  "The strongest {keyword} in {county} still fails without drainage; we treat water management as part of the concrete work, not an afterthought.",
  "We size and place reinforcement for {state}'s expansive soils and load demands, so your {city} {keyword} moves as a unit instead of tearing itself apart.",
]

const painPoints: string[] = [
  "You've watched other {city} contractors pour first and plan later — then hand you a surface that spiders with cracks before the warranty is cold.",
  "Getting a straight answer on price for {keyword} in {city} feels impossible when every bid hides the real cost in vague line items.",
  "The last crew left ruts, spilled slurry on your property, and disappeared the moment the check cleared.",
  "You need {keyword} that survives {state} downpours, but you're not sure who actually understands local drainage and soil.",
  "Timelines slip, crews no-show, and your {city} project stalls while costs quietly climb.",
  "You're tired of concrete that looks fine on day one and starts flaking, scaling, or sinking within a year.",
  "Permitting in {county} is a maze, and the last thing you want is a failed inspection halting your job.",
  "Cheap bids look good until you're paying twice — once for the botched pour and again to tear it out and redo it.",
  "You've been ghosted by a contractor mid-project before, left staring at a half-finished {keyword} and a phone that goes to voicemail.",
  "Nobody explained the {keyword} process, so you're stuck guessing whether the crew in {city} is cutting corners you can't see.",
  "The change orders kept coming, and a {keyword} project that started reasonable in {city} ballooned past what you budgeted.",
  "You're worried about picking the wrong contractor and being stuck with a {keyword} you'll look at, and pay for, for the next twenty years.",
  "Standing water keeps pooling on your existing slab, and you suspect the last {city} crew never got the slope right.",
  "Your {keyword} surface is scaling and dusting already, and you're realizing the mix or the cure was never done properly.",
  "You need the job done around your operations in {city}, but every contractor wants to shut you down for a week with no plan.",
  "The bids you're getting for {keyword} in {city} are all over the map, and you can't tell what's actually included in any of them.",
  "You've seen neighbors' driveways and slabs crack within a year, and you don't want to hand your {city} project to whoever did those.",
  "Permitting and inspections in {county} feel like a black box, and a failed inspection could stall your whole {keyword} timeline.",
  "You want a {keyword} that lasts, but you keep hearing horror stories about {state} contractors who vanish once the deposit clears.",
  "The last crew left ruts in your yard, concrete washout on the ground, and debris you had to haul off yourself.",
  "You're tired of vague promises; you want a real timeline for your {city} {keyword} and someone who actually holds to it.",
  "Nobody wants to answer straight questions about warranties, so you have no idea what happens if your {keyword} fails.",
  "You're managing a commercial deadline in {city}, and a concrete crew that slips a week puts every trade behind you.",
  "You've paid for 'licensed and insured' before and later found out it wasn't true when something went wrong.",
  "The existing {keyword} is a trip hazard and a liability, and you need it fixed right before someone gets hurt.",
  "You want quality, but you've been burned assuming higher price meant better work on past {city} projects.",
  "Coordinating a {keyword} around {state} weather feels impossible, and rain keeps derailing every crew you've tried.",
  "You don't want to babysit the job — you want a {city} contractor who runs it right without you standing over them.",
  "Your property in {county} has drainage or soil issues, and you're afraid a generic crew will pour first and deal with it never.",
  "You've been putting off this {keyword} for months because finding a contractor you actually trust feels like the hardest part.",
]

const benefits: string[] = [
  "Transparent, itemized quotes for {keyword} in {city} — you see exactly what you're paying for before we break ground.",
  "Engineered sub-base and reinforcement matched to your load, so your {city} surface holds its line for decades, not seasons.",
  "Drainage designed for {state} rainfall — water leaves the surface instead of pooling, scaling, and undermining the slab.",
  "A single accountable crew from consultation to final inspection — no subcontractor roulette on your {city} job.",
  "Mix designs rated for {state} heat and humidity, cured correctly so the finish resists cracking and surface scaling.",
  "Permitting and inspection handled with knowledge of {county} requirements, keeping your {keyword} project on schedule.",
  "Clean job sites and protected property — we treat your {city} location like it's our own.",
  "Guaranteed timelines with real communication, so you always know where your {keyword} project stands.",
  "A written, itemized scope for your {city} {keyword} — materials, thickness, PSI, and finish spelled out before you sign anything.",
  "Correct slab thickness and reinforcement for the actual load, so your {keyword} performs instead of cracking under real use.",
  "Moisture mitigation built for {state} humidity, keeping your {keyword} from trapping water and failing from underneath.",
  "Weather-aware scheduling that places and cures your {city} pour in the right window, not whenever a crew happens to show up.",
  "Finish options — broom, trowel, exposed aggregate, or polished — matched to how you'll actually use the {keyword}.",
  "Proper jointing and control-joint layout so your {city} concrete cracks where we plan it to, not where it ruins the look.",
  "Site protection and daily cleanup, so your {county} property is left better than we found it.",
  "One point of contact who answers the phone from first quote through final walkthrough of your {keyword}.",
  "Sealers and surface treatments rated for {state} UV and rainfall, extending the life of your {city} {keyword}.",
  "Sub-base prep done in compacted lifts with moisture control — the hidden work that decides how long your {keyword} lasts.",
  "Realistic timelines you can plan around, with advance notice if {state} weather forces a shift.",
  "Warranty-backed workmanship and a team you can still reach after the {city} job is finished.",
  "Drainage and slope engineered into the pour, so water leaves your {keyword} instead of undermining it.",
  "Experience with {county} permitting and inspections, keeping your {keyword} on schedule instead of stalled at a desk.",
  "Concrete mixes specified per project — PSI, aggregate, and admixtures chosen for your {city} conditions, not a default.",
  "Work sequenced around your operations in {city}, minimizing the time your property is out of service.",
  "Honest recommendations — if a repair beats a full replacement for your {keyword}, we'll tell you.",
  "Crews that show up when they say and treat your {city} project like it has their name on it, because it does.",
  "Documentation of existing conditions and finished work, so your {keyword} is measured against a clear baseline.",
  "Load-rated edges, dowels, and tie-ins that keep your {keyword} moving as one unit instead of tearing apart.",
  "Pricing that holds — the number we quote for your {city} {keyword} is the number we build to, barring changes you approve.",
  "Local knowledge of {city} soils and codes baked into every decision, from sub-base to final seal.",
]

const geoBody: string[] = [
  "{company} serves {keyword} throughout {city} (ZIP {zip}) and the surrounding {county} communities, dispatching from our Brooksville yard for efficient access to local job sites.",
  "With roughly {population} residents, {city} is an active {state} market where durable concrete infrastructure directly supports daily life and commerce.",
  "Our crews know the {city} area well — including the corridors near {landmark} — so we plan access, staging, and traffic control around how the site actually functions.",
  "Local knowledge matters: {city}'s soil profile, water table, and {state} storm patterns all influence how we prep, pour, and cure your {keyword}.",
  "Because we work regularly across {county}, we're familiar with the inspectors, permit desks, and utility-locate steps that keep a {city} project moving.",
  "From residential streets to commercial corridors, {city} demands concrete that performs under real {state} conditions — heat, humidity, and heavy seasonal rain.",
  "We dispatch to {city} and the surrounding {county} area regularly, so travel and staging are dialed in rather than guessed at.",
  "{city}'s mix of established neighborhoods and new development means every {keyword} job is scoped to its specific block, not a generic template.",
  "Proximity to {landmark} shapes access and traffic control on nearby {city} pours, and we plan around it from the first site walk.",
  "Serving roughly {population} residents, {city} keeps our crews working across a range of soils and site conditions we know well.",
  "Seasonal {state} rain drives the drainage decisions on every {city} {keyword}; local experience tells us where water actually goes.",
  "Because we work throughout {county}, we know which {city} corridors bottleneck concrete deliveries and how to sequence around them.",
  "{city} sits in a {state} climate zone where heat and moisture stress concrete daily — our mixes and cures are built for exactly that.",
  "Local permitting rhythms in {county} are familiar to us, so a {city} {keyword} moves through inspection instead of stalling.",
  "Whether the site is near {landmark} or on the edge of {city}, we adapt access, forming, and pour logistics to the real location.",
  "{city}'s growth means new slabs, foundations, and flatwork going in constantly — and plenty of aging concrete that needs replacing right.",
  "We've poured across {county}, giving our {city} crews first-hand read on soil bearing, water table, and grade before we quote.",
  "The {state} sun bakes {city} surfaces hard; UV-rated sealers and correct curing are non-negotiable on our local {keyword} work.",
  "Every {city} address is different — we verify grade and drainage on your specific lot rather than assuming the block is flat.",
  "Homeowners and businesses across {city} rely on concrete that shrugs off {state} storms; that resilience is designed in, not hoped for.",
  "Our Brooksville base keeps {city} and greater {county} well within efficient reach for scheduling, deliveries, and follow-up.",
  "{city}'s {population}-strong community and steady {county} development keep quality {keyword} in constant demand across the area.",
  "Knowing {city} means knowing its inspectors, its permit desks, and the utility-locate steps that keep a {keyword} on track.",
  "From driveways near {landmark} to commercial pads across {city}, the common thread is concrete engineered for {state} conditions.",
  "Local soil profiles around {city} inform how we prep and reinforce — {county} ground isn't uniform, and we don't treat it that way.",
  "We plan {city} pours around {state}'s wet season, protecting fresh concrete so weather never becomes the reason a {keyword} fails.",
  "Serving {city} isn't a line on a map for us; it's routes we drive, sites we've prepped, and code officials we already work with.",
  "For {audience} across {county}, choosing a crew that actually knows {city} means fewer surprises and a {keyword} built for where it lives.",
  "{city}'s proximity to {landmark} and its {state} setting make durable, well-drained concrete a practical necessity, not a luxury.",
  "{metro, As part of the {metro} metro, {city} sees mixed-use and industrial builds that need {keyword} engineered for regional soil and code interpretation.}",
  "{majorIndustries, {city}'s economy — led by sectors like {majorIndustries} — drives recurring demand for commercial flatwork, access drives, and structural concrete.}",
  "{primaryIndustry, {primaryIndustry} operations in {county} often specify higher PSI mixes and tighter joint tolerances than generic residential work.}",
  "{universities, Institutions such as {universities} add campus expansion, parking, and hardscape projects that keep experienced {keyword} crews busy in {city}.}",
  "{medianIncome, With a median household income around {medianIncome}, {city} {audience} tend to invest in concrete that protects property value instead of chasing the lowest bid.}",
  "{landmarksList, Corridors near {landmarksList} mix retail, office, and residential traffic — each {city} site needs its own access and staging plan before we pour.}",
  "Florida's {region} region brings long wet seasons; in {city} we schedule {keyword} around forecast windows so fresh concrete cures instead of washing out.",
]

const localMarketBody: string[] = [
  "{city} is more than a name swap on a template: {county} permitting, local inspectors, and utility locates shape how {keyword} gets scheduled and priced.",
  "{metro, Within the {metro} metro, material delivery routes and lane closures near {landmark} can add logistics cost — we account for that in your quote, not after the pour.}",
  "{population, Serving a community of about {population} means our crews have repeated exposure to {city}'s soils, drainage quirks, and typical {audience} expectations.}",
  "{majorIndustries, When {majorIndustries} drive the local economy, warehouse slabs, retail aprons, and office foundations need mixes and reinforcement matched to real loads.}",
  "{primaryIndustry, {primaryIndustry} tenants in {city} often require after-hours pours or phased work so operations stay open — we build that into the plan.}",
  "{secondaryIndustry, Growth in {secondaryIndustry} and related trades in {county} creates tight coordination windows; we sequence prep, pour, and cure so other contractors stay on schedule.}",
  "{universities, Schools and universities like {universities} mean ADA-compliant walks, bus loops, and parking structures — each with distinct {keyword} specs.}",
  "{medianIncome, Household income near {medianIncome} in {city} correlates with homeowners who want engineered driveways and patios, not thin cosmetic overlays.}",
  "{landmarksList, Landmarks such as {landmarksList} anchor traffic patterns; we plan truck routes and pump lines so {city} neighbors aren't blocked longer than necessary.}",
  "We reference Florida Building Code concrete chapters and {county} amendments {audience} in {city} already encounter on other commercial or residential builds.",
  "{region, South and Central Florida {region} markets share heat and humidity, but {city}'s block-level drainage still varies — we verify grade on your lot, not a generic spec sheet.}",
  "{company} maintains SCC131153462 licensing and carries GL plus workers' comp — documentation {audience} in {city} can verify before mobilization.",
  "From Brooksville we reach {city} (ZIP {zip}) with crews who already know {county} inspectors and the documentation they expect at pour inspection.",
  "{keywordCap} near {landmark} may require traffic control or night work; we price those realities up front instead of surprise change orders mid-pour.",
  "Karst-prone pockets across Florida mean some {city} lots need geotechnical input before slab design — we flag that during the walk-through, not after forms are set.",
]

const howItWorksBody: string[] = [
  "It starts with a free consultation where we walk your {city} site, measure the area, and discuss how the finished {keyword} needs to perform.",
  "Next comes site assessment: we check soil bearing, drainage, and existing grade to design a base that will actually support the pour.",
  "We prepare and compact the sub-base in lifts, controlling moisture so the foundation beneath your {keyword} is dense and stable.",
  "Forms are set to precise elevations and reinforcement is placed to spec before any concrete arrives on your {city} site.",
  "On pour day we place, consolidate, and finish the concrete in a controlled sequence, then begin the cure that gives the surface its long-term strength.",
  "Finally we cut control joints, clean the site, and walk the finished {keyword} with you before we consider the job complete.",
  "We begin by confirming scope in writing — thickness, PSI, finish, and drainage — so your {city} {keyword} has no gray areas before work starts.",
  "Utility locates and any {county} permits are handled up front, so nothing halts the pour once your crew is mobilized.",
  "Existing surfaces are demolished and hauled off cleanly, leaving a stable base to build your new {keyword} on.",
  "We establish grade and drainage first, shaping the sub-base so water will shed off the finished {city} surface correctly.",
  "The sub-base is compacted in lifts with moisture control, because a dense, stable foundation is what makes a {keyword} last.",
  "Forms are set to exact elevations and checked for line and grade before a single yard of concrete is ordered.",
  "Reinforcement — rebar, mesh, and dowels — is placed and tied to spec for how your {city} {keyword} will actually be loaded.",
  "We schedule the pour around the {state} forecast, targeting a window that lets the concrete place and set without weather damage.",
  "On pour day the concrete is placed, consolidated, and screeded to grade in a controlled sequence across the {city} site.",
  "Finishing follows the spec — broom, trowel, exposed aggregate, or polish — timed to the concrete's set, not the clock.",
  "We moisture-cure and protect the fresh {keyword}, giving it time to reach designed strength instead of drying out early.",
  "Control and expansion joints are cut on schedule so your {city} concrete cracks where we planned, not at random.",
  "Where specified, we seal the surface with a product rated for {state} UV and rainfall to extend the life of the {keyword}.",
  "We document the finished work and walk it with you, confirming the {keyword} meets the scope we agreed to in {city}.",
  "Throughout the job you have one point of contact, so questions about your {city} {keyword} get a straight answer fast.",
  "Site protection goes up before we start — your {county} property and adjacent surfaces are covered and kept clean daily.",
  "If site conditions differ from the plan, we stop and discuss options before proceeding, never surprising you with a change.",
  "Deliveries and staging are sequenced to your {city} access, keeping trucks and crews out of your operations as much as possible.",
  "After cure, we remove forms, clean joints, and complete any edge or transition work so the {keyword} ties in cleanly.",
  "We close out with cleanup, a final inspection walk, and clear guidance on caring for your new {city} {keyword}.",
]

const proofBody: string[] = [
  "{company} can discuss its concrete work across {state} and provide project details relevant to {city} {audience}.",
  "Licensed, insured, and carrying workers' comp coverage, we meet every state and local requirement for {keyword} in {city}.",
  "Our reputation in {county} is built on surfaces that are still performing years after the crew left — the only proof that actually counts.",
  "We stand behind our {keyword} work with clear warranties and a team you can still reach after the project wraps.",
  "Our track record across {county} is built on surfaces still performing years after the crew left — the only proof that actually counts.",
  "{company} operates from 16297 Cortez Blvd in Brooksville, serving {city} and greater {county}.",
  "We carry general liability and workers' compensation coverage, and we'll provide proof of both before we start your {city} {keyword}.",
  "Our crews hold the state and local credentials {state} requires for commercial and residential concrete work.",
  "Every {keyword} we build in {city} is backed by a written scope and a workmanship warranty you can hold us to.",
  "Two decades of {state} pours means we've seen how local soil, heat, and storms treat concrete — and we build for it.",
  "We stand behind our {city} work with clear warranty terms and a team that still answers after the job is done.",
  "You can verify our licensing, insurance, and business standing before committing to a {keyword} in {county}.",
  "Hundreds of completed concrete projects across {state} give our {city} crews hard-earned, verifiable experience.",
  "We document existing conditions and finished work on every {keyword}, so quality isn't a claim — it's on record.",
  "Our reputation in {city} rests on doing the unseen work right: sub-base, reinforcement, drainage, and cure.",
  "From permits to final inspection, we keep the paper trail your {county} {keyword} may need down the road.",
  "We'd rather lose a bid than cut a corner, because a failed {city} {keyword} costs far more than doing it right once.",
  "Consistency is the point — the same standards apply whether your {keyword} is a driveway or a commercial pad.",
  "Our estimates are itemized and honest, so what you're paying for on your {city} {keyword} is never a mystery.",
  "We've built our name in {county} one correctly-poured, correctly-cured surface at a time.",
  "When something needs saying — a soil issue, a drainage risk — we say it before the pour, not after.",
  "Licensed, insured, and locally accountable, {company} is a name {city} {audience} can actually check.",
  "Our longevity in {state} concrete isn't luck; it's the result of not building work we'd have to come back and fix.",
  "We treat every {city} {keyword} as a reference for the next one, which is why we don't rush the parts that matter.",
  "Proof, to us, is a {keyword} that still looks and performs the way it should years into {state}'s climate.",
  "You're hiring a crew you can vet — credentials, coverage, and a real address in {county}, not a disconnected number.",
  "Our experience spans the full range of {state} concrete work, so your {city} {keyword} isn't someone's first attempt at it.",
  "We build to code and beyond where it protects your investment, especially against {state}'s heat and storm cycles.",
  "The strongest endorsement of our {city} work is that it holds up quietly, needing us far less than it needed doing right.",
]

const objectionsBody: string[] = [
  "Worried about cost? A correctly built {keyword} in {city} is cheaper over its lifespan than a bargain pour you replace in three years.",
  "Concerned about disruption? We sequence work to keep your {city} property usable and hand it back clean.",
  "Unsure about durability? Our mix designs and cure process are built specifically for {state}'s climate, not a generic spec.",
  "Nervous about the unknowns? Our itemized quote spells out materials, scope, and timeline before you commit to anything.",
  "Think all concrete is the same? Mix design, thickness, and cure are exactly why one {city} {keyword} lasts and another fails.",
  "Afraid of being upsold? We'll tell you when a repair beats a full {keyword} replacement on your {city} property.",
  "Worried about weather delays? We schedule your {state} pour around the forecast so rain doesn't compromise the concrete.",
  "Not sure about permits? We handle {county} permitting and inspections so your {keyword} doesn't stall at a desk.",
  "Concerned we'll disappear mid-job? You get one point of contact on your {city} {keyword} from quote to final walk.",
  "Think the cheapest bid wins? A bargain {keyword} you replace in three years costs more than doing it right once.",
  "Unsure about drainage? We engineer slope and grade so water leaves your {city} surface instead of undermining it.",
  "Wondering if it'll crack? Concrete moves; we control where with proper joints so your {keyword} cracks by plan, not by luck.",
  "Nervous about your property? We protect the site and clean up daily, leaving your {county} location better than we found it.",
  "Doubt the licensing claims? We'll show proof of license and insurance before we touch your {city} {keyword}.",
  "Worried about your operations? We sequence the {city} work to keep your property usable and hand it back clean.",
  "Unsure it'll survive {state} summers? Our mixes and UV-rated sealers are chosen specifically for this climate.",
  "Concerned about hidden costs? The number we quote for your {keyword} is the number we build to, barring changes you approve.",
  "Not sure who to trust in {city}? Vet us — credentials, coverage, a real {county} address, and documented past work.",
  "Afraid of a failed inspection? We build to {state} code so your {keyword} passes instead of triggering rework.",
  "Think you have to be there daily? We run the {city} job right without you standing over the crew.",
  "Worried the base is bad? We test and prep your sub-base first, because no {keyword} outlasts what's under it.",
  "Unsure about timeline? You get a realistic schedule for your {city} {keyword} and notice if {state} weather shifts it.",
  "Concerned about warranty? Our {keyword} work comes with clear terms and a team you can still reach afterward.",
  "Think it's just pouring concrete? The prep, reinforcement, and cure are where a {city} {keyword} is won or lost.",
  "Nervous about matching existing work? We tie new {keyword} into your current surfaces to avoid cracking at the seams.",
  "Worried about scaling and dusting? Correct mix and cure are exactly how we prevent it on your {city} {keyword}.",
  "Unsure it's worth it now? Deferring a failing {keyword} in {city} usually means paying more to fix the damage later.",
  "Concerned about communication? We keep you updated on your {county} {keyword} so you're never guessing where it stands.",
  "Think local doesn't matter? Knowing {city} soils, codes, and drainage is precisely what keeps your {keyword} standing.",
  "Afraid of change orders? We scope your {city} {keyword} thoroughly up front so surprises are the exception, not the model.",
]

const authority: string[] = [
  "20+ years of {state} concrete experience, based at 16297 Cortez Blvd, Brooksville.",
  "Fully licensed and insured with general liability and workers' compensation coverage.",
  "Hundreds of completed projects across {city} and the wider {county} region.",
  "Deep familiarity with {state} building codes, soil conditions, and hurricane-rated specifications.",
  "Serving {city} and the wider {county} area from a fixed Brooksville location, not a disconnected phone number.",
  "Written scopes and itemized quotes on every {keyword}, so pricing and specifications are clear before work begins.",
  "Workmanship warranty backing every {city} pour, with a team you can still reach after the job wraps.",
  "Verifiable license and insurance — proof provided before we start your {keyword}.",
  "Concrete mixes and cures engineered specifically for {state} heat, humidity, and storm cycles.",
  "Experience across driveways, slabs, foundations, and commercial flatwork throughout {county}.",
  "Documented existing-conditions and finished-work records on every {city} project.",
  "Straight recommendations — including when a repair beats a full {keyword} replacement.",
]

// Heading pattern pools — Layer 2 (keyword/location slots drive passage indexing).
const headings = {
  overview: [
    "{keywordCap} in {city}, {state}: What Actually Matters",
    "Professional {keywordCap} Services in {city}",
    "Understanding {keywordCap} in {city}, {county}",
    "{keywordCap} Done Right in {city}, {state}",
    "What {city} {audience} Should Know About {keywordCap}",
    "A Clear Look at {keywordCap} in {city}",
  ],
  howItWorks: [
    "How {keywordCap} Works in {city}",
    "Your {keywordCap} Process, Step by Step",
    "What to Expect From Your {city} {keywordCap} Project",
    "The {keywordCap} Process We Follow in {city}",
    "From Site Walk to Final Cure: {keywordCap} in {city}",
    "How We Build {keywordCap} That Lasts in {state}",
  ],
  benefits: [
    "Why {city} {audience} Choose {company} for {keywordCap}",
    "The {keywordCap} Advantage in {city}",
    "What You Get With {keywordCap} in {city}",
    "The Difference {company} Brings to {keywordCap} in {city}",
    "Reasons {city} {audience} Trust Us With {keywordCap}",
    "What Sets Our {keywordCap} Apart in {county}",
  ],
  local: [
    "{keywordCap} Serving {city}, {state}",
    "Local {keywordCap} Across {city} and {county}",
    "{city} {keywordCap}: Built for {state} Conditions",
    "Serving {city} and {county} With Durable {keywordCap}",
    "Local {keywordCap} for {city}'s Climate and Soil",
    "{keywordCap} Across {city}, {state} — Done Locally",
  ],
  localMarket: [
    "{city} Market Snapshot for {keywordCap}",
    "Why {keywordCap} in {city} Is Different",
    "Local Factors That Shape {keywordCap} in {county}",
    "{city}, {state}: What Drives {keywordCap} Demand",
    "On-the-Ground Realities for {keywordCap} in {city}",
  ],
  proof: [
    "Proven {keywordCap} Results in {city}",
    "Why {company} Is Trusted for {keywordCap} in {county}",
    "Experience You Can Verify",
    "Credentials Behind Our {city} {keywordCap}",
    "Why {company} Is Accountable in {county}",
    "The Track Record Behind Your {keywordCap}",
  ],
  objections: [
    "Common {keywordCap} Concerns, Answered",
    "Is {keywordCap} in {city} Worth It?",
    "What {city} {audience} Ask Before Hiring",
    "Straight Answers on {keywordCap} in {city}",
    "Your {keywordCap} Concerns, Addressed",
    "Before You Commit to {keywordCap} in {city}",
  ],
}

// Transition pool — bridges sections so assembly reads continuously.
const transitions: string[] = [
  "Here's what that looks like in practice.",
  "That's where {company} comes in.",
  "But durable concrete depends on more than one step.",
  "The details below explain why that matters for your {city} project.",
  "It's worth understanding how this plays out on a real {keyword} job.",
  "Here's how {company} approaches it in {city}.",
  "The next section breaks that down.",
  "That distinction matters more than most {city} {audience} expect.",
  "Consider what that means for your own {keyword} project.",
  "This is where doing it right in {city} pays off.",
  "Keep that in mind as the details unfold below.",
  "It all traces back to the work beneath the surface.",
  "That's the standard we hold on every {county} pour.",
]

// ---------------------------------------------------------------------------
// 4. Section Engine — Layer 1 (flow) + Layer 2 (heading) + Layer 3 (body).
// ---------------------------------------------------------------------------

type SectionType =
  | "overview"
  | "howItWorks"
  | "benefits"
  | "localMarket"
  | "local"
  | "proof"
  | "objections"

interface SectionSpec {
  type: SectionType
  bodyPool: string[]
  drawCount: number
  headingPool: string[]
}

const sectionSpecs: Record<SectionType, SectionSpec> = {
  overview: { type: "overview", bodyPool: overviewBody, drawCount: 6, headingPool: headings.overview },
  howItWorks: { type: "howItWorks", bodyPool: howItWorksBody, drawCount: 4, headingPool: headings.howItWorks },
  benefits: { type: "benefits", bodyPool: benefits, drawCount: 5, headingPool: headings.benefits },
  localMarket: {
    type: "localMarket",
    bodyPool: localMarketBody,
    drawCount: 3,
    headingPool: headings.localMarket,
  },
  local: { type: "local", bodyPool: geoBody, drawCount: 5, headingPool: headings.local },
  proof: { type: "proof", bodyPool: proofBody, drawCount: 4, headingPool: headings.proof },
  objections: { type: "objections", bodyPool: objectionsBody, drawCount: 4, headingPool: headings.objections },
}

// Pinned bookends + floating middle → variable count/order defeats structural footprint.
const FLOW_PINNED_FIRST: SectionType = "overview"
const FLOW_PINNED_BEFORE_LAST: SectionType = "localMarket"
const FLOW_PINNED_LAST: SectionType = "local"
const FLOW_FLOATING: SectionType[] = ["howItWorks", "benefits", "proof", "objections"]

export interface AssembledSection {
  type: SectionType
  heading: string
  paragraphs: string[]
  transition: string
}

/**
 * Assemble an essay-flowing set of sections for one entity page.
 * Deterministic per `seed` (use the page slug) so content never flaps between crawls.
 */
export function buildNarrative(ctx: SlotContext, seed: string): AssembledSection[] {
  // Layer 1 — flow: draw 2–4 floating sections, pin overview first and local last.
  const floatCount = 2 + (cyrb53(seed + ":flow") % 3) // 2, 3, or 4
  const floating = seededDraw(FLOW_FLOATING, floatCount, seed + ":float")
  const order: SectionType[] = [
    FLOW_PINNED_FIRST,
    ...floating,
    FLOW_PINNED_BEFORE_LAST,
    FLOW_PINNED_LAST,
  ]

  return order.map((type) => {
    const spec = sectionSpecs[type]
    const heading = fillSlots(seededPick(spec.headingPool, seed + ":h:" + type), ctx)
    const drawn = seededDraw(spec.bodyPool, spec.drawCount + 2, seed + ":b:" + type)
    let paragraphs = drawn
      .map((p) => fillOptionalParagraph(p, ctx))
      .filter((p): p is string => p !== null)
      .slice(0, spec.drawCount)
    if (paragraphs.length === 0) {
      paragraphs = [
        fillSlots(
          "{company} delivers {keyword} in {city} with engineered mixes, proper drainage, and {county}-aware permitting.",
          ctx,
        ),
      ]
    }
    const transition = fillSlots(seededPick(transitions, seed + ":t:" + type), ctx)
    return { type, heading, paragraphs, transition }
  })
}

// ---------------------------------------------------------------------------
// 5. Pooled FAQ, pain points, and benefits accessors (seeded, slot-filled).
// ---------------------------------------------------------------------------

export function drawPainPoints(ctx: SlotContext, seed: string, count = 4): string[] {
  return seededDraw(painPoints, count, seed + ":pain").map((p) => fillSlots(p, ctx))
}

export function drawBenefits(ctx: SlotContext, seed: string, count = 4): string[] {
  return seededDraw(benefits, count, seed + ":benefit").map((p) => fillSlots(p, ctx))
}

const serviceKeywordPain: string[] = [
  "Finding a crew in {city} that actually specializes in {keyword}, not general handyman work",
  "Bids that hide prep, reinforcement, or permit fees until after you sign",
  "Schedules that ignore {state} rain or {county} inspection lead times",
  "Surfaces that look fine at turnover but fail under real loads within a year",
]

const serviceKeywordBenefits: string[] = [
  "Itemized quotes for {keyword} in {city} — PSI, thickness, joints, and timeline spelled out",
  "Licensed, insured crews who know {county} inspectors and documentation requirements",
  "Mix designs and cure plans built for {state} heat, humidity, and storm cycles",
  "One accountable team from demo and sub-base through pour, finish, and cleanup",
]

/** Fallback pain/benefit bullets when a keyword has no structured KeywordData object. */
export function drawServiceKeywordContent(
  ctx: SlotContext,
  seed: string,
): { painPoints: string[]; benefits: string[] } {
  return {
    painPoints: seededDraw(serviceKeywordPain, 4, seed + ":svc-pain").map((p) => fillSlots(p, ctx)),
    benefits: seededDraw(serviceKeywordBenefits, 4, seed + ":svc-ben").map((p) => fillSlots(p, ctx)),
  }
}

// ---------------------------------------------------------------------------
// 6. Pooled FAQ — 30-item pool, seeded draw, slot-filled. Question + answer
//    come from the same drawn item so FAQPage schema always matches the page.
// ---------------------------------------------------------------------------

export interface FaqItem {
  question: string
  answer: string
}

const faqPool: FaqItem[] = [
  {
    question: "How long does {keyword} in {city} take to complete?",
    answer:
      "Timelines depend on scope, size, and site conditions. Smaller {city} projects often finish in a few days to a week, while larger pours run longer. {company} gives you a realistic schedule during the free consultation and flags any {state} weather that could shift it.",
  },
  {
    question: "How long before I can use my new {keyword}?",
    answer:
      "Concrete typically handles foot traffic within 24-48 hours and light vehicle loads after about a week, but it keeps gaining strength for weeks as it cures. We give you specific timelines for your {city} {keyword} based on the mix and the weather during the pour.",
  },
  {
    question: "Is {company} licensed and insured for {keyword} in {state}?",
    answer:
      "Yes. {company} is licensed and carries general liability and workers' compensation coverage, and we'll provide proof before starting your {city} {keyword}. We meet the state and local requirements that apply in {county}.",
  },
  {
    question: "Do you handle permits for {keyword} in {county}?",
    answer:
      "When your project requires them, we handle the {county} permitting and inspection steps as part of the job so your {keyword} moves forward instead of stalling. We build those steps into the timeline from the start.",
  },
  {
    question: "Why does concrete crack, and can you prevent it?",
    answer:
      "All concrete moves with temperature and moisture, so some cracking is natural. We control where it happens with proper control joints, correct thickness, and reinforcement, so your {city} {keyword} cracks by plan rather than at random.",
  },
  {
    question: "What makes {state} concrete different to install?",
    answer:
      "Heat, humidity, and heavy seasonal rain all stress concrete in {state}. We use mixes rated for the climate, schedule pours around the forecast, and moisture-cure the surface so your {city} {keyword} holds up to real local conditions.",
  },
  {
    question: "How do you keep water off a finished {keyword}?",
    answer:
      "Drainage is engineered into the pour. We grade and slope the surface so water sheds toward drainage instead of pooling, which is where most {city} concrete failures begin. Proper slope protects both the {keyword} and its sub-base.",
  },
  {
    question: "Can you match new {keyword} to my existing concrete?",
    answer:
      "We tie new work into existing footings, slabs, and adjacent surfaces so they move together and don't crack at the seams. Finish and color can be matched within the natural variation of concrete on your {city} project.",
  },
  {
    question: "What finish options are available for {keyword} in {city}?",
    answer:
      "Depending on the {keyword}, options include broom, trowel, exposed aggregate, and polished finishes. We recommend a finish based on how you'll use the surface, slip resistance needs, and the look you want for your {city} property.",
  },
  {
    question: "Do you provide free quotes for {keyword} in {city}?",
    answer:
      "Yes. {company} provides free, itemized quotes for {keyword} in {city}. You'll see materials, thickness, PSI, finish, and timeline spelled out before you commit. Call (352) 234-4191 to schedule your consultation.",
  },
  {
    question: "What areas near {city} do you serve?",
    answer:
      "{company} serves {city} and the surrounding {county} communities across {state}, dispatching from our Brooksville yard. If you're near {city}, we can almost certainly reach your {keyword} project.",
  },
  {
    question: "How much does {keyword} cost in {city}?",
    answer:
      "Cost depends on size, thickness, reinforcement, finish, and site prep, so we quote each {city} {keyword} individually rather than by a flat rate. Your free, itemized estimate shows exactly what you're paying for with no hidden charges.",
  },
  {
    question: "Should I repair or replace my {keyword}?",
    answer:
      "It depends on the condition of the surface and the sub-base beneath it. If a repair will genuinely hold, we'll recommend it over a full replacement. We give {city} {audience} the honest answer, not the more expensive one.",
  },
  {
    question: "What kind of warranty comes with your {keyword}?",
    answer:
      "Our {keyword} work is backed by a workmanship warranty with clear terms, and you can still reach our team after the {city} job is finished. We'll walk you through exactly what's covered before we begin.",
  },
  {
    question: "Will the {keyword} project disrupt my property or business?",
    answer:
      "We sequence the {city} work to keep your property as usable as possible, protect the site, and clean up daily. For commercial jobs in {county}, we plan staging and access around your operations.",
  },
  {
    question: "How thick should my {keyword} be?",
    answer:
      "Thickness is driven by the loads the surface will carry. We size the slab, reinforcement, and edges to your specific use in {city} rather than defaulting to a minimum, so the {keyword} performs without over- or under-building it.",
  },
  {
    question: "What preparation happens before the concrete is poured?",
    answer:
      "We evaluate soil and drainage, remove existing surfaces, and compact a moisture-controlled sub-base in lifts. Forms and reinforcement are set and checked before any concrete arrives, because that hidden work decides how long your {city} {keyword} lasts.",
  },
  {
    question: "Do you offer sealing for {keyword} in {state}?",
    answer:
      "Where it's appropriate, we seal the surface with products rated for {state} UV and rainfall to extend the life of your {keyword}. We'll advise whether sealing benefits your specific {city} surface and finish.",
  },
  {
    question: "How do I get started on a {keyword} project in {city}?",
    answer:
      "Call {company} at (352) 234-4191 for a free consultation. We'll walk your {city} site, discuss how the {keyword} needs to perform, and provide an itemized quote with a clear timeline before any work begins.",
  },
  {
    question: "What's the best time of year for {keyword} in {city}?",
    answer:
      "Concrete can be placed year-round in {state}, but we schedule around the wet season and daily forecast to protect fresh pours. We'll target a window that lets your {city} {keyword} place and cure without weather damage.",
  },
]

export function drawFaqs(ctx: SlotContext, seed: string, count = 5): FaqItem[] {
  return seededDraw(faqPool, count, seed + ":faq").map((f) => ({
    question: fillSlots(f.question, ctx),
    answer: fillSlots(f.answer, ctx),
  }))
}
