import { img, img_new } from "../lib/images";

// ─── Helper: local image src shorthand ────────────────────────────────────────
// local(folder, file)    →  /images/collections/folder/file.jpg
// localPng(folder, file) →  /images/collections/folder/file.png
const local = (folder: string, file: string) =>
  img_new(folder, file, 1200, 800).src;

const localPng = (folder: string, file: string) =>
  img_new(folder, file, 1200, 800, "png").src;

// ─── Collections ──────────────────────────────────────────────────────────────

export const COLLECTIONS = [
  {
    slug: "sydney-weekender-x-woebegone",
    title: "Sydney Weekender x Woebegone",
    description:
      "Sydney Weekender teamed up with Woebegone to explore Jervis Bay, search for whales, and swim with seals.",
    cover: local("SydneyWeekenderWoebegone", "A7402448"),
    photos: [
      local("SydneyWeekenderWoebegone", "A7402448"),
      local("SydneyWeekenderWoebegone", "A7402463"),
      local("SydneyWeekenderWoebegone", "A7402563"),
      local("SydneyWeekenderWoebegone", "A7402568"),
      local("SydneyWeekenderWoebegone", "A7402578"),
      local("SydneyWeekenderWoebegone", "A7402605"),
      local("SydneyWeekenderWoebegone", "A7402676-2"),
      local("SydneyWeekenderWoebegone", "A7402678"),
      local("SydneyWeekenderWoebegone", "Seal1"),
      local("SydneyWeekenderWoebegone", "Seal4"),
    ],
  },
  {
    slug: "woebegone-merch",
    title: "Woebegone Merch",
    description:
      "On-location product shoot for Woebegone's signature merch line.",
    cover: local("WoebegoneMerch", "A7401589"),
    photos: [
      local("WoebegoneMerch", "A7401589"),
      local("WoebegoneMerch", "A7401594-2"),
      local("WoebegoneMerch", "A7401619"),
      local("WoebegoneMerch", "A7401644"),
      local("WoebegoneMerch", "A7401712"),
      localPng("WoebegoneMerch", "Leon&drybagedit1"),
    ],
  },
  /*{
    slug: "woebegone-merch-boat-shoot",
    title: "Woebegone Merch — Boat Shoot",
    description:
      "Out on the water with the Woebegone crew for their boat-shoot campaign.",
    cover: local("WoebegoneMerchBoatShoot", "A7401796"),
    photos: [
      local("WoebegoneMerchBoatShoot", "A7401796"),
      local("WoebegoneMerchBoatShoot", "A7401799"),
      local("WoebegoneMerchBoatShoot", "A7401804-2"),
      local("WoebegoneMerchBoatShoot", "A7401821"),
      local("WoebegoneMerchBoatShoot", "A7401829"),
      local("WoebegoneMerchBoatShoot", "A7401847"),
      local("WoebegoneMerchBoatShoot", "A7401862"),
      local("WoebegoneMerchBoatShoot", "A7401872"),
      local("WoebegoneMerchBoatShoot", "A7401917"),
      local("WoebegoneMerchBoatShoot", "A7401965"),
      local("WoebegoneMerchBoatShoot", "A7402035-2"),
    ],
  },
  {
    slug: "woebegone-winter-collection",
    title: "Woebegone '26 Winter Collection",
    description:
      "Campaign photography for Woebegone's 2026 winter drop.",
    cover: local("WoebegoneWinterCollection", "A7402862-2"),
    photos: [
      local("WoebegoneWinterCollection", "A7402862-2"),
      local("WoebegoneWinterCollection", "A7402866"),
      local("WoebegoneWinterCollection", "A7402870"),
      local("WoebegoneWinterCollection", "A7402914"),
      local("WoebegoneWinterCollection", "A7402969"),
      local("WoebegoneWinterCollection", "A7402983"),
      local("WoebegoneWinterCollection", "A7403008"),
      local("WoebegoneWinterCollection", "A7403014"),
      local("WoebegoneWinterCollection", "A7403017"),
      local("WoebegoneWinterCollection", "A7403020"),
      local("WoebegoneWinterCollection", "A7403022"),
      local("WoebegoneWinterCollection", "A7403024"),
      local("WoebegoneWinterCollection", "A7403026"),
      local("WoebegoneWinterCollection", "A7403027"),
      local("WoebegoneWinterCollection", "A7403035"),
      localPng("WoebegoneWinterCollection", "NaturePhotoCollageinGreenandLightBrownCleanGridStyle-3"),
      localPng("WoebegoneWinterCollection", "NaturePhotoCollageinGreenandLightBrownCleanGridStyle-4"),
    ],
  },*/
  {
    slug: "pippy-girl",
    title: "Pippy Girl",
    description:
      "A personal series — candid moments with Pippy.",
    cover: local("PippyGirl", "A7401134"),
    photos: [
      local("PippyGirl", "A7401134"),
      local("PippyGirl", "A7401139-2"),
      local("PippyGirl", "A7401142"),
      local("PippyGirl", "A7401150"),
      local("PippyGirl", "A7401152"),
      local("PippyGirl", "A7401172"),
      local("PippyGirl", "A7401177"),
    ],
  },
    /*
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
    description: "Fishy friends :)",
    cover: img("1565643355044-000fbad87cc5", 1200, 800),
    photos: [
      img("1565643355044-000fbad87cc5", 1400, 1000),
      img("1560537693-d17c10fc668f", 1200, 900),
      img("1682686581580-d99b0230064e", 800, 1100),
      img("1570367364062-4ab01ebf0954", 900, 1200),
      img("1682957205538-7ba9957b01a5", 1200, 800),
    ],
  },*/
];

