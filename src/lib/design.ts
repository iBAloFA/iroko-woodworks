import { woods as defaultWoods, type Wood } from '../data/woods';
import { clamp, formatLongDate, formatNaira, mixHex, roundTo } from './utils';

export type DesignPieceId =
  | 'dining-table'
  | 'coffee-table'
  | 'console'
  | 'shelving'
  | 'desk'
  | 'bench'
  | 'bed';
export type DesignFinishId = 'natural' | 'smoked' | 'whitewash' | 'charcoal';

export type DesignOption = { id: string; label: string; note: string; multiplier: number };

export type DesignAddon = {
  id: string;
  label: string;
  note: string;
  price: number;
  pieces: DesignPieceId[];
};

export type DesignPreset = {
  id: string;
  label: string;
  note: string;
  width: number;
  depth: number;
  height: number;
};

export type DesignPiece = {
  id: DesignPieceId;
  name: string;
  shortName: string;
  blurb: string;
  basePrice: number;
  refWidth: number;
  refDepth: number;
  refHeight: number;
  widthRange: [number, number];
  depthRange: [number, number];
  heightRange: [number, number];
  widthLabel: string;
  depthLabel: string;
  heightLabel: string;
  widthStep: number;
  depthStep: number;
  heightStep: number;
  depthWeight: number;
  heightWeight: number;
  leadTime: [number, number];
  styles: DesignOption[];
  edges: DesignOption[];
  detailLabel: string;
  details: DesignOption[];
  presets: DesignPreset[];
};

const tableEdges: DesignOption[] = [
  { id: 'live', label: 'Natural live edge', note: 'The tree’s own contour, softened by hand', multiplier: 1.06 },
  { id: 'eased', label: 'Hand-eased', note: 'A soft, rounded rectangular top', multiplier: 1.0 },
  { id: 'chamfer', label: 'Chamfered', note: 'A crisp 45° undercut edge', multiplier: 1.02 },
];

