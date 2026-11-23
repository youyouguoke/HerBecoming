// Cover image registry. Files live in public/images/covers/ (local assets per
// house rule). Keys are referenced by content entries (Article.cover) and by
// section heroes. Alt text is editorial, never decorative filler (Spec §8.4).

export const COVERS = {
  "hero-home": {
    src: "/images/covers/hero-home.webp",
    alt: "Morning light across an uncluttered reading desk",
  },
  "growth-cover": {
    src: "/images/covers/growth-cover.webp",
    alt: "A woman reading alone by a bright window",
  },
  "relationships-cover": {
    src: "/images/covers/relationships-cover.webp",
    alt: "Two people in honest conversation over coffee",
  },
  "career-cover": {
    src: "/images/covers/career-cover.webp",
    alt: "A focused workspace with notes and a laptop at dawn",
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
} as const;

export type CoverKey = keyof typeof COVERS;

export function cover(key: CoverKey) {
  return COVERS[key];
}
