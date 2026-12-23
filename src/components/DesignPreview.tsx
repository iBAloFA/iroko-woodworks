import { useId, type ReactNode } from 'react';
import {
  designFinishes,
  finishTone,
  normalizeDesign,
  pieceById,
  type DesignConfig,
} from '../lib/design';
import { useContent } from '../context/ContentContext';
import { cn } from '../lib/utils';

const FLOOR = 336;
const CX = 320;
type Tone = [string, string, string];

function EdgeTop({
  x,
  y,
  w,
  h,
  edge,
  fill,
  grain,
  patternId,
}: {
  x: number;
  y: number;
  w: number;
  h: number;
  edge: string;
  fill: string;
  grain: string;
  patternId: string;
}) {
  if (edge === 'live') {
    const d = `M ${x} ${y + h * 0.35}
      C ${x + w * 0.04} ${y - 1}, ${x + w * 0.1} ${y + 2}, ${x + w * 0.16} ${y + h * 0.1}
      C ${x + w * 0.24} ${y - 1}, ${x + w * 0.33} ${y + 1}, ${x + w * 0.42} ${y + h * 0.12}
      C ${x + w * 0.52} ${y + 1}, ${x + w * 0.62} ${y - 1}, ${x + w * 0.72} ${y + h * 0.1}
      C ${x + w * 0.82} ${y + 1}, ${x + w * 0.9} ${y} , ${x + w} ${y + h * 0.4}
      L ${x + w * 0.985} ${y + h}
      L ${x + w * 0.02} ${y + h}
      Z`;
    return (
      <g>
        <path d={d} fill={fill} />
        <path d={d} fill={`url(#${patternId})`} opacity="0.35" />
        <line x1={x + 4} y1={y + 3} x2={x + w - 4} y2={y + 3} stroke="rgba(255,255,255,0.28)" strokeWidth="1.2" />
        <line x1={x + 2} y1={y + h} x2={x + w - 2} y2={y + h} stroke={grain} strokeWidth="1.5" />
      </g>
    );
  }
  if (edge === 'chamfer') {
    const c = Math.min(9, h * 0.55);
    return (
      <g>
        <rect x={x} y={y} width={w} height={h} fill={fill} rx="0" />
        <path d={`M ${x} ${y} L ${x + c} ${y} L ${x} ${y + c} Z`} fill="rgba(0,0,0,0.18)" />
        <path d={`M ${x + w} ${y} L ${x + w - c} ${y} L ${x + w} ${y + c} Z`} fill="rgba(0,0,0,0.18)" />
        <rect x={x} y={y} width={w} height={h} fill={`url(#${patternId})`} opacity="0.35" />
        <line x1={x + c} y1={y + 2} x2={x + w - c} y2={y + 2} stroke="rgba(255,255,255,0.25)" strokeWidth="1.2" />
      </g>
    );
  }
  const radius = edge === 'square' ? 0 : Math.min(8, h / 2);
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx={radius} fill={fill} />
      <rect x={x} y={y} width={w} height={h} rx={radius} fill={`url(#${patternId})`} opacity="0.35" />
      <line x1={x + 6} y1={y + 2.5} x2={x + w - 6} y2={y + 2.5} stroke="rgba(255,255,255,0.25)" strokeWidth="1.2" />
    </g>
  );
}

function BrassInlays({ y, cx, spread }: { y: number; cx: number; spread: number }) {
  return (
    <g fill="#d8b06a" stroke="#8f6a34" strokeWidth="0.8">
      {[-spread, spread].map((offset) => (
        <g key={offset} transform={`translate(${cx + offset} ${y})`}>
          <path d="M -11 -3.5 L -7 -3.5 L -4 0 L -7 3.5 L -11 3.5 L -8 0 Z" />
          <path d="M 11 -3.5 L 7 -3.5 L 4 0 L 7 3.5 L 11 3.5 L 8 0 Z" />
          <rect x="-2.5" y="-1.3" width="5" height="2.6" rx="1" />
        </g>
      ))}
    </g>
  );
}

function InscriptionPlaque({ x, y, text }: { x: number; y: number; text: string }) {
  const label = text.toUpperCase();
  const w = Math.max(72, label.length * 6.2 + 18);
  return (
    <g fontFamily="'JetBrains Mono Variable', monospace" fontWeight="600" letterSpacing="0.08em">
      <rect x={x - w / 2} y={y} width={w} height="13" rx="1.5" fill="#d8b06a" stroke="#8f6a34" strokeWidth="0.8" />
      <text x={x} y={y + 9.2} textAnchor="middle" fontSize="7.5" fill="#3a2a14">
        {label}
      </text>
    </g>
  );
}

function SideDimension({
  x,
  yTop,
  yBottom,
  label,
}: {
  x: number;
  yTop: number;
  yBottom: number;
  label: string;
}) {
  return (
    <g fontFamily="'JetBrains Mono Variable', monospace" fontSize="11" fill="#6b5b4a" letterSpacing="0.06em">
      <line x1={x} y1={yTop} x2={x} y2={yBottom} stroke="#9c8a74" strokeWidth="1" />
      <line x1={x - 4} y1={yTop} x2={x + 4} y2={yTop} stroke="#9c8a74" strokeWidth="1" />
      <line x1={x - 4} y1={yBottom} x2={x + 4} y2={yBottom} stroke="#9c8a74" strokeWidth="1" />
      <text x={x + 8} y={(yTop + yBottom) / 2 + 4} fill="#3b2f23" fontWeight="600">
        {label}
      </text>
    </g>
  );
}

type ViewProps = {
  config: DesignConfig;
  tone: Tone;
  topGrad: string;
  legGrad: string;
  grainPattern: string;
};

