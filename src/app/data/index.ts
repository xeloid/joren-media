import { img, img_new } from "../lib/images";

// ─── Collections ──────────────────────────────────────────────────────────────

export const COLLECTIONS = [
  {
    slug: "sydney-weekender-x-woebegone",
    title: "Sydney Weekender x Woebegone Dive",
    description:
      "Sydney Weekender teamed up with Woebegone to explore Jervis Bay, search for whales, and swim with seals",
    cover: img_new("SydneyWeekenderWoebegone", "A7402448", 1200, 800).src,
    photos: [img_new("SydneyWeekenderWoebegone", "A7402448", 1200, 800).src],
  },
  {
    slug: "light-depth",
    title: "Light & Depth",
    description:
      "Where sunlight fractures through the surface and divine columns pierce the indigo deep — a cathedral built by water.",
    cover: img("1682686580849-3e7f67df4015", 1200, 800),
    photos: [
      img("1682686580849-3e7f67df4015", 1400, 1000),
      img("1682686581660-3693f0c588d2", 1200, 900),
      img("1682686581580-d99b0230064e", 800, 1100),
      img("1682687980918-3c2149a8f110", 900, 1200),
      img("1682957205538-7ba9957b01a5", 1200, 800),
      img("1570367364062-4ab01ebf0954", 1000, 700),
    ],
  },
  {
    slug: "life-under-the-sea",
    title: "Life Under the Sea",
    description: "fishy friends :)",
    cover: img("1565643355044-000fbad87cc5", 1200, 800),
    photos: [
      img("1565643355044-000fbad87cc5", 1400, 1000),
      img("1560537693-d17c10fc668f", 1200, 900),
      img("1682686581580-d99b0230064e", 800, 1100),
      img("1570367364062-4ab01ebf0954", 900, 1200),
      img("1682957205538-7ba9957b01a5", 1200, 800),
    ],
  },
  {
    slug: "woebegone-merch",
    title: "Woebegone Merch",
    description: "click click snapshot",
    cover: img("1507166763745-bfe008fbb831", 1200, 800),
    photos: [
      img("1507166763745-bfe008fbb831", 1400, 1000),
      img("1604599340287-2042e85a3802", 1200, 900),
      img("1560537693-d17c10fc668f", 800, 1100),
      img("1574249292777-391006cfa6c6", 900, 1200),
      img("1565643355044-000fbad87cc5", 1200, 800),
    ],
  },
  {
    slug: "woebegone-winter-collection",
    title: "Woebegone '26 Winter Collection",
    description: "Woebegone '26 Winter Collection",
    // TODO: add real image IDs when available
    cover: "",
    photos: ["", "", "", ""],
  },
];

export const FEATURED_SLUG = "light-depth";

// ─── Testimonials ─────────────────────────────────────────────────────────────

export const TESTIMONIALS = [
  {
    quote:
      "Joren is the best photographer you can find. She'll capture the moments that matter and fishies love herrrrr.",
    name: "Bridget Renwick",
    role: "Renwick Household, Australia",
  },
  {
    quote: "Working with Joren was extraordinary. Breathtaking work.",
    name: "Some Guy",
    role: "Senior Editor, Sydney Weekender",
  },
  {
    quote: "We love Jo, she puts her heart and soul into everything she does.",
    name: "Lara/Dylan",
    role: "Woebegone, Jervis Bay",
  },
];

// ─── Clients ──────────────────────────────────────────────────────────────────

export const CLIENTS = [
  { name: "Woebegone", url: "https://www.woebegone.com.au/" },
  { name: "Sydney Weekender", url: "https://sydneyweekender.com.au/" },
  { name: "PADI Worldwide", url: "https://padi.com" },
  { name: "Ocean Conservancy", url: "https://oceanconservancy.org" },
  { name: "WWF Marine", url: "https://wwf.org" },
];

// ─── Products ─────────────────────────────────────────────────────────────────

export const PRODUCTS = [
  {
    id: 1,
    title: "Cathedral Light",
    collection: "Light & Depth",
    image: img("1682686580849-3e7f67df4015", 700, 900),
    sizes: ["8×10", "16×20", "24×30", "30×40"],
    priceFrom: 85,
    type: "print",
  },
  {
    id: 2,
    title: "Open Blue, No. 3",
    collection: "Open Blue",
    image: img("1778343215246-7b46a7cd30ae", 700, 900),
    sizes: ["8×10", "16×20", "24×30"],
    priceFrom: 85,
    type: "print",
  },
  {
    id: 3,
    title: "Iron Ghost",
    collection: "Wreck Divers",
    image: img("1573553467420-b2a90be8d317", 700, 900),
    sizes: ["16×20", "24×30", "30×40"],
    priceFrom: 120,
    type: "print",
  },
  {
    id: 4,
    title: "Indigo Hour",
    collection: "Twilight Waters",
    image: img("1565643355044-000fbad87cc5", 700, 900),
    sizes: ["8×10", "16×20", "24×30"],
    priceFrom: 85,
    type: "print",
  },
  {
    id: 5,
    title: "The Descender",
    collection: "Open Blue",
    image: img("1570367364062-4ab01ebf0954", 700, 900),
    sizes: ["16×20", "24×30", "30×40"],
    priceFrom: 120,
    type: "print",
  },
  {
    id: 6,
    title: "Rock Passage",
    collection: "Light & Depth",
    image: img("1682686581660-3693f0c588d2", 700, 900),
    sizes: ["8×10", "16×20", "24×30", "30×40"],
    priceFrom: 85,
    type: "print",
  },
  {
    id: 7,
    title: "JOREN MEDIA Tee",
    collection: "Merch",
    image: img("1560537693-d17c10fc668f", 700, 900),
    sizes: ["S", "M", "L", "XL", "XXL"],
    priceFrom: 45,
    type: "merch",
  },
  {
    id: 8,
    title: "Ocean Depth Hoodie",
    collection: "Merch",
    image: img("1682686581580-d99b0230064e", 700, 900),
    sizes: ["S", "M", "L", "XL"],
    priceFrom: 85,
    type: "merch",
  },
];
