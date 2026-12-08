export interface OriginPlate {
  id: string;
  year: string;
  location: string;
  title: string;
  caption: string;
  image: string;
  aspectClass: string;
  objectPosition?: string;
}

export interface Milestone {
  year: string;
  era: string;
  title: string;
  narrative: string;
  reflection: string;
}

export interface SplitActData {
  id: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  image: string;
  imageAlt: string;
  plateLabel: string;
  plateLocation: string;
  mediaSide: "left" | "right";
  milestones: Milestone[];
}

export const ORIGIN_PLATES: OriginPlate[] = [
  {
    id: "gary-home",
    year: "1958 — 1968",
    location: "2300 Jackson Street · Gary, Indiana",
    title: "A Small House Filled With Relentless Rhythm",
    caption:
      "Inside a modest two-bedroom home beside steel mills, endless evening rehearsals forged unmatched discipline—while childhood games outside the window remained just out of reach.",
    image: "/images/gary-home.jpg",
    aspectClass: "aspect-[4/3]",
  },
  {
    id: "motown-1969",
    year: "1969 — 1975",
    location: "Hitsville U.S.A. · Detroit",
    title: "An Old Soul in a Child’s Frame",
    caption:
      "At eleven years old, he sang heartbreak with an emotional maturity that stunned seasoned studio musicians, carrying adult expectations under blinding television lights.",
    image: "/images/Jackson_5_1969.jpg",
    aspectClass: "aspect-[4/5]",
    objectPosition: "object-[50%_20%]",
  },
];

export const ACT_ONE: SplitActData = {
  id: "act-1",
  eyebrow: "Act I · 1979 — 1987",
  title: "The Ascent & The Solitude of Perfection",
  subtitle:
    "As his artistry reshaped global pop culture, unprecedented fame built an invisible glass wall between the man and ordinary human connection.",
  image: "/images/thriller-era-1984.jpg",
  imageAlt: "Archival monochrome portrait of Michael Jackson in 1984",
  plateLabel: "Archival Plate 02",
  plateLocation: "Los Angeles · 1984",
  mediaSide: "left",
  milestones: [
    {
      year: "1979",
      era: "Off the Wall",
      title: "Stepping Into Creative Independence",
      narrative:
        "Partnering with Quincy Jones, he fused orchestral warmth, disco propulsion, and razor-sharp vocal phrasing into a solo statement that shattered industry boundaries.",
      reflection:
        "Yet even after historic critical acclaim, being overlooked in top album categories fueled a quiet resolve to create work impossible to ignore.",
    },
    {
      year: "1982 — 1983",
      era: "Thriller & Motown 25",
      title: "Six Seconds That Altered Pop History",
      narrative:
        "Across one televised performance, a fedora, a single sequined glove, and an effortless backward glide turned music into global visual cinema.",
      reflection:
        "Behind the thunderous applause of tens of millions of viewers, he returned alone to quiet hotel suites where silence felt heavier than the crowd.",
    },
    {
      year: "1987",
      era: "Bad World Tour",
      title: "The Weight of Living Inside a Myth",
      narrative:
        "Performing marathon nights across continents, he demanded total precision from every lighting cue, choreography beat, and vocal harmony.",
      reflection:
        "The higher the pedestal rose, the fewer places remained where he could simply walk down a street unobserved.",
    },
  ],
};

export const ACT_TWO: SplitActData = {
  id: "act-2",
  eyebrow: "Act II · 1985 — 1995",
  title: "The Humanitarian & The Healer",
  subtitle:
    "Away from stadium pyrotechnics, he poured his voice and resources into children’s hospitals, orphanages, and global relief.",
  image: "/images/oval-office-1990.jpg",
  imageAlt: "Michael Jackson honored at the White House in 1990",
  plateLabel: "Archival Plate 03",
  plateLocation: "Washington, D.C. · 1990",
  mediaSide: "right",
  milestones: [
    {
      year: "1985",
      era: "We Are the World",
      title: "Uniting Voices for Famine Relief",
      narrative:
        "Co-writing one of the most recognizable charity anthems ever recorded, he helped mobilize global music icons to fund urgent humanitarian aid in Africa.",
      reflection:
        "For him, melody was never merely entertainment—it was a direct bridge to ease human suffering.",
    },
    {
      year: "1990 — 1992",
      era: "Heal the World Foundation",
      title: "Quiet Visits Beyond the Cameras",
      narrative:
        "Recognized as Artist of the Decade, he established the Heal the World Foundation, funding pediatric equipment, disaster relief, and medical care across dozens of nations.",
      reflection:
        "On every international tour, he insisted on visiting local pediatric wards in silence, sitting beside beds long after press crews had left.",
    },
    {
      year: "1995",
      era: "Earth Song",
      title: "A Grief-Stricken Plea for the Planet",
      narrative:
        "Blending gospel crescendo with environmental urgency, he turned global stages into a raw lament for ecological destruction and forgotten communities.",
      reflection:
        "He felt the pain of the natural world and vulnerable children as if it were happening directly to him.",
    },
  ],
};