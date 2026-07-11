import { img, img_new } from "../lib/images";

// ─── Helper: local image src shorthand ────────────────────────────────────────
// local(folder, file)    →  /images/collections/folder/file.jpg  (full size)
// thumb(folder, file)    →  /images/collections/folder/thumbnails/file.jpg (600px)
// localPng(folder, file) →  /images/collections/folder/file.png
const local = (folder: string, file: string) =>
  img_new(folder, file, 1200, 800).src;

const thumb = (folder: string, file: string) =>
  img_new(folder, file, 600, 400, "jpg", true).src;

const localPng = (folder: string, file: string) =>
  img_new(folder, file, 1200, 800, "png").src;

// ─── Collections ──────────────────────────────────────────────────────────────

export const COLLECTIONS = [
  {
    slug: "sydney-weekender",
    title: "Sydney Weekender",
    description:
      "Sydney Weekender teamed up with Woebegone to explore Jervis Bay, searching for whales and swimming with seals.",
    cover: thumb("SydneyWeekenderWoebegone", "WoebegoneBoat"),
    photos: [
      local("SydneyWeekenderWoebegone", "WoebegoneBoat"),
      local("SydneyWeekenderWoebegone", "seal2"),
      local("SydneyWeekenderWoebegone", "seal3"),
      local("SydneyWeekenderWoebegone", "WoebegoneBoat-4"),
      local("SydneyWeekenderWoebegone", "WoebegoneBoat-8"),
      local("SydneyWeekenderWoebegone", "WoebegoneBoat-7"),
      local("SydneyWeekenderWoebegone", "WoebegoneBoat-2"),
      local("SydneyWeekenderWoebegone", "WoebegoneBoat-3"),
      local("SydneyWeekenderWoebegone", "WoebegoneBoat-5"),
      local("SydneyWeekenderWoebegone", "WoebegoneBoat-6"),
      local("SydneyWeekenderWoebegone", "WoebegoneBoat-9"),
      local("SydneyWeekenderWoebegone", "WoebegoneBoat-10"),
      local("SydneyWeekenderWoebegone", "WoebegoneBoat-11"),
      local("SydneyWeekenderWoebegone", "WoebegoneBoat-12"),
      local("SydneyWeekenderWoebegone", "WoebegoneBoat-13"),
    ],
  },
  {
    slug: "sealife",
    title: "Sealife",
    description:
        "A collection of my favourite shots from under the waves",
    cover: thumb("Sealife", "Sealife_1"),
    photos: [
      local("Sealife", "Sealife_1"),
      local("Sealife", "Sealife_2"),
      local("Sealife", "Sealife_3"),
      local("Sealife", "Sealife_4"),
      local("Sealife", "Sealife_5"),
      local("Sealife", "Sealife_6"),
      local("Sealife", "Sealife_7"),
      local("Sealife", "Sealife_8"),
      local("Sealife", "Sealife_9"),
      local("Sealife", "Sealife_10"),
      local("Sealife", "Sealife_11"),
      local("Sealife", "Sealife_12"),
      local("Sealife", "Sealife_13"),
      local("Sealife", "A7400799"),
      local("Sealife", "P1010025"),
      local("Sealife", "P1010103"),
      local("Sealife", "P1010251-2"),
      local("Sealife", "P1010353-4"),
      local("Sealife", "P1010404"),
      local("Sealife", "P1010411"),
      local("Sealife", "P9110829"),
      local("Sealife", "P9110860"),
      local("Sealife", "WoebegoneBoat-9"),
    ],
  },
  {
    slug: "woebegone-dive",
    title: "Woebegone Dive",
    description:
      "On-location product shoot for Woebegone's signature merch line.",
    cover: thumb("WoebegoneDiveShopProducts", "A7401917"),
    photos: [
      local("WoebegoneDiveShopProducts", "A7401917"),
      local("WoebegoneDiveShopProducts", "A7401619"),
      local("WoebegoneDiveShopProducts", "A7401620"),
      local("WoebegoneDiveShopProducts", "A7401644"),
      local("WoebegoneDiveShopProducts", "A7401705"),
      local("WoebegoneDiveShopProducts", "A7401799"),
      local("WoebegoneDiveShopProducts", "A7401847"),
      local("WoebegoneDiveShopProducts", "A7401872"),
      local("WoebegoneDiveShopProducts", "A7401901"),
      local("WoebegoneDiveShopProducts", "A7401991"),
      local("WoebegoneDiveShopProducts", "A7402117"),
      local("WoebegoneDiveShopProducts", "A7402161"),
      local("WoebegoneDiveShopProducts", "A7402175"),
      local("WoebegoneDiveShopProducts", "A7402857-2"),
      local("WoebegoneDiveShopProducts", "A7403047copy"),
      local("WoebegoneDiveShopProducts", "WoebegoneBoat-14"),
      local("WoebegoneDiveShopProducts", "WoebegoneBoat"),
    ],
  },
  {
    slug: "jervis-bay-diving",
    title: "Jervis Bay Diving",
    description:
        "Exploring Jervis Bay under the surface\n",
    cover: thumb("AprilScubaPhotos", "WoebegoneBoatCliffs"),
    photos: [
      local("AprilScubaPhotos", "WoebegoneBoatCliffs"),
      local("AprilScubaPhotos", "Al and Seals"),
      local("AprilScubaPhotos", "Divemaster 2"),
      local("AprilScubaPhotos", "Divemaster"),
      local("AprilScubaPhotos", "Scuba Diver and Seal"),
      local("AprilScubaPhotos", "Scuba Diver and Seals 2"),
      local("AprilScubaPhotos", "Scuba Diver and Yakka"),
      local("AprilScubaPhotos", "Scuba Diver"),
      local("AprilScubaPhotos", "Scuba Divers and Seals"),
      local("AprilScubaPhotos", "Woebe-Two"),
    ],
  },
  {
    slug: "seaside-scoops",
    title: "Seaside Scoops",
    description:
        "Photoshoot with Seaside Scoops, a mobile gelato and sorbet trike based in Shoalhaven",
    cover: thumb("SeasideScoops", "A7400506"),
    photos: [
      local("SeasideScoops", "A7400506"),
      local("SeasideScoops", "A7400451"),
      local("SeasideScoops", "A7400457"),
      local("SeasideScoops", "A7400475"),
      local("SeasideScoops", "A7400480"),
      local("SeasideScoops", "A7400481"),
      local("SeasideScoops", "A7400484"),
      local("SeasideScoops", "A7400487"),
      local("SeasideScoops", "A7400488"),
      local("SeasideScoops", "A7400492"),
      local("SeasideScoops", "A7400498-2"),
      local("SeasideScoops", "A7400505"),
      local("SeasideScoops", "A7400513"),
      local("SeasideScoops", "A7400525"),
      local("SeasideScoops", "A7400533"),
      local("SeasideScoops", "A7400534"),
      local("SeasideScoops", "A7400542"),
    ],
  },
  {
    slug: "pippy-girl",
    title: "Pippy Girl",
    description:
      "A personal series of candid moments with Pippy.",
    cover: thumb("PippyGirl", "A7401134"),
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
];

// The slug of the collection to feature on the home page
export const FEATURED_SLUG = "sydney-weekender";

// ─── Testimonials ─────────────────────────────────────────────────────────────

export const TESTIMONIALS = [
  {
    quote: `Working with Jo from Jo Ren Media has been one of the best investments we've made for our business. She has helped us completely level up our brand, making our marketing feel more streamlined, professional and visually consistent across every platform.
        
        Jo has captured stunning, high-quality images of our experiences both above and below the surface. She has an incredible ability to tell the story of what we do through photography, creating authentic images that truly represent the Woebegone brand and the experiences we offer.
        
        She has also photographed our retail products for our website, online shop and social media, giving everything a polished and cohesive look. On top of that, she's created beautiful reels and short videos, interviewed us about the important aspects of our business, and helped communicate our mission in a way that feels genuine and engaging.
        
        One of the things I appreciate most is how comfortable Jo makes you feel in front of the camera. She has such a calm, encouraging presence that instantly puts you at ease and builds your confidence. At the same time, she's incredibly efficient; she knows exactly what she's looking for, captures the shots quickly, and keeps everything moving without ever making it feel rushed.
        
        We've had so many people comment on the quality of our photos, videos and social media presence, and that is a direct reflection of Jo's talent, creativity and hard work.
        
        I couldn't recommend Jo Ren Media highly enough. If you're looking for someone who truly understands branding, storytelling and creating content that connects with people, she's the person to call.`,
    name: "Lara Boag",
    role: "Woebegone Dive Owner, Jervis Bay",
  },
];

// ─── Clients ──────────────────────────────────────────────────────────────────

export const CLIENTS = [
  {
    name: "Woebegone Dive",
    url: "https://www.woebegone.com.au/",
    logo: "/images/logos/woebegone_logo_trans.webp",
  },
  {
    name: "Sydney Weekender",
    url: "https://sydneyweekender.com.au/",
    logo: "/images/logos/sydney_weekender_logo_trans.png",
  },
];

// ─── Products ─────────────────────────────────────────────────────────────────

/*export const PRODUCTS = [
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
*/