export const designPieces: DesignPiece[] = [
  {
    id: 'dining-table',
    name: 'Dining Table',
    shortName: 'Dining table',
    blurb: 'A long, generous table for everyday meals and long Sundays.',
    basePrice: 1_650_000,
    refWidth: 200,
    refDepth: 90,
    refHeight: 76,
    widthRange: [160, 360],
    depthRange: [85, 115],
    heightRange: [72, 78],
    widthLabel: 'Width',
    depthLabel: 'Depth',
    heightLabel: 'Seat height',
    widthStep: 5,
    depthStep: 5,
    heightStep: 1,
    depthWeight: 0.18,
    heightWeight: 0.08,
    leadTime: [5, 7],
    styles: [
      { id: 'trestle', label: 'Trestle', note: 'Sculptural A-frame trestles, warm and architectural', multiplier: 1.04 },
      { id: 'tapered', label: 'Tapered legs', note: 'Seven tapered legs, hand-shaped and splayed', multiplier: 1.0 },
      { id: 'pedestal', label: 'Double pedestal', note: 'Two carved pedestals, maximum legroom', multiplier: 1.08 },
    ],
    edges: tableEdges,
    detailLabel: 'Tabletop',
    details: [
      { id: 'solid', label: 'Solid top', note: 'One thick top, calm and uninterrupted', multiplier: 1.0 },
      { id: 'butterfly', label: 'Butterfly leaf', note: 'A hand-cut leaf that extends the table for a crowd', multiplier: 1.08 },
      { id: 'slab', label: 'Single slab', note: 'A book-matched slab with bold natural character', multiplier: 1.1 },
    ],
    presets: [
      { id: 'four-seat', label: '4 seats', note: 'Intimate family table', width: 160, depth: 85, height: 76 },
      { id: 'six-seat', label: '6 seats', note: 'Everyday dining', width: 200, depth: 90, height: 76 },
      { id: 'eight-seat', label: '8 seats', note: 'Sunday lunches', width: 240, depth: 95, height: 76 },
      { id: 'ten-seat', label: '10 seats', note: 'Long-table entertaining', width: 300, depth: 100, height: 76 },
    ],
  },
  {
    id: 'coffee-table',
    name: 'Coffee Table',
    shortName: 'Coffee table',
    blurb: 'A low, calm centre for the living room — scaled to your seating.',
    basePrice: 420_000,
    refWidth: 110,
    refDepth: 60,
    refHeight: 40,
    widthRange: [80, 180],
    depthRange: [50, 90],
    heightRange: [35, 45],
    widthLabel: 'Width',
    depthLabel: 'Depth',
    heightLabel: 'Height',
    widthStep: 5,
    depthStep: 5,
    heightStep: 1,
    depthWeight: 0.18,
    heightWeight: 0.08,
    leadTime: [2, 4],
    styles: [
      { id: 'sled', label: 'Sled base', note: 'Low sled runners that disappear underneath', multiplier: 1.0 },
      { id: 'plinth', label: 'Plinth base', note: 'A recessed plinth for a monolithic look', multiplier: 1.03 },
      { id: 'tapered', label: 'Tapered legs', note: 'Four slim, splayed legs', multiplier: 1.02 },
    ],
    edges: tableEdges,
    detailLabel: 'Lower storage',
    details: [
      { id: 'none', label: 'Open base', note: 'Clean lines with nothing to hide', multiplier: 1.0 },
      { id: 'shelf', label: 'Lower shelf', note: 'A slatted shelf for books and trays', multiplier: 1.06 },
      { id: 'drawer', label: 'Storage drawer', note: 'A single drawer tucked under the top', multiplier: 1.1 },
    ],
    presets: [
      { id: 'compact', label: 'Compact', note: 'For snug sitting rooms', width: 90, depth: 55, height: 40 },
      { id: 'standard', label: 'Standard', note: 'Our house proportions', width: 110, depth: 60, height: 40 },
      { id: 'family', label: 'Family', note: 'Room for games and trays', width: 140, depth: 70, height: 40 },
      { id: 'grand', label: 'Grand', note: 'A generous salon centrepiece', width: 170, depth: 85, height: 40 },
    ],
  },
  {
    id: 'console',
    name: 'Console / Sideboard',
    shortName: 'Console',
    blurb: 'A slim, storied surface for an entryway, hallway or dining wall.',
    basePrice: 980_000,
    refWidth: 180,
    refDepth: 42,
    refHeight: 82,
    widthRange: [120, 300],
    depthRange: [35, 55],
    heightRange: [72, 92],
    widthLabel: 'Width',
    depthLabel: 'Depth',
    heightLabel: 'Height',
    widthStep: 10,
    depthStep: 1,
    heightStep: 1,
    depthWeight: 0.18,
    heightWeight: 0.1,
    leadTime: [4, 6],
    styles: [
      { id: 'tapered', label: 'Tapered legs', note: 'Slim tapered legs with a shadow gap', multiplier: 1.0 },
      { id: 'plinth', label: 'Plinth base', note: 'A recessed plinth for a grounded look', multiplier: 1.03 },
      { id: 'sled', label: 'Sled base', note: 'Blackened steel sled frame', multiplier: 1.06 },
    ],
    edges: [
      { id: 'live', label: 'Natural live edge', note: 'A live-edge top over a straight carcass', multiplier: 1.06 },
      { id: 'eased', label: 'Hand-eased', note: 'Soft, rounded edges throughout', multiplier: 1.0 },
      { id: 'chamfer', label: 'Chamfered', note: 'Crisp chamfered door pulls', multiplier: 1.02 },
    ],
    detailLabel: 'Front style',
    details: [
      { id: 'flat', label: 'Flat doors', note: 'Quiet, flush doors with brass pulls', multiplier: 1.0 },
      { id: 'fluted', label: 'Fluted fronts', note: 'Hand-routed reeds that shift in the light', multiplier: 1.08 },
      { id: 'slatted', label: 'Slatted doors', note: 'Open slats for a lighter, airier cabinet', multiplier: 1.06 },
    ],
    presets: [
      { id: 'slim', label: 'Entryway', note: 'Slim hall console', width: 140, depth: 38, height: 82 },
      { id: 'standard', label: 'Sideboard', note: 'Our house proportions', width: 180, depth: 42, height: 82 },
      { id: 'dining', label: 'Dining wall', note: 'Longer serving surface', width: 220, depth: 45, height: 82 },
      { id: 'grand', label: 'Grand', note: 'Statement hallway piece', width: 260, depth: 50, height: 85 },
    ],
  },
  {
    id: 'shelving',
    name: 'Shelving Wall',
    shortName: 'Shelving',
    blurb: 'Open shelves and closed drawers, scaled wall to wall.',
    basePrice: 1_180_000,
    refWidth: 200,
    refDepth: 38,
    refHeight: 230,
    widthRange: [100, 320],
    depthRange: [30, 45],
    heightRange: [180, 300],
    widthLabel: 'Width',
    depthLabel: 'Depth',
    heightLabel: 'Height',
    widthStep: 10,
    depthStep: 1,
    heightStep: 10,
    depthWeight: 0.05,
    heightWeight: 0.4,
    leadTime: [5, 7],
    styles: [
      { id: 'steel', label: 'Blackened steel frame', note: 'Slim steel uprights, warm timber shelves', multiplier: 1.0 },
      { id: 'timber', label: 'Solid timber frame', note: 'All-timber uprights and shelves', multiplier: 1.05 },
    ],
    edges: [
      { id: 'eased', label: 'Hand-eased shelves', note: 'Soft, rounded shelf edges', multiplier: 1.0 },
      { id: 'square', label: 'Crisp square', note: 'Sharp, architectural shelf profile', multiplier: 1.0 },
    ],
    detailLabel: 'Lower storage',
    details: [
      { id: 'drawers', label: 'Closed drawers', note: 'A row of flush drawers along the base', multiplier: 1.0 },
      { id: 'cabinets', label: 'Shaker cabinets', note: 'Framed doors that hide the everyday clutter', multiplier: 1.05 },
      { id: 'open', label: 'Open lower shelves', note: 'Open shelving all the way to the floor', multiplier: 0.96 },
    ],
    presets: [
      { id: 'study', label: 'Study', note: 'A narrow wall of books', width: 120, depth: 38, height: 200 },
      { id: 'standard', label: 'Standard', note: 'Our house proportions', width: 200, depth: 38, height: 230 },
      { id: 'wall', label: 'Living wall', note: 'Generous display shelving', width: 260, depth: 40, height: 260 },
      { id: 'full-wall', label: 'Full wall', note: 'Floor-to-ceiling installation', width: 320, depth: 42, height: 300 },
    ],
  },
  {
    id: 'desk',
    name: 'Writing Desk',
    shortName: 'Desk',
    blurb: 'A calm, generous desk for focused work and long thinking.',
    basePrice: 760_000,
    refWidth: 150,
    refDepth: 70,
    refHeight: 75,
    widthRange: [110, 220],
    depthRange: [55, 85],
    heightRange: [72, 80],
    widthLabel: 'Width',
    depthLabel: 'Depth',
    heightLabel: 'Desk height',
    widthStep: 5,
    depthStep: 5,
    heightStep: 1,
    depthWeight: 0.18,
    heightWeight: 0.08,
    leadTime: [3, 5],
    styles: [
      { id: 'tapered', label: 'Tapered legs', note: 'Four slim, hand-shaped legs', multiplier: 1.0 },
      { id: 'trestle', label: 'Trestle frame', note: 'Angled A-frame trestles with a stretcher', multiplier: 1.04 },
      { id: 'frame', label: 'Blackened steel frame', note: 'A slim steel loop frame, quiet and strong', multiplier: 1.05 },
    ],
    edges: tableEdges,
    detailLabel: 'Drawer layout',
    details: [
      { id: 'none', label: 'Open apron', note: 'A clean apron with room for knees', multiplier: 1.0 },
      { id: 'drawer', label: 'Single drawer', note: 'One shallow drawer for paper and pens', multiplier: 1.06 },
      { id: 'pedestal', label: 'Two-drawer pedestal', note: 'A slim drawer pedestal on the right', multiplier: 1.14 },
    ],
    presets: [
      { id: 'writing', label: 'Writing', note: 'For a small study corner', width: 120, depth: 60, height: 75 },
      { id: 'standard', label: 'Standard', note: 'Our house proportions', width: 150, depth: 70, height: 75 },
      { id: 'studio', label: 'Studio', note: 'Room for sketches and screens', width: 180, depth: 80, height: 75 },
      { id: 'executive', label: 'Executive', note: 'A broad partner’s desk', width: 210, depth: 85, height: 75 },
    ],
  },
  {
    id: 'bench',
    name: 'Dining Bench',
    shortName: 'Bench',
    blurb: 'A low, generous bench for dining, hallways and the end of a bed.',
    basePrice: 340_000,
    refWidth: 140,
    refDepth: 38,
    refHeight: 45,
    widthRange: [100, 220],
    depthRange: [32, 50],
    heightRange: [40, 48],
    widthLabel: 'Width',
    depthLabel: 'Depth',
    heightLabel: 'Seat height',
    widthStep: 5,
    depthStep: 1,
    heightStep: 1,
    depthWeight: 0.15,
    heightWeight: 0.08,
    leadTime: [2, 4],
    styles: [
      { id: 'sled', label: 'Sled base', note: 'Low sled runners that disappear underneath', multiplier: 1.0 },
      { id: 'tapered', label: 'Tapered legs', note: 'Four slim, splayed legs', multiplier: 1.02 },
      { id: 'trestle', label: 'Trestle', note: 'Sculptural A-frame trestles', multiplier: 1.05 },
    ],
    edges: tableEdges,
    detailLabel: 'Seat',
    details: [
      { id: 'solid', label: 'Solid timber seat', note: 'A single sculpted slab, warm and honest', multiplier: 1.0 },
      { id: 'leather-pad', label: 'Leather pad', note: 'A stitched tan leather pad for long dinners', multiplier: 1.12 },
    ],
    presets: [
      { id: 'pair', label: 'Pair', note: 'A two-seat hall bench', width: 100, depth: 36, height: 45 },
      { id: 'standard', label: 'Standard', note: 'Our house proportions', width: 140, depth: 38, height: 45 },
      { id: 'dining', label: 'Dining', note: 'Pairs with a six- to eight-seat table', width: 170, depth: 40, height: 45 },
      { id: 'gallery', label: 'Gallery', note: 'Long bench for a wall or bed end', width: 210, depth: 42, height: 45 },
    ],
  },
  {
    id: 'bed',
    name: 'Bed Frame',
    shortName: 'Bed',
    blurb: 'A grounded timber bed with a hand-shaped headboard and hidden storage.',
    basePrice: 1_280_000,
    refWidth: 160,
    refDepth: 200,
    refHeight: 34,
    widthRange: [90, 200],
    depthRange: [190, 220],
    heightRange: [28, 45],
    widthLabel: 'Mattress width',
    depthLabel: 'Mattress length',
    heightLabel: 'Deck height',
    widthStep: 5,
    depthStep: 5,
    heightStep: 1,
    depthWeight: 0.12,
    heightWeight: 0.12,
    leadTime: [5, 7],
    styles: [
      { id: 'platform', label: 'Low platform', note: 'A quiet platform with a low floating headboard', multiplier: 1.0 },
      { id: 'panel', label: 'Panel headboard', note: 'A tall, gently grooved panel behind the pillows', multiplier: 1.06 },
      { id: 'wing', label: 'Wing headboard', note: 'Wrapped side wings for a cocooning feel', multiplier: 1.12 },
    ],
    edges: [
      { id: 'eased', label: 'Hand-eased', note: 'Soft, rounded corners throughout', multiplier: 1.0 },
      { id: 'chamfer', label: 'Chamfered', note: 'Crisp chamfered headboard corners', multiplier: 1.02 },
      { id: 'live', label: 'Live-edge headboard', note: 'The tree’s own contour across the headboard', multiplier: 1.06 },
    ],
    detailLabel: 'Under-bed storage',
    details: [
      { id: 'slats', label: 'Slatted base', note: 'Ventilated beech slats, no box needed', multiplier: 1.0 },
      { id: 'drawers', label: 'Under-bed drawers', note: 'Two deep drawers on soft-close runners', multiplier: 1.1 },
      { id: 'ottoman', label: 'Lift-up storage', note: 'A gas-lift platform over a full storage bay', multiplier: 1.12 },
    ],
    presets: [
      { id: 'single', label: 'Single', note: 'Guest room or study', width: 90, depth: 190, height: 32 },
      { id: 'double', label: 'Double', note: 'Everyday guest bed', width: 140, depth: 200, height: 32 },
      { id: 'queen', label: 'Queen', note: 'Our house proportions', width: 160, depth: 200, height: 34 },
      { id: 'king', label: 'King', note: 'Room to spread out', width: 180, depth: 210, height: 36 },
    ],
  },
];

