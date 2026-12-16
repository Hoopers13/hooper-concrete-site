export interface PriorityArticle {
  title: string
  description: string
  h1: string
  lede: string
  sections: { heading: string; paragraphs: string[] }[]
  faqs: { question: string; answer: string }[]
}

const phone = "(352) 234-4191"
const license = "SCC131153462"

export const PRIORITY_ARTICLES: Record<string, PriorityArticle> = {
  "tilt-up-concrete-construction": {
    title: "Tilt-Up Concrete Construction in Florida",
    description:
      "Tilt-up concrete panels for warehouses and commercial buildings in Florida. Panel design, bracing, and erection by Hooper & Sons. Free quotes: (352) 234-4191.",
    h1: "Tilt-up concrete construction in Florida",
    lede: "Tilt-up concrete construction casts wall panels flat on the slab, then lifts them into place. Hooper & Sons builds those panels for warehouses, distribution buildings, and commercial shells across Florida, from the casting bed through bracing and erection.",
    sections: [
      {
        heading: "What tilt-up construction actually is",
        paragraphs: [
          "A tilt-up wall is not a poured-in-place wall and it is not a precast plank shipped from a plant. Crews form the panel on the floor slab or on a casting bed, place reinforcement and embeds, pour and finish the face, then crane the panel up after it reaches lifting strength. The slab has to be flat enough to be a form, and the crane path has to be planned before the first panel is cast.",
          "A key question for tilt-up projects is whether the building can be enclosed with site-cast panels instead of masonry or a steel stud wall. On a clear site with room to cast and crane, panels are often the faster enclosure. On a tight urban lot with no crane setback, they are the wrong system.",
        ],
      },
      {
        heading: "What has to be right before a panel is lifted",
        paragraphs: [
          "Lifting inserts, strongbacks, and brace anchors are cast in. They are not drilled in later. Panel thickness, reinforcement, and opening bucks follow the structural drawings. Florida wind design changes the connection at the footing and at the roof, so a panel detail copied from another state is not a Florida panel.",
          "We will not lift a panel because the calendar says so. The concrete has to reach the strength the lift engineer required, the braces have to land on designed anchors, and the crane has to have a pad that will not punch through the subgrade. Those checks are the job, not extras.",
        ],
      },
      {
        heading: "Cost, schedule, and what we need from you",
        paragraphs: [
          `Panel cost moves with thickness, reveal work, opening count, crane time, and how far the site is from our Brooksville yard. A square warehouse with repeated panels is a different number from a building with a different panel at every bay. Call ${phone} for a site-specific quote. We are licensed ${license}, and we carry general liability and workers' compensation.`,
          "Send the structural set, the geotech report if you have one, and the date the slab will be ready to use as a casting bed. If the slab is ours as well, we sequence the floor joints so they do not land in the middle of a panel face.",
        ],
      },
    ],
    faqs: [
      {
        question: "Is tilt-up the same as precast?",
        answer:
          "No. Precast is made in a plant and hauled in. Tilt-up is cast on site, usually on the floor slab, and lifted the same day the crane is there. The reinforcement, inserts, and erection plan are different.",
      },
      {
        question: "How long until panels can be lifted?",
        answer:
          "It depends on the mix, the temperature, and the strength the lift plan requires. We do not pick a lift day until breaks or a maturity reading say the panel is ready.",
      },
      {
        question: "Do you pour the floor slab and the panels?",
        answer:
          "Yes, when the contract includes both. The slab is the casting bed, so floor flatness and joint layout are part of the panel plan, not a separate afterthought.",
      },
    ],
  },
  "commercial-cement-flooring": {
    title: "Commercial Concrete Flooring in Florida",
    description:
      "Commercial and polished concrete floors for retail, warehouses, and offices in Florida. Flatness, joints, and finishes by Hooper & Sons. Call (352) 234-4191.",
    h1: "Commercial concrete flooring in Florida",
    lede: "A commercial concrete floor is a wearing surface and a structural slab at the same time. Hooper & Sons places, finishes, and joints floors for retail, offices, and industrial buildings so the surface matches the traffic it will actually see.",
    sections: [
      {
        heading: "Flooring is not a coat of paint on a random slab",
        paragraphs: [
          "Polished concrete, a hard-troweled floor, and a broom-finished service area are different scopes. Polished floors need a slab that was finished tight and cured, then ground. A warehouse aisle needs flatness, dowels at the joints, and a surface that will not dust under hard wheels. Retail needs a finish the owner can look at, plus joints that do not telegraph through a later coating.",
          "If the bid only says 'commercial concrete flooring' and never names thickness, PSI, finish, or joint filler, you cannot compare it to another bid. We itemize those. Typical commercial flooring work we see runs from about $20,000 to $400,000 depending on area, demolition, and the finish.",
        ],
      },
      {
        heading: "Joints, moisture, and Florida humidity",
        paragraphs: [
          "Most floor complaints start at the joints or under the slab. We lay out joints so they fall at column lines and aisle edges instead of wandering through a showroom. Joint filler goes in after the slab has shrunk, not the afternoon of the pour.",
          "Florida humidity means a vapor barrier and a moisture conversation before anyone promises a coating or a polish. We will not coat a slab that is still bleeding moisture. If a test is required, it is in the schedule before the finish date, not after the tenant is waiting.",
        ],
      },
      {
        heading: "How to start",
        paragraphs: [
          `Call ${phone} or use the quote form. Tell us the use (retail, office, warehouse), the area, and whether an existing slab stays or comes out. License ${license}. We work from Brooksville and schedule pours around the forecast so the finish is not lost to an afternoon storm.`,
        ],
      },
    ],
    faqs: [
      {
        question: "Can you polish an existing slab?",
        answer:
          "Sometimes. The slab has to be sound, thick enough to grind, and dry enough for the finish. If it is cracked into loose pieces or the surface was sealed with something that will not grind off cleanly, replacement is the honest answer.",
      },
      {
        question: "What floor flatness do you build to?",
        answer:
          "We build to the number in your specification. A racked warehouse is not the same tolerance as a back-of-house retail slab. If the spec is silent, we ask what equipment will roll on it before we price the finish.",
      },
    ],
  },
  "commercial-concrete-leveling": {
    title: "Commercial Concrete Leveling in Florida",
    description:
      "Commercial concrete leveling for settled slabs, trips, and warehouse aisles in Florida. Hooper & Sons will lift when a lift will hold, and replace when it will not. (352) 234-4191.",
    h1: "Commercial concrete leveling in Florida",
    lede: "Commercial concrete leveling lifts a settled slab back to a usable plane. It is the right fix when the slab is still one piece and the soil can be stabilized. It is the wrong fix when the slab is broken or water is still washing the base out.",
    sections: [
      {
        heading: "When a lift works",
        paragraphs: [
          "Sidewalk panels, dock approaches, and warehouse bays sink when the base washes out or was never compacted. If the concrete is intact, we can drill, pump, and bring the surface back toward the doors, the racks, or the adjacent slab. You should hear, before we start, how much lift is realistic and what will happen if the slab cracks while it moves.",
          "We locate utilities before anyone drills. A leveling crew that skips that step is how a water line or a conduit becomes the next change order.",
        ],
      },
      {
        heading: "When you should replace instead",
        paragraphs: [
          "A slab in several rocking pieces will not become one slab because it was lifted. A downspout that still dumps at the edge will settle the repair again. We will say so on the walk-through. Replacement means removal, a compacted base, and a new pour with joints. Leveling means the existing slab stays.",
          "Facility managers often compare slab leveling against shutting down for a new pour. The cheaper line item is not cheaper if the aisle is closed twice.",
        ],
      },
      {
        heading: "What to send for a quote",
        paragraphs: [
          `Photos of the settlement, the approximate area, and whether forklifts or only foot traffic use it. Call ${phone}. We are licensed ${license} and we price the drainage fix with the lift when the water is the reason the slab moved.`,
        ],
      },
    ],
    faqs: [
      {
        question: "Will leveling match the old elevation exactly?",
        answer:
          "We lift toward the adjacent surfaces and the doors. A slab that has curled or cracked may not land dead flat. We tell you the limit before we drill.",
      },
      {
        question: "How soon can we drive on it?",
        answer:
          "Foot traffic is often the same day. Forklift traffic waits until the material under the slab has taken its set. We give you that window for your slab, not a generic promise.",
      },
    ],
  },
  "commercial-concrete-repair": {
    title: "Commercial Concrete Repair in Florida",
    description:
      "Commercial concrete repair for cracks, spalls, joints, and floor damage in Florida. Hooper & Sons repairs what will hold and replaces what will not. Call (352) 234-4191.",
    h1: "Commercial concrete repair in Florida",
    lede: "Commercial concrete repair is a diagnosis first. A crack, a spall at a joint, and a failed dock approach are not the same repair, and filling all of them with the same caulk is how the patch fails by the next inspection.",
    sections: [
      {
        heading: "Match the repair to the failure",
        paragraphs: [
          "A shrinkage crack that is stable can be routed and filled. A crack that is still moving needs the joint or the drainage fixed, or the filler tears out. A spalled joint under forklift wheels needs the edge rebuilt, not a skim of mortar. A floor that is dusting may need a surface treatment, or it may need to come out if the paste was never finished.",
          "We look at the base, the joint, and the traffic. If a partial-depth repair will not carry the load, we say replacement. That is the difference between a repair contractor and a crew selling bags of patch mix.",
        ],
      },
      {
        heading: "Cracks, joints, and floors",
        paragraphs: [
          "Crack repair, joint repair, and floor repair address different symptoms. On site they are often one problem: a joint that was never cut deep enough, filler that was placed too early, or a wheel load the slab was not built for. We write the scope as the actual work, and we keep the area usable where a phased repair is possible.",
          "Typical commercial repair projects vary with access and whether the building stays open. We schedule around operations instead of asking a warehouse to shut down for a week with no plan.",
        ],
      },
      {
        heading: "Get a straight quote",
        paragraphs: [
          `Send photos and the area. Call ${phone}. License ${license}. You will get a scope that says repair or replace, what is included, and what we will not pretend a filler can do.`,
        ],
      },
    ],
    faqs: [
      {
        question: "Can every crack be repaired?",
        answer:
          "A stable crack can be treated. A crack that is a broken slab, or a sign the soil is leaving, needs the cause fixed. We will not sell a filler for that.",
      },
      {
        question: "Will the patch match the color?",
        answer:
          "New concrete does not match old concrete exactly. We can get close on a broom or a troweled floor. We tell you that before you approve a visible repair.",
      },
    ],
  },
  "warehouse-concrete-floor": {
    title: "Warehouse Concrete Floors in Florida",
    description:
      "Warehouse concrete floors in Florida: thickness, joints, flatness, and repairs for forklift traffic. Hooper & Sons, licensed SCC131153462. Call (352) 234-4191.",
    h1: "Warehouse concrete floors in Florida",
    lede: "A warehouse concrete floor has to carry racks and forklifts, stay flat in the aisles, and not break up at the joints. Hooper & Sons designs the section and the joints for that traffic instead of pouring a driveway slab inside a building.",
    sections: [
      {
        heading: "Thickness and joints are the floor",
        paragraphs: [
          "A 4-inch slab is a sidewalk conversation. A racked warehouse is a load conversation: slab thickness, reinforcement or fiber, dowels at construction joints, and where the saw cuts land relative to the rack uprights. We want the rack layout before we lock the joint plan. Cutting joints down the middle of an aisle, or under a post, is how the floor becomes a maintenance problem.",
          "Warehouse floor thickness, polishing, and repair address different needs. Thickness comes from the loads. Polish is a finish on a slab that was placed tightly enough to grind. Repair is for joints and cracks that are already failing. Cleaners and sealers sold in a jug are a supply purchase, not this scope.",
        ],
      },
      {
        heading: "Flatness, docks, and shutdowns",
        paragraphs: [
          "Forklift aisles show every wave. We set the finish method to the flatness the spec calls for, and we protect the pour from Florida sun and rain so the surface is not finished in a rush. Dock aprons get a thicker edge and a joint that can take the impact of a trailer.",
          "If the building is already operating, we phase the work so one aisle can stay live. You get the sequence in the quote, including cure time before wheels go back on the new concrete.",
        ],
      },
      {
        heading: "Pricing",
        paragraphs: [
          `Warehouse floors are priced by the bay, the demolition, the joint hardware, and the finish, not by a statewide average. Call ${phone} with the rack plan or a sketch of the aisles. License ${license}.`,
        ],
      },
    ],
    faqs: [
      {
        question: "How thick should a warehouse floor be?",
        answer:
          "Thick enough for the rack load, the forklift, and the soil. We do not publish one number for every building. Bring the loads and we size the slab.",
      },
      {
        question: "Can you repair joints without replacing the floor?",
        answer:
          "Often, yes, if the slab on either side of the joint is still sound. If the concrete is shattered at the nose of the joint, that section comes out and is replaced.",
      },
    ],
  },
}

