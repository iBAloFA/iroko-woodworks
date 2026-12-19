export type JournalCategory = 'Materials' | 'Craft' | 'Guides' | 'Care' | 'Projects';

export type JournalBlock =
  | { type: 'p'; text: string }
  | { type: 'h2'; text: string }
  | { type: 'quote'; text: string; cite?: string }
  | { type: 'list'; items: string[] };

export type JournalArticle = {
  slug: string;
  title: string;
  excerpt: string;
  category: JournalCategory;
  readTime: string;
  date: string;
  author: string;
  authorRole: string;
  image: string;
  imageAlt: string;
  featured?: boolean;
  body: JournalBlock[];
};

export const journal: JournalArticle[] = [
  {
    slug: 'sourcing-hardwoods-with-a-clear-conscience',
    title: 'Why we start with the tree: sourcing hardwoods with a clear conscience',
    excerpt:
      'Before a single drawing is made, we know where the tree stood. A look at how we buy timber in Ondo, Osun and beyond — and why traceability matters more than a certificate on the wall.',
    category: 'Materials',
    readTime: '6 min read',
    date: '2026-11-18',
    author: 'Adeyemi Ogunlana',
    authorRole: 'Founder & Lead Maker',
    image: 'images/wood-library.webp',
    imageAlt: 'Overhead arrangement of timber samples in seven species with brass discs and leaf shadows.',
    featured: true,
    body: [
      {
        type: 'p',
        text: 'People often assume the most sustainable thing a furniture maker can do is use “local wood”. It is a good instinct, but it is not the whole story. A tree can be local and still badly cut, wastefully trucked, or felled without any plan for what grows next. Sustainability in timber is less about the map pin and more about the chain of hands between the stump and the workbench.',
      },
      { type: 'h2', text: 'We buy from people we can visit' },
      {
        type: 'p',
        text: 'Most of our iroko comes from three family-run mills in Ondo and Osun that we have worked with for over a decade. We visit at least twice a year, walk the yards, and ask the same awkward questions every time: Where did this log come from? Who holds the felling permit? What is being replanted? A mill that rolls its eyes at those questions does not get our business twice.',
      },
      {
        type: 'p',
        text: 'For species that do not grow here — European oak, ash, African walnut — we work through a small number of importers who can show chain-of-custody paperwork. Where FSC or PEFC certification is available, we buy it. Where it is not, we still expect proof of legal origin and reforestation commitments.',
      },
      {
        type: 'quote',
        text: 'A certificate is a useful starting point. A relationship you can visit is what keeps it honest.',
      },
      { type: 'h2', text: 'Grading is not a stamp — it is a conversation' },
      {
        type: 'p',
        text: 'Every board that enters the Ogudu workshop is graded by eye and moisture meter before it touches a machine. We look for stability, grain figure and how the board might move as it settles into Lagos humidity. Some timber is stunning but too wild for a wide dining top; it becomes a bench, a drawer front, a carved panel. Nothing usable is thrown away.',
      },
      {
        type: 'list',
        items: [
          'Boards are air-dried at the mill, then kiln-finished in our own store to 8–10% moisture.',
          'Wide slabs are stress-relieved and checked weekly before machining.',
          'Offcuts and shorts become stools, samples, chopping boards and studio jigs.',
          'We never buy a log we cannot trace to a region and a felling year.',
        ],
      },
      { type: 'h2', text: 'Local does not mean careless' },
      {
        type: 'p',
        text: 'Iroko is a remarkable timber — durable, insect-resistant, warm, and beautiful — but it is not unlimited. We buy less than we could, price our work honestly, and tell clients when a different species will serve their piece better. The goal is not to make cheap timber furniture. It is to make furniture that outlasts us, from trees that were treated with respect.',
      },
      {
        type: 'p',
        text: 'When you commission a piece from us, you will receive a timber card naming the species, its origin, its moisture reading, and the finish used. We think that is the least a piece of furniture should be able to tell you: where it came from, and how it was made.',
      },
    ],
  },
  {
    slug: 'the-joint-you-cant-see',
    title: 'The joint you can’t see: a case for slow joinery',
    excerpt:
      'Screws are quick. Glue is quicker. So why do we still spend days cutting mortise-and-tenon joints by hand? Because the best joinery is the joinery you never notice.',
    category: 'Craft',
    readTime: '5 min read',
    date: '2026-10-02',
    author: 'Chinedu Okwuosa',
    authorRole: 'Head of Joinery',
    image: 'images/joint.webp',
    imageAlt: 'Macro photograph of an iroko mortise-and-tenon joint with an inlaid brass bow-tie key.',
    body: [
      {
        type: 'p',
        text: 'In a workshop, time is the most expensive material. A modern flat-pack cabinet can be assembled in minutes. A hand-cut mortise-and-tenon joint can take the better part of an hour — and it is nearly invisible when the piece is finished. So why bother?',
      },
      { type: 'h2', text: 'Because timber moves' },
      {
        type: 'p',
        text: 'Wood is never still. Through Lagos’s wet season and dry harmattan, a board absorbs and releases moisture, swelling and shrinking across its grain. Screws and biscuits fight that movement and eventually lose — the screws loosen, the glue cracks, the joint opens. A well-cut mortise-and-tenon joint moves with the timber, distributes the load across a large surface, and can be re-glued or re-tightened decades later.',
      },
      {
        type: 'quote',
        text: 'A joint is not just a way to hold two pieces together. It is a plan for what happens when the wood changes its mind.',
      },
      { type: 'h2', text: 'What “slow” actually looks like' },
      {
        type: 'p',
        text: 'We cut most structural joints by hand or on a single end-over-end machine we have used for nine years. Each mortise is marked from the piece it will receive — not from a template — so the fit is specific to that board, on that day, at that moisture content. Pins (pegs) are cut from the same species and, when a piece is meant to show off, from brass or another contrasting timber.',
      },
      {
        type: 'list',
        items: [
          'Mortise and tenon for rails, aprons and stretchers.',
          'Bridle joints and through-tenons where strength should be visible.',
          'Mitred keys and bow-tie inlays to stabilise wide slabs and checks.',
          'Hand-cut dovetails for drawers that should glide for forty years.',
          'Draw-bored pegs where a joint may need to be tightened in future.',
        ],
      },
      { type: 'h2', text: 'Joinery is a warranty you can’t see' },
      {
        type: 'p',
        text: 'Our structural guarantee is 36 months, but the joinery is designed for much longer. When you run your hand along the underside of one of our tables, you will feel smooth, continuous timber — no metal brackets, no exposed hardware. That smoothness is not decoration. It is the evidence of a slower, more careful decision made long before the piece reached your home.',
      },
      {
        type: 'p',
        text: 'You might never see the joint. That is the point. Good joinery is like good hospitality: most of it happens quietly, and you only notice it when it is missing.',
      },
    ],
  },
  {
    slug: 'how-to-brief-a-furniture-maker',
    title: 'How to brief a furniture maker (and get the room you actually want)',
    excerpt:
      'A good brief is not a mood board with forty images. It is a short, honest document that tells your maker what the room needs to do. Here is how to write one — with a checklist.',
    category: 'Guides',
    readTime: '7 min read',
    date: '2026-08-21',
    author: 'Folake Adebayo',
    authorRole: 'Studio Director',
    image: 'images/hero.webp',
    imageAlt: 'Sunlit living room with warm timber furniture and plaster walls, representing the finished result of a good design brief.',
    body: [
      {
        type: 'p',
        text: 'The best projects we have ever delivered did not start with a perfect sketch. They started with a client who could clearly describe how they wanted to live in a room. That is the real job of a brief. Everything else — dimensions, wood species, finishes — follows.',
      },
      { type: 'h2', text: 'Start with the room, not the furniture' },
      {
        type: 'p',
        text: 'Before you think about tables or shelves, describe the room: its dimensions, ceiling height, where the windows and doors are, how the light moves through it, and how you want it to feel at breakfast and at 9pm. Then describe the activity: how many people sit down, where do delivery bags land, who reads where, what gets stored and how often.',
      },
      {
        type: 'list',
        items: [
          'Room dimensions, ceiling height, and any awkward features (columns, beams, slopes).',
          'Photos of the room at the time of day you use it most.',
          'Who uses the room and how many people it needs to seat or serve.',
          'One to three images that capture the feeling you want — not forty.',
          'The pieces you already own that must stay or be worked around.',
          'Budget range and the timeline you are working to.',
        ],
      },
      { type: 'h2', text: 'Be specific about what matters most' },
      {
        type: 'p',
        text: 'A useful brief is honest about trade-offs. If seating ten is non-negotiable but the table must also fit through a 90 cm stairwell, say both. If the piece must be dog-proof and child-proof, say so — it changes the finish, the timber and the edges. If you hate visible grain, say that too. We can design around almost anything except a hidden requirement.',
      },
      {
        type: 'quote',
        text: 'The most expensive sentence in furniture is “I’ll know it when I see it”. The cheapest is “Here is what the room has to do.”',
      },
      { type: 'h2', text: 'A simple structure that works' },
      {
        type: 'p',
        text: 'We ask clients to structure their brief in four short paragraphs: The Room, The Life, The Dream, The Practicalities. Four paragraphs is enough to give a maker the full picture, and short enough that you will actually finish it. If you are using our Design Studio or adding pieces to a brief, you are already halfway there — the configurator fills in the technical details and your notes fill in the rest.',
      },
      { type: 'h2', text: 'What happens next' },
      {
        type: 'p',
        text: 'Once we have your brief, a designer will review it within two working days and come back with questions, a direction and a rough price range. We then meet — in the workshop, at your home or on a video call — to look at timber samples and settle the direction before we draw final plans. A deposit is only requested once you have approved a written specification and a fixed quote.',
      },
      {
        type: 'p',
        text: 'Write the brief you would want to receive if you were the maker. Clarity is a gift to everyone — not least to your future self, who will live with the result for decades.',
      },
    ],
  },
  {
    slug: 'living-with-timber-in-lagos',
    title: 'Living with timber in Lagos: a seasonal care guide',
    excerpt:
      'Harmattan dryness, rainy-season humidity and everyday spills — solid wood in Lagos needs less fuss than you think, but it does like a little attention. A practical year-round guide.',
    category: 'Care',
    readTime: '4 min read',
    date: '2026-07-09',
    author: 'Adeyemi Ogunlana',
    authorRole: 'Founder & Lead Maker',
    image: 'images/atelier.webp',
    imageAlt: 'Hands hand-planing a golden board of iroko in the workshop with tools blurred in the background.',
    body: [
      {
        type: 'p',
        text: 'Solid timber is a living material, in the sense that it keeps responding to the air around it. In Lagos, that air swings between the damp of the rainy season and the dry, dusty harmattan. The good news: our finishes are designed for this climate, and a few simple habits will keep your piece beautiful for decades.',
      },
      { type: 'h2', text: 'The first month' },
      {
        type: 'p',
        text: 'Your piece was finished to the same climate it will live in, but it still needs time to settle. For the first four weeks, keep it away from direct air-conditioning draughts, direct sunlight through open windows, and anything hot (pots, kettles, laptops on a bare desk). Use coasters for cold drinks and trivets for hot dishes from day one.',
      },
      { type: 'h2', text: 'Harmattan (December – February)' },
      {
        type: 'p',
        text: 'The driest weeks of the year are when timber loses moisture fastest. Keep windows closed during dusty afternoons, run a humidifier in rooms with large timber pieces if you have one, and avoid placing furniture directly in front of AC units. Wipe with a lightly damp cloth followed immediately by a dry one. If a drawer feels a little loose, that is normal — it will tighten again when the rains return.',
      },
      { type: 'h2', text: 'Rainy season (June – September)' },
      {
        type: 'p',
        text: 'Humidity makes timber swell slightly. Keep furniture away from open windows and leaking walls, and wipe up spills promptly — standing water is the enemy of any finish. Drawers may feel a little snug; let them be. Avoid slamming them shut. When the air dries again, everything settles.',
      },
      {
        type: 'list',
        items: [
          'Dust with a soft, slightly damp cloth, then dry immediately. No bleach, ammonia or abrasive pads.',
          'Every 6–12 months, refresh oils and waxes with a furniture wax or natural oil suited to the finish.',
          'Blot — don’t rub — spills. For oiled finishes, fine sand and re-oil small scratches yourself, or book our at-home care visit.',
          'Lift, never drag, heavy pieces. Use felt pads on hard floors.',
          'Keep leather and bouclé away from direct sun to slow fading.',
        ],
      },
      { type: 'h2', text: 'When in doubt, call us' },
      {
        type: 'p',
        text: 'Every client receives a care card with their piece, and we are always happy to advise by email or in a quick video call. If something goes wrong in the first three years because of our workmanship — a joint that opens, a finish that fails — we will repair it. That is what the 36-month structural guarantee is for.',
      },
    ],
  },
  {
    slug: 'inside-the-courtyard-table',
    title: 'Inside the Courtyard Table: ten seats, one slab',
    excerpt:
      'How a single 3.4-metre iroko slab became the heart of an Ikoyi dining room — from a mill visit in Ondo to a family lunch that finally made the room feel finished.',
    category: 'Projects',
    readTime: '6 min read',
    date: '2026-05-27',
    author: 'Folake Adebayo',
    authorRole: 'Studio Director',
    image: 'images/projects/ikoyi-dining.webp',
    imageAlt: 'The completed Courtyard Table dining room with a long live-edge iroko table, ten seats, arched windows and a linear brass pendant.',
    body: [
      {
        type: 'p',
        text: 'Some commissions are a set of items. Some are the centre of gravity for a whole room. The Courtyard Table, completed in August 2026 for a family in Ikoyi, was the second kind.',
      },
      { type: 'h2', text: 'The starting point was a ritual' },
      {
        type: 'p',
        text: 'The clients came to us after finishing a renovation, with the dining room deliberately left empty. Their brief was short: a table where three generations could eat together on Sundays, with children on one side and grandparents on the other, and enough room in the middle for the big serving dishes that define a proper Nigerian meal.',
      },
      { type: 'h2', text: 'Finding the slab' },
      {
        type: 'p',
        text: 'We found the slab on our third mill visit in Ondo: a single length of iroko with a gentle cathedral figure, a warm amber hue and one natural check along one edge. At 3.4 m long, it would seat four on each side with room for a bench at one end and a carver chair at the other. We stabilised the check with three brass bow-tie keys — functional, and a quiet detail the family now points out to guests.',
      },
      {
        type: 'quote',
        text: 'We didn’t want a boardroom table. We wanted a table that looked like it had grown in the room.',
      },
      { type: 'h2', text: 'Building the room around it' },
      {
        type: 'p',
        text: 'A table this size needs company that holds its own without competing. We designed eight dining chairs in tan leather with sculptural frames, added an Ilu bench at one end and a carver chair at the other, and built a 300 cm Bask sideboard in African walnut to run along the back wall. The fluting on the sideboard echoes the three arched windows, and the walnut calms the space around the warm iroko.',
      },
      { type: 'h2', text: 'Install day' },
      {
        type: 'p',
        text: 'The table was finished in the Ogudu workshop with hand-rubbed natural oil and wax, then delivered by two teams in protective blankets. Install took a single afternoon. The family ate their first meal at it that evening — jollof, grilled fish, and a lot of noise.',
      },
      {
        type: 'p',
        text: 'Six months on, the top has picked up its first faint patina around the bench. The clients say the room is now the default place everyone drifts back to. That is the whole point of a table like this: it is not finished when we leave. It is finished when the family has lived with it.',
      },
    ],
  },
];

export const journalBySlug = (slug: string) => journal.find((a) => a.slug === slug);

export const journalCategories: Array<'All' | JournalCategory> = [
  'All',
  'Materials',
  'Craft',
  'Guides',
  'Care',
  'Projects',
];