export const designFinishes: { id: DesignFinishId; label: string; note: string; multiplier: number }[] = [
  { id: 'natural', label: 'Natural oil', note: 'Clear oil that deepens the wood’s own colour', multiplier: 1.0 },
  { id: 'smoked', label: 'Smoked', note: 'Fumed to a deeper, cooler brown', multiplier: 1.08 },
  { id: 'whitewash', label: 'Whitewash', note: 'Limed and washed for a pale, chalky finish', multiplier: 1.04 },
  { id: 'charcoal', label: 'Charcoal', note: 'Reactive stain with the grain still reading', multiplier: 1.12 },
];

export const designAddons: DesignAddon[] = [
  {
    id: 'brass-inlay',
    label: 'Brass bow-tie inlays',
    note: 'Hand-cut brass keys stabilising natural checks',
    price: 85_000,
    pieces: ['dining-table', 'coffee-table', 'console', 'desk', 'bench', 'bed'],
  },
  {
    id: 'soft-close',
    label: 'Soft-close hardware',
    note: 'Blum soft-close runners and hinges on every drawer and door',
    price: 48_000,
    pieces: ['coffee-table', 'console', 'shelving', 'desk', 'bed'],
  },
  {
    id: 'cable-management',
    label: 'Cable management',
    note: 'Concealed tray and grommets for lamps and chargers',
    price: 38_000,
    pieces: ['dining-table', 'console', 'shelving', 'desk'],
  },
  {
    id: 'shelf-lighting',
    label: 'Warm shelf lighting',
    note: 'Dimmable LED strip tucked under shelves and top rails',
    price: 95_000,
    pieces: ['console', 'shelving'],
  },
  {
    id: 'brass-feet',
    label: 'Brass foot caps',
    note: 'Turned brass caps on every leg and foot',
    price: 42_000,
    pieces: ['dining-table', 'coffee-table', 'console', 'desk', 'bench', 'bed'],
  },
  {
    id: 'felt-lining',
    label: 'Felt-lined storage',
    note: 'Charcoal wool felt lining in every drawer',
    price: 30_000,
    pieces: ['coffee-table', 'console', 'shelving', 'desk', 'bed'],
  },
];

