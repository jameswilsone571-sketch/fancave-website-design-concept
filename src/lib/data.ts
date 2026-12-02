export type Category = {
  id: number;
  slug: string;
  name: string;
  tagline: string;
  description: string;
  cta: string;
  image: string;
  sortOrder: number;
};

export type Product = {
  id: number;
  slug: string;
  name: string;
  categorySlug: string;
  categoryLabel: string;
  priceCents: number;
  compareAtCents: number | null;
  image: string;
  gallery: string[];
  summary: string;
  description: string;
  details: string[];
  era: string;
  featured: boolean;
  stock: number;
  sortOrder: number;
};

export const CATEGORIES: Category[] = [
  {
    id: 1,
    slug: "afl-memorabilia",
    name: "AFL Memorabilia",
    tagline: "Classic football displays",
    description: "Celebrate the unforgettable moments of Australian football.",
    cta: "Explore AFL",
    image: "/images/cat-afl.jpeg",
    sortOrder: 1,
  },
  {
    id: 2,
    slug: "vfl-heritage",
    name: "VFL Heritage",
    tagline: "Pre-millennial history",
    description: "Discover the heritage and history of classic Victorian football.",
    cta: "Explore VFL",
    image: "/images/cat-vfl.jpeg",
    sortOrder: 2,
  },
  {
    id: 3,
    slug: "cricket-memorabilia",
    name: "Cricket Memorabilia",
    tagline: "Bat, ball and baggy caps",
    description: "Relive the great moments of cricket through generations.",
    cta: "Explore Cricket",
    image: "/images/cat-cricket.jpeg",
    sortOrder: 3,
  },
  {
    id: 4,
    slug: "framed-memorabilia",
    name: "Framed Memorabilia",
    tagline: "Timber frames, museum finish",
    description: "Give your favourite sporting memories a place to shine.",
    cta: "View Framed Pieces",
    image: "/images/cat-framed.jpeg",
    sortOrder: 4,
  },
  {
    id: 5,
    slug: "sporting-collectibles",
    name: "Sporting Collectibles",
    tagline: "Unique pieces with a past",
    description: "Discover unique pieces celebrating sporting history.",
    cta: "Explore Collectibles",
    image: "/images/cat-collectibles.jpeg",
    sortOrder: 5,
  },
  {
    id: 6,
    slug: "other-sporting-memories",
    name: "Other Sporting Memories",
    tagline: "Rugby, motorsport and more",
    description: "Because great sporting memories go beyond one game.",
    cta: "Discover More",
    image: "/images/cat-other.jpeg",
    sortOrder: 6,
  },
];