export const TAMPA_ARTICLE: PriorityArticle = {
  title: "Concrete Contractor in Tampa, FL",
  description:
    "Concrete contractor in Tampa, FL for commercial slabs, tilt-up, floors, and residential flatwork. Hooper & Sons, Brooksville-based, licensed SCC131153462. (352) 234-4191.",
  h1: "Concrete contractor in Tampa, Florida",
  lede: "Hooper & Sons is a concrete contractor for Tampa and Hillsborough County. We pour commercial slabs, tilt-up panels, warehouse floors, and residential flatwork, and we pull the work from our Brooksville yard so Tampa jobs are a regular run, not a one-off trip.",
  sections: [
    {
      heading: "What we build in Tampa",
      paragraphs: [
        "Our Tampa concrete work includes slabs, floors, driveways, and commercial shells. We take commercial and residential work: building slabs, tilt-up panels, polished and industrial floors, leveling, repair, driveways, and patios. If the job is a warehouse aisle or a house addition, you still get one estimator and one crew standard.",
        "Hillsborough County sits on karst limestone. Some lots need a geotech boring before a structural slab is designed. We flag that on the walk-through. We do not discover it after the forms are set. Summer pours follow hot-weather practice: earlier start times, mix control, and a cure that assumes heat and humidity, not a mild morning.",
      ],
    },
    {
      heading: "Permits, license, and how a Tampa bid should read",
      paragraphs: [
        `Commercial flatwork and structural concrete in Tampa go through the local building department and the Florida Building Code. We are licensed ${license} and we carry general liability and workers' compensation. Ask for the certificate before we mobilize. A bid should name thickness, PSI, reinforcement, joint layout, demolition, and whether a pump is required because the truck cannot reach the pad.`,
        "We do not bid 'concrete in Tampa' as a single unit price copied from another city. Access in Channelside, Westshore, or a residential lot in New Tampa changes the pour. The quote matches the address.",
      ],
    },
    {
      heading: "Service from Brooksville to Tampa",
      paragraphs: [
        `Our office is 16297 Cortez Blvd, Brooksville, FL 34601. Tampa is inside the area we schedule every week. Call ${phone}. If you are comparing contractors, compare the scope line by line. The low number that leaves out the base, the steel, or the pump is not the low number after the first change order.`,
        "For a full commercial overview see our commercial concrete page. For driveways, patios, and house slabs see residential concrete. Tilt-up, flooring, leveling, repair, and warehouse floors each have their own page because they are different scopes.",
      ],
    },
  ],
  faqs: [
    {
      question: "Are you a Tampa concrete contractor or do you only serve Brooksville?",
      answer:
        "We are based in Brooksville and we take Tampa and Hillsborough County work as a normal service area. The crew, the license, and the quote are the same company.",
    },
    {
      question: "Do you handle both commercial and residential jobs in Tampa?",
      answer:
        "Yes. Commercial slabs, floors, tilt-up, repair, and leveling, plus residential driveways, patios, and foundations. The scope is written for the property in front of us.",
    },
    {
      question: "How do I get a price?",
      answer:
        "Call (352) 234-4191 or send the quote form with the address, the area, and what the slab has to carry. We walk the site before we lock a number.",
    },
  ],
}