export const designAddonPrices: Record<string, number> = Object.fromEntries(
  designAddons.map((addon) => [addon.id, addon.price]),
);

export const designAddonsFor = (pieceId: DesignPieceId) =>
  designAddons.filter((addon) => addon.pieces.includes(pieceId));

export const MAX_INSCRIPTION_LENGTH = 16;
export const MAX_NOTES_LENGTH = 360;

export type DesignConfig = {
  piece: DesignPieceId;
  width: number;
  depth: number;
  height: number;
  wood: string;
  finish: DesignFinishId;
  style: string;
  edge: string;
  detail: string;
  addons: string[];
  inscription: string;
  notes: string;
  qty: number;
};

export const pieceById = (id: DesignPieceId) => designPieces.find((p) => p.id === id) ?? designPieces[0];

const resolveWoods = (woodList?: Wood[]) => (woodList && woodList.length ? woodList : defaultWoods);

export const woodByIdFrom = (woodList: Wood[] | undefined, id: string): Wood => {
  const list = resolveWoods(woodList);
  return list.find((w) => w.id === id) ?? list[0];
};

export const configurableWoodsFrom = (woodList?: Wood[]) => resolveWoods(woodList).filter((w) => w.configurator);

export const configurableWoods = configurableWoodsFrom();

export const defaultDesign = (piece: DesignPieceId = 'dining-table', woodList?: Wood[]): DesignConfig => {
  const def = pieceById(piece);
  return {
    piece: def.id,
    width: def.refWidth,
    depth: def.refDepth,
    height: def.refHeight,
    wood: configurableWoodsFrom(woodList)[0]?.id ?? resolveWoods(woodList)[0]?.id ?? 'iroko',
    finish: 'natural',
    style: def.styles[0].id,
    edge: def.edges[0].id,
    detail: def.details[0].id,
    addons: [],
    inscription: '',
    notes: '',
    qty: 1,
  };
};

