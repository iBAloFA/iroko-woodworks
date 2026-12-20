import { woods as defaultWoods, type Wood } from '../data/woods';
import { clamp, mixHex, roundTo } from './utils';

export type DesignPieceId = 'dining-table' | 'coffee-table' | 'console' | 'shelving';
export type DesignFinishId = 'natural' | 'smoked' | 'whitewash' | 'charcoal';

export type DesignOption = { id: string; label: string; note: string; multiplier: number };

export type DesignPiece = {
  id: DesignPieceId;
  name: string;
  shortName: string;
  blurb: string;
  basePrice: number;
  refWidth: number;
  refDepth: number;
  widthRange: [number, number];
  depthRange: [number, number];
  depthLabel: string;
  fixedNote: string;
  widthStep: number;
  depthStep: number;
  leadTime: [number, number];
  styles: DesignOption[];
  edges: DesignOption[];
};

export const designPieces: DesignPiece[] = [
  {
    id: 'dining-table',
    name: 'Dining Table',
    shortName: 'Dining table',
    blurb: 'A long, generous table for everyday meals and long Sundays.',
    basePrice: 1_650_000,
    refWidth: 200,
    refDepth: 90,
    widthRange: [160, 360],
    depthRange: [85, 115],
    depthLabel: 'Depth',
    fixedNote: 'Standard height · 76 cm',
    widthStep: 5,
    depthStep: 5,
    leadTime: [5, 7],
    styles: [
      { id: 'trestle', label: 'Trestle', note: 'Sculptural A-frame trestles, warm and architectural', multiplier: 1.04 },
      { id: 'tapered', label: 'Tapered legs', note: 'Seven tapered legs, hand-shaped and splayed', multiplier: 1.0 },
      { id: 'pedestal', label: 'Double pedestal', note: 'Two carved pedestals, maximum legroom', multiplier: 1.08 },
    ],
    edges: [
      { id: 'live', label: 'Natural live edge', note: 'The tree’s own contour, softened by hand', multiplier: 1.06 },
      { id: 'eased', label: 'Hand-eased', note: 'A soft, rounded rectangular top', multiplier: 1.0 },
      { id: 'chamfer', label: 'Chamfered', note: 'A crisp 45° undercut edge', multiplier: 1.02 },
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
    widthRange: [80, 180],
    depthRange: [50, 90],
    depthLabel: 'Depth',
    fixedNote: 'Standard height · 40 cm',
    widthStep: 5,
    depthStep: 5,
    leadTime: [2, 4],
    styles: [
      { id: 'sled', label: 'Sled base', note: 'Low sled runners that disappear underneath', multiplier: 1.0 },
      { id: 'plinth', label: 'Plinth base', note: 'A recessed plinth for a monolithic look', multiplier: 1.03 },
      { id: 'tapered', label: 'Tapered legs', note: 'Four slim, splayed legs', multiplier: 1.02 },
    ],
    edges: [
      { id: 'live', label: 'Natural live edge', note: 'The tree’s own contour, softened by hand', multiplier: 1.06 },
      { id: 'eased', label: 'Hand-eased', note: 'A soft, rounded rectangular top', multiplier: 1.0 },
      { id: 'chamfer', label: 'Chamfered', note: 'A crisp 45° undercut edge', multiplier: 1.02 },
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
    widthRange: [120, 300],
    depthRange: [35, 55],
    depthLabel: 'Depth',
    fixedNote: 'Standard height · 82 cm',
    widthStep: 10,
    depthStep: 1,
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
  },
  {
    id: 'shelving',
    name: 'Shelving Wall',
    shortName: 'Shelving',
    blurb: 'Open shelves and closed drawers, scaled wall to wall.',
    basePrice: 1_180_000,
    refWidth: 200,
    refDepth: 230,
    widthRange: [100, 320],
    depthRange: [180, 300],
    depthLabel: 'Height',
    fixedNote: 'Standard depth · 38 cm',
    widthStep: 10,
    depthStep: 10,
    leadTime: [5, 7],
    styles: [
      { id: 'steel', label: 'Blackened steel frame', note: 'Slim steel uprights, warm timber shelves', multiplier: 1.0 },
      { id: 'timber', label: 'Solid timber frame', note: 'All-timber uprights and shelves', multiplier: 1.05 },
    ],
    edges: [
      { id: 'eased', label: 'Hand-eased shelves', note: 'Soft, rounded shelf edges', multiplier: 1.0 },
      { id: 'square', label: 'Crisp square', note: 'Sharp, architectural shelf profile', multiplier: 1.0 },
    ],
  },
];

export const designFinishes: { id: DesignFinishId; label: string; note: string; multiplier: number }[] = [
  { id: 'natural', label: 'Natural oil', note: 'Clear oil that deepens the wood’s own colour', multiplier: 1.0 },
  { id: 'smoked', label: 'Smoked', note: 'Fumed to a deeper, cooler brown', multiplier: 1.08 },
  { id: 'whitewash', label: 'Whitewash', note: 'Limed and washed for a pale, chalky finish', multiplier: 1.04 },
  { id: 'charcoal', label: 'Charcoal', note: 'Reactive stain with the grain still reading', multiplier: 1.12 },
];

export const designAddons: DesignOption[] = [
  { id: 'brass-inlay', label: 'Brass bow-tie inlays', note: 'Hand-cut brass keys stabilising natural checks', multiplier: 0 },
  { id: 'soft-close', label: 'Soft-close hardware', note: 'Blum soft-close runners and hinges on every drawer and door', multiplier: 0 },
  { id: 'cable-management', label: 'Cable management', note: 'Concealed tray and grommets for lamps and chargers', multiplier: 0 },
];

export const designAddonPrices: Record<string, number> = {
  'brass-inlay': 85_000,
  'soft-close': 48_000,
  'cable-management': 38_000,
};

export type DesignConfig = {
  piece: DesignPieceId;
  width: number;
  depth: number;
  wood: string;
  finish: DesignFinishId;
  style: string;
  edge: string;
  addons: string[];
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
    piece,
    width: def.refWidth,
    depth: def.refDepth,
    wood: configurableWoodsFrom(woodList)[0]?.id ?? resolveWoods(woodList)[0]?.id ?? 'iroko',
    finish: 'natural',
    style: def.styles[0].id,
    edge: def.edges[0].id,
    addons: [],
    qty: 1,
  };
};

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
  const addons = Array.isArray(input?.addons)
    ? input!.addons.filter((a) => designAddonPrices[a] !== undefined)
    : [];
  const width = clamp(
    roundTo(Number(input?.width) || def.refWidth, def.widthStep),
    def.widthRange[0],
    def.widthRange[1],
  );
  const depth = clamp(
    roundTo(Number(input?.depth) || def.refDepth, def.depthStep),
    def.depthRange[0],
    def.depthRange[1],
  );
  const qty = clamp(Math.round(Number(input?.qty) || 1), 1, 20);
  return { piece: pieceId, width, depth, wood, finish, style, edge, addons: Array.from(new Set(addons)), qty };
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

export const priceDesign = (config: DesignConfig, woodList?: Wood[]): DesignPrice => {
  const piece = pieceById(config.piece);
  const wood = woodByIdFrom(woodList, config.wood);
  const finish = designFinishes.find((f) => f.id === config.finish) ?? designFinishes[0];
  const style = piece.styles.find((s) => s.id === config.style) ?? piece.styles[0];
  const edge = piece.edges.find((e) => e.id === config.edge) ?? piece.edges[0];

  const widthFactor = clamp(0.55 + 0.45 * (config.width / piece.refWidth), 0.62, 1.75);
  const depthFactor = clamp(0.82 + 0.18 * (config.depth / piece.refDepth), 0.86, 1.28);
  const sizeFactor = widthFactor * depthFactor;

  const addonsTotal = config.addons.reduce((sum, id) => sum + (designAddonPrices[id] ?? 0), 0);
  const core = piece.basePrice * sizeFactor * wood.priceMultiplier * finish.multiplier * style.multiplier * edge.multiplier;
  const unit = roundTo(core + addonsTotal, 5_000);
  const total = unit * config.qty;

  const large = config.width / piece.refWidth > 1.3;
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

export const designTitle = (config: DesignConfig, woodList?: Wood[]) => {
  const piece = pieceById(config.piece);
  const wood = woodByIdFrom(woodList, config.wood);
  const finish = designFinishes.find((f) => f.id === config.finish) ?? designFinishes[0];
  const size =
    config.piece === 'shelving'
      ? `${config.width}w × ${config.depth}h`
      : `${config.width}w × ${config.depth}d`;
  return `Custom ${piece.shortName} · ${size} cm · ${finish.label} ${wood.name}`;
};

export const designSummaryLines = (config: DesignConfig, woodList?: Wood[]) => {
  const piece = pieceById(config.piece);
  const wood = woodByIdFrom(woodList, config.wood);
  const finish = designFinishes.find((f) => f.id === config.finish) ?? designFinishes[0];
  const style = piece.styles.find((s) => s.id === config.style) ?? piece.styles[0];
  const edge = piece.edges.find((e) => e.id === config.edge) ?? piece.edges[0];
  return [
    { label: 'Piece', value: piece.name },
    {
      label: 'Dimensions',
      value:
        config.width + ' cm W × ' + config.depth + ' cm ' + (config.piece === 'shelving' ? 'H' : 'D'),
    },
    { label: 'Timber', value: wood.name },
    { label: 'Finish', value: finish.label },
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
};

export const serializeDesign = (config: DesignConfig) => {
  const params = new URLSearchParams();
  params.set('piece', config.piece);
  params.set('w', String(config.width));
  params.set('d', String(config.depth));
  params.set('wood', config.wood);
  params.set('finish', config.finish);
  params.set('style', config.style);
  params.set('edge', config.edge);
  if (config.addons.length) params.set('addons', config.addons.join(','));
  if (config.qty > 1) params.set('qty', String(config.qty));
  return params.toString();
};

export const parseDesign = (search: string, woodList?: Wood[]): DesignConfig => {
  const params = new URLSearchParams(search);
  return normalizeDesign({
    piece: (params.get('piece') as DesignPieceId) ?? undefined,
    width: params.get('w') ? Number(params.get('w')) : undefined,
    depth: params.get('d') ? Number(params.get('d')) : undefined,
    wood: params.get('wood') ?? undefined,
    finish: (params.get('finish') as DesignFinishId) ?? undefined,
    style: params.get('style') ?? undefined,
    edge: params.get('edge') ?? undefined,
    addons: params.get('addons') ? params.get('addons')!.split(',') : [],
    qty: params.get('qty') ? Number(params.get('qty')) : undefined,
  }, woodList);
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
