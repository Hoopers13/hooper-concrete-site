export type SeoPage = {
  slug: string
  title: string
  description: string
  h1: string
  intro: string
  kind: "service" | "guide"
  parent: "/residential-concrete" | "/commercial-concrete"
  sections: { heading: string; paragraphs: string[] }[]
  faqs: { question: string; answer: string }[]
  related: { href: string; label: string }[]
}

export const SEO_PAGES: SeoPage[] = [
  {
    slug: "concrete-driveways",
    title: "Concrete Driveway Installation & Replacement in Florida",
    description: "Concrete driveway installation, replacement, and extensions in Florida. Compare finishes, drainage, and project scope with Hooper & Sons. Request a quote.",
    h1: "Concrete driveways built for Florida properties",
    intro: "A driveway needs a stable base, a drainage plan, and joints that suit the layout. Hooper & Sons scopes new concrete driveways, replacements, and extensions with those decisions in view before a pour is scheduled.",
    kind: "service",
    parent: "/residential-concrete",
    sections: [
      { heading: "New driveway, repair, or replacement?", paragraphs: ["A new driveway begins with access, finished elevation, and where water will go. Replacing an existing drive adds removal and an inspection of the base beneath it. If the old pavement sank or cracked because the soil moved or water collected, a new surface alone will not address the cause.", "Localized damage may call for a repair discussion; widespread movement may make replacement the more useful scope. We review the condition before recommending work. An extension needs the same attention to grade as the original drive, including the connection between old and new pavement, vehicle use, and any property or permit limits."] },
      { heading: "Finish and layout choices", paragraphs: ["Broom finish is a practical choice for many driveways. Decorative options, including stamped or exposed aggregate finishes, change the appearance and the maintenance plan. We discuss those choices before pricing so the quote reflects the surface you actually want.", "Thickness, reinforcement, joint layout, and cure protection depend on the design and site conditions. A driveway used by heavier vehicles needs a different conversation from a short residential approach. The final design should follow the applicable plans and local requirements."] },
      { heading: "What helps us quote your driveway", paragraphs: ["Send the address, approximate dimensions, photos of the current surface, and whether this is a new drive, replacement, or extension. Note any standing water, slope, or access constraint. We can then discuss a site visit and a written scope."] },
    ],
    faqs: [
      { question: "Can you extend an existing concrete driveway?", answer: "An extension may be possible if the space, drainage, and local requirements allow it. We review the tie-in and elevation before quoting." },
      { question: "Is a stamped finish available for a driveway?", answer: "Decorative finishes can be discussed during design. The right finish depends on vehicle use, the desired appearance, and maintenance expectations." },
    ],
    related: [{ href: "/stamped-concrete", label: "Stamped concrete finishes" }, { href: "/asphalt-vs-concrete-driveway", label: "Asphalt versus concrete driveways" }],
  },
  {
    slug: "concrete-patios",
    title: "Concrete Patio Installation & Extensions in Florida",
    description: "Plan a poured concrete patio, patio extension, or decorative finish in Florida. Hooper & Sons reviews layout, drainage, transitions, and surface choices.",
    h1: "Concrete patios that fit the space",
    intro: "A concrete patio should connect to the home and yard without sending water toward either one. Hooper & Sons plans poured patios and extensions around the way the outdoor area will be used.",
    kind: "service",
    parent: "/residential-concrete",
    sections: [
      { heading: "Start with the site, not a finish sample", paragraphs: ["Patio dimensions should allow room for furniture, doors, and circulation. We look at the elevation of the house, nearby paths, and where runoff can leave the slab. An awkward step or a low spot at the doorway can matter more than the color choice.", "For an extension, the existing patio's condition and slope determine how the new section can meet it. A visible joint may be preferable to pretending two pours are one continuous surface."] },
      { heading: "Poured, broomed, or decorative", paragraphs: ["A straightforward broom finish is useful where traction and simple upkeep are priorities. Stamped, colored, or exposed aggregate concrete can create a different look, with additional finish and maintenance considerations. We discuss the trade-offs in the quote rather than assuming one finish fits every yard.", "Poolside patios need particular care at transitions and wet walking areas. The final surface and drainage details should match the project plans and local requirements."] },
      { heading: "A useful patio quote request", paragraphs: ["Share photos, rough dimensions, the intended use, and whether the work is a new patio or an extension. Tell us about doors, drains, sprinklers, and any existing cracking or ponding. That information helps define a scope before pricing."] },
    ],
    faqs: [
      { question: "Can a new patio connect to an older slab?", answer: "Often it can, but the existing slab's level and condition matter. We review drainage and the joint between old and new work before proposing a connection." },
      { question: "What finish works for a wet outdoor area?", answer: "Traction, drainage, appearance, and upkeep all matter. We can discuss broom and decorative options for the specific location." },
    ],
    related: [{ href: "/stamped-concrete", label: "Stamped concrete finishes" }, { href: "/concrete-sidewalks", label: "Concrete walkways" }],
  },
  {
    slug: "concrete-sidewalks",
    title: "Concrete Sidewalk & Walkway Installation in Florida",
    description: "Concrete sidewalks and walkways for Florida homes and commercial properties. Plan grade, drainage, accessibility, joints, and connections with Hooper & Sons.",
    h1: "Concrete sidewalks and walkways",
    intro: "A walkway is a route, not just a strip of concrete. We plan sidewalks around safe transitions, drainage, property access, and the surfaces they connect.",
    kind: "service",
    parent: "/residential-concrete",
    sections: [
      { heading: "A route that works in use", paragraphs: ["The path from a driveway to a door needs sensible width, slopes, and landing points. Public or commercial walks can have additional accessibility and permitting requirements. We review those conditions early so the layout is not redesigned after forms are in place.", "Where a sidewalk meets existing pavement, the elevation change and joint detail matter. Tree roots, irrigation, and runoff can affect the long-term surface, so we ask about those site conditions before quoting."] },
      { heading: "Installation and replacement", paragraphs: ["New work involves grading, base preparation, forms, reinforcement where specified, placement, finishing, and joints. Replacing a damaged section also means understanding why it failed. If runoff or settlement is the cause, a like-for-like panel may repeat the problem.", "Broom finishes are common for outdoor pedestrian surfaces. Decorative choices can be considered when they suit the route and its maintenance needs."] },
      { heading: "What to send for a walkway estimate", paragraphs: ["Photos, approximate length and width, the start and end points, and details of any trip hazards or standing water help us review the job. Mention whether the walk is private, shared, or public-facing so the appropriate requirements can be checked."] },
    ],
    faqs: [
      { question: "Can you replace one damaged sidewalk section?", answer: "A section can be evaluated on its own. We also look at the base and drainage so a replacement addresses the cause where possible." },
      { question: "Do commercial walkways need accessibility review?", answer: "They may. The project team should confirm applicable accessibility, permit, and plan requirements before construction." },
    ],
    related: [{ href: "/concrete-patios", label: "Concrete patios" }, { href: "/concrete-driveways", label: "Concrete driveways" }],
  },
  {
    slug: "concrete-foundations",
    title: "Residential Concrete Foundations in Florida",
    description: "Concrete foundations and slab-on-grade work for Florida homes and additions. Hooper & Sons reviews plans, site conditions, forms, and placement sequence.",
    h1: "Concrete foundations for homes and additions",
    intro: "A residential foundation has to follow the engineered design and the conditions on the lot. Hooper & Sons reviews the plans, access, subgrade, and placement sequence before proposing a home foundation scope.",
    kind: "service",
    parent: "/residential-concrete",
    sections: [
      { heading: "Plans and site information first", paragraphs: ["Foundation type, dimensions, reinforcing, and concrete specifications come from the project documents. We ask for the structural drawings and any available geotechnical information so the proposal reflects the actual design rather than a generic square-foot estimate.", "Excavation, groundwater, utilities, and site access can affect the sequence. If field conditions differ from the drawings, the design professional should resolve the change before the work proceeds."] },
      { heading: "Slabs, footings, and coordination", paragraphs: ["A slab-on-grade and a footing do different jobs, even when they are poured close together. Base preparation, vapor control where specified, forms, reinforcement, inspection points, and joints need a coordinated schedule. We discuss which parts of that sequence fall within our scope.", "For an addition, the connection to the existing structure needs clear direction from the design professional. Anchors, sleeves, and planned plumbing routes should be identified before concrete is placed."] },
      { heading: "Request a foundation proposal", paragraphs: ["Send the plan set, project address, anticipated schedule, and the contact for structural questions. If you have a geotechnical report or permit status, include those too. We can then review the work and discuss a defined proposal."] },
    ],
    faqs: [
      { question: "Can you price a foundation without drawings?", answer: "We can discuss the project, but a reliable construction proposal needs the foundation design and site information. The final scope should follow the approved plans." },
      { question: "Do you work on slab-on-grade foundations?", answer: "Slab-on-grade work is part of the concrete scope we can review. The details depend on the engineered plans and site conditions." },
    ],
    related: [{ href: "/concrete-slabs", label: "Residential concrete slabs" }, { href: "/commercial-concrete-foundations", label: "Commercial concrete foundations" }],
  },
  {
    slug: "concrete-slabs",
    title: "Residential Concrete Slabs in Florida",
    description: "Concrete slab installation for Florida garages, additions, and outdoor pads. Discuss base, intended use, finish, joints, and drainage with Hooper & Sons.",
    h1: "Concrete slabs for garages and home projects",
    intro: "A garage floor, addition slab, and outdoor pad have different uses and finishes. Hooper & Sons scopes residential concrete slabs around the intended use and applicable plans.",
    kind: "service",
    parent: "/residential-concrete",
    sections: [
      { heading: "The use determines the slab", paragraphs: ["Tell us what the slab will support and whether it is indoors or exposed to weather. Vehicle traffic, equipment, storage loads, and future coatings can change the design and finish. We review the plans and ask about those uses before estimating.", "A slab's performance also depends on the base beneath it. Subgrade preparation, drainage, vapor control where specified, and cure protection are part of the construction conversation, not afterthoughts."] },
      { heading: "Finish, joints, and connections", paragraphs: ["A broom finish, smooth garage finish, and pad prepared for a future coating are different scopes. Joint layout and the connection to adjacent concrete should be decided before placement. The intended use guides the finish and drainage discussion.", "We coordinate embeds, sleeves, and access with the rest of the project team. Those details are easier to get right before the truck arrives than after the slab hardens."] },
      { heading: "Information for a slab quote", paragraphs: ["Send the project address, drawings if available, dimensions, intended load, finish expectation, and timeline. Photos help for an addition or replacement. A written scope can then describe what is included and what the site must be ready for."] },
    ],
    faqs: [
      { question: "Is a concrete slab the same as a foundation?", answer: "Sometimes a slab is part of a foundation system, but not every slab supports a building. The design and load requirements determine its role." },
      { question: "Can a slab be prepared for a future floor finish?", answer: "Yes, when the desired finish is known early enough to plan placement, finishing, joints, and curing accordingly." },
    ],
    related: [{ href: "/concrete-foundations", label: "Residential foundations" }, { href: "/commercial-concrete-slabs", label: "Commercial slabs" }],
  },
  {
    slug: "stamped-concrete",
    title: "Stamped Concrete Patios & Driveways in Florida",
    description: "Explore stamped concrete for Florida patios, driveways, and walkways. Compare pattern, color, traction, drainage, and maintenance before choosing a finish.",
    h1: "Stamped concrete for outdoor surfaces",
    intro: "Stamped concrete adds a patterned finish to a poured surface. Hooper & Sons can discuss where it fits a patio, driveway, or walkway and what the finish means for upkeep.",
    kind: "service",
    parent: "/residential-concrete",
    sections: [
      { heading: "Choose the surface before the pattern", paragraphs: ["The base, grade, joints, and drainage still determine whether the concrete works. Pattern and color come after those decisions. A patio with frequent foot traffic and a driveway carrying vehicles may need different textures and finish details.", "Samples and photographs help communicate the desired appearance, but lighting and weather can change how color reads on a full slab. We discuss realistic finish expectations during planning."] },
      { heading: "Traction and maintenance", paragraphs: ["A decorative surface should be comfortable to use when wet. Texture and any sealer affect traction, and maintenance can differ from a plain broom finish. We review the planned use and explain the finish options before pricing.", "Stamping is timed to the placement and finishing process. The layout also needs to account for joints, edges, steps, and transitions rather than forcing a pattern across them."] },
      { heading: "Discuss a decorative concrete scope", paragraphs: ["Share the project area, approximate dimensions, photos, and a few finish examples you like. Tell us whether the surface is a new pour or a replacement. We can then discuss the base work, pattern options, and a written quote."] },
    ],
    faqs: [
      { question: "Can stamped concrete be used on a driveway?", answer: "It can be considered for a driveway. Vehicle use, finish durability, traction, and maintenance should be part of the design discussion." },
      { question: "Is stamped concrete the same as pavers?", answer: "No. Stamped concrete is a patterned poured slab; pavers are individual units. They differ in installation, joints, repair, and maintenance." },
    ],
    related: [{ href: "/concrete-patios", label: "Concrete patios" }, { href: "/concrete-driveways", label: "Concrete driveways" }],
  },
  {
    slug: "commercial-concrete-foundations",
    title: "Commercial Concrete Foundation Contractors in Florida",
    description: "Commercial concrete foundations, footings, and structural slabs in Florida. Hooper & Sons reviews plans, site logistics, inspection points, and concrete scope.",
    h1: "Commercial concrete foundations in Florida",
    intro: "Commercial foundations depend on structural plans, geotechnical conditions, and coordination with the rest of the build. Hooper & Sons reviews those inputs before pricing a concrete foundation package.",
    kind: "service",
    parent: "/commercial-concrete",
    sections: [
      { heading: "Start with the structural set", paragraphs: ["A spread footing, grade beam, equipment foundation, and structural slab serve different loads. The drawings determine dimensions, reinforcing, embeds, and concrete specifications. We need the current structural set and any geotechnical report to discuss a complete proposal.", "Site access, excavation sequence, groundwater, and adjacent work can change how the foundation is built. If field conditions differ from the approved design, the design professional should resolve the change before placement."] },
      { heading: "Coordinate the work before the pour", paragraphs: ["Foundation concrete intersects with survey, excavation, underground utilities, steel, and inspections. We identify which trade provides forms, embeds, sleeves, testing, and backfill so the handoffs are explicit. A proposal should state those responsibilities rather than relying on assumptions.", "Concrete delivery and placement need a feasible route and schedule. On an active site, the sequence should protect completed work and leave access for the next trade."] },
      { heading: "Request a commercial foundation proposal", paragraphs: ["Send the project address, structural drawings, geotechnical report if available, bid schedule, and site logistics plan. Tell us which foundation elements are in the requested scope. We can then review the package and discuss a written proposal."] },
    ],
    faqs: [
      { question: "Do you price commercial footings and grade beams?", answer: "We can review those scopes from the project drawings. The proposal should define the elements, site preparation, inspections, and trade handoffs included." },
      { question: "Can a foundation be quoted from square footage alone?", answer: "Square footage does not show loads, soil conditions, reinforcing, embeds, or access. A reliable commercial bid needs the plans and site information." },
    ],
    related: [{ href: "/commercial-concrete-slabs", label: "Commercial concrete slabs" }, { href: "/commercial-locations/tilt-up-concrete-construction", label: "Tilt-up construction" }],
  },
  {
    slug: "commercial-concrete-slabs",
    title: "Commercial Concrete Slab Contractors in Florida",
    description: "Commercial concrete slabs for facilities, equipment areas, and structural floors in Florida. Review loading, flatness, joints, embeds, and construction sequence.",
    h1: "Commercial concrete slabs planned around use",
    intro: "A commercial slab must reflect what will move across it, what it will support, and the finish it needs. Hooper & Sons reviews the structural and operational requirements before placing a floor or equipment slab.",
    kind: "service",
    parent: "/commercial-concrete",
    sections: [
      { heading: "Loads and operations shape the slab", paragraphs: ["Forklift traffic, pallet racks, machinery, and pedestrian areas may require different slab details. The structural design and finish specification should identify the loads, reinforcement, joint treatment, flatness, and surface requirements. We ask about the actual use so the construction scope matches the documents.", "A warehouse slab is a specific subset of commercial floor work. If the project has tight flatness or racking requirements, those details deserve their own review rather than a generic slab allowance."] },
      { heading: "Base, joints, and embeds", paragraphs: ["Base preparation and vapor control where specified matter as much as the surface. Joint locations affect future traffic, racking, and coatings. Embeds, sleeves, drains, and equipment pads should be coordinated before the concrete truck arrives.", "Placement access and the finishing window determine how a large area can be divided into pours. We discuss sequence, testing, protection, and handoff with the general contractor in the proposal."] },
      { heading: "Send the slab package", paragraphs: ["Provide structural and architectural plans, finish and flatness requirements, equipment loads, schedule, and site access constraints. We can then review the slab scope and clarify what is included in a bid."] },
    ],
    faqs: [
      { question: "Are all commercial slabs warehouse floors?", answer: "No. Equipment pads, retail floors, structural slabs, and warehouse floors have different design and finish requirements." },
      { question: "When should joint layout be decided?", answer: "Before placement. Joint locations should be coordinated with structural drawings, planned traffic, racking, and floor finishes." },
    ],
    related: [{ href: "/commercial-concrete-foundations", label: "Commercial foundations" }, { href: "/commercial-locations/warehouse-concrete-floor", label: "Warehouse concrete floors" }],
  },
  {
    slug: "asphalt-vs-concrete-driveway",
    title: "Asphalt vs. Concrete Driveway: What to Compare in Florida",
    description: "Compare asphalt and concrete driveways by installation, drainage, appearance, maintenance, and site needs in Florida. A practical planning guide.",
    h1: "Asphalt vs. concrete driveway: the useful comparison",
    intro: "The best driveway material depends on the site, the look you want, expected use, and the maintenance you are willing to manage. This guide frames the questions to ask before choosing a quote.",
    kind: "guide",
    parent: "/residential-concrete",
    sections: [
      { heading: "Start with the same site conditions", paragraphs: ["Neither material compensates for a poor base or water that has nowhere to go. Ask both contractors what excavation, grading, drainage, and base preparation their bids include. A lower surface price can hide a different scope beneath it.", "Consider how the driveway meets the street, garage, and walkways. Finished elevation and runoff direction may matter more than the surface material, especially where the existing driveway holds water."] },
      { heading: "Use, appearance, and upkeep", paragraphs: ["Concrete offers several finish options, from a simple broom surface to decorative treatments. Asphalt has a different look and maintenance cycle. Both can need repairs when the base settles, roots move, or drainage is neglected. Ask each bidder to explain the maintenance expected for the proposed surface.", "Vehicle weight, turning areas, shade, and exposure can affect the choice. Compare proposals with the same dimensions and use assumptions, and ask how each contractor will handle edges and transitions."] },
      { heading: "Compare written scopes, not just totals", paragraphs: ["A useful comparison lists removal, base work, drainage, thickness or pavement design, finish, access, schedule, and cleanup. Ask who handles permits and what happens if the existing base is worse than expected. Hooper & Sons can quote the concrete option from a defined scope so you can compare it fairly."] },
    ],
    faqs: [
      { question: "Is concrete always the better choice in Florida?", answer: "No. The decision depends on the site, budget, desired appearance, use, and maintenance expectations. Compare complete proposals for the same property." },
      { question: "What should I ask a driveway contractor?", answer: "Ask about base preparation, drainage, thickness or design, finish, joints or edges, permits, cleanup, and how unexpected site conditions are handled." },
    ],
    related: [{ href: "/concrete-driveways", label: "Concrete driveway installation" }, { href: "/contact", label: "Request a concrete quote" }],
  },
]

export const SEO_PAGE_BY_SLUG = Object.fromEntries(SEO_PAGES.map((page) => [page.slug, page])) as Record<string, SeoPage>