const positiveOr = (value: unknown, fallback: number) => {
  const num = Number(value);
  return Number.isFinite(num) && num > 0 ? num : fallback;
};

const cleanInscription = (value: unknown) =>
  typeof value === 'string'
    ? value.replace(/\s+/g, ' ').trim().slice(0, MAX_INSCRIPTION_LENGTH)
    : '';

const cleanNotes = (value: unknown) =>
  typeof value === 'string' ? value.trim().slice(0, MAX_NOTES_LENGTH) : '';

export const normalizeDesign = (
  input: Partial<DesignConfig> | null | undefined,
  woodList?: Wood[],
): DesignConfig => {
  const pieceId = designPieces.some((p) => p.id === input?.piece)
    ? (input!.piece as DesignPieceId)
    : 'dining-table';
  const def = pieceById(pieceId);
  const base = defaultDesign(pieceId, woodList);
  const selectable = configurableWoodsFrom(woodList);
  const woodChoices = selectable.length ? selectable : resolveWoods(woodList);
  const wood = woodChoices.some((w) => w.id === input?.wood) ? input!.wood! : base.wood;
  const finish = designFinishes.some((f) => f.id === input?.finish)
    ? (input!.finish as DesignFinishId)
    : base.finish;
  const style = def.styles.some((s) => s.id === input?.style) ? input!.style! : base.style;
  const edge = def.edges.some((e) => e.id === input?.edge) ? input!.edge! : base.edge;
  const detail = def.details.some((d) => d.id === input?.detail) ? input!.detail! : base.detail;

  const rawDepth = Number(input?.depth);
  const hasHeight = input?.height !== undefined && Number(input.height) > 0;
  let depthInput = positiveOr(input?.depth, def.refDepth);
  let heightInput = hasHeight ? Number(input.height) : def.refHeight;
  // Legacy shelving URLs/configs stored the wall height in the depth field.
  if (pieceId === 'shelving' && !hasHeight && Number.isFinite(rawDepth) && rawDepth > def.depthRange[1] * 2) {
    heightInput = rawDepth;
    depthInput = def.refDepth;
  }

  const width = clamp(roundTo(positiveOr(input?.width, def.refWidth), def.widthStep), def.widthRange[0], def.widthRange[1]);
  const depth = clamp(roundTo(depthInput, def.depthStep), def.depthRange[0], def.depthRange[1]);
  const height = clamp(roundTo(heightInput, def.heightStep), def.heightRange[0], def.heightRange[1]);

  const allowedAddons = new Set(designAddonsFor(pieceId).map((a) => a.id));
  const addons = Array.isArray(input?.addons)
    ? input!.addons.filter((a) => typeof a === 'string' && allowedAddons.has(a))
    : [];
  const qty = clamp(Math.round(Number(input?.qty) || 1), 1, 20);

  return {
    piece: pieceId,
    width,
    depth,
    height,
    wood,
    finish,
    style,
    edge,
    detail,
    addons: Array.from(new Set(addons)),
    inscription: cleanInscription(input?.inscription),
    notes: cleanNotes(input?.notes),
    qty,
  };
};