// The slug of the collection to feature on the home page
export const FEATURED_SLUG = "sydney-weekender-x-woebegone";

// ─── Testimonials ─────────────────────────────────────────────────────────────

export const TESTIMONIALS = [
  {
    quote: "Working with Jo from Jo Ren Media has been one of the best investments we've made for our business. She has helped us completely level up our brand, making our marketing feel more streamlined, professional and visually consistent across every platform.\n" +
        "Jo has captured stunning, high-quality images of our experiences both above and below the surface. She has an incredible ability to tell the story of what we do through photography, creating authentic images that truly represent the Woebegone brand and the experiences we offer.\n" +
        "She has also photographed our retail products for our website, online shop and social media, giving everything a polished and cohesive look. On top of that, she's created beautiful reels and short videos, interviewed us about the important aspects of our business, and helped communicate our mission in a way that feels genuine and engaging.\n" +
        "One of the things I appreciate most is how comfortable Jo makes you feel in front of the camera. She has such a calm, encouraging presence that instantly puts you at ease and builds your confidence. At the same time, she's incredibly efficient—she knows exactly what she's looking for, captures the shots quickly, and keeps everything moving without ever making it feel rushed.\n" +
        "We've had so many people comment on the quality of our photos, videos and social media presence, and that is a direct reflection of Jo's talent, creativity and hard work.\n" +
        "I couldn't recommend Jo Ren Media highly enough. If you're looking for someone who truly understands branding, storytelling and creating content that connects with people, she's the person to call.",
    name: "Lara & Dylan Boag",
    role: "Woebegone Dive, Jervis Bay",
  },
];

// ─── Clients ──────────────────────────────────────────────────────────────────

export const CLIENTS = [
  { name: "Woebegone", url: "https://www.woebegone.com.au/" },
  { name: "Sydney Weekender", url: "https://sydneyweekender.com.au/" },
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
    image: local("WoebegoneMerch", "A7401619"),
    sizes: ["S", "M", "L", "XL", "XXL"],
    priceFrom: 45,
    type: "merch",
  },
  {
    id: 8,
    title: "Ocean Depth Hoodie",
    collection: "Merch",
    image: local("WoebegoneMerch", "A7401644"),
    sizes: ["S", "M", "L", "XL"],
    priceFrom: 85,
    type: "merch",
  },
];
