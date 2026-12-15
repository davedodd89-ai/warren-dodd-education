export type Area = {
  slug: string;
  name: string;
  region: string;
  intro: string;
  local: string;
  nearby: string[];
};

export const areas: Area[] = [
  {
    slug: "stockport",
    name: "Stockport",
    region: "Greater Manchester",
    intro:
      "Families across Stockport come to me when their child needs more than extra worksheets: a teacher who takes the time to understand them, rebuild confidence and make learning feel possible again.",
    local:
      "I work with children from across the Stockport area, from the town centre out to Heaton Moor, Heaton Chapel, Cheadle, Bramhall, Hazel Grove and Marple. Whether your child is in a local primary or high school, flexi-schooled or home educated, sessions are shaped entirely around them.",
    nearby: ["Heaton Moor", "Cheadle", "Bramhall", "Hazel Grove", "Marple", "Offerton"],
  },
  {
    slug: "wilmslow",
    name: "Wilmslow",
    region: "Cheshire",
    intro:
      "For Wilmslow families looking for a private tutor who combines strong teaching with genuine warmth, my sessions focus on the child first: how they learn, what motivates them and what is holding them back.",
    local:
      "I support children in Wilmslow and the surrounding villages, including Handforth, Styal, Lindow and Alderley Edge. Many families come to me when a child is bright but anxious, has lost confidence, or simply needs a calmer, more personal way of learning.",
    nearby: ["Handforth", "Styal", "Lindow", "Alderley Edge", "Mobberley"],
  },
  {
    slug: "alderley-edge",
    name: "Alderley Edge",
    region: "Cheshire",
    intro:
      "Parents in Alderley Edge often tell me they want high-quality teaching without pressure: a tutor their child genuinely looks forward to seeing, who builds real progress through trust and relationship.",
    local:
      "I work with families in Alderley Edge, Nether Alderley, Wilmslow and Prestbury, supporting children who are in school, flexi-schooled or home educated. Every session is one-to-one, carefully planned and adapted to your child.",
    nearby: ["Nether Alderley", "Wilmslow", "Prestbury", "Chelford", "Over Alderley"],
  },
  {
    slug: "poynton",
    name: "Poynton",
    region: "Cheshire",
    intro:
      "Poynton families looking for a tutor who understands how children think and learn will find a warm, relationship-led approach here, with high expectations and plenty of encouragement.",
    local:
      "Sitting between Stockport and Macclesfield, Poynton is at the heart of the area I cover. I work with children from Poynton, Adlington, Higher Poynton, Hazel Grove and Bramhall, both after school and during the day for home-educated and flexi-schooled children.",
    nearby: ["Higher Poynton", "Adlington", "Hazel Grove", "Bramhall", "Disley"],
  },
  {
    slug: "bramhall",
    name: "Bramhall",
    region: "Stockport",
    intro:
      "Bramhall parents often come to me when their child needs a confidence boost as much as an academic one. My tuition combines both: careful teaching and a relationship that helps children believe in themselves.",
    local:
      "I support families across Bramhall, Cheadle Hulme, Hazel Grove, Woodford and Poynton. Sessions cover reading, writing and Maths, and just as importantly the confidence, focus and resilience that help children thrive at school and beyond.",
    nearby: ["Cheadle Hulme", "Hazel Grove", "Woodford", "Poynton", "Heald Green"],
  },
  {
    slug: "cheadle-hulme",
    name: "Cheadle Hulme",
    region: "Stockport",
    intro:
      "For Cheadle Hulme families, I offer private one-to-one tuition and mentoring that puts relationship first, because children learn best when they feel safe, understood and genuinely cared for.",
    local:
      "I work with children from Cheadle Hulme, Cheadle, Heald Green, Bramhall and Handforth. Some are preparing for the next stage of school, some need to close gaps, and others simply need a calmer, more personal way back into learning.",
    nearby: ["Cheadle", "Heald Green", "Bramhall", "Handforth", "Gatley"],
  },
  {
    slug: "hazel-grove",
    name: "Hazel Grove",
    region: "Stockport",
    intro:
      "Hazel Grove families looking for a private tutor will find teaching shaped around their child: patient, engaging and focused on both progress and confidence.",
    local:
      "I support children across Hazel Grove, Bramhall, Offerton, High Lane and Poynton, after school and during the day. Many of the children I work with have additional needs, have found busy classrooms difficult, or just need someone who really sees them.",
    nearby: ["Bramhall", "Offerton", "High Lane", "Poynton", "Marple"],
  },
  {
    slug: "macclesfield",
    name: "Macclesfield",
    region: "Cheshire",
    intro:
      "Macclesfield parents who want warm, high-quality one-to-one tuition for their child will find an approach built on trust, understanding and carefully supported success.",
    local:
      "I work with families from Macclesfield, Prestbury, Bollington and Poynton, supporting children aged 5 to 14 in school, flexi-schooled or home educated. Every session is planned around your child's needs, interests and next steps.",
    nearby: ["Prestbury", "Bollington", "Tytherington", "Poynton", "Adlington"],
  },
];

export function getArea(slug: string) {
  return areas.find((area) => area.slug === slug);
}
