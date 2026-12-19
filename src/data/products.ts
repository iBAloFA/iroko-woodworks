export type ProductCategory =
  | 'Seating'
  | 'Tables'
  | 'Storage'
  | 'Bedroom'
  | 'Work'
  | 'Architectural';

export type Finish = {
  name: string;
  note: string;
  multiplier: number;
};

export type GalleryImage = {
  src: string;
  alt: string;
};

export type Product = {
  slug: string;
  name: string;
  category: ProductCategory;
  tagline: string;
  blurb: string;
  description: string;
  price: number;
  priceFrom?: boolean;
  badge?: string;
  featured?: boolean;
  image: string;
  gallery: GalleryImage[];
  finishes: Finish[];
  specs: { label: string; value: string }[];
  materials: string[];
  leadTime: string;
  care: string[];
  makerNote: string;
  space: string;
  related: string[];
};

export const categoryOrder: ProductCategory[] = [
  'Seating',
  'Tables',
  'Storage',
  'Bedroom',
  'Work',
  'Architectural',
];

export const products: Product[] = [
  {
    slug: 'emi-dining-table',
    name: 'Emi Live-Edge Dining Table',
    category: 'Tables',
    tagline: 'One slab. Ten seats. Zero hurry.',
    blurb:
      'A softened live-edge iroko top on tapered solid legs, proportioned for long Sunday lunches.',
    description:
      'Each Emi begins as a single iroko slab, chosen for its figure and air-dried for months before it reaches the bench. We soften the natural edge by hand, stabilise every check with brass bow-tie keys, and finish with oil and wax so the surface feels like skin. The result is a table that seats eight to ten without looking heavy — and grows more beautiful with every ring left on it.',
    price: 1_850_000,
    badge: 'Studio favourite',
    featured: true,
    image: 'images/products/emi-dining-table.webp',
    gallery: [
      {
        src: 'images/products/emi-dining-table.webp',
        alt: 'Emi live-edge iroko dining table with four sculptural tan leather chairs in a sunlit plaster dining room.',
      },
      {
        src: 'images/projects/ikoyi-dining.webp',
        alt: 'A ten-seat live-edge iroko dining table beneath brass pendants in the completed Ikoyi Courtyard Residence.',
      },
      {
        src: 'images/joint.webp',
        alt: 'Close-up of an iroko mortise-and-tenon joint with a brushed brass bow-tie key.',
      },
      {
        src: 'images/atelier.webp',
        alt: 'A craftsperson hand-planing a rich iroko board in the Iroko Woodworks atelier.',
      },
    ],
    finishes: [
      { name: 'Natural Iroko Oil', note: 'Warm honey amber, satin', multiplier: 0 },
      { name: 'Smoked Iroko', note: 'Deep tobacco brown', multiplier: 0.08 },
      { name: 'Whitewashed Ash', note: 'Pale, chalky blonde', multiplier: 0.04 },
      { name: 'Ebonised Oak', note: 'Inky black-brown, matte', multiplier: 0.14 },
    ],
    specs: [
      { label: 'Seats', value: '8 – 10 comfortably' },
      { label: 'Standard size', value: 'L 240 × W 105 × H 75 cm' },
      { label: 'Made to measure', value: 'L 180 – 340 cm' },
      { label: 'Top thickness', value: '48 – 55 mm' },
      { label: 'Clearance', value: '68 cm under apron' },
    ],
    materials: ['Solid iroko slab', 'Brushed brass bow-tie keys', 'Plant-based oil & wax'],
    leadTime: '5 – 7 weeks',
    care: [
      'Dust with a soft, dry cloth and wipe spills promptly with a slightly damp cloth.',
      'Re-oil every 9 – 12 months with a food-safe hardwax oil; we send a care kit with every table.',
      'Use felt pads under ceramics and always lift rather than drag objects across the top.',
    ],
    makerNote:
      '“We let the slab decide the edge. Our job is simply to make it feel inevitable.” — Tobi A., lead bench maker',
    space: 'Dining',
    related: ['ilu-bench', 'bask-console', 'oba-lounge-chair'],
  },
  {
    slug: 'ita-coffee-tables',
    name: 'Ita Nesting Coffee Tables',
    category: 'Tables',
    tagline: 'Two tables, one quiet centre.',
    blurb:
      'A taller and a lower table in solid iroko, with chunky turned legs and hand-carved organic edges.',
    description:
      'Ita means “small” in Yoruba, but these tables carry a room. Sold as a nesting pair, their offset heights let you pull the smaller table out for a drink or push it back to open the floor. Each is cut from a single thick board, edge-rounded by hand and finished in our house oil blend.',
    price: 640_000,
    badge: 'Bestseller',
    featured: true,
    image: 'images/products/ita-coffee-tables.webp',
    gallery: [
      {
        src: 'images/products/ita-coffee-tables.webp',
        alt: 'Two round Ita nesting coffee tables in rich iroko wood in front of a curved cream bouclé sofa.',
      },
      {
        src: 'images/hero.webp',
        alt: 'A sculptural round iroko coffee table styled with brass trays in a warm, sunlit Lagos living room.',
      },
      {
        src: 'images/joint.webp',
        alt: 'Macro detail of hand-cut iroko joinery and brass inlay.',
      },
    ],
    finishes: [
      { name: 'Natural Iroko Oil', note: 'Warm honey amber, satin', multiplier: 0 },
      { name: 'Smoked Walnut', note: 'Deep chocolate brown', multiplier: 0.1 },
      { name: 'Whitewash Oak', note: 'Soft, pale coastal tone', multiplier: 0.04 },
    ],
    specs: [
      { label: 'Set includes', value: 'Large + small table' },
      { label: 'Large table', value: 'Ø 90 × H 42 cm' },
      { label: 'Small table', value: 'Ø 68 × H 34 cm' },
      { label: 'Top thickness', value: '42 mm' },
      { label: 'Made to measure', value: 'Diameter and height on request' },
    ],
    materials: ['Solid iroko timber', 'Plant-based oil & wax', 'Felt-lined feet'],
    leadTime: '2 – 4 weeks',
    care: [
      'Wipe with a soft damp cloth and dry immediately.',
      'Refresh with hardwax oil once a year, or whenever the surface looks thirsty.',
      'Coasters are kind; direct heat and standing water are not.',
    ],
    makerNote:
      '“The smaller table is the one everybody reaches for. We shape its underside so it disappears when it is not needed.” — Tobi A., lead bench maker',
    space: 'Living',
    related: ['oba-lounge-chair', 'bask-console', 'oja-shelving'],
  },
  {
    slug: 'bask-console',
    name: 'Bask Fluted Console',
    category: 'Storage',
    tagline: 'A wall of rhythm, not noise.',
    blurb:
      'A long, low sideboard in hand-fluted walnut with slim brushed-brass pulls and soft-close doors.',
    description:
      'Bask is built around rhythm: sixty-two hand-cut flutes run across four doors, each one sanded until the light rolls over it like fabric. Behind the calm face are adjustable shelves, a cable port for media kit and soft-close hinges. The top is book-matched so the grain travels continuously from one end to the other.',
    price: 1_150_000,
    badge: 'Studio favourite',
    featured: true,
    image: 'images/products/bask-console.webp',
    gallery: [
      {
        src: 'images/products/bask-console.webp',
        alt: 'Bask fluted walnut console with slim brass pulls beneath a round organic mirror in a bone-plaster hallway.',
      },
      {
        src: 'images/joint.webp',
        alt: 'Close-up of iroko joinery and a brass inlay detail.',
      },
      {
        src: 'images/projects/lekki-media.webp',
        alt: 'A completed Lekki penthouse living room with floor-to-ceiling fluted walnut media wall.',
      },
    ],
    finishes: [
      { name: 'Natural Walnut & Brass', note: 'Chocolate brown, satin', multiplier: 0 },
      { name: 'Smoked Oak & Brass', note: 'Deep smoked brown', multiplier: 0.06 },
      { name: 'Whitewash Oak & Brass', note: 'Pale washed timber', multiplier: 0.02 },
      { name: 'Ebonised Ash & Brass', note: 'Black-brown, matte', multiplier: 0.1 },
    ],
    specs: [
      { label: 'Standard size', value: 'L 180 × D 45 × H 78 cm' },
      { label: 'Made to measure', value: 'L 120 – 320 cm' },
      { label: 'Doors', value: '4 fluted doors, soft-close' },
      { label: 'Interior', value: '2 adjustable shelves per bay + cable port' },
      { label: 'Leg clearance', value: '18 cm' },
    ],
    materials: ['Solid African walnut', 'Brushed brass pulls & hinges', 'Plant-based oil & wax'],
    leadTime: '4 – 6 weeks',
    care: [
      'Dust along the direction of the flutes with a soft brush or microfibre cloth.',
      'Avoid silicone and spray polishes; they dull the oiled finish.',
      'Re-oil annually with a hardwax oil to keep the surface velvety.',
    ],
    makerNote:
      '“Every flute is cut on the same setting, then finished by hand. That is where the softness comes from.” — Chidi O., joinery lead',
    space: 'Living',
    related: ['oja-shelving', 'ita-coffee-tables', 'oba-lounge-chair'],
  },
  {
    slug: 'oba-lounge-chair',
    name: 'Oba Lounge Chair',
    category: 'Seating',
    tagline: 'Built for the long, slow Sunday.',
    blurb:
      'A low-slung solid iroko frame with wide rounded arms and deep cushions in cognac leather or ivory bouclé.',
    description:
      'Oba is an invitation to sit down properly. The frame is cut from thick iroko stock with bridle joints at every corner — no visible screws, no shortcut blocks. Inside, a high-resilience foam core is wrapped in a feather blend so the seat gives gently without collapsing. Choose leather for patina, or bouclé for softness.',
    price: 890_000,
    badge: 'New',
    featured: true,
    image: 'images/products/oba-lounge-chair.webp',
    gallery: [
      {
        src: 'images/products/oba-lounge-chair.webp',
        alt: 'Oba lounge chair with a sculptural iroko frame and cognac leather cushions in a warm plaster room.',
      },
      {
        src: 'images/hero.webp',
        alt: 'A sculptural iroko lounge chair beside a curved bouclé sofa in a sunlit living room.',
      },
      {
        src: 'images/atelier.webp',
        alt: 'A craftsperson hand-planing timber at the Iroko Woodworks workbench.',
      },
    ],
    finishes: [
      { name: 'Cognac Leather', note: 'Full-grain aniline hide', multiplier: 0 },
      { name: 'Ivory Bouclé', note: 'Textured wool blend', multiplier: -0.04 },
      { name: 'Olive Velvet', note: 'Dense cotton velvet', multiplier: 0.02 },
      { name: 'Black Leather', note: 'Full-grain aniline hide', multiplier: 0.04 },
    ],
    specs: [
      { label: 'Standard size', value: 'W 84 × D 88 × H 74 cm' },
      { label: 'Seat height', value: '40 cm' },
      { label: 'Arm height', value: '56 cm' },
      { label: 'Frame', value: 'Solid iroko, bridle-jointed' },
      { label: 'Cushions', value: 'High-resilience foam wrapped in feather blend' },
    ],
    materials: ['Solid iroko frame', 'Full-grain leather or wool bouclé', 'Brass floor glides'],
    leadTime: '4 – 6 weeks',
    care: [
      'Leather: dust weekly and condition twice a year with a neutral leather balm.',
      'Bouclé: vacuum with a soft brush attachment and blot spills immediately.',
      'Keep out of direct, all-day sun to protect the finish and fabric colour.',
    ],
    makerNote:
      '“The arms are wide enough for a cup of tea and a book. That was the whole brief.” — Amaka E., upholstery lead',
    space: 'Living',
    related: ['ita-coffee-tables', 'omi-side-table', 'oja-shelving'],
  },
  {
    slug: 'ilu-bench',
    name: 'Ilu Dining Bench',
    category: 'Seating',
    tagline: 'A softer seat at the table.',
    blurb:
      'A sculpted solid-wood bench with a gently dished saddle seat, rounded edges and three splayed legs.',
    description:
      'Ilu is the piece that makes a dining table feel like a gathering place. The seat is dished by hand to cradle three people, the edges are radiused until they feel worn-in, and the three splayed legs give it a quiet, sculptural stance. Pair two with Emi, or tuck one under a window.',
    price: 495_000,
    featured: true,
    image: 'images/products/ilu-bench.webp',
    gallery: [
      {
        src: 'images/products/ilu-bench.webp',
        alt: 'Ilu sculpted solid iroko dining bench beside the edge of a live-edge dining table in a sunlit room.',
      },
      {
        src: 'images/projects/ikoyi-dining.webp',
        alt: 'A long dining table surrounded by sculptural seating in the Ikoyi Courtyard Residence.',
      },
      {
        src: 'images/joint.webp',
        alt: 'Close-up of hand-cut timber joinery and a brass detail.',
      },
    ],
    finishes: [
      { name: 'Natural Iroko Oil', note: 'Warm honey amber, satin', multiplier: 0 },
      { name: 'Smoked Oak', note: 'Deep smoked brown', multiplier: 0.06 },
      { name: 'Ebonised Ash', note: 'Black-brown, matte', multiplier: 0.1 },
    ],
    specs: [
      { label: 'Standard size', value: 'L 150 × D 38 × H 46 cm' },
      { label: 'Seats', value: '3 adults comfortably' },
      { label: 'Made to measure', value: 'L 90 – 240 cm' },
      { label: 'Seat dish', value: '18 mm hand-carved saddle' },
      { label: 'Legs', value: '3 solid timber, splayed at 8°' },
    ],
    materials: ['Solid iroko timber', 'Plant-based oil & wax', 'Felt-lined feet'],
    leadTime: '2 – 3 weeks',
    care: [
      'Dust regularly with a soft cloth; wipe marks with a slightly damp cloth and dry.',
      'Re-oil once a year with hardwax oil.',
      'Felt pads under the feet protect timber floors.',
    ],
    makerNote:
      '“A bench should feel good before you notice why. The dish in the seat does that work quietly.” — Tobi A., lead bench maker',
    space: 'Dining',
    related: ['emi-dining-table', 'omi-side-table', 'ita-coffee-tables'],
  },
  {
    slug: 'oja-shelving',
    name: 'Oja Shelving System',
    category: 'Storage',
    tagline: 'Open storage with a steady rhythm.',
    blurb:
      'A tall, airy shelving system in warm walnut and blackened steel, sized to your wall and your library.',
    description:
      'Oja began as a way to store a growing record collection without building a wall. Slim blackened-steel uprights carry solid walnut shelves in a measured, asymmetric rhythm. It is anchored to the wall for safety, made to your dimensions, and easy to add to later — every shelf is drilled on the same jig.',
    price: 1_380_000,
    badge: 'Made to measure',
    featured: true,
    image: 'images/products/oja-shelving.webp',
    gallery: [
      {
        src: 'images/products/oja-shelving.webp',
        alt: 'Oja open walnut and blackened steel shelving unit styled with ceramics, books and trailing plants.',
      },
      {
        src: 'images/hero.webp',
        alt: 'A tall open timber shelving unit behind a curved cream sofa in a sunlit Lagos living room.',
      },
      {
        src: 'images/joint.webp',
        alt: 'Macro detail of rich timber grain and a brass bow-tie joint.',
      },
    ],
    finishes: [
      { name: 'Walnut & Blackened Steel', note: 'Deep brown, matte metal', multiplier: 0 },
      { name: 'Oak & Aged Brass', note: 'Golden oak, warm brass', multiplier: 0.04 },
      { name: 'Ebonised Oak & Steel', note: 'Black-brown, matte metal', multiplier: 0.08 },
    ],
    specs: [
      { label: 'Shown size', value: 'W 180 × D 36 × H 220 cm' },
      { label: 'Made to measure', value: 'W 80 – 360 cm, H 140 – 300 cm' },
      { label: 'Shelves', value: '8 solid timber shelves shown' },
      { label: 'Frame', value: '20 mm blackened steel uprights' },
      { label: 'Safety', value: 'Discreet anti-tip wall fixing included' },
    ],
    materials: ['Solid African walnut', 'Blackened steel uprights', 'Solid brass fixings'],
    leadTime: '5 – 7 weeks',
    care: [
      'Dust shelves with a dry microfibre cloth; tighten fixings annually.',
      'Blot spills promptly and re-oil shelves every 12 months.',
      'Do not climb on open shelves; anchor to the wall before loading.',
    ],
    makerNote:
      '“Open shelving is a portrait of a home. Our job is to stay out of its way.” — Chidi O., joinery lead',
    space: 'Living',
    related: ['sege-desk', 'bask-console', 'oba-lounge-chair'],
  },
  {
    slug: 'ala-bed',
    name: 'Ala Arched Bed',
    category: 'Bedroom',
    tagline: 'A quiet room begins here.',
    blurb:
      'A low solid-oak platform bed crowned by a sweeping, hand-fluted arched headboard.',
    description:
      'Ala is designed to lower the volume of a room. The low platform grounds the bed; the oversized arch rises like a doorway and is fluted by hand so it catches the morning light in soft bands. The headboard is finished on both sides, so the bed can float in the room rather than being pushed against a wall.',
    price: 2_450_000,
    badge: 'Studio favourite',
    featured: true,
    image: 'images/products/ala-bed.webp',
    gallery: [
      {
        src: 'images/products/ala-bed.webp',
        alt: 'Ala low platform bed in warm oak with an arched headboard, ivory linen bedding and terracotta cushions.',
      },
      {
        src: 'images/projects/abuja-bedroom.webp',
        alt: 'A serene Abuja master bedroom with a fluted arched timber headboard, linen bedding and brass pendants.',
      },
      {
        src: 'images/joint.webp',
        alt: 'Close-up of hand-finished iroko joinery with a brushed brass bow-tie key.',
      },
    ],
    finishes: [
      { name: 'Natural Oak', note: 'Pale honey oak, satin', multiplier: 0 },
      { name: 'Smoked Walnut', note: 'Deep chocolate brown', multiplier: 0.08 },
      { name: 'Whitewash Ash', note: 'Soft, pale blonde', multiplier: 0.02 },
      { name: 'Ebonised Oak', note: 'Black-brown, matte', multiplier: 0.1 },
    ],
    specs: [
      { label: 'Sizes', value: 'Queen 150, King 200, or custom' },
      { label: 'Shown', value: 'King · W 215 × L 220 × H 122 cm' },
      { label: 'Headboard', value: '1.4 m tall, hand-fluted, finished both sides' },
      { label: 'Base', value: 'Solid timber platform with slatted support' },
      { label: 'Clearance', value: '14 cm under-frame' },
    ],
    materials: ['Solid oak or walnut', 'Beech slatted base', 'Plant-based oil & wax'],
    leadTime: '5 – 7 weeks',
    care: [
      'Dust the flutes weekly with a soft brush.',
      'Tighten frame bolts after the first month, then annually.',
      'Re-oil every 12 – 18 months; keep moist plants off the timber.',
    ],
    makerNote:
      '“The arch is not decoration. It frames the sleeper like a doorway to rest.” — Amaka E., design lead',
    space: 'Bedroom',
    related: ['iwe-wardrobe', 'omi-side-table', 'oja-shelving'],
  },
  {
    slug: 'iwe-wardrobe',
    name: 'Iwe Fluted Wardrobe',
    category: 'Storage',
    tagline: 'Floor-to-ceiling calm, measured to the millimetre.',
    blurb:
      'A made-to-measure fitted wardrobe with hand-fluted doors, solid-brass pulls and a thoughtfully planned interior.',
    description:
      'Iwe takes the awkward corner, the sloped ceiling and the too-narrow wall and turns them into seamless storage. Doors are built in our workshop from solid timber and stable ply cores, then finished with the same fluting as our Bask console. Inside, we plan hanging, drawers, shelves and LED lighting around what you actually own.',
    price: 2_950_000,
    priceFrom: true,
    image: 'images/products/iwe-wardrobe.webp',
    gallery: [
      {
        src: 'images/products/iwe-wardrobe.webp',
        alt: 'Iwe floor-to-ceiling fluted walnut wardrobe with slim brass pulls in a warm minimal dressing room.',
      },
      {
        src: 'images/projects/abuja-bedroom.webp',
        alt: 'A calm Abuja master bedroom with a fluted timber headboard and matching fitted joinery.',
      },
      {
        src: 'images/joint.webp',
        alt: 'Close-up of hand-finished joinery and a brass bow-tie inlay.',
      },
    ],
    finishes: [
      { name: 'Walnut & Brass', note: 'Chocolate brown, satin', multiplier: 0 },
      { name: 'Natural Oak & Brass', note: 'Pale honey oak', multiplier: -0.04 },
      { name: 'Smoked Oak & Black', note: 'Deep smoked brown, matte', multiplier: 0.04 },
      { name: 'White Lacquer & Brass', note: 'Soft matte white', multiplier: -0.06 },
    ],
    specs: [
      { label: 'Made to measure', value: 'W 120 – 400+ cm × H up to 300 cm' },
      { label: 'Depth', value: '60 cm standard, 45 cm for hallway' },
      { label: 'Doors', value: 'Fluted solid timber over stable ply core' },
      { label: 'Interior', value: 'Rails, drawers, shelves planned to your brief' },
      { label: 'Options', value: 'Warm LED strips, mirrored inner door, safe box' },
    ],
    materials: ['Solid walnut or oak', 'Stable plywood core', 'Solid brass pulls & soft-close hinges'],
    leadTime: '6 – 9 weeks',
    care: [
      'Dust fluted fronts with a soft microfibre cloth.',
      'Keep the interior dry and wipe spills inside promptly.',
      'Check hinges and wall fixings annually; we offer a free 12-month service visit.',
    ],
    makerNote:
      '“A wardrobe only feels luxurious when it fits your life. We start with what you own, not with a catalogue.” — Chidi O., joinery lead',
    space: 'Bedroom',
    related: ['ala-bed', 'bask-console', 'oja-shelving'],
  },
  {
    slug: 'sege-desk',
    name: 'Sege Writing Desk',
    category: 'Work',
    tagline: 'A desk that makes you want to stay.',
    blurb:
      'A generous walnut writing desk with a cognac leather inlay, two soft-close drawers and a hidden cable channel.',
    description:
      'Sege is built for long stretches of thinking. The top is a full 75 cm deep, with a hand-stitched leather inlay where your notebook and laptop land. Two slim drawers float beneath, a hidden channel keeps cables off the floor, and the reverse is finished as beautifully as the front in case the desk sits in the open.',
    price: 1_290_000,
    badge: 'Trade pick',
    image: 'images/products/sege-desk.webp',
    gallery: [
      {
        src: 'images/products/sege-desk.webp',
        alt: 'Sege walnut writing desk with a leather inlay, two drawers, brass pulls and a tan leather chair in a sunlit study.',
      },
      {
        src: 'images/joint.webp',
        alt: 'Close-up of hand-finished timber joinery and a brushed brass detail.',
      },
      {
        src: 'images/atelier.webp',
        alt: 'Hands guiding a wooden hand plane along a rich hardwood board in the workshop.',
      },
    ],
    finishes: [
      { name: 'Walnut & Cognac Leather', note: 'Chocolate brown, warm tan', multiplier: 0 },
      { name: 'Oak & Tan Leather', note: 'Pale honey oak', multiplier: -0.03 },
      { name: 'Smoked Oak & Black Leather', note: 'Deep brown, black inlay', multiplier: 0.04 },
      { name: 'Ebonised Ash & Tan Leather', note: 'Black-brown, tan inlay', multiplier: 0.08 },
    ],
    specs: [
      { label: 'Standard size', value: 'W 160 × D 75 × H 75 cm' },
      { label: 'Made to measure', value: 'W 120 – 240 cm' },
      { label: 'Inlay', value: 'Hand-stitched full-grain leather writing pad' },
      { label: 'Drawers', value: '2 soft-close drawers with brass pulls' },
      { label: 'Cable care', value: 'Hidden rear channel + grommet' },
    ],
    materials: ['Solid African walnut', 'Full-grain leather inlay', 'Brass pulls & soft-close runners'],
    leadTime: '4 – 6 weeks',
    care: [
      'Dust daily with a soft cloth; condition leather inlay every 6 – 12 months.',
      'Use a coaster for hot or damp cups.',
      'Re-oil timber surfaces annually with hardwax oil.',
    ],
    makerNote:
      '“The leather pad is where the day lands. It should feel good before you even open the laptop.” — Tobi A., lead bench maker',
    space: 'Work',
    related: ['oja-shelving', 'oba-lounge-chair', 'bask-console'],
  },
  {
    slug: 'omi-side-table',
    name: 'Omi Pedestal Side Table',
    category: 'Tables',
    tagline: 'Small object, big presence.',
    blurb:
      'A sculptural round side table turned from a single block of timber, with a softly faceted hourglass base.',
    description:
      'Omi is a turning exercise that became a signature. Each table begins as a thick block of iroko, is rough-turned on the lathe, then faceted and shaped by hand so the base catches light like a carved column. It sits happily beside a lounge chair, a bed, or a bath.',
    price: 385_000,
    image: 'images/products/omi-side-table.webp',
    gallery: [
      {
        src: 'images/products/omi-side-table.webp',
        alt: 'Omi round pedestal side table in golden iroko with a faceted hourglass base beside a bouclé chair.',
      },
      {
        src: 'images/hero.webp',
        alt: 'Warm sunlit living room with a sculptural timber side table and lounge seating.',
      },
      {
        src: 'images/atelier.webp',
        alt: 'A woodworker hand-planing timber in the atelier with tools on the wall behind.',
      },
    ],
    finishes: [
      { name: 'Natural Iroko Oil', note: 'Warm honey amber, satin', multiplier: 0 },
      { name: 'Smoked Walnut', note: 'Deep chocolate brown', multiplier: 0.08 },
      { name: 'Whitewash Oak', note: 'Soft, pale coastal tone', multiplier: 0.02 },
      { name: 'Ebonised Oak', note: 'Black-brown, matte', multiplier: 0.1 },
    ],
    specs: [
      { label: 'Standard size', value: 'Ø 46 × H 52 cm' },
      { label: 'Made to measure', value: 'Ø 36 – 60 cm, height on request' },
      { label: 'Construction', value: 'Turned and hand-faceted from one block' },
      { label: 'Top edge', value: 'Softly rounded bullnose' },
      { label: 'Base', value: 'Felt-lined to protect floors' },
    ],
    materials: ['Single-block solid timber', 'Plant-based oil & wax', 'Felt-lined base'],
    leadTime: '2 – 3 weeks',
    care: [
      'Wipe with a soft damp cloth and dry immediately.',
      'Re-oil once a year to keep the faceted base glowing.',
      'Use coasters for hot or wet items.',
    ],
    makerNote:
      '“You cannot hide behind a side table. Every curve has to be right in the hand.” — Tobi A., lead bench maker',
    space: 'Living',
    related: ['oba-lounge-chair', 'ilu-bench', 'ita-coffee-tables'],
  },
  {
    slug: 'ona-pivot-door',
    name: 'Ona Carved Pivot Door',
    category: 'Architectural',
    tagline: 'First impressions, carved in hardwood.',
    blurb:
      'A monumental pivot door with hand-carved geometric relief inspired by West African textile motifs and a sculptural brass pull.',
    description:
      'Ona means “art” — and this door earns it. Each panel is carved in our workshop from solid iroko, with a relief pattern drawn from adire and aso-oke geometries, then mounted on a heavy-duty pivot system that opens with one finger. It is made to your opening, finished on both faces and delivered with a template for your builder.',
    price: 1_750_000,
    priceFrom: true,
    badge: 'Signature',
    image: 'images/products/ona-pivot-door.webp',
    gallery: [
      {
        src: 'images/products/ona-pivot-door.webp',
        alt: 'Ona pivot door in solid iroko with carved geometric relief and a tall brass pull in a plaster entrance hall.',
      },
      {
        src: 'images/projects/eko-lobby.webp',
        alt: 'The Eko House hotel lobby with a curved fluted iroko reception desk, slatted timber ceiling and carved feature wall.',
      },
      {
        src: 'images/joint.webp',
        alt: 'Close-up of hand-carved timber joinery and a brushed brass bow-tie inlay.',
      },
    ],
    finishes: [
      { name: 'Natural Iroko & Brass', note: 'Warm honey amber, satin', multiplier: 0 },
      { name: 'Smoked Oak & Brass', note: 'Deep smoked brown', multiplier: 0.06 },
      { name: 'Ebonised Ash & Bronze', note: 'Black-brown, dark bronze', multiplier: 0.1 },
    ],
    specs: [
      { label: 'Made to measure', value: 'Leaf W 90 – 130 × H 230 – 300 cm' },
      { label: 'Construction', value: 'Solid timber stiles with carved panels' },
      { label: 'Hardware', value: 'Heavy-duty pivot set rated to 120 kg' },
      { label: 'Pull', value: 'Solid brushed brass, 120 cm' },
      { label: 'Options', value: 'Acoustic seal, concealed closer, sidelight' },
    ],
    materials: ['Solid iroko or oak', 'Hand-carved relief panels', 'Solid brass pull & pivot hardware'],
    leadTime: '6 – 9 weeks',
    care: [
      'Dust the relief with a soft brush; vacuum crevices gently.',
      'Re-oil both faces every 12 months, more often if exposed to direct sun.',
      'Have your builder install the supplied pivot template; we can attend on request.',
    ],
    makerNote:
      '“A door is touched more than any artwork in the house. It should reward the hand as much as the eye.” — Amaka E., design lead',
    space: 'Entrance',
    related: ['aro-kitchen-island', 'bask-console', 'oja-shelving'],
  },
  {
    slug: 'aro-kitchen-island',
    name: 'Aro Kitchen Island',
    category: 'Architectural',
    tagline: 'The heart of the home, reimagined in oak.',
    blurb:
      'A made-to-measure kitchen island with fluted solid-timber cabinetry, a thick stone top and brushed-brass details.',
    description:
      'Aro brings the calm of furniture into the hardest-working room in the house. We build the carcass like a fine cabinet, wrap it in hand-fluted oak, and top it with a honed stone slab that overhangs for two or three stools. Soft-close drawers, concealed sockets and a discreet extraction-ready layout are planned with your kitchen designer.',
    price: 3_400_000,
    priceFrom: true,
    image: 'images/products/aro-kitchen-island.webp',
    gallery: [
      {
        src: 'images/products/aro-kitchen-island.webp',
        alt: 'Aro kitchen island with fluted natural oak cabinetry, ivory stone top, brass tap and two tan leather stools.',
      },
      {
        src: 'images/joint.webp',
        alt: 'Close-up of hand-cut timber joinery and a brass bow-tie key.',
      },
      {
        src: 'images/atelier.webp',
        alt: 'Hands guiding a hand plane along a hardwood board in the Iroko Woodworks workshop.',
      },
    ],
    finishes: [
      { name: 'Natural Oak & Ivory Stone', note: 'Pale honey oak, soft white stone', multiplier: 0 },
      { name: 'Walnut & Travertine', note: 'Chocolate brown, warm veined stone', multiplier: 0.09 },
      { name: 'Smoked Oak & Sage Stone', note: 'Smoked brown, muted green-grey', multiplier: 0.06 },
      { name: 'Ebonised Ash & Ivory', note: 'Black-brown, soft white stone', multiplier: 0.1 },
    ],
    specs: [
      { label: 'Made to measure', value: 'L 180 – 360 × D 95 – 110 × H 90 cm' },
      { label: 'Fronts', value: 'Hand-fluted solid oak over moisture-resistant core' },
      { label: 'Worktop', value: '30 mm honed natural stone' },
      { label: 'Storage', value: 'Soft-close drawers, pull-out bins, internal drawers' },
      { label: 'Services', value: 'Pop-up sockets, concealed plumbing access' },
    ],
    materials: ['Solid oak fronts', 'Moisture-resistant cabinet core', 'Natural stone worktop', 'Brass fittings'],
    leadTime: '8 – 12 weeks',
    care: [
      'Wipe fronts with a barely damp cloth and dry immediately.',
      'Reseal stone annually and wipe acidic spills at once.',
      'Re-oil timber fronts every 9 – 12 months.',
    ],
    makerNote:
      '“A kitchen island is furniture that happens to hold a sink. We never forget the furniture part.” — Chidi O., joinery lead',
    space: 'Kitchen',
    related: ['bask-console', 'emi-dining-table', 'ilu-bench'],
  },
];

export const productBySlug = (slug: string) => products.find((p) => p.slug === slug);

export const productImage = (product: Product, index = 0) =>
  product.gallery[index]?.src ?? product.image;