function FrontElevation({ config, tone, topGrad, legGrad, grainPattern }: ViewProps) {
  const piece = pieceById(config.piece);
  const scale = 430 / piece.widthRange[1];
  const topW = Math.max(150, config.width * scale);
  const left = CX - topW / 2;
  const right = CX + topW / 2;
  const grain = tone[2];
  const legColor = `url(#${legGrad})`;
  const topFill = `url(#${topGrad})`;
  const hasBrassInlay = config.addons.includes('brass-inlay');
  const hasLighting = config.addons.includes('shelf-lighting');
  const hasBrassFeet = config.addons.includes('brass-feet');
  const hasCable = config.addons.includes('cable-management');

  const dims = (
    <g fontFamily="'JetBrains Mono Variable', monospace" fontSize="11" fill="#6b5b4a" letterSpacing="0.06em">
      <line x1={left} y1={FLOOR + 24} x2={right} y2={FLOOR + 24} stroke="#9c8a74" strokeWidth="1" />
      <line x1={left} y1={FLOOR + 18} x2={left} y2={FLOOR + 30} stroke="#9c8a74" strokeWidth="1" />
      <line x1={right} y1={FLOOR + 18} x2={right} y2={FLOOR + 30} stroke="#9c8a74" strokeWidth="1" />
      <rect x={CX - 30} y={FLOOR + 15} width="60" height="18" fill="#f4efe6" />
      <text x={CX} y={FLOOR + 28} textAnchor="middle" fontWeight="600" fill="#3b2f23">
        {config.width} cm
      </text>
    </g>
  );

  const caption = (
    <>
      <text
        x="34"
        y="38"
        fontFamily="'JetBrains Mono Variable', monospace"
        fontSize="10"
        letterSpacing="0.18em"
        fill="#8a7763"
      >
        FRONT ELEVATION · ILLUSTRATIVE
      </text>
      <text
        x="34"
        y="58"
        fontFamily="'Fraunces Variable', Georgia, serif"
        fontStyle="italic"
        fontSize="18"
        fill="#3b2f23"
      >
        {piece.shortName} · {config.width} × {config.depth} × {config.height} cm
      </text>
    </>
  );

  let furniture: ReactNode = null;
  let sideDim: ReactNode = null;

  if (
    config.piece === 'dining-table' ||
    config.piece === 'coffee-table' ||
    config.piece === 'desk' ||
    config.piece === 'bench'
  ) {
    const isDining = config.piece === 'dining-table';
    const isCoffee = config.piece === 'coffee-table';
    const isDesk = config.piece === 'desk';
    const isBench = config.piece === 'bench';
    const depthRatio = (config.depth - piece.depthRange[0]) / (piece.depthRange[1] - piece.depthRange[0] || 1);
    const slabBoost = isDining && config.detail === 'slab' ? 4 : 0;
    const topH = Math.round(11 + depthRatio * 10) + slabBoost;
    const totalPx = Math.max(74, config.height * 1.85);
    const legH = Math.max(30, totalPx - topH);
    const topY = FLOOR - totalPx;

    const taperedCount = isDining ? 7 : 4;
    const drawerW = Math.min(topW * 0.5, 160);
    const drawerY = topY + topH + 8;
    const pedestalW = Math.min(96, topW * 0.3);
    const pedestalX = right - pedestalW - 6;
    const pedestalH = legH;
    const halfPedestal = Math.max(12, (pedestalH - 12) / 2);

    furniture = (
      <>
        <ellipse cx={CX} cy={FLOOR + 2} rx={topW * 0.48} ry="7" fill="#17130f" opacity="0.12" />

        {config.style === 'sled' && (
          <g>
            {[0.12, 0.88].map((pos) => (
              <rect
                key={pos}
                x={left + topW * pos - 4}
                y={topY + topH}
                width="8"
                height={legH}
                fill={legColor}
              />
            ))}
            <rect x={left + 8} y={FLOOR - 7} width={topW - 16} height="7" rx="2" fill={tone[2]} />
          </g>
        )}

        {config.style === 'plinth' && (
          <rect x={left + topW * 0.08} y={topY + topH} width={topW * 0.84} height={legH} fill={legColor} />
        )}

        {config.style === 'frame' && (
          <g fill="#241f1b">
            <rect x={left + 16} y={topY + topH} width="7" height={legH} />
            <rect x={right - 23} y={topY + topH} width="7" height={legH} />
            <rect x={left + 16} y={FLOOR - 7} width={topW - 32} height="7" rx="2" />
            <rect x={left + 16} y={topY + topH + legH * 0.52} width={topW - 32} height="5" opacity="0.85" />
          </g>
        )}

        {(config.style === 'trestle' || config.style === 'pedestal') &&
          [-0.32, 0.32].map((pos) =>
            config.style === 'pedestal' ? (
              <g key={pos}>
                <path
                  d={`M ${CX + topW * pos - 13} ${topY + topH} L ${CX + topW * pos + 13} ${topY + topH} L ${CX + topW * pos + 18} ${FLOOR} L ${CX + topW * pos - 18} ${FLOOR} Z`}
                  fill={legColor}
                />
                <rect x={CX + topW * pos - 26} y={FLOOR - 8} width="52" height="8" rx="2" fill={tone[2]} />
                <line
                  x1={CX + topW * pos - 5}
                  y1={topY + topH + 8}
                  x2={CX + topW * pos - 8}
                  y2={FLOOR - 10}
                  stroke="rgba(255,255,255,0.16)"
                  strokeWidth="1.5"
                />
              </g>
            ) : (
              <g key={pos}>
                <path
                  d={`M ${CX + topW * pos - 6} ${topY + topH} L ${CX + topW * pos + 14} ${topY + topH} L ${CX + topW * pos + 40} ${FLOOR} L ${CX + topW * pos + 28} ${FLOOR} Z`}
                  fill={legColor}
                />
                <path
                  d={`M ${CX + topW * pos + 14} ${topY + topH} L ${CX + topW * pos + 22} ${topY + topH} L ${CX + topW * pos - 2} ${FLOOR} L ${CX + topW * pos - 10} ${FLOOR} Z`}
                  fill={tone[2]}
                  opacity="0.82"
                />
                <rect
                  x={CX + topW * pos - 4}
                  y={FLOOR - legH * 0.3}
                  width={topW * 0.64}
                  height="8"
                  rx="2"
                  fill={tone[2]}
                />
              </g>
            ),
          )}

        {config.style === 'tapered' &&
          Array.from({ length: taperedCount }).map((_, i) => {
            const t = i / (taperedCount - 1);
            const lx = left + 18 + t * (topW - 36);
            return (
              <g key={i}>
                <path
                  d={`M ${lx - 5.5} ${topY + topH + 7} L ${lx + 5.5} ${topY + topH + 7} L ${lx + 3} ${FLOOR} L ${lx - 3} ${FLOOR} Z`}
                  fill={legColor}
                />
                <line
                  x1={lx - 2}
                  y1={topY + topH + 12}
                  x2={lx - 1.2}
                  y2={FLOOR - 4}
                  stroke="rgba(255,255,255,0.18)"
                  strokeWidth="1"
                />
              </g>
            );
          })}

        {isCoffee && config.detail === 'shelf' && (
          <g>
            <rect x={left + 14} y={FLOOR - legH * 0.32} width={topW - 28} height="8" rx="2" fill={topFill} />
            <rect
              x={left + 14}
              y={FLOOR - legH * 0.32}
              width={topW - 28}
              height="8"
              rx="2"
              fill={`url(#${grainPattern})`}
              opacity="0.35"
            />
            {Array.from({ length: Math.max(2, Math.floor((topW - 40) / 18)) }).map((_, i) => (
              <line
                key={i}
                x1={left + 28 + i * 18}
                y1={FLOOR - legH * 0.32 + 8}
                x2={left + 28 + i * 18}
                y2={FLOOR - legH * 0.32 + 13}
                stroke={tone[2]}
                strokeWidth="2"
                opacity="0.6"
              />
            ))}
          </g>
        )}

        {(isCoffee || isDesk) && config.detail === 'drawer' && (
          <g>
            <rect x={CX - drawerW / 2} y={drawerY} width={drawerW} height="24" rx="3" fill={legColor} stroke={tone[2]} strokeWidth="1" />
            <rect
              x={CX - drawerW / 2}
              y={drawerY}
              width={drawerW}
              height="24"
              rx="3"
              fill={`url(#${grainPattern})`}
              opacity="0.35"
            />
            <circle cx={CX} cy={drawerY + 12} r="3.2" fill="#d8b06a" stroke="#8f6a34" strokeWidth="0.8" />
          </g>
        )}

        {isDesk && config.detail === 'pedestal' && (
          <g>
            <rect x={pedestalX} y={topY + topH} width={pedestalW} height={pedestalH} rx="3" fill={legColor} />
            <rect
              x={pedestalX}
              y={topY + topH}
              width={pedestalW}
              height={pedestalH}
              rx="3"
              fill={`url(#${grainPattern})`}
              opacity="0.35"
            />
            {[0, 1].map((i) => {
              const dy = topY + topH + 6 + i * (halfPedestal + 4);
              return (
                <g key={i}>
                  <rect
                    x={pedestalX + 5}
                    y={dy}
                    width={pedestalW - 10}
                    height={halfPedestal - 4}
                    rx="2"
                    fill={tone[1]}
                    stroke={tone[2]}
                    strokeWidth="0.9"
                  />
                  <circle
                    cx={pedestalX + pedestalW / 2}
                    cy={dy + (halfPedestal - 4) / 2}
                    r="3"
                    fill="#d8b06a"
                    stroke="#8f6a34"
                    strokeWidth="0.8"
                  />
                </g>
              );
            })}
          </g>
        )}

        <rect x={left + 6} y={topY + topH} width={topW - 12} height="7" fill={tone[2]} opacity="0.9" />

        {isBench && config.detail === 'leather-pad' && (
          <g>
            <rect
              x={left + 8}
              y={topY - 12}
              width={topW - 16}
              height="12"
              rx="6"
              fill="#7a4b2e"
              stroke="#4f2f1b"
              strokeWidth="1"
            />
            <line
              x1={left + 18}
              y1={topY - 6}
              x2={right - 18}
              y2={topY - 6}
              stroke="#c79a6a"
              strokeWidth="0.8"
              strokeDasharray="4 3"
              opacity="0.8"
            />
          </g>
        )}

        <EdgeTop
          x={left}
          y={topY}
          w={topW}
          h={topH}
          edge={config.edge}
          fill={topFill}
          grain={grain}
          patternId={grainPattern}
        />

        {isDining && config.detail === 'butterfly' && (
          <g>
            <line x1={CX - topW * 0.08} y1={topY + 2} x2={CX - topW * 0.08} y2={topY + topH - 2} stroke={tone[2]} strokeWidth="1.2" opacity="0.75" />
            <line x1={CX + topW * 0.08} y1={topY + 2} x2={CX + topW * 0.08} y2={topY + topH - 2} stroke={tone[2]} strokeWidth="1.2" opacity="0.75" />
            <circle cx={CX} cy={topY + topH * 0.5} r="3" fill="#d8b06a" stroke="#8f6a34" strokeWidth="0.7" />
          </g>
        )}

        {isDining && config.detail === 'slab' && (
          <line x1={CX} y1={topY + 2} x2={CX} y2={topY + topH - 2} stroke={tone[2]} strokeWidth="1" strokeDasharray="5 3" opacity="0.5" />
        )}

        {hasBrassInlay && <BrassInlays y={topY + topH * 0.45} cx={CX} spread={topW * 0.24} />}

        {config.inscription && (
          <InscriptionPlaque x={CX} y={topY + Math.max(0, (topH - 13) / 2)} text={config.inscription} />
        )}

        {hasCable && (
          <circle cx={CX + topW * 0.3} cy={topY + topH * 0.5} r="4" fill="#241f1b" stroke="#4b3a2a" strokeWidth="1" />
        )}

        {hasBrassFeet && (
          <g fill="#d8b06a" stroke="#8f6a34" strokeWidth="0.7">
            <rect x={left + 13} y={FLOOR - 5} width="11" height="5" rx="1.5" />
            <rect x={right - 24} y={FLOOR - 5} width="11" height="5" rx="1.5" />
          </g>
        )}
      </>
    );

    sideDim = <SideDimension x={right + 16} yTop={topY} yBottom={FLOOR} label={`${config.height} cm H`} />;
  } else if (config.piece === 'console') {
    const totalH = Math.max(84, Math.min(186, config.height * 1.56));
    const topY = FLOOR - totalH;
    const topH = 13;
    const bodyH = Math.max(46, Math.min(80, totalH * 0.48));
    const bodyY = topY + topH;
    const legH = Math.max(12, totalH - topH - bodyH);

    furniture = (
      <>
        <ellipse cx={CX} cy={FLOOR + 2} rx={topW * 0.47} ry="7" fill="#17130f" opacity="0.12" />
        {config.style === 'sled' && (
          <g fill="#241f1b">
            <rect x={left + 20} y={bodyY + bodyH} width={topW - 40} height="7" />
            <rect x={left + 34} y={bodyY + bodyH} width="7" height={legH} />
            <rect x={right - 41} y={bodyY + bodyH} width="7" height={legH} />
            <rect x={left + 8} y={FLOOR - 7} width={topW - 16} height="7" rx="2" />
          </g>
        )}
        {config.style === 'plinth' && (
          <rect x={left + topW * 0.08} y={bodyY + bodyH} width={topW * 0.84} height={legH} fill={tone[2]} />
        )}
        {config.style === 'tapered' &&
          [0.07, 0.93].map((pos) => (
            <path
              key={pos}
              d={`M ${left + topW * pos - 10} ${bodyY + bodyH} L ${left + topW * pos + 10} ${bodyY + bodyH} L ${left + topW * pos + (pos < 0.5 ? -2 : 2) + 5} ${FLOOR} L ${left + topW * pos + (pos < 0.5 ? -2 : 2) - 5} ${FLOOR} Z`}
              fill={legColor}
            />
          ))}
        {config.style === 'tapered' && (
          <path
            d={`M ${CX - 14} ${bodyY + bodyH} L ${CX + 14} ${bodyY + bodyH} L ${CX + 18} ${FLOOR} L ${CX - 18} ${FLOOR} Z`}
            fill={legColor}
          />
        )}

        <rect x={left + 2} y={bodyY} width={topW - 4} height={bodyH} rx="4" fill={legColor} />
        <rect x={left + 2} y={bodyY} width={topW - 4} height={bodyH} rx="4" fill={`url(#${grainPattern})`} opacity="0.4" />
        {[1, 2].map((i) => {
          const dx = left + 2 + ((topW - 4) * i) / 3;
          return <line key={i} x1={dx} y1={bodyY + 3} x2={dx} y2={bodyY + bodyH - 3} stroke={tone[2]} strokeWidth="1.6" opacity="0.75" />;
        })}
        {config.detail === 'fluted' &&
          Array.from({ length: Math.floor((topW - 12) / 9) }).map((_, i) => (
            <line
              key={i}
              x1={left + 8 + i * 9}
              y1={bodyY + 6}
              x2={left + 8 + i * 9}
              y2={bodyY + bodyH - 6}
              stroke="rgba(0,0,0,0.12)"
              strokeWidth="1.4"
            />
          ))}
        {config.detail === 'slatted' &&
          Array.from({ length: Math.floor((topW - 16) / 11) }).map((_, i) => (
            <rect
              key={i}
              x={left + 8 + i * 11}
              y={bodyY + 6}
              width="5"
              height={bodyH - 12}
              rx="1.5"
              fill={tone[2]}
              opacity="0.4"
            />
          ))}
        {[0.22, 0.5, 0.78].map((pos) => (
          <circle key={pos} cx={left + topW * pos} cy={bodyY + bodyH * 0.45} r="3.2" fill="#d8b06a" stroke="#8f6a34" strokeWidth="0.8" />
        ))}
        <line x1={left + 8} y1={bodyY + 3} x2={right - 8} y2={bodyY + 3} stroke="rgba(255,255,255,0.3)" strokeWidth="1.4" />

        {hasLighting && (
          <rect x={left + 10} y={bodyY - 2} width={topW - 20} height="3" rx="1.5" fill="#f5c97a" opacity="0.9" />
        )}

        <EdgeTop
          x={left}
          y={topY}
          w={topW}
          h={topH}
          edge={config.edge}
          fill={topFill}
          grain={grain}
          patternId={grainPattern}
        />
        {hasBrassInlay && <BrassInlays y={topY + topH * 0.45} cx={CX} spread={topW * 0.22} />}
        {config.inscription && <InscriptionPlaque x={CX} y={topY} text={config.inscription} />}
        {hasCable && (
          <circle cx={CX + topW * 0.3} cy={topY + topH * 0.5} r="4" fill="#241f1b" stroke="#4b3a2a" strokeWidth="1" />
        )}
        {hasBrassFeet && (
          <g fill="#d8b06a" stroke="#8f6a34" strokeWidth="0.7">
            <rect x={left + 12} y={FLOOR - 5} width="11" height="5" rx="1.5" />
            <rect x={right - 23} y={FLOOR - 5} width="11" height="5" rx="1.5" />
          </g>
        )}
      </>
    );

    sideDim = <SideDimension x={right + 16} yTop={topY} yBottom={FLOOR} label={`${config.height} cm H`} />;
  } else if (config.piece === 'shelving') {
    const heightPx = Math.max(140, Math.min(270, config.height));
    const topY = FLOOR - heightPx;
    const bays = config.width >= 260 ? 4 : config.width >= 170 ? 3 : 2;
    const lowerH = config.detail === 'open' ? 0 : config.detail === 'cabinets' ? 54 : 40;
    const shelfCount = 5;
    const shelfTop = topY + 4;
    const shelfBottom = FLOOR - lowerH - (lowerH ? 8 : 6);
    const shelfGap = (shelfBottom - shelfTop) / (shelfCount - 1);
    const uprightColor = config.style === 'steel' ? '#2a2521' : tone[2];
    const uprightW = config.style === 'steel' ? 5 : 10;
    const objectShelfLimit = config.detail === 'open' ? shelfCount - 1 : shelfCount - 2;

    const objects: ReactNode[] = [];
    const palette = ['#b85c38', '#5d6a4b', '#c49a5a', '#f4efe6', '#6b4a33', '#2d231b'];
    for (let b = 0; b < bays; b += 1) {
      for (let s = 0; s < objectShelfLimit; s += 1) {
        if ((b + s) % 3 === 2) continue;
        const cellLeft = left + (topW * b) / bays + uprightW + 8;
        const cellRight = left + (topW * (b + 1)) / bays - uprightW - 8;
        const base = shelfTop + (s + 1) * shelfGap - 1;
        const count = 2 + ((b * 3 + s) % 3);
        for (let k = 0; k < count; k += 1) {
          const bw = 5 + ((b + s + k) % 4);
          const bh = 22 + ((b * 2 + s + k * 2) % 14);
          const bx = cellLeft + k * 8;
          if (bx + bw > cellRight) break;
          objects.push(
            <rect
              key={`${b}-${s}-${k}`}
              x={bx}
              y={base - bh}
              width={bw}
              height={bh}
              rx="1"
              fill={palette[(b + s + k) % palette.length]}
              opacity="0.88"
            />,
          );
        }
      }
    }

    furniture = (
      <>
        <ellipse cx={CX} cy={FLOOR + 2} rx={topW * 0.47} ry="7" fill="#17130f" opacity="0.12" />
        {Array.from({ length: bays + 1 }).map((_, i) => {
          const ux = left + (topW * i) / bays - (i === 0 ? 0 : i === bays ? uprightW : uprightW / 2);
          return (
            <rect key={i} x={ux} y={topY} width={uprightW} height={heightPx} rx="1.5" fill={uprightColor} />
          );
        })}
        {config.style === 'steel' &&
          Array.from({ length: bays - 1 }).map((_, i) => {
            const ux = left + (topW * (i + 1)) / bays;
            return (
              <rect
                key={i}
                x={ux - 2}
                y={topY + 6}
                width="4"
                height={Math.max(20, heightPx - lowerH - 10)}
                fill="#2a2521"
                opacity="0.55"
              />
            );
          })}
        {Array.from({ length: shelfCount }).map((_, i) => {
          const sy = shelfTop + i * shelfGap;
          return (
            <g key={i}>
              <rect x={left - 2} y={sy} width={topW + 4} height="9" rx="2" fill={topFill} />
              <rect x={left - 2} y={sy} width={topW + 4} height="9" rx="2" fill={`url(#${grainPattern})`} opacity="0.35" />
              <line x1={left + 2} y1={sy + 1.6} x2={right - 2} y2={sy + 1.6} stroke="rgba(255,255,255,0.28)" strokeWidth="1.1" />
              {hasLighting && <rect x={left} y={sy + 9} width={topW} height="2.5" rx="1" fill="#f5c97a" opacity="0.9" />}
            </g>
          );
        })}
        {objects}

        {config.detail === 'drawers' &&
          Array.from({ length: bays }).map((_, i) => {
            const bx = left + (topW * i) / bays + uprightW;
            const bw = topW / bays - uprightW * 2 + (config.style === 'steel' ? 0 : 4);
            const by = FLOOR - lowerH;
            const bh = lowerH - 2;
            return (
              <g key={i}>
                <rect x={bx} y={by} width={bw} height={bh} rx="2" fill={legColor} />
                <rect x={bx} y={by} width={bw} height={bh} rx="2" fill={`url(#${grainPattern})`} opacity="0.4" />
                <circle cx={bx + bw / 2} cy={by + bh / 2} r="3" fill="#d8b06a" stroke="#8f6a34" strokeWidth="0.8" />
              </g>
            );
          })}

        {config.detail === 'cabinets' &&
          Array.from({ length: bays }).map((_, i) => {
            const bx = left + (topW * i) / bays + uprightW;
            const bw = topW / bays - uprightW * 2 + (config.style === 'steel' ? 0 : 4);
            const by = FLOOR - lowerH;
            const bh = lowerH - 2;
            return (
              <g key={i}>
                <rect x={bx} y={by} width={bw} height={bh} rx="2" fill={legColor} />
                <rect x={bx} y={by} width={bw} height={bh} rx="2" fill={`url(#${grainPattern})`} opacity="0.4" />
                <line x1={bx + bw / 2} y1={by + 4} x2={bx + bw / 2} y2={by + bh - 4} stroke={tone[2]} strokeWidth="1.4" opacity="0.8" />
                <circle cx={bx + bw * 0.42} cy={by + bh * 0.45} r="2.6" fill="#d8b06a" stroke="#8f6a34" strokeWidth="0.7" />
                <circle cx={bx + bw * 0.58} cy={by + bh * 0.45} r="2.6" fill="#d8b06a" stroke="#8f6a34" strokeWidth="0.7" />
              </g>
            );
          })}

        {config.inscription && (
          <InscriptionPlaque
            x={CX}
            y={lowerH ? FLOOR - lowerH + lowerH / 2 - 6.5 : FLOOR - 18}
            text={config.inscription}
          />
        )}
        {hasCable && lowerH > 0 && (
          <circle cx={CX + topW * 0.32} cy={FLOOR - lowerH / 2} r="3.5" fill="#241f1b" stroke="#4b3a2a" strokeWidth="0.8" />
        )}
      </>
    );

    sideDim = <SideDimension x={right + 16} yTop={topY} yBottom={FLOOR} label={`${config.height} cm H`} />;
  } else {
    // bed
    const feetH = 8;
    const baseH = Math.max(38, Math.min(78, config.height * 1.7));
    const frameTop = FLOOR - feetH - baseH;
    const mattressH = 20;
    const mattressTop = frameTop - mattressH;
    const hbRise = config.style === 'platform' ? 32 : config.style === 'panel' ? 112 : 142;
    const hbTop = mattressTop - hbRise;
    const hbRadius = config.edge === 'eased' ? 10 : 0;

    let hbPath = '';
    if (config.edge === 'live') {
      const amp = Math.min(5, hbRise * 0.18);
      const seg = topW / 4;
      hbPath = `M ${left} ${hbTop + amp * 0.4}`;
      for (let i = 0; i < 4; i += 1) {
        const sx1 = left + seg * i;
        const sx2 = left + seg * (i + 1);
        const up = i % 2 === 0;
        hbPath += ` C ${sx1 + seg * 0.28} ${hbTop + (up ? -amp : amp)}, ${sx2 - seg * 0.28} ${hbTop + (up ? -amp : amp)}, ${sx2} ${hbTop + (up ? amp * 0.4 : -amp * 0.4)}`;
      }
      hbPath += ` L ${right} ${FLOOR} L ${left} ${FLOOR} Z`;
    } else if (config.edge === 'chamfer') {
      const c = Math.min(14, topW * 0.1);
      hbPath = `M ${left + c} ${hbTop} L ${right - c} ${hbTop} L ${right} ${hbTop + c} L ${right} ${FLOOR} L ${left} ${FLOOR} L ${left} ${hbTop + c} Z`;
    }

    const headboard =
      hbPath !== '' ? (
        <g>
          <path d={hbPath} fill={topFill} />
          <path d={hbPath} fill={`url(#${grainPattern})`} opacity="0.35" />
        </g>
      ) : (
        <g>
          <rect x={left} y={hbTop} width={topW} height={FLOOR - hbTop} rx={hbRadius} fill={topFill} />
          <rect x={left} y={hbTop} width={topW} height={FLOOR - hbTop} rx={hbRadius} fill={`url(#${grainPattern})`} opacity="0.35" />
        </g>
      );

    const drawerGap = 6;
    const drawerW = Math.max(24, (topW - 16 - drawerGap * 3) / 2);
    const drawerH = baseH - 12;
    const feetFill = hasBrassFeet ? '#d8b06a' : tone[2];
    const feetStroke = hasBrassFeet ? '#8f6a34' : tone[2];

    furniture = (
      <>
        <ellipse cx={CX} cy={FLOOR + 2} rx={topW * 0.47} ry="7" fill="#17130f" opacity="0.12" />

        {config.style === 'wing' && (
          <g fill={tone[2]}>
            <rect x={left - 12} y={hbTop + 8} width="14" height={Math.max(18, frameTop - hbTop - 8)} rx={config.edge === 'eased' ? 7 : 3} />
            <rect x={right - 2} y={hbTop + 8} width="14" height={Math.max(18, frameTop - hbTop - 8)} rx={config.edge === 'eased' ? 7 : 3} />
          </g>
        )}

        {headboard}

        {config.style === 'panel' &&
          [0.2, 0.4, 0.6, 0.8].map((pos) => (
            <line
              key={pos}
              x1={left + topW * pos}
              y1={hbTop + 12}
              x2={left + topW * pos}
              y2={mattressTop + 2}
              stroke="rgba(0,0,0,0.18)"
              strokeWidth="1.3"
            />
          ))}

        {hasBrassInlay && <BrassInlays y={hbTop + 14} cx={CX} spread={topW * 0.24} />}

        <g>
          <rect x={left + 8} y={frameTop} width={topW - 16} height={baseH} rx="4" fill={legColor} />
          <rect x={left + 8} y={frameTop} width={topW - 16} height={baseH} rx="4" fill={`url(#${grainPattern})`} opacity="0.4" />
          <line x1={left + 12} y1={frameTop + 3} x2={right - 12} y2={frameTop + 3} stroke="rgba(255,255,255,0.22)" strokeWidth="1.2" />
        </g>

        {[left + 18, right - 32].map((fx) => (
          <rect key={fx} x={fx} y={FLOOR - feetH} width="14" height={feetH} rx="2" fill={feetFill} stroke={feetStroke} strokeWidth="0.7" />
        ))}

        {config.detail === 'drawers' &&
          [0, 1].map((i) => {
            const dx = left + 8 + drawerGap + i * (drawerW + drawerGap);
            const dy = frameTop + 6;
            return (
              <g key={i}>
                <rect x={dx} y={dy} width={drawerW} height={drawerH} rx="3" fill={tone[1]} stroke={tone[2]} strokeWidth="1" />
                <rect x={dx} y={dy} width={drawerW} height={drawerH} rx="3" fill={`url(#${grainPattern})`} opacity="0.35" />
                <circle cx={dx + drawerW / 2} cy={dy + drawerH / 2} r="3" fill="#d8b06a" stroke="#8f6a34" strokeWidth="0.8" />
              </g>
            );
          })}

        {config.detail === 'ottoman' && (
          <g>
            <line x1={left + 14} y1={frameTop + 12} x2={right - 14} y2={frameTop + 12} stroke={tone[2]} strokeWidth="1.2" opacity="0.8" />
            <rect x={CX - 22} y={frameTop + 8} width="44" height="8" rx="3" fill="#7a4b2e" stroke="#4f2f1b" strokeWidth="0.8" />
          </g>
        )}

        {config.detail === 'slats' &&
          [0.3, 0.5, 0.7].map((pos) => (
            <line
              key={pos}
              x1={left + 16}
              y1={frameTop + baseH * pos}
              x2={right - 16}
              y2={frameTop + baseH * pos}
              stroke={tone[2]}
              strokeWidth="1"
              opacity="0.35"
            />
          ))}

        <g>
          <rect x={left + 12} y={mattressTop} width={topW - 24} height={mattressH} rx="8" fill="#f1eae0" stroke="#d6c8b4" strokeWidth="1.1" />
          <line x1={left + 22} y1={mattressTop + mattressH * 0.58} x2={right - 22} y2={mattressTop + mattressH * 0.58} stroke="#d9cdbc" strokeWidth="1" strokeDasharray="5 4" />
        </g>

        {config.inscription && (
          <InscriptionPlaque x={CX} y={FLOOR - feetH - 19} text={config.inscription} />
        )}
      </>
    );

    sideDim = <SideDimension x={right + 16} yTop={frameTop} yBottom={FLOOR} label={`${config.height} cm H`} />;
  }

  return (
    <g>
      <rect x={left - 34} y={FLOOR + 6} width={topW + 68} height="1.5" fill="#d9cbb6" />
      {furniture}
      {dims}
      {sideDim}
      {caption}
    </g>
  );
}