export const PRODUCTS: Product[] = [
  {
    id: 1,
    slug: "classic-afl-framed-jersey",
    name: "Classic AFL Framed Jersey",
    categorySlug: "afl-memorabilia",
    categoryLabel: "AFL Memorabilia",
    priceCents: 28900,
    compareAtCents: null,
    image: "/images/cat-afl.jpeg",
    gallery: ["/images/cat-afl.jpeg", "/images/cat-framed.jpeg", "/images/hero.jpeg"],
    summary:
      "A heritage football jumper presented in a natural timber frame with a cream mat board.",
    description:
      "The jumper you wore to the footy in winter. Presented the way it deserves to be — folded, mounted and framed behind glass in a warm oak profile with a generous cream mat. A quiet statement piece for the lounge room, the office or the man cave.",
    details: [
      "Natural oak-style timber frame",
      "Cream museum mat board",
      "Ready-to-hang presentation",
      "Illustrative piece — contact Fancave for current availability",
    ],
    era: "1980s – 90s",
    featured: true,
    stock: 4,
    sortOrder: 1,
  },
  {
    id: 2,
    slug: "vintage-cricket-memorabilia-display",
    name: "Vintage Cricket Memorabilia Display",
    categorySlug: "cricket-memorabilia",
    categoryLabel: "Cricket Memorabilia",
    priceCents: 34500,
    compareAtCents: null,
    image: "/images/cat-cricket.jpeg",
    gallery: ["/images/cat-cricket.jpeg", "/images/hero.jpeg", "/images/nostalgia.jpeg"],
    summary:
      "An aged willow bat, worn leather ball and cream jumper arranged as a single display.",
    description:
      "Long summer afternoons, the radio on the back verandah and a ball that had seen better days. This display brings the classic cricket kit together in one composition — bat, ball and knitwear — staged on a charcoal backing for depth and contrast.",
    details: [
      "Vintage-style cricket bat and ball",
      "Charcoal display backing",
      "Photographed in warm heritage light",
      "Illustrative piece — contact Fancave for current availability",
    ],
    era: "1960s – 80s",
    featured: true,
    stock: 3,
    sortOrder: 2,
  },
  {
    id: 3,
    slug: "heritage-football-collectible",
    name: "Heritage Football Collectible",
    categorySlug: "vfl-heritage",
    categoryLabel: "VFL Heritage",
    priceCents: 18900,
    compareAtCents: 22500,
    image: "/images/cat-vfl.jpeg",
    gallery: ["/images/cat-vfl.jpeg", "/images/nostalgia.jpeg", "/images/story.jpeg"],
    summary:
      "An archival-style suburban ground photograph in a worn timber frame.",
    description:
      "Before the lights and the crowds of the modern era there were the suburban grounds — the wood and iron grandstands, the muddy ovals and the winter fog. A heritage photograph presented in a distressed timber frame that suits a hallway, study or pool room.",
    details: [
      "Archival-style sepia print",
      "Distressed timber frame",
      "Protective glass front",
      "Illustrative piece — contact Fancave for current availability",
    ],
    era: "1960s – 70s",
    featured: true,
    stock: 6,
    sortOrder: 3,
  },
  {
    id: 4,
    slug: "framed-cricket-bat-display",
    name: "Framed Cricket Bat Display",
    categorySlug: "framed-memorabilia",
    categoryLabel: "Framed Memorabilia",
    priceCents: 42500,
    compareAtCents: null,
    image: "/images/hero.jpeg",
    gallery: ["/images/hero.jpeg", "/images/cat-framed.jpeg", "/images/framing.jpeg"],
    summary:
      "A full-length cricket bat mounted in a deep shadowbox with a warm timber profile.",
    description:
      "Some pieces need room to breathe. A deep shadowbox frame gives a classic bat the space it deserves, with a natural timber profile and a charcoal backing that makes the willow glow. Built for the wall you walk past every day.",
    details: [
      "Deep shadowbox construction",
      "Natural oak-style timber profile",
      "Charcoal velvet-look backing",
      "Illustrative piece — contact Fancave for current availability",
    ],
    era: "1970s – 90s",
    featured: true,
    stock: 2,
    sortOrder: 4,
  },
  {
    id: 5,
    slug: "classic-sporting-photograph",
    name: "Classic Sporting Photograph",
    categorySlug: "vfl-heritage",
    categoryLabel: "VFL Heritage",
    priceCents: 14500,
    compareAtCents: null,
    image: "/images/nostalgia.jpeg",
    gallery: ["/images/nostalgia.jpeg", "/images/cat-vfl.jpeg", "/images/story.jpeg"],
    summary:
      "A wide black and white photograph of a packed old grandstand on match day.",
    description:
      "The kind of photograph that starts a conversation. Grain, light and a grandstand full of people who all had somewhere they would rather be — here. Printed wide and framed simply so the image does the talking.",
    details: [
      "Black and white archival-style print",
      "Wide landscape format",
      "Simple timber frame and mat",
      "Illustrative piece — contact Fancave for current availability",
    ],
    era: "1970s",
    featured: false,
    stock: 5,
    sortOrder: 5,
  },
  {
    id: 6,
    slug: "vintage-sporting-collectible-set",
    name: "Vintage Sporting Collectible Set",
    categorySlug: "sporting-collectibles",
    categoryLabel: "Sporting Collectibles",
    priceCents: 12900,
    compareAtCents: null,
    image: "/images/cat-collectibles.jpeg",
    gallery: ["/images/cat-collectibles.jpeg", "/images/story.jpeg", "/images/cat-other.jpeg"],
    summary:
      "Medals, badges and an old leather football — a small museum for the shelf.",
    description:
      "The bits and pieces that end up in the bottom drawer: tarnished medals on faded ribbon, enamel club badges, a leather football gone soft with age. Curated together as a set, each piece carrying a season somebody remembers.",
    details: [
      "Curated set of vintage-style items",
      "Mixed medals, badges and leather goods",
      "Ideal gift presentation",
      "Illustrative piece — contact Fancave for current availability",
    ],
    era: "1960s – 80s",
    featured: true,
    stock: 8,
    sortOrder: 6,
  },
  {
    id: 7,
    slug: "shadowbox-framed-football-jersey",
    name: "Shadowbox Framed Football Jersey",
    categorySlug: "framed-memorabilia",
    categoryLabel: "Framed Memorabilia",
    priceCents: 52000,
    compareAtCents: null,
    image: "/images/cat-framed.jpeg",
    gallery: ["/images/cat-framed.jpeg", "/images/framing.jpeg", "/images/hero.jpeg"],
    summary:
      "A deep timber shadowbox frame with mat board and glass, ready for your own piece.",
    description:
      "The premium end of the Fancave framing range. A deep profile in natural timber, generous mat board, glass front and a backing that keeps everything exactly where it should sit. Available as a completed display or as a framing service for your own memorabilia.",
    details: [
      "Deep natural timber shadowbox",
      "Cream mat board and glass front",
      "Suitable for jerseys and bulky pieces",
      "Illustrative piece — contact Fancave for current availability",
    ],
    era: "Contemporary framing",
    featured: false,
    stock: 3,
    sortOrder: 7,
  },
  {
    id: 8,
    slug: "retro-motorsport-helmet-display",
    name: "Retro Motorsport Helmet Display",
    categorySlug: "other-sporting-memories",
    categoryLabel: "Other Sporting Memories",
    priceCents: 39500,
    compareAtCents: null,
    image: "/images/cat-other.jpeg",
    gallery: ["/images/cat-other.jpeg", "/images/story.jpeg", "/images/cat-framed.jpeg"],
    summary:
      "An open-face retro helmet staged on a timber plinth for the shelf or office.",
    description:
      "For those whose memories involve a certain mountain, a certain lap or a certain commentary voice on a Sunday. A retro open-face helmet presented on a timber plinth — a clean, graphic piece that works as hard as it looks.",
    details: [
      "Retro open-face style helmet",
      "Natural timber display plinth",
      "Compact shelf or desk format",
      "Illustrative piece — contact Fancave for current availability",
    ],
    era: "1970s – 80s",
    featured: false,
    stock: 2,
    sortOrder: 8,
  },
  {
    id: 9,
    slug: "baggy-cricket-cap-display",
    name: "Cricket Cap Display Box",
    categorySlug: "cricket-memorabilia",
    categoryLabel: "Cricket Memorabilia",
    priceCents: 17500,
    compareAtCents: null,
    image: "/images/cat-cricket.jpeg",
    gallery: ["/images/cat-cricket.jpeg", "/images/hero.jpeg", "/images/framing.jpeg"],
    summary:
      "A classic cricket cap presented in an acrylic-style box with a timber base.",
    description:
      "Small, personal and easy to place anywhere. A traditional cricket cap presented in a clear display box on a timber base — the sort of piece that sits on a desk and quietly says everything about the summers you remember.",
    details: [
      "Clear display box with timber base",
      "Traditional cricket cap styling",
      "Compact desk or shelf format",
      "Illustrative piece — contact Fancave for current availability",
    ],
    era: "1980s – 90s",
    featured: false,
    stock: 5,
    sortOrder: 9,
  },
  {
    id: 10,
    slug: "vintage-leather-football-heritage-piece",
    name: "Vintage Leather Football Piece",
    categorySlug: "sporting-collectibles",
    categoryLabel: "Sporting Collectibles",
    priceCents: 9800,
    compareAtCents: 11500,
    image: "/images/cat-collectibles.jpeg",
    gallery: ["/images/cat-collectibles.jpeg", "/images/cat-afl.jpeg", "/images/story.jpeg"],
    summary:
      "An aged leather football presented on a simple timber stand.",
    description:
      "Heavy, worn and unmistakably of another era. A leather football of the old kind, presented on a low timber stand so it holds its shape and its story on a shelf, a sideboard or a bar top.",
    details: [
      "Aged leather football",
      "Low timber display stand",
      "Great gift piece",
      "Illustrative piece — contact Fancave for current availability",
    ],
    era: "1960s – 80s",
    featured: false,
    stock: 7,
    sortOrder: 10,
  },
  {
    id: 11,
    slug: "wooden-tennis-racquet-display",
    name: "Wooden Tennis Racquet Display",
    categorySlug: "other-sporting-memories",
    categoryLabel: "Other Sporting Memories",
    priceCents: 16500,
    compareAtCents: null,
    image: "/images/cat-other.jpeg",
    gallery: ["/images/cat-other.jpeg", "/images/story.jpeg", "/images/cat-framed.jpeg"],
    summary:
      "A timber-framed display with a classic wooden racquet and press.",
    description:
      "White clothing, chalk lines and a racquet that needed a press to stay straight. A classic wooden racquet displayed in a simple timber frame — a favourite for hallways and home offices.",
    details: [
      "Classic wooden racquet styling",
      "Simple natural timber frame",
      "Vertical wall format",
      "Illustrative piece — contact Fancave for current availability",
    ],
    era: "1970s",
    featured: false,
    stock: 4,
    sortOrder: 11,
  },
  {
    id: 12,
    slug: "club-badge-and-medal-collection",
    name: "Club Badge & Medal Collection",
    categorySlug: "sporting-collectibles",
    categoryLabel: "Sporting Collectibles",
    priceCents: 8500,
    compareAtCents: null,
    image: "/images/cat-collectibles.jpeg",
    gallery: ["/images/cat-collectibles.jpeg", "/images/cat-vfl.jpeg", "/images/story.jpeg"],
    summary:
      "Enamel badges and brass medals arranged in a framed collection board.",
    description:
      "Every club had them, every pocket had one. A framed arrangement of enamel badges and brass medals on a charcoal board — the small details that make a collection feel like a life.",
    details: [
      "Framed collection board",
      "Enamel badges and brass medals",
      "Charcoal backing",
      "Illustrative piece — contact Fancave for current availability",
    ],
    era: "1960s – 90s",
    featured: false,
    stock: 9,
    sortOrder: 12,
  },
  {
    id: 13,
    slug: "heritage-grandstand-archival-print",
    name: "Heritage Grandstand Archival Print",
    categorySlug: "vfl-heritage",
    categoryLabel: "VFL Heritage",
    priceCents: 12000,
    compareAtCents: null,
    image: "/images/nostalgia.jpeg",
    gallery: ["/images/nostalgia.jpeg", "/images/cat-vfl.jpeg", "/images/story.jpeg"],
    summary:
      "A sepia archival print of an old suburban ground, framed in warm timber.",
    description:
      "Wooden seats, a scoreboard that needed a ladder and a crowd that knew every player by name. A sepia archival-style print in a warm timber frame, sized for a hallway or a reading corner.",
    details: [
      "Sepia archival-style print",
      "Warm timber frame",
      "Landscape format",
      "Illustrative piece — contact Fancave for current availability",
    ],
    era: "1960s",
    featured: false,
    stock: 6,
    sortOrder: 13,
  },
  {
    id: 14,
    slug: "retro-rugby-ball-display",
    name: "Retro Rugby Ball Display",
    categorySlug: "other-sporting-memories",
    categoryLabel: "Other Sporting Memories",
    priceCents: 14500,
    compareAtCents: null,
    image: "/images/cat-other.jpeg",
    gallery: ["/images/cat-other.jpeg", "/images/cat-collectibles.jpeg", "/images/story.jpeg"],
    summary:
      "A traditional leather rugby ball on a timber cradle stand.",
    description:
      "For the winter memories that came from the other code. A traditional leather ball presented on a timber cradle so it sits proud on a shelf, a bar or a boardroom table.",
    details: [
      "Traditional leather rugby ball",
      "Timber cradle stand",
      "Compact display format",
      "Illustrative piece — contact Fancave for current availability",
    ],
    era: "1970s – 80s",
    featured: false,
    stock: 4,
    sortOrder: 14,
  },
];

export const WHY_FANCAVE = [
  {
    title: "Sporting Nostalgia",
    copy: "Celebrating the sporting moments and memories that shaped generations.",
    icon: "clock",
  },
  {
    title: "Classic Collectibles",
    copy: "Focused on pre-millennial sporting memorabilia and heritage.",
    icon: "medal",
  },
  {
    title: "AFL, VFL & Cricket",
    copy: "Showcasing the sporting traditions that hold a special place in Australian history.",
    icon: "ball",
  },
  {
    title: "Memorabilia & Framing",
    copy: "Bringing together the passion for sporting collectibles and memorable displays.",
    icon: "frame",
  },
] as const;

export const formatPrice = (cents: number) =>
  new Intl.NumberFormat("en-AU", {
    style: "currency",
    currency: "AUD",
    minimumFractionDigits: cents % 100 === 0 ? 0 : 2,
    maximumFractionDigits: 2,
  }).format(cents / 100);
