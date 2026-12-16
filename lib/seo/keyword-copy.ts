/** Four different write-ups so neighboring keywords do not share the same sentence skeleton. */
export function keywordCopy(
  keyword: string,
  notes: readonly [string, string, string, string],
): { painPoints: string[]; benefits: string[] } {
  const [a, b, c, d] = notes
  const variant = [...keyword].reduce((sum, ch) => sum + ch.charCodeAt(0), 0) % 4

  if (variant === 0) {
    return {
      painPoints: [
        `People pricing ${keyword} usually get burned on this first: ${a}.`,
        `A low number often leaves out ${b}, which is the part that decides whether the work lasts.`,
        `${c} is where Florida heat, rain, and inspection schedules show up — and where generic bids go quiet.`,
        `Once the concrete is down you cannot cheaply fix ${d}. That has to be right before the truck is on site.`,
      ],
      benefits: [
        `We write ${a} into the scope so it is not a surprise after you sign.`,
        `The quote says how we handle ${b}, with the line items separated.`,
        `Scheduling and mix choices account for ${c} before we set a pour day.`,
        `Crews check ${d} on a punch list before concrete is ordered.`,
      ],
    }
  }

  if (variant === 1) {
    return {
      painPoints: [
        `${keyword} fails in the field when ${a}.`,
        `Homeowners and GCs comparing bids cannot see ${b} unless someone itemizes it.`,
        `Inspectors and the weather both care about ${c}. Skipping it stalls the job or shortens the life of the pour.`,
        `The expensive redo is almost always ${d}, because it sits under or inside the concrete.`,
      ],
      benefits: [
        `Hooper & Sons plans ${keyword} so that ${a} is handled in the base scope.`,
        `You can compare our number because ${b} is spelled out.`,
        `We build ${c} into the sequence: prep, inspection, pour, cure.`,
        `Before placement we verify ${d}, then we pour.`,
      ],
    }
  }

  if (variant === 2) {
    return {
      painPoints: [
        `The search for ${keyword} usually starts after something went wrong: ${a}.`,
        `Box-store prices and one-line contractor bids hide ${b}.`,
        `In Florida, ${c} is not optional detail. It is why otherwise decent concrete cracks, ponds, or fails inspection.`,
        `If ${d} is wrong, cutting it out costs more than doing it on the first pour.`,
      ],
      benefits: [
        `We start ${keyword} by fixing the cause: ${a}.`,
        `Materials, prep, and finish for ${b} are listed before work begins.`,
        `Our crews adjust placement and curing around ${c}.`,
        `${d} is confirmed in the field, not assumed from a typical detail.`,
      ],
    }
  }

  return {
    painPoints: [
      `Ask three contractors about ${keyword} and you will hear three different stories about ${a}.`,
      `The bid that looks complete often never mentions ${b}.`,
      `${c} changes the PSI, the joint layout, or the day we can pour — and it changes the price honestly.`,
      `${d} has to match the load and the soil. A copied detail from another job is how this work fails.`,
    ],
    benefits: [
      `We explain ${a} on the site walk so the scope matches the property.`,
      `${b} is a line on the quote, not a verbal maybe.`,
      `Mix, joints, and schedule are set around ${c}.`,
      `Reinforcement, thickness, and drainage for ${d} are sized to this project.`,
    ],
  }
}