function PlanView({ config, tone, topGrad, grainPattern }: ViewProps) {
  const piece = pieceById(config.piece);
  const scale = Math.min(420 / config.width, 210 / config.depth);
  const planW = config.width * scale;
  const planD = config.depth * scale;
  const x0 = CX - planW / 2;
  const y0 = 198 - planD / 2;
  const x1 = x0 + planW;
  const y1 = y0 + planD;
  const hasBrassInlay = config.addons.includes('brass-inlay');
  const hasLighting = config.addons.includes('shelf-lighting');
  const hasCable = config.addons.includes('cable-management');

  const edge = config.edge === 'live' && config.piece !== 'shelving' ? 'live' : config.edge;
  const chamfer = Math.min(16, planW * 0.1, planD * 0.14);

  let outline = '';
  if (edge === 'live') {
    const amp = Math.min(5, planD * 0.04);
    const segs = 4;
    const seg = planW / segs;
    outline = `M ${x0} ${y0 + amp * 0.4}`;
    for (let i = 0; i < segs; i += 1) {
      const sx1 = x0 + seg * i;
      const sx2 = x0 + seg * (i + 1);
      const up = i % 2 === 0;
      outline += ` C ${sx1 + seg * 0.28} ${y0 + (up ? -amp : amp)}, ${sx2 - seg * 0.28} ${y0 + (up ? -amp : amp)}, ${sx2} ${y0 + (up ? amp * 0.4 : -amp * 0.4)}`;
    }
    outline += ` L ${x1} ${y1 - amp * 0.4}`;
    for (let i = segs - 1; i >= 0; i -= 1) {
      const sx1 = x0 + seg * (i + 1);
      const sx2 = x0 + seg * i;
      const up = i % 2 === 0;
      outline += ` C ${sx1 - seg * 0.28} ${y1 + (up ? amp : -amp)}, ${sx2 + seg * 0.28} ${y1 + (up ? amp : -amp)}, ${sx2} ${y1 + (up ? -amp * 0.4 : amp * 0.4)}`;
    }
    outline += ' Z';
  } else if (edge === 'chamfer') {
    outline = `M ${x0 + chamfer} ${y0} L ${x1 - chamfer} ${y0} L ${x1} ${y0 + chamfer} L ${x1} ${y1 - chamfer} L ${x1 - chamfer} ${y1} L ${x0 + chamfer} ${y1} L ${x0} ${y1 - chamfer} L ${x0} ${y0 + chamfer} Z`;
  }

  const radius = edge === 'eased' ? Math.min(14, planD * 0.09) : 0;

  const dims = (
    <g fontFamily="'JetBrains Mono Variable', monospace" fontSize="11" fill="#6b5b4a" letterSpacing="0.06em">
      <line x1={x0} y1={y1 + 26} x2={x1} y2={y1 + 26} stroke="#9c8a74" strokeWidth="1" />
      <line x1={x0} y1={y1 + 20} x2={x0} y2={y1 + 32} stroke="#9c8a74" strokeWidth="1" />
      <line x1={x1} y1={y1 + 20} x2={x1} y2={y1 + 32} stroke="#9c8a74" strokeWidth="1" />
      <rect x={CX - 30} y={y1 + 17} width="60" height="18" fill="#f4efe6" />
      <text x={CX} y={y1 + 30} textAnchor="middle" fontWeight="600" fill="#3b2f23">
        {config.width} cm
      </text>
      <line x1={x1 + 20} y1={y0} x2={x1 + 20} y2={y1} stroke="#9c8a74" strokeWidth="1" />
      <line x1={x1 + 14} y1={y0} x2={x1 + 26} y2={y0} stroke="#9c8a74" strokeWidth="1" />
      <line x1={x1 + 14} y1={y1} x2={x1 + 26} y2={y1} stroke="#9c8a74" strokeWidth="1" />
      <text x={x1 + 29} y={(y0 + y1) / 2 + 4} fill="#3b2f23" fontWeight="600">
        {config.depth} cm D
      </text>
    </g>
  );

  const caption = (
    <>
      <text
        x="34"
        y="38"
        fontFamily="'JetBrains Mono Variable', monospace"
        fontSize="10"
        letterSpacing="0.18em"
        fill="#8a7763"
      >
        PLAN VIEW · ILLUSTRATIVE
      </text>
      <text
        x="34"
        y="58"
        fontFamily="'Fraunces Variable', Georgia, serif"
        fontStyle="italic"
        fontSize="18"
        fill="#3b2f23"
      >
        {piece.shortName} · {config.width} × {config.depth} × {config.height} cm
      </text>
    </>
  );

  const bays = config.width >= 260 ? 4 : config.width >= 170 ? 3 : 2;

  return (
    <g>
      {outline !== '' ? (
        <g>
          <path d={outline} fill={`url(#${topGrad})`} />
          <path d={outline} fill={`url(#${grainPattern})`} opacity="0.4" />
        </g>
      ) : (
        <g>
          <rect x={x0} y={y0} width={planW} height={planD} rx={radius} fill={`url(#${topGrad})`} />
          <rect x={x0} y={y0} width={planW} height={planD} rx={radius} fill={`url(#${grainPattern})`} opacity="0.4" />
        </g>
      )}

      {config.piece === 'shelving' &&
        Array.from({ length: bays - 1 }).map((_, i) => {
          const lx = x0 + (planW * (i + 1)) / bays;
          return <line key={i} x1={lx} y1={y0 + 2} x2={lx} y2={y1 - 2} stroke={tone[2]} strokeWidth="3" opacity="0.55" />;
        })}

      {config.piece === 'coffee-table' && config.detail === 'shelf' &&
        Array.from({ length: 5 }).map((_, i) => (
          <line
            key={i}
            x1={x0 + 8}
            y1={y0 + 8 + ((planD - 16) * i) / 4}
            x2={x1 - 8}
            y2={y0 + 8 + ((planD - 16) * i) / 4}
            stroke={tone[2]}
            strokeWidth="1.4"
            opacity="0.35"
          />
        ))}

      {config.piece === 'console' && (
        <line
          x1={x0 + 8}
          y1={y1 - planD * 0.24}
          x2={x1 - 8}
          y2={y1 - planD * 0.24}
          stroke={tone[2]}
          strokeWidth="1.2"
          opacity="0.45"
        />
      )}

      {config.piece === 'bench' && config.detail === 'leather-pad' && (
        <g>
          <rect x={x0 + 10} y={y0 + 6} width={planW - 20} height={planD - 12} rx="8" fill="#7a4b2e" stroke="#4f2f1b" strokeWidth="1" />
          <rect x={x0 + 16} y={y0 + 11} width={planW - 32} height={planD - 22} rx="6" fill="none" stroke="#c79a6a" strokeWidth="0.9" strokeDasharray="4 3" />
        </g>
      )}

      {config.piece === 'bed' && (
        <g>
          <rect x={x0 - 5} y={y0 - 7} width={planW + 10} height="10" rx="3" fill={tone[2]} />
          <rect x={x0 + 8} y={y0 + 8} width={planW - 16} height={planD - 16} rx="10" fill="#f1eae0" stroke="#d6c8b4" strokeWidth="1.2" />
          {[0, 1].map((i) => {
            const innerW = planW - 16;
            const pillowW = (innerW - 30) / 2;
            const px = x0 + 8 + 10 + i * (pillowW + 10);
            return (
              <rect
                key={i}
                x={px}
                y={y0 + 20}
                width={pillowW}
                height={Math.min(52, planD * 0.2)}
                rx="10"
                fill="#faf6ef"
                stroke="#d6c8b4"
                strokeWidth="1"
              />
            );
          })}
          <line
            x1={x0 + 14}
            y1={y0 + planD * 0.52}
            x2={x1 - 14}
            y2={y0 + planD * 0.52}
            stroke="#d9cdbc"
            strokeWidth="1"
            strokeDasharray="5 4"
          />
        </g>
      )}

      {config.piece === 'dining-table' && config.detail === 'butterfly' && (
        <g stroke={tone[2]} strokeWidth="1.2" opacity="0.7">
          <line x1={CX - planW * 0.08} y1={y0 + 3} x2={CX - planW * 0.08} y2={y1 - 3} />
          <line x1={CX + planW * 0.08} y1={y0 + 3} x2={CX + planW * 0.08} y2={y1 - 3} />
        </g>
      )}

      {hasLighting && (
        <line x1={x0 + 8} y1={y1 - 4} x2={x1 - 8} y2={y1 - 4} stroke="#f5c97a" strokeWidth="2" opacity="0.9" />
      )}

      {hasBrassInlay && config.piece !== 'shelving' && (
        <BrassInlays y={y0 + planD * 0.5} cx={CX} spread={planW * 0.24} />
      )}

      {hasCable && (
        <circle cx={x1 - 18} cy={y0 + 18} r="4.5" fill="#241f1b" stroke="#4b3a2a" strokeWidth="1" />
      )}

      {dims}
      {caption}
    </g>
  );
}

