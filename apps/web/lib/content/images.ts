// Cover image registry. Files live in public/images/covers/ (local assets per
// house rule). Keys are referenced by content entries (Article.cover) and by
// section heroes. Alt text is editorial, never decorative filler (Spec §8.4).

export const COVERS = {
  "hero-home": {
    src: "/images/covers/hero-home.webp",
    alt: "Warm-toned editorial photograph in beige and amber",
  },
  "growth-cover": {
    src: "/images/covers/growth-cover.webp",
    alt: "Bright, warm-toned editorial photograph in cream and tan",
  },
  "relationships-cover": {
    src: "/images/covers/relationships-cover.webp",
    alt: "Warm-toned editorial photograph in caramel and cream",
  },
  "career-cover": {
    src: "/images/covers/career-cover.webp",
    alt: "Warm-toned editorial photograph in cream and caramel",
  },
  "toolkit-cover": {
    src: "/images/covers/toolkit-cover.webp",
    alt: "A journal, pen and tea on a quiet table",
  },
  "mentor-banner": {
    src: "/images/covers/mentor-banner.webp",
    alt: "Soft evening light in a calm study",
  },
  "art-self-awareness": {
    src: "/images/covers/art-self-awareness.webp",
    alt: "A quiet moment of reflection by a window",
  },
  "art-boundaries": {
    src: "/images/covers/art-boundaries.webp",
    alt: "A calm closed door with warm light behind it",
  },
  "art-wealth-mindset": {
    src: "/images/covers/art-wealth-mindset.webp",
    alt: "A notebook with long-term plans on a wooden desk",
  },
  "art-emotional-wellbeing": {
    src: "/images/covers/art-emotional-wellbeing.webp",
    alt: "Slow morning tea and an open journal",
  },
  "art-career-growth": {
    src: "/images/covers/art-career-growth.webp",
    alt: "A woman working with intention in a bright studio",
  },
  "art-relationship-basics": {
    src: "/images/covers/art-relationship-basics.webp",
    alt: "Two cups and an unhurried conversation",
  },
  "art-career-reentry": {
    src: "/images/covers/career-reentry.webp",
    alt: "A woman back at her own table, morning light and an open laptop",
  },
  "art-hidden-rules": {
    src: "/images/covers/hidden-rules.webp",
    alt: "A woman listening carefully in a working meeting",
  },
  "art-financial-autonomy": {
    src: "/images/covers/financial-autonomy.webp",
    alt: "Honest numbers: a calculator, notebook and coffee on a home desk",
  },
  "art-family-career": {
    src: "/images/covers/family-career.webp",
    alt: "A mother working on a sofa while children play nearby",
  },
  "art-demystify": {
    src: "/images/covers/art-demystify.webp",
    alt: "A woman walking alone through a city at night, unhurried",
  },
  "art-over-explanation": {
    src: "/images/covers/art-over-explanation.webp",
    alt: "A quiet moment by a sunlit window before speaking",
  },
  "art-energy-budget": {
    src: "/images/covers/art-energy-budget.webp",
    alt: "Morning coffee in a café full of daylight",
  },
  "art-own-desire": {
    src: "/images/covers/art-own-desire.webp",
    alt: "A woman painting outdoors in a sunlit forest",
  },
  "art-reading-lines": {
    src: "/images/covers/art-reading-lines.webp",
    alt: "A woman with her phone in a lamplit room at night",
  },
  "art-leaving": {
    src: "/images/covers/art-leaving.webp",
    alt: "A woman leaving through a doorway with a suitcase",
  },
  "art-own-timeline": {
    src: "/images/covers/art-own-timeline.webp",
    alt: "A woman sitting by a window above the city, unhurried",
  },
  "art-unasked-care": {
    src: "/images/covers/art-unasked-care.webp",
    alt: "Tea being poured on a wooden tray in a warm kitchen",
  },
} as const;

export type CoverKey = keyof typeof COVERS;

export function cover(key: CoverKey) {
  return COVERS[key];
}

/** Per-cover object-position overrides for wide cinematic crops (article hero
 * is 21/9; portrait sources lose the subject's head with default center crop). */
export const COVER_POSITIONS: Partial<Record<CoverKey, string>> = {
  "art-financial-autonomy": "object-[50%_21%]",
};