export type DesignPrice = {
  unit: number;
  total: number;
  low: number;
  high: number;
  sizeFactor: number;
  addonsTotal: number;
  weeksMin: number;
  weeksMax: number;
};

export const priceDesign = (configInput: DesignConfig, woodList?: Wood[]): DesignPrice => {
  const config = normalizeDesign(configInput, woodList);
  const piece = pieceById(config.piece);
  const wood = woodByIdFrom(woodList, config.wood);
  const finish = designFinishes.find((f) => f.id === config.finish) ?? designFinishes[0];
  const style = piece.styles.find((s) => s.id === config.style) ?? piece.styles[0];
  const edge = piece.edges.find((e) => e.id === config.edge) ?? piece.edges[0];
  const detail = piece.details.find((d) => d.id === config.detail) ?? piece.details[0];

  const widthFactor = clamp(0.55 + 0.45 * (config.width / piece.refWidth), 0.62, 1.75);
  const depthFactor = clamp(1 - piece.depthWeight + piece.depthWeight * (config.depth / piece.refDepth), 0.8, 1.4);
  const heightFactor = clamp(1 - piece.heightWeight + piece.heightWeight * (config.height / piece.refHeight), 0.75, 1.5);
  const sizeFactor = widthFactor * depthFactor * heightFactor;

  const addonsTotal = config.addons.reduce((sum, id) => sum + (designAddonPrices[id] ?? 0), 0);
  const core =
    piece.basePrice *
    sizeFactor *
    wood.priceMultiplier *
    finish.multiplier *
    style.multiplier *
    edge.multiplier *
    detail.multiplier;
  const unit = roundTo(core + addonsTotal, 5_000);
  const total = unit * config.qty;

  const large = config.width / piece.refWidth > 1.3 || config.height / piece.refHeight > 1.3;
  const weeksMin = piece.leadTime[0] + (large ? 1 : 0);
  const weeksMax = piece.leadTime[1] + (large ? 1 : 0);

  return {
    unit,
    total,
    low: roundTo(unit * 0.94, 5_000),
    high: roundTo(unit * 1.06, 5_000),
    sizeFactor,
    addonsTotal,
    weeksMin,
    weeksMax,
  };
};

