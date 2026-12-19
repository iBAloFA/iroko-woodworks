export type ProjectCategory = 'Residential' | 'Hospitality' | 'Workplace';

export type Project = {
  slug: string;
  title: string;
  subtitle: string;
  location: string;
  category: ProjectCategory;
  year: string;
  scope: string;
  duration: string;
  image: string;
  imageAlt: string;
  summary: string;
  facts: { label: string; value: string }[];
  metrics: { value: string; label: string }[];
  story: { label: string; title: string; paragraphs: string[] }[];
  quote?: { text: string; author: string };
  gallery: { src: string; alt: string; caption: string }[];
  featuredProducts: string[];
  featured?: boolean;
};

export const projects: Project[] = [
  {
    slug: 'ikoyi-courtyard-residence',
    title: 'The Courtyard Table',
    subtitle: 'A ten-seat dining room for a family that never eats in shifts.',
    location: 'Ikoyi, Lagos',
    category: 'Residential',
    year: '2026',
    scope: 'Dining room · Table, seating & sideboard',
    duration: '9 weeks',
    image: 'images/projects/ikoyi-dining.webp',
    imageAlt:
      'A long live-edge iroko dining table with ten sculptural chairs under a linear brass pendant in an arched, sunlit dining room.',
    summary:
      'A single iroko slab became the centre of a new family ritual: one long table, ten chairs, and a fluted sideboard built into the wall.',
    facts: [
      { label: 'Client', value: 'Private residence' },
      { label: 'Scope', value: 'Dining table, 10 chairs, bench, sideboard, pendant coordination' },
      { label: 'Timber', value: 'Iroko slab, African walnut, tan leather' },
      { label: 'Completed', value: 'August 2026' },
    ],
    metrics: [
      { value: '10', label: 'Seats at the table' },
      { value: '3.4 m', label: 'Single iroko slab' },
      { value: '9', label: 'Weeks from brief' },
      { value: '4', label: 'Pieces made' },
    ],
    story: [
      {
        label: '01 · The brief',
        title: 'A room built for Sundays',
        paragraphs: [
          'The clients had just finished a renovation in Ikoyi and saved the dining room for last. They wanted the opposite of a formal dining set: a long table where three generations could eat together, children included, without anyone feeling squeezed or shouted down the room.',
          'The only fixed ideas were a live-edge top, chairs that felt like furniture rather than conference seating, and storage for the good plates, glassware and the endless board games.',
        ],
      },
      {
        label: '02 · The slab',
        title: 'Finding the tree before the room',
        paragraphs: [
          'We spent two weeks visiting mills in Ondo before settling on a single iroko slab with a gentle cathedral figure and one natural check that we stabilised with three brass bow-tie keys. The slab was air-dried for eleven months, then finished in our kiln to 9% moisture — the number that keeps a wide top calm through Lagos’s wet and dry seasons.',
          'The edge was softened by hand rather than straightened. We wanted the tree to remain legible.',
        ],
      },
      {
        label: '03 · The room',
        title: 'Ten seats without a squeeze',
        paragraphs: [
          'Emi is 340 cm long, with a 105 cm width so serving dishes can sit in the middle without crowding plates. Four chairs line each long side, with a sculptural Ilu bench at one end and a carver chair at the other.',
          'Across the room, a 300 cm Bask sideboard runs almost wall to wall, its flutes echoing the arched windows and its walnut doors hiding the glassware and games. A linear brass pendant was sourced with the client’s lighting designer and hung low to gather the table.',
        ],
      },
      {
        label: '04 · The result',
        title: 'The room everyone drifts back to',
        paragraphs: [
          'The dining room has become the house’s default gathering place — for Sunday rice, birthday cakes and homework after school. The top has already picked up its first faint patina around the benches. That is exactly the point: a table that looks lived-in is a table that is being used.',
        ],
      },
    ],
    quote: {
      text: 'They didn’t just deliver furniture. They gave us the room we had been trying to describe for two years.',
      author: 'Adaeze & Tunde O. · Ikoyi',
    },
    gallery: [
      {
        src: 'images/projects/ikoyi-dining.webp',
        alt: 'The completed dining room with the 3.4 metre live-edge iroko table, ten seats, arched windows and brass pendant.',
        caption: 'The finished dining room: three arched windows, one 3.4 m slab, ten seats.',
      },
      {
        src: 'images/products/emi-dining-table.webp',
        alt: 'Emi live-edge iroko dining table with sculptural chairs in a sunlit plaster room.',
        caption: 'Emi in natural iroko oil, with sculptural chairs in tan leather.',
      },
      {
        src: 'images/products/bask-console.webp',
        alt: 'Bask fluted walnut console beneath an organic mirror.',
        caption: 'Bask in walnut and brass, scaled to 300 cm for the back wall.',
      },
      {
        src: 'images/joint.webp',
        alt: 'Close-up of an iroko joint with a inlaid brass bow-tie key.',
        caption: 'Three brass bow-tie keys stabilise the slab’s natural check.',
      },
    ],
    featuredProducts: ['emi-dining-table', 'ilu-bench', 'bask-console'],
    featured: true,
  },
  {
    slug: 'lekki-skyline-penthouse',
    title: 'The Skyline Wall',
    subtitle: 'A media wall that disappears when the city lights come on.',
    location: 'Lekki Phase 1, Lagos',
    category: 'Residential',
    year: '2026',
    scope: 'Living room · Media wall, console & display joinery',
    duration: '7 weeks',
    image: 'images/projects/lekki-media.webp',
    imageAlt:
      'A luxury penthouse living room at dusk with a floor-to-ceiling fluted walnut media wall, backlit shelves and lounge seating facing the skyline.',
    summary:
      'A floor-to-ceiling fluted walnut wall conceals the television, stores the record collection and turns a glass box into a warm room.',
    facts: [
      { label: 'Client', value: 'Private penthouse' },
      { label: 'Scope', value: 'Media wall, floating console, display shelving, coffee tables' },
      { label: 'Timber', value: 'African walnut, oak, brushed brass' },
      { label: 'Completed', value: 'May 2026' },
    ],
    metrics: [
      { value: '4.8 m', label: 'Fluted feature wall' },
      { value: '14', label: 'Linear metres of shelving' },
      { value: '0', label: 'Visible cables' },
      { value: '7', label: 'Weeks on site' },
    ],
    story: [
      {
        label: '01 · The brief',
        title: 'Warmth for a glass box',
        paragraphs: [
          'Floor-to-ceiling glass with a sweeping lagoon view is spectacular by day — and at night, with the lights on, a fishbowl. The owners wanted a wall that could hold the room after dark: deep timber, soft light, a place for records and ceramics, and a television that vanished when it was not in use.',
        ],
      },
      {
        label: '02 · The design',
        title: 'Fluted walnut, floor to ceiling',
        paragraphs: [
          'We drew a 4.8 m wall in three zones: a central field of vertical walnut flutes that wraps a recessed television, a floating console below with push-to-open doors, and illuminated display niches on both sides with backlit oak shelves.',
          'At dusk, a warm LED wash behind the flutes and inside the niches becomes the main light in the room. The screen receives an anti-glare film so daytime viewing stays crisp against the glass.',
        ],
      },
      {
        label: '03 · The build',
        title: 'Built in the workshop, assembled in five days',
        paragraphs: [
          'The wall was built in eight numbered modules, pre-wired and test-lit in Ogudu before it ever went up the service lift. On site, the team worked around the glazing schedule and finished in five days, leaving the room clean enough for the owners to move straight back in.',
        ],
      },
      {
        label: '04 · The result',
        title: 'The room now faces inward',
        paragraphs: [
          'The lounge now has two lives: a bright, view-facing room by day and a glowing, intimate one after sunset. The single run of walnut has become the backdrop for every evening — and the first thing guests touch.',
        ],
      },
    ],
    quote: {
      text: 'It is the only wall in the flat that makes the sunset better. We use the room twice as much as we did before.',
      author: 'Kelechi & Ifeoma N. · Lekki Phase 1',
    },
    gallery: [
      {
        src: 'images/projects/lekki-media.webp',
        alt: 'The completed Lekki penthouse living room at blue hour with the illuminated fluted walnut media wall and skyline view.',
        caption: 'Blue hour in the penthouse: walnut flutes, backlit oak niches and the city beyond.',
      },
      {
        src: 'images/hero.webp',
        alt: 'A sunlit contemporary Lagos living room with solid-wood furniture and arched windows.',
        caption: 'Daytime: the same room stays bright and view-facing.',
      },
      {
        src: 'images/products/bask-console.webp',
        alt: 'Bask fluted walnut sideboard with brass pulls beneath an organic mirror.',
        caption: 'Bask inspired the fluting language carried across the full wall.',
      },
      {
        src: 'images/products/oja-shelving.webp',
        alt: 'Oja open walnut shelving with blackened steel uprights.',
        caption: 'Open display rhythm borrowed from the Oja shelving system.',
      },
    ],
    featuredProducts: ['bask-console', 'oja-shelving', 'ita-coffee-tables'],
    featured: true,
  },
  {
    slug: 'eko-house-lobby',
    title: 'Eko House Lobby',
    subtitle: 'A hotel arrival that feels like a handshake.',
    location: 'Victoria Island, Lagos',
    category: 'Hospitality',
    year: '2025',
    scope: 'Lobby · Reception desk, feature wall, slatted ceiling & lounge',
    duration: '12 weeks',
    image: 'images/projects/eko-lobby.webp',
    imageAlt:
      'A boutique hotel lobby with a monolithic curved fluted iroko reception desk, carved timber feature wall, slatted timber ceiling and warm cove lighting.',
    summary:
      'A 38-key boutique hotel asked for an arrival that felt unmistakably Lagos — without a single cliché. We answered with a curved iroko desk, a carved feature wall and a slatted ceiling that turns evening light into pattern.',
    facts: [
      { label: 'Client', value: 'Boutique hotel · 38 keys' },
      { label: 'Scope', value: 'Reception desk, feature wall, ceiling slats, lobby lounge' },
      { label: 'Timber', value: 'Iroko, sapele mahogany, cognac leather, brass' },
      { label: 'Completed', value: 'November 2025' },
    ],
    metrics: [
      { value: '5.2 m', label: 'Curved reception desk' },
      { value: '38', label: 'Keys served' },
      { value: '12', label: 'Weeks from approval' },
      { value: '100%', label: 'FSC or verified timber' },
    ],
    story: [
      {
        label: '01 · The brief',
        title: 'Lagos, without the postcard',
        paragraphs: [
          'The owners of Eko House wanted guests to feel the city as soon as the doors opened — its warmth, its craft, its confidence — but they were allergic to themed interiors. No masks on the wall, no faux-statuary. Just beautiful timber, sure hands and a sense of arrival.',
        ],
      },
      {
        label: '02 · The desk',
        title: 'One curve, twelve segments',
        paragraphs: [
          'The reception desk is a 5.2 m sweeping curve, built from twelve CNC-cut segments wrapped in hand-fluted iroko and capped with a solid brass edge that has already softened to a deeper gold from thousands of check-ins. At its centre, a carved feature wall draws on adire geometry at architectural scale.',
        ],
      },
      {
        label: '03 · The ceiling',
        title: 'Light you can feel',
        paragraphs: [
          'Forty-two timber slats run across the lobby ceiling, spaced so that the evening cove light lays a rhythmic shadow across the stone floor. The slats also solve an acoustic problem, bringing the echo of a hard-surfaced lobby down to a conversational level.',
        ],
      },
      {
        label: '04 · The lounge',
        title: 'Somewhere to linger',
        paragraphs: [
          'A cluster of Oba lounge chairs in cognac leather and custom sofas in ivory bouclé gives waiting guests a reason to sit a little longer. Every piece was built to contract specification with replaceable covers and a five-year structural guarantee.',
        ],
      },
    ],
    quote: {
      text: 'Guests photograph the desk before they photograph the view. It has become the signature of the hotel.',
      author: 'General Manager · Eko House',
    },
    gallery: [
      {
        src: 'images/projects/eko-lobby.webp',
        alt: 'The completed Eko House lobby with curved fluted iroko reception desk, slatted ceiling and carved timber feature wall.',
        caption: 'The arrival sequence: curved fluted iroko desk against a carved feature wall.',
      },
      {
        src: 'images/products/ona-pivot-door.webp',
        alt: 'Ona carved pivot door in solid iroko with geometric relief and a brass pull.',
        caption: 'The same carved language continues into the private event room.',
      },
      {
        src: 'images/products/oba-lounge-chair.webp',
        alt: 'Oba lounge chair with solid iroko frame and cognac leather cushions.',
        caption: 'Oba lounge chairs in contract-grade cognac leather.',
      },
      {
        src: 'images/joint.webp',
        alt: 'Close-up of hand-cut iroko joinery and a brass bow-tie key.',
        caption: 'Joinery built for a decade of arrivals and departures.',
      },
    ],
    featuredProducts: ['oba-lounge-chair', 'ona-pivot-door', 'bask-console'],
    featured: true,
  },
  {
    slug: 'maitama-quiet-room',
    title: 'The Quiet Room',
    subtitle: 'A master bedroom rebuilt around one fluted arch.',
    location: 'Maitama, Abuja',
    category: 'Residential',
    year: '2025',
    scope: 'Master bedroom · Bed, bedside tables, fitted wardrobe',
    duration: '6 weeks',
    image: 'images/projects/abuja-bedroom.webp',
    imageAlt:
      'A serene Abuja master bedroom with an arched fluted iroko headboard, ivory linen bedding, brass pendants and a bouclé bench.',
    summary:
      'An oversized arched headboard in hand-fluted iroko became the anchor for a calmer, warmer master suite — finished with floating bedside tables and a wall of quiet storage.',
    facts: [
      { label: 'Client', value: 'Private residence' },
      { label: 'Scope', value: 'King bed, bedside tables, dressing bench, fitted wardrobe' },
      { label: 'Timber', value: 'Iroko, smoked oak, ivory linen, brass' },
      { label: 'Completed', value: 'September 2025' },
    ],
    metrics: [
      { value: '1.4 m', label: 'Arched headboard height' },
      { value: '68', label: 'Hand-cut flutes' },
      { value: '6', label: 'Weeks from brief' },
      { value: '4', label: 'Pieces installed' },
    ],
    story: [
      {
        label: '01 · The brief',
        title: 'Less noise, more rest',
        paragraphs: [
          'The clients had recently moved from Lagos to Abuja and wanted their bedroom to feel like an exhale. They asked for warm timber, soft light and storage that disappeared — nothing that demanded attention at the end of a long day.',
        ],
      },
      {
        label: '02 · The arch',
        title: 'A doorway to rest',
        paragraphs: [
          'We proposed one strong gesture: an oversized arched headboard at 1.4 m high, fluted by hand so the grain catches the morning sun in soft bands. At night, two slim brass pendants hang in front, reading like earrings against the timber.',
          'The arch is finished on both sides so it holds its own from every angle in the room.',
        ],
      },
      {
        label: '03 · The edges',
        title: 'Floating tables, hidden wardrobe',
        paragraphs: [
          'Floating bedside tables with soft-close drawers keep the floor clear and make cleaning simple. Along the dressing wall, a run of Iwe fluted wardrobe doors rises to the ceiling, reducing visual clutter to one calm vertical rhythm.',
        ],
      },
      {
        label: '04 · The result',
        title: 'A room that lowers the pulse',
        paragraphs: [
          'The palette stays narrow — iroko, ivory linen, a touch of olive and rust — so the eye has nowhere urgent to go. The clients report that the room is now the quietest part of the house, in the best sense.',
        ],
      },
    ],
    quote: {
      text: 'It feels like a hotel suite that was designed only for us. We sleep better. That is the honest review.',
      author: 'Dr. Zainab & Musa B. · Maitama',
    },
    gallery: [
      {
        src: 'images/projects/abuja-bedroom.webp',
        alt: 'The completed Abuja master bedroom with fluted arched iroko headboard, linen bedding, floating bedside tables and brass pendants.',
        caption: 'Morning light across the hand-fluted iroko arch.',
      },
      {
        src: 'images/products/ala-bed.webp',
        alt: 'Ala arched bed with ivory linen and olive cushions in a plaster room.',
        caption: 'Ala bed, scaled to King with a 1.4 m arched headboard.',
      },
      {
        src: 'images/products/iwe-wardrobe.webp',
        alt: 'Iwe floor-to-ceiling fluted walnut wardrobe with slim brass pulls.',
        caption: 'Iwe wardrobe: floor-to-ceiling storage with a calm face.',
      },
      {
        src: 'images/joint.webp',
        alt: 'Close-up of hand-finished joinery with a brass bow-tie detail.',
        caption: 'Hand-cut joinery throughout, built to be serviced, not replaced.',
      },
    ],
    featuredProducts: ['ala-bed', 'iwe-wardrobe', 'omi-side-table'],
    featured: true,
  },
  {
    slug: 'ikeja-founders-study',
    title: 'The Founder’s Study',
    subtitle: 'A working room that still feels like a retreat.',
    location: 'Ikeja GRA, Lagos',
    category: 'Workplace',
    year: '2024',
    scope: 'Private study · Desk, library wall, lounge chair & filing',
    duration: '5 weeks',
    image: 'images/products/sege-desk.webp',
    imageAlt:
      'A refined home office featuring the Sege walnut writing desk with leather inlay, a tan leather chair and a wall of timber shelving.',
    summary:
      'A founder’s home office built around a generous walnut desk, a floor-to-ceiling library wall and one very good chair for thinking.',
    facts: [
      { label: 'Client', value: 'Private residence · Home office' },
      { label: 'Scope', value: 'Desk, library shelving, lounge chair, filing storage' },
      { label: 'Timber', value: 'African walnut, oak, cognac leather, brass' },
      { label: 'Completed', value: 'November 2024' },
    ],
    metrics: [
      { value: '240 cm', label: 'Library wall width' },
      { value: '2.4 m', label: 'Desk length option' },
      { value: '5', label: 'Weeks from brief' },
      { value: '0', label: 'Cables on show' },
    ],
    story: [
      {
        label: '01 · The brief',
        title: 'A room that means business — and pleasure',
        paragraphs: [
          'The client runs a company from a spare room in Ikeja GRA and wanted it to feel like a proper study: a desk that could hold two screens and a notebook without clutter, shelves for books and awards, and a corner to read that was not the same chair as the one used for video calls.',
        ],
      },
      {
        label: '02 · The desk',
        title: 'A 240 cm walnut working surface',
        paragraphs: [
          'We scaled Sege to 240 cm, adding a leather writing pad in cognac, a concealed cable tray and a slim drawer pedestal on the right. The reverse is finished in the same walnut so the desk can float in the room and still look considered on a video call.',
        ],
      },
      {
        label: '03 · The library',
        title: 'Shelving that holds the story of a career',
        paragraphs: [
          'A 240 cm Oja shelving wall mixes open display with closed walnut drawers at the bottom for documents and chargers. The uprights are blackened steel, keeping the whole wall light against the warm plaster.',
        ],
      },
      {
        label: '04 · The result',
        title: 'Clock-out at the door',
        paragraphs: [
          'The room has a clear rhythm: work at the desk, read in the Oba chair, close the door. The client says the walk from the desk to the chair has become his favourite part of the working day.',
        ],
      },
    ],
    quote: {
      text: 'I used to work from the dining table. Now I actually look forward to walking into my study in the morning.',
      author: 'Segun F. · Ikeja GRA',
    },
    gallery: [
      {
        src: 'images/products/sege-desk.webp',
        alt: 'Sege walnut writing desk with leather inlay, brass pulls and a tan leather chair in a warm study.',
        caption: 'Sege scaled to 240 cm, with a cognac leather writing pad.',
      },
      {
        src: 'images/products/oja-shelving.webp',
        alt: 'Oja open walnut and blackened steel shelving styled with books, ceramics and plants.',
        caption: 'The Oja library wall adds 2.4 m of open display and closed filing.',
      },
      {
        src: 'images/joint.webp',
        alt: 'Close-up of hand-cut timber joinery with a brass bow-tie key.',
        caption: 'Every joint cut by hand in the Ogudu workshop.',
      },
    ],
    featuredProducts: ['sege-desk', 'oja-shelving', 'oba-lounge-chair'],
    featured: false,
  },
];

export const projectBySlug = (slug: string) => projects.find((p) => p.slug === slug);

export const projectCategories: Array<'All' | ProjectCategory> = [
  'All',
  'Residential',
  'Hospitality',
  'Workplace',
];
