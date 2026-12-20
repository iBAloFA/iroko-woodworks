import { useId } from 'react';
import {
  finishTone,
  pieceById,
  type DesignConfig,
} from '../lib/design';
import { useContent } from '../context/ContentContext';
import { cn } from '../lib/utils';

const FLOOR = 336;
const CX = 320;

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
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx={Math.min(8, h / 2)} fill={fill} />
      <rect x={x} y={y} width={w} height={h} rx={Math.min(8, h / 2)} fill={`url(#${patternId})`} opacity="0.35" />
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

export function DesignPreview({ config, className }: { config: DesignConfig; className?: string }) {
  const rawId = useId();
  const uid = rawId.replace(/[^a-zA-Z0-9]/g, '');
  const { content } = useContent();
  const piece = pieceById(config.piece);
  const tone = finishTone(config.wood, config.finish, content.woods);
  const scale = 430 / piece.widthRange[1];
  const topW = Math.max(150, config.width * scale);
  const left = CX - topW / 2;
  const right = CX + topW / 2;
  const brass = config.addons.includes('brass-inlay');
  const grain = tone[2];
  const topGrad = `top-${uid}`;
  const legGrad = `leg-${uid}`;
  const grainPattern = `grain-${uid}`;

  const defs = (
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
  );

  const dims = (
    <g fontFamily="'JetBrains Mono Variable', monospace" fontSize="11" fill="#6b5b4a" letterSpacing="0.06em">
      <line x1={left} y1={FLOOR + 24} x2={right} y2={FLOOR + 24} stroke="#9c8a74" strokeWidth="1" />
      <line x1={left} y1={FLOOR + 18} x2={left} y2={FLOOR + 30} stroke="#9c8a74" strokeWidth="1" />
      <line x1={right} y1={FLOOR + 18} x2={right} y2={FLOOR + 30} stroke="#9c8a74" strokeWidth="1" />
      <rect x={CX - 28} y={FLOOR + 15} width="56" height="18" fill="#f4efe6" />
      <text x={CX} y={FLOOR + 28} textAnchor="middle" fontWeight="600" fill="#3b2f23">
        {config.width} cm
      </text>
    </g>
  );

  let furniture: React.ReactNode = null;
  let sideDim: React.ReactNode = null;

  if (config.piece === 'dining-table' || config.piece === 'coffee-table') {
    const isDining = config.piece === 'dining-table';
    const topH = Math.round(14 + ((config.depth - piece.depthRange[0]) / (piece.depthRange[1] - piece.depthRange[0] || 1)) * 12);
    const legH = isDining ? 138 : 92;
    const topY = FLOOR - legH - topH;
    const legColor = `url(#${legGrad})`;

    furniture = (
      <>
        <ellipse cx={CX} cy={FLOOR + 2} rx={topW * 0.48} ry="7" fill="#17130f" opacity="0.12" />
        <rect
          x={left + 6}
          y={topY + topH}
          width={topW - 12}
          height="9"
          fill={tone[2]}
          opacity="0.9"
        />

        {config.style === 'trestle' || config.style === 'pedestal' ? (
          [-0.32, 0.32].map((pos) => {
            const tx = CX + topW * pos;
            if (config.style === 'pedestal') {
              return (
                <g key={pos}>
                  <path
                    d={`M ${tx - 13} ${topY + topH} L ${tx + 13} ${topY + topH} L ${tx + 18} ${FLOOR} L ${tx - 18} ${FLOOR} Z`}
                    fill={legColor}
                  />
                  <rect x={tx - 26} y={FLOOR - 8} width="52" height="8" rx="2" fill={tone[2]} />
                  <line
                    x1={tx - 5}
                    y1={topY + topH + 8}
                    x2={tx - 8}
                    y2={FLOOR - 10}
                    stroke="rgba(255,255,255,0.16)"
                    strokeWidth="1.5"
                  />
                </g>
              );
            }
            return (
              <g key={pos}>
                <path
                  d={`M ${tx - 6} ${topY + topH} L ${tx + 14} ${topY + topH} L ${tx + 40} ${FLOOR} L ${tx + 28} ${FLOOR} Z`}
                  fill={legColor}
                />
                <path
                  d={`M ${tx + 14} ${topY + topH} L ${tx + 22} ${topY + topH} L ${tx - 2} ${FLOOR} L ${tx - 10} ${FLOOR} Z`}
                  fill={tone[2]}
                  opacity="0.82"
                />
                <rect
                  x={tx - 4}
                  y={FLOOR - legH * 0.3}
                  width={topW * 0.64}
                  height="8"
                  rx="2"
                  fill={tone[2]}
                />
              </g>
            );
          })
        ) : (
          Array.from({ length: isDining ? 7 : 4 }).map((_, i, arr) => {
            const t = arr.length === 1 ? 0.5 : i / (arr.length - 1);
            const lx = left + 18 + t * (topW - 36);
            const wideTop = 11;
            const wideBottom = 6;
            return (
              <g key={i}>
                <path
                  d={`M ${lx - wideTop / 2} ${topY + topH + 8} L ${lx + wideTop / 2} ${topY + topH + 8} L ${lx + wideBottom / 2} ${FLOOR} L ${lx - wideBottom / 2} ${FLOOR} Z`}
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
          })
        )}

        <EdgeTop
          x={left}
          y={topY}
          w={topW}
          h={topH}
          edge={config.edge}
          fill={`url(#${topGrad})`}
          grain={grain}
          patternId={grainPattern}
        />
        {brass && <BrassInlays y={topY + topH * 0.42} cx={CX} spread={topW * 0.24} />}
        <line x1={left + 3} y1={topY + topH + 0.5} x2={right - 3} y2={topY + topH + 0.5} stroke={tone[2]} strokeWidth="2" />
      </>
    );

    // side dimension (top thickness / depth label) at right
    const dimX = right + 16;
    sideDim = (
      <g fontFamily="'JetBrains Mono Variable', monospace" fontSize="11" fill="#6b5b4a" letterSpacing="0.06em">
        <line x1={dimX} y1={topY} x2={dimX} y2={topY + topH} stroke="#9c8a74" strokeWidth="1" />
        <line x1={dimX - 4} y1={topY} x2={dimX + 4} y2={topY} stroke="#9c8a74" strokeWidth="1" />
        <line x1={dimX - 4} y1={topY + topH} x2={dimX + 4} y2={topY + topH} stroke="#9c8a74" strokeWidth="1" />
        <text x={dimX + 8} y={topY + topH / 2 + 4} fill="#3b2f23" fontWeight="600">
          {config.depth} cm {isDining ? 'D' : 'D'}
        </text>
      </g>
    );
  } else if (config.piece === 'console') {
    const totalH = 128;
    const topY = FLOOR - totalH;
    const topH = 13;
    const bodyH = 62;
    const bodyY = topY + topH;
    const legH = totalH - topH - bodyH;
    const legColor = `url(#${legGrad})`;

    furniture = (
      <>
        <ellipse cx={CX} cy={FLOOR + 2} rx={topW * 0.47} ry="7" fill="#17130f" opacity="0.12" />
        {/* legs / base */}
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
            <g key={pos}>
              <path
                d={`M ${left + topW * pos - 10} ${bodyY + bodyH} L ${left + topW * pos + 10} ${bodyY + bodyH} L ${left + topW * pos + (pos < 0.5 ? -2 : 2) + 5} ${FLOOR} L ${left + topW * pos + (pos < 0.5 ? -2 : 2) - 5} ${FLOOR} Z`}
                fill={legColor}
              />
            </g>
          ))}
        {config.style === 'tapered' && (
          <path
            d={`M ${CX - 14} ${bodyY + bodyH} L ${CX + 14} ${bodyY + bodyH} L ${CX + 18} ${FLOOR} L ${CX - 18} ${FLOOR} Z`}
            fill={legColor}
          />
        )}

        {/* carcass */}
        <rect x={left + 2} y={bodyY} width={topW - 4} height={bodyH} rx="4" fill={legColor} />
        <rect x={left + 2} y={bodyY} width={topW - 4} height={bodyH} rx="4" fill={`url(#${grainPattern})`} opacity="0.4" />
        {[1, 2].map((i) => {
          const dx = left + 2 + ((topW - 4) * i) / 3;
          return <line key={i} x1={dx} y1={bodyY + 3} x2={dx} y2={bodyY + bodyH - 3} stroke={tone[2]} strokeWidth="1.6" opacity="0.75" />;
        })}
        {/* fluted detail lines */}
        {Array.from({ length: Math.floor((topW - 12) / 9) }).map((_, i) => (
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
        {[0.22, 0.5, 0.78].map((pos) => (
          <circle key={pos} cx={left + topW * pos} cy={bodyY + bodyH * 0.45} r="3.2" fill="#d8b06a" stroke="#8f6a34" strokeWidth="0.8" />
        ))}
        <line x1={left + 8} y1={bodyY + 3} x2={right - 8} y2={bodyY + 3} stroke="rgba(255,255,255,0.3)" strokeWidth="1.4" />
        <EdgeTop
          x={left}
          y={topY}
          w={topW}
          h={topH}
          edge={config.edge}
          fill={`url(#${topGrad})`}
          grain={grain}
          patternId={grainPattern}
        />
        {brass && <BrassInlays y={topY + topH * 0.45} cx={CX} spread={topW * 0.22} />}
      </>
    );

    sideDim = (
      <g fontFamily="'JetBrains Mono Variable', monospace" fontSize="11" fill="#3b2f23" fontWeight="600" letterSpacing="0.06em">
        <line x1={right + 16} y1={topY} x2={right + 16} y2={FLOOR} stroke="#9c8a74" strokeWidth="1" />
        <line x1={right + 12} y1={topY} x2={right + 20} y2={topY} stroke="#9c8a74" strokeWidth="1" />
        <line x1={right + 12} y1={FLOOR} x2={right + 20} y2={FLOOR} stroke="#9c8a74" strokeWidth="1" />
        <text x={right + 24} y={topY + totalH / 2 + 4} fill="#6b5b4a" fontWeight="500">
          {config.depth} cm D
        </text>
      </g>
    );
  } else {
    // shelving wall
    const heightPx = Math.max(150, Math.min(262, config.depth * 1.05));
    const topY = FLOOR - heightPx;
    const bays = config.width >= 260 ? 4 : config.width >= 170 ? 3 : 2;
    const shelfCount = 5;
    const cabinetH = 40;
    const uprightColor = config.style === 'steel' ? '#2a2521' : tone[2];
    const uprightW = config.style === 'steel' ? 5 : 10;
    const shelfGap = (heightPx - cabinetH - 8) / (shelfCount - 1);

    furniture = (
      <>
        <ellipse cx={CX} cy={FLOOR + 2} rx={topW * 0.47} ry="7" fill="#17130f" opacity="0.12" />
        {/* uprights */}
        {Array.from({ length: bays + 1 }).map((_, i) => {
          const ux = left + (topW * i) / bays - (i === 0 ? 0 : i === bays ? uprightW : uprightW / 2);
          return (
            <rect key={i} x={ux} y={topY} width={uprightW} height={heightPx} rx="1.5" fill={uprightColor} />
          );
        })}
        {/* vertical divider shadows for steel style */}
        {config.style === 'steel' &&
          Array.from({ length: bays - 1 }).map((_, i) => {
            const ux = left + (topW * (i + 1)) / bays;
            return <rect key={i} x={ux - 2} y={topY + 6} width="4" height={heightPx - cabinetH - 10} fill="#2a2521" opacity="0.55" />;
          })}
        {/* shelves */}
        {Array.from({ length: shelfCount }).map((_, i) => {
          const sy = topY + 4 + i * shelfGap;
          return (
            <g key={i}>
              <rect x={left - 2} y={sy} width={topW + 4} height="9" rx="2" fill={`url(#${topGrad})`} />
              <rect x={left - 2} y={sy} width={topW + 4} height="9" rx="2" fill={`url(#${grainPattern})`} opacity="0.35" />
              <line x1={left + 2} y1={sy + 1.6} x2={right - 2} y2={sy + 1.6} stroke="rgba(255,255,255,0.28)" strokeWidth="1.1" />
            </g>
          );
        })}
        {/* cabinet drawers at the bottom */}
        {Array.from({ length: bays }).map((_, i) => {
          const bx = left + (topW * i) / bays + uprightW;
          const bw = topW / bays - uprightW * 2 + (config.style === 'steel' ? 0 : 4);
          const by = FLOOR - cabinetH - 2;
          return (
            <g key={i}>
              <rect x={bx} y={by} width={bw} height={cabinetH - 4} rx="2" fill={`url(#${legGrad})`} />
              <rect x={bx} y={by} width={bw} height={cabinetH - 4} rx="2" fill={`url(#${grainPattern})`} opacity="0.4" />
              <circle cx={bx + bw / 2} cy={by + (cabinetH - 4) / 2} r="3" fill="#d8b06a" stroke="#8f6a34" strokeWidth="0.8" />
            </g>
          );
        })}
        {/* a few books and objects on the shelves */}
        {(() => {
          const objects: React.ReactNode[] = [];
          const palette = ['#b85c38', '#5d6a4b', '#c49a5a', '#f4efe6', '#6b4a33', '#2d231b'];
          for (let b = 0; b < bays; b += 1) {
            for (let s = 0; s < shelfCount - 2; s += 1) {
              if ((b + s) % 3 === 2) continue;
              const cellLeft = left + (topW * b) / bays + uprightW + 8;
              const cellRight = left + (topW * (b + 1)) / bays - uprightW - 8;
              const base = topY + 4 + (s + 1) * shelfGap - 1;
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
          return objects;
        })()}
      </>
    );

    sideDim = (
      <g fontFamily="'JetBrains Mono Variable', monospace" fontSize="11" fill="#3b2f23" fontWeight="600" letterSpacing="0.06em">
        <line x1={right + 16} y1={topY} x2={right + 16} y2={FLOOR} stroke="#9c8a74" strokeWidth="1" />
        <line x1={right + 12} y1={topY} x2={right + 20} y2={topY} stroke="#9c8a74" strokeWidth="1" />
        <line x1={right + 12} y1={FLOOR} x2={right + 20} y2={FLOOR} stroke="#9c8a74" strokeWidth="1" />
        <text x={right + 24} y={topY + heightPx / 2 + 4} fill="#6b5b4a" fontWeight="500">
          {config.depth} cm H
        </text>
      </g>
    );
  }

  return (
    <svg
      viewBox="0 0 640 410"
      role="img"
      aria-label={`Front elevation preview of your custom ${piece.name}: ${config.width} cm wide, ${config.depth} cm ${config.piece === 'shelving' ? 'high' : 'deep'}, in ${config.finish} finish. Dimensions are illustrative.`}
      className={cn('h-auto w-full', className)}
    >
      {defs}
      <rect x={left - 34} y={FLOOR + 6} width={topW + 68} height="1.5" fill="#d9cbb6" />
      {furniture}
      {dims}
      {sideDim}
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
        {piece.shortName} · {config.width} × {config.depth} cm
      </text>
    </svg>
  );
}