export const designTitle = (configInput: DesignConfig, woodList?: Wood[]) => {
  const config = normalizeDesign(configInput, woodList);
  const piece = pieceById(config.piece);
  const wood = woodByIdFrom(woodList, config.wood);
  const finish = designFinishes.find((f) => f.id === config.finish) ?? designFinishes[0];
  const size = `${config.width}w × ${config.depth}d × ${config.height}h`;
  return `Custom ${piece.shortName} · ${size} cm · ${finish.label} ${wood.name}`;
};

export const designSummaryLines = (configInput: DesignConfig, woodList?: Wood[]) => {
  const config = normalizeDesign(configInput, woodList);
  const piece = pieceById(config.piece);
  const wood = woodByIdFrom(woodList, config.wood);
  const finish = designFinishes.find((f) => f.id === config.finish) ?? designFinishes[0];
  const style = piece.styles.find((s) => s.id === config.style) ?? piece.styles[0];
  const edge = piece.edges.find((e) => e.id === config.edge) ?? piece.edges[0];
  const detail = piece.details.find((d) => d.id === config.detail) ?? piece.details[0];
  const lines: { label: string; value: string }[] = [
    { label: 'Piece', value: piece.name },
    {
      label: 'Dimensions',
      value: `${config.width} cm W × ${config.depth} cm D × ${config.height} cm H`,
    },
    { label: 'Timber', value: wood.name },
    { label: 'Finish', value: finish.label },
    { label: piece.detailLabel, value: detail.label },
    { label: 'Frame / base', value: style.label },
    { label: config.piece === 'shelving' ? 'Shelf edge' : 'Edge profile', value: edge.label },
    {
      label: 'Add-ons',
      value:
        config.addons.length > 0
          ? config.addons
              .map((id) => designAddons.find((a) => a.id === id)?.label ?? id)
              .join(', ')
          : 'None',
    },
  ];
  if (config.inscription) lines.push({ label: 'Inscription', value: `“${config.inscription}”` });
  if (config.notes) lines.push({ label: 'Bespoke notes', value: config.notes });
  return lines;
};

export const designSeats = (config: DesignConfig): number | null => {
  if (config.piece === 'dining-table') return Math.max(2, Math.floor(config.width / 60) * 2);
  if (config.piece === 'bench') return Math.max(1, Math.floor(config.width / 45));
  return null;
};

const designHeight = (config: DesignConfig) => {
  const piece = pieceById(config.piece);
  return Number.isFinite(config.height) ? Math.round(config.height) : piece.refHeight;
};