export function DesignPreview({
  config,
  view = 'front',
  className,
}: {
  config: DesignConfig;
  view?: 'front' | 'top';
  className?: string;
}) {
  const rawId = useId();
  const uid = rawId.replace(/[^a-zA-Z0-9]/g, '');
  const { content } = useContent();
  const safe = normalizeDesign(config, content.woods);
  const piece = pieceById(safe.piece);
  const tone = finishTone(safe.wood, safe.finish, content.woods);
  const finishLabel = designFinishes.find((f) => f.id === safe.finish)?.label ?? safe.finish;
  const topGrad = `top-${uid}`;
  const legGrad = `leg-${uid}`;
  const grainPattern = `grain-${uid}`;
  const viewProps: ViewProps = { config: safe, tone, topGrad, legGrad, grainPattern };
  const label =
    view === 'top'
      ? `Plan view preview of your custom ${piece.name}: ${safe.width} cm wide, ${safe.depth} cm deep, ${safe.height} cm high, in ${finishLabel} finish. Dimensions are illustrative.`
      : `Front elevation preview of your custom ${piece.name}: ${safe.width} cm wide, ${safe.depth} cm deep, ${safe.height} cm high, in ${finishLabel} finish. Dimensions are illustrative.`;

  return (
    <svg
      viewBox="0 0 640 410"
      role="img"
      aria-label={label}
      className={cn('h-auto w-full', className)}
    >
      <defs>
        <linearGradient id={topGrad} x1="0" y1="0" x2="1" y2="0.25">
          <stop offset="0%" stopColor={tone[0]} />
          <stop offset="55%" stopColor={tone[1]} />
          <stop offset="100%" stopColor={tone[1]} />
        </linearGradient>
        <linearGradient id={legGrad} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={tone[1]} />
          <stop offset="100%" stopColor={tone[2]} />
        </linearGradient>
        <pattern id={grainPattern} width="26" height="7" patternUnits="userSpaceOnUse">
          <line x1="0" y1="2" x2="26" y2="2" stroke={tone[2]} strokeOpacity="0.35" strokeWidth="0.9" />
          <line x1="6" y1="5.2" x2="26" y2="5.2" stroke={tone[0]} strokeOpacity="0.3" strokeWidth="0.7" />
        </pattern>
      </defs>
      {view === 'top' ? <PlanView {...viewProps} /> : <FrontElevation {...viewProps} />}
    </svg>
  );
}
