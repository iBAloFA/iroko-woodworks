export type Wood = {
  id: string;
  name: string;
  botanical: string;
  origin: string;
  janka: string;
  tone: [light: string, mid: string, dark: string];
  character: string;
  description: string;
  bestFor: string;
  finish: string;
  priceMultiplier: number;
  configurator: boolean;
  image?: string;
};

export const woods: Wood[] = [
  {
    id: 'iroko',
    name: 'Iroko',
    botanical: 'Milicia excelsa',
    origin: 'South-west Nigeria',
    janka: '5.6 kN',
    tone: ['#cf9650', '#8d5628', '#4b2a14'],
    character: 'Golden honey to deep amber, with a wild interlocking grain.',
    description:
      'Our house timber. Iroko weathers beautifully, resists moisture and insects, and carries a warmth that makes every room feel lived in. We buy it mostly from family-run mills in Ondo and Osun, then air-dry and kiln-finish each board in our own store.',
    bestFor: 'Dining tables, lounge frames, doors and pieces that work hard.',
    finish: 'Hand-rubbed natural oil and wax',
    priceMultiplier: 1,
    configurator: true,
  },
  {
    id: 'walnut',
    name: 'African Walnut',
    botanical: 'Lovoa trichilioides',
    origin: 'Cross River & Ghana',
    janka: '4.1 kN',
    tone: ['#8a6448', '#513524', '#24160f'],
    character: 'Chocolate depths, fine dark lines and a smooth, buttery surface.',
    description:
      'A quieter, darker timber with extraordinary figure. African walnut takes a satin finish like few other species and gives fluted doors and drawer fronts a soft, shifting shadow through the day.',
    bestFor: 'Consoles, wardrobes, desks and sculptural headboards.',
    finish: 'Natural oil or hard-wax satin',
    priceMultiplier: 1.22,
    configurator: true,
  },
  {
    id: 'mahogany',
    name: 'Sapele Mahogany',
    botanical: 'Entandrophragma cylindricum',
    origin: 'Edo & Delta States',
    janka: '6.0 kN',
    tone: ['#b56748', '#74371f', '#39180f'],
    character: 'Ribbon-striped reddish brown that glows under warm light.',
    description:
      'The classic West African cabinet timber, with a fine, stable grain and a natural lustre. Sapele machines cleanly for crisp joinery and looks especially good with brass.',
    bestFor: 'Cabinetry, shelving, bed frames and statement doors.',
    finish: 'Oiled or satin lacquer',
    priceMultiplier: 1.12,
    configurator: true,
  },
  {
    id: 'teak',
    name: 'Teak',
    botanical: 'Tectona grandis',
    origin: 'Oyo State plantations',
    janka: '5.4 kN',
    tone: ['#caa164', '#916b38', '#523b1d'],
    character: 'Warm gold with a tight, even grain and natural oils.',
    description:
      'Dense, dimensionally stable and naturally water-resistant. Plantation teak is our first choice for kitchen islands, bathroom vanities and anything that meets steam or spillages.',
    bestFor: 'Kitchen joinery, vanities and outdoor-adjacent pieces.',
    finish: 'Marine-grade oil',
    priceMultiplier: 1.16,
    configurator: true,
  },
  {
    id: 'oak',
    name: 'European Oak',
    botanical: 'Quercus robur',
    origin: 'PEFC-certified forests, France',
    janka: '6.9 kN',
    tone: ['#e0c394', '#b28a5a', '#6e5031'],
    character: 'Pale honey with bold rays and a calm, architectural grain.',
    description:
      'A bright, hard-wearing timber that brings light into a room. We use quarter-sawn oak for wide panels so the grain stays straight and the movement stays predictable in Lagos humidity.',
    bestFor: 'Light kitchens, beds, desks and contemporary dining tables.',
    finish: 'Natural oil or whitewash',
    priceMultiplier: 0.96,
    configurator: true,
  },
  {
    id: 'ash',
    name: 'Olive Ash',
    botanical: 'Fraxinus excelsior',
    origin: 'PEFC-certified forests, Croatia',
    janka: '5.9 kN',
    tone: ['#ead6b7', '#c8ab80', '#8b7150'],
    character: 'Creamy blonde with long, sweeping cathedral grain.',
    description:
      'Pale, springy and beautifully figured. Ash is our go-to for light, airy pieces and for clients who want the grain to do the talking. It also takes whitewash and limed finishes wonderfully.',
    bestFor: 'Beds, benches, kid-friendly tables and pale interiors.',
    finish: 'Soap or natural oil',
    priceMultiplier: 0.9,
    configurator: true,
  },
  {
    id: 'ebonised',
    name: 'Ebonised Oak',
    botanical: 'Quercus robur · fumed & stained',
    origin: 'France, finished in Lagos',
    janka: '6.9 kN',
    tone: ['#4a3f37', '#2a221d', '#100d0b'],
    character: 'Inky black-brown where the grain still reads in raking light.',
    description:
      'Not a paint — a reactive stain that sinks into the oak and lets every pore and ray stay visible. It gives traditional forms a sharp, contemporary edge.',
    bestFor: 'Dining tables, frames, statement joinery and brass pairings.',
    finish: 'Hard-wax oil, matte',
    priceMultiplier: 1.14,
    configurator: false,
  },
];

export const woodById = (id: string) => woods.find((w) => w.id === id) ?? woods[0];