export const serializeDesign = (config: DesignConfig) => {
  const piece = pieceById(config.piece);
  const params = new URLSearchParams();
  params.set('piece', piece.id);
  params.set('w', String(config.width));
  params.set('d', String(config.depth));
  const height = designHeight(config);
  if (height !== piece.refHeight) params.set('h', String(height));
  params.set('wood', config.wood);
  params.set('finish', config.finish);
  params.set('style', config.style);
  params.set('edge', config.edge);
  const detail = piece.details.some((d) => d.id === config.detail) ? config.detail : piece.details[0].id;
  if (detail !== piece.details[0].id) params.set('detail', detail);
  const addons = Array.isArray(config.addons)
    ? config.addons.filter((id) => designAddonPrices[id] !== undefined)
    : [];
  if (addons.length) params.set('addons', addons.join(','));
  if (config.qty > 1) params.set('qty', String(config.qty));
  const inscription = cleanInscription(config.inscription);
  if (inscription) params.set('mark', inscription);
  const notes = cleanNotes(config.notes);
  if (notes) params.set('notes', notes);
  return params.toString();
};

export const parseDesign = (search: string, woodList?: Wood[]): DesignConfig => {
  const params = new URLSearchParams(search);
  return normalizeDesign(
    {
      piece: (params.get('piece') as DesignPieceId) ?? undefined,
      width: params.get('w') ? Number(params.get('w')) : undefined,
      depth: params.get('d') ? Number(params.get('d')) : undefined,
      height: params.get('h') ? Number(params.get('h')) : undefined,
      wood: params.get('wood') ?? undefined,
      finish: (params.get('finish') as DesignFinishId) ?? undefined,
      style: params.get('style') ?? undefined,
      edge: params.get('edge') ?? undefined,
      detail: params.get('detail') ?? undefined,
      addons: params.get('addons') ? params.get('addons')!.split(',') : [],
      qty: params.get('qty') ? Number(params.get('qty')) : undefined,
      inscription: params.get('mark') ?? '',
      notes: params.get('notes') ?? '',
    },
    woodList,
  );
};

export const buildDesignSheet = (configInput: DesignConfig, woodList?: Wood[]) => {
  const config = normalizeDesign(configInput, woodList);
  const price = priceDesign(config, woodList);
  return [
    'IROKO WOODWORKS — DESIGN STUDIO SHEET',
    `Prepared: ${formatLongDate(new Date())}`,
    '',
    designTitle(config, woodList),
    '',
    'CONFIGURATION',
    ...designSummaryLines(config, woodList).map((line) => `${line.label}: ${line.value}`),
    `Quantity: ${config.qty}`,
    '',
    'ESTIMATE (INDICATIVE)',
    `Unit estimate: ${formatNaira(price.unit)}`,
    `Quantity total: ${formatNaira(price.total)}`,
    `Typical range per piece: ${formatNaira(price.low)} – ${formatNaira(price.high)}`,
    `Lead time: ${price.weeksMin}–${price.weeksMax} weeks`,
    '',
    'Estimates carry a ±6% tolerance for timber yield, grain selection and joinery complexity.',
    'A fixed quote follows brief review and timber allocation.',
  ].join('\n');
};

/** Preview tones after applying the chosen finish. */
export const finishTone = (
  woodId: string,
  finish: DesignFinishId,
  woodList?: Wood[],
): [string, string, string] => {
  const base = woodByIdFrom(woodList, woodId).tone;
  switch (finish) {
    case 'smoked':
      return [mixHex(base[0], '#2a1a10', 0.32), mixHex(base[1], '#1d110a', 0.36), mixHex(base[2], '#120b07', 0.4)];
    case 'whitewash':
      return [mixHex(base[0], '#f1e8d9', 0.5), mixHex(base[1], '#e3d6c2', 0.48), mixHex(base[2], '#c9b79e', 0.42)];
    case 'charcoal':
      return [mixHex(base[0], '#1a1512', 0.74), mixHex(base[1], '#120e0c', 0.78), mixHex(base[2], '#0c0908', 0.82)];
    case 'natural':
    default:
      return base;
  }
};
