/**
 * Architect's elevations of the model house, drawn in code (puzzle graphics, not artwork), in the
 * style of an inked plate. Engravings for the knocker and the sign come from the day's content.
 */
const INK = '#3a2a1c';
const WALL = '#e9dcc0';
const ROOF = '#7a2f2a';
const SNOW = '#f7f3ea';
const GLASS = '#f4c16a';

let roofIds = 0;

function Roof({ x, y, w, h }: { x: number; y: number; w: number; h: number }) {
  // Red tiles, with snow lying inside the roof edge (clipped to the roof, so it can never stick out).
  const id = `roof-${(roofIds = (roofIds + 1) % 1000)}`;
  const outline = `M${x - 10} ${y} L${x + w / 2} ${y - h} L${x + w + 10} ${y} Z`;
  return (
    <g>
      <defs>
        <clipPath id={id}><path d={outline} /></clipPath>
      </defs>
      <path d={outline} fill={ROOF} />
      <g clipPath={`url(#${id})`}>
        {Array.from({ length: 8 }, (_, i) => (
          <line key={i} x1={x - 10} y1={y - 8 - i * 7} x2={x + w + 10} y2={y - 8 - i * 7} stroke={INK} strokeWidth="0.5" opacity="0.28" />
        ))}
        <path d={`M${x - 10} ${y} L${x + w / 2} ${y - h} L${x + w + 10} ${y}`} fill="none" stroke={SNOW} strokeWidth="16" strokeLinejoin="round" />
        <path d={`M${x - 10} ${y} L${x + w / 2} ${y - h} L${x + w + 10} ${y}`} fill="none" stroke="#d9dee2" strokeWidth="16" strokeLinejoin="round" opacity="0.35" transform="translate(0 3)" />
      </g>
      <path d={outline} fill="none" stroke={INK} strokeWidth="1.5" strokeLinejoin="round" />
    </g>
  );
}

function Chimney({ x, top, base }: { x: number; top: number; base: number }) {
  return (
    <g>
      <rect x={x} y={top} width="20" height={base - top} fill="#8a5a44" stroke={INK} strokeWidth="1.5" />
      <path d={`M${x} ${top + 9} H${x + 20} M${x} ${top + 18} H${x + 20}`} stroke={INK} strokeWidth="0.5" opacity="0.5" />
      <rect x={x - 3} y={top - 5} width="26" height="6" fill="#6f4636" stroke={INK} strokeWidth="1.2" />
      <path d={`M${x - 4} ${top - 5} Q${x + 10} ${top - 13} ${x + 24} ${top - 5} Z`} fill={SNOW} stroke={INK} strokeWidth="0.8" />
    </g>
  );
}

function Window({ x, y, w = 30, h = 34 }: { x: number; y: number; w?: number; h?: number }) {
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} fill={GLASS} stroke={INK} strokeWidth="1.5" />
      <line x1={x + w / 2} y1={y} x2={x + w / 2} y2={y + h} stroke={INK} strokeWidth="1" />
      <line x1={x} y1={y + h / 2} x2={x + w} y2={y + h / 2} stroke={INK} strokeWidth="1" />
      <rect x={x - 3} y={y + h} width={w + 6} height={4} fill={WALL} stroke={INK} strokeWidth="1" />
    </g>
  );
}

function Hatching({ x, y, w, h }: { x: number; y: number; w: number; h: number }) {
  // Light engraved shading on the wall.
  return (
    <g opacity="0.18">
      {Array.from({ length: Math.floor(w / 9) }, (_, i) => (
        <line key={i} x1={x + i * 9} y1={y + h} x2={x + i * 9 + 14} y2={y + h - 14} stroke={INK} strokeWidth="0.6" />
      ))}
    </g>
  );
}

function Glove({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(12)`}>
      <path
        d="M0 0 C-2 -10 2 -14 4 -6 L5 -18 C6 -23 10 -22 10 -17 L10 -8 L12 -21 C13 -26 17 -25 17 -20 L16 -7 L18 -18 C19 -22 23 -21 22 -16 L20 -2 C26 -8 30 -4 25 2 L17 12 C14 16 6 17 3 13 Z"
        fill="#8c2d2d"
        stroke={INK}
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
      <rect x="2" y="11" width="16" height="7" rx="2" fill="#a83c3c" stroke={INK} strokeWidth="1" transform="rotate(8 10 14)" />
      <path d="M4 13 L18 14 M4 16 L18 17" stroke="#d9a0a0" strokeWidth="0.6" />
    </g>
  );
}

export function HouseDrawing({ face, image }: { face: string; image?: string }) {
  return (
    <svg className="house-drawing" viewBox="0 0 320 250" role="img" aria-label={`Drawing of the model house: ${face}`}>
      <defs>
        <clipPath id="knocker-clip"><circle cx="160" cy="161" r="9" /></clipPath>
        <clipPath id="sign-clip"><rect x="130" y="120" width="60" height="62" rx="4" /></clipPath>
      </defs>
      {/* Ground line */}
      <line x1="20" y1="226" x2="300" y2="226" stroke={INK} strokeWidth="1.5" />
      <path d="M20 226 Q60 220 100 226 T180 226 T300 226" fill="none" stroke={INK} strokeWidth="0.6" opacity="0.4" />

      {face === 'front' ? (
        <g>
          <Chimney x={198} top={54} base={96} />
          <rect x="70" y="100" width="180" height="126" fill={WALL} stroke={INK} strokeWidth="1.5" />
          <Hatching x={70} y={100} w={180} h={126} />
          <Roof x={70} y={100} w={180} h={62} />
          <Window x={88} y={124} />
          <Window x={202} y={124} />
          {/* Door: four panels, a fanlight, and a small brass fox-head knocker */}
          <path d="M138 226 L138 146 Q160 128 182 146 L182 226 Z" fill="#2d4a36" stroke={INK} strokeWidth="1.5" />
          <path d="M142 146 Q160 133 178 146" fill="none" stroke={INK} strokeWidth="0.8" opacity="0.6" />
          <rect x="143" y="182" width="14" height="38" fill="none" stroke="#1d3324" strokeWidth="1.2" />
          <rect x="163" y="182" width="14" height="38" fill="none" stroke="#1d3324" strokeWidth="1.2" />
          <rect x="143" y="150" width="14" height="26" fill="none" stroke="#1d3324" strokeWidth="1.2" />
          <rect x="163" y="150" width="14" height="26" fill="none" stroke="#1d3324" strokeWidth="1.2" />
          <circle cx="160" cy="161" r="10" fill="#c9a24e" stroke={INK} strokeWidth="1.2" />
          {image ? <image href={image} x="150" y="151" width="20" height="20" clipPath="url(#knocker-clip)" preserveAspectRatio="xMidYMid slice" style={{ mixBlendMode: 'multiply' }} /> : null}
          <path d="M153 170 Q160 181 167 170" fill="none" stroke="#c9a24e" strokeWidth="2.4" strokeLinecap="round" />
          <path d="M153 170 Q160 181 167 170" fill="none" stroke={INK} strokeWidth="0.6" />
          <circle cx="176" cy="196" r="2.4" fill="#c9a24e" stroke={INK} strokeWidth="0.8" />
          {/* The step, with a small card lying on it */}
          <rect x="126" y="226" width="68" height="7" fill="#cfc2a6" stroke={INK} strokeWidth="1" />
          <g transform="rotate(-3 170 230)">
            <rect x="150" y="226.5" width="38" height="6" fill="#fbf6ea" stroke={INK} strokeWidth="0.6" />
            <text x="169" y="231.4" textAnchor="middle" fontSize="4.2" fontFamily="Special Elite, monospace" fill={INK}>First home</text>
          </g>
        </g>
      ) : null}

      {face === 'side' ? (
        <g>
          <path d="M95 226 L95 100 L160 46 L225 100 L225 226 Z" fill={WALL} stroke={INK} strokeWidth="1.5" strokeLinejoin="round" />
          <Hatching x={95} y={100} w={130} h={126} />
          <path d="M85 104 L160 40 L235 104" fill="none" stroke={ROOF} strokeWidth="7" strokeLinejoin="round" />
          <path d="M85 104 L160 40 L235 104" fill="none" stroke={INK} strokeWidth="1" strokeLinejoin="round" />
          <Window x={145} y={72} w={30} h={24} />
          {/* The enamel street sign: no words, only a flower */}
          <rect x="126" y="116" width="68" height="70" rx="6" fill="#f6f1e4" stroke="#2c4a6b" strokeWidth="3" />
          <rect x="130" y="120" width="60" height="62" rx="4" fill="#f6f1e4" />
          {image ? <image href={image} x="130" y="120" width="60" height="62" clipPath="url(#sign-clip)" preserveAspectRatio="xMidYMid meet" /> : null}
          <circle cx="132" cy="122" r="1.6" fill={INK} />
          <circle cx="188" cy="122" r="1.6" fill={INK} />
          <circle cx="132" cy="180" r="1.6" fill={INK} />
          <circle cx="188" cy="180" r="1.6" fill={INK} />
        </g>
      ) : null}

      {face === 'back' ? (
        <g>
          <rect x="70" y="100" width="180" height="126" fill={WALL} stroke={INK} strokeWidth="1.5" />
          <Hatching x={70} y={100} w={180} h={126} />
          <Chimney x={102} top={54} base={96} />
          <Roof x={70} y={100} w={180} h={62} />
          <Window x={145} y={120} />
          {/* The garden gate, in front of the house */}
          <g>
            {Array.from({ length: 9 }, (_, i) => (
              <path key={i} d={`M${92 + i * 16} 226 L${92 + i * 16} 172 L${98 + i * 16} 164 L${104 + i * 16} 172 L${104 + i * 16} 226 Z`} fill="#f3ede0" stroke={INK} strokeWidth="1.2" />
            ))}
            <rect x="86" y="180" width="152" height="14" fill="#5c4a38" stroke={INK} strokeWidth="1.2" />
            <rect x="86" y="208" width="152" height="9" fill="#e6dcc6" stroke={INK} strokeWidth="1.2" />
            {/* Chalked on the top rail */}
            <path d="M104 190 Q130 191.5 156 190 T190 190.5" fill="none" stroke="#f4f1ea" strokeWidth="1.6" strokeLinecap="round" opacity="0.9" />
            <text x="196" y="191" fontSize="10" fontFamily="Special Elite, monospace" fill="#f4f1ea" letterSpacing="0.5">WAY</text>
            {/* The latch, with a glove hung on it */}
            <rect x="226" y="194" width="12" height="5" fill="#5a5a5a" stroke={INK} strokeWidth="0.8" />
            <Glove x={228} y={204} />
          </g>
        </g>
      ) : null}

      {face === 'roof' ? (
        <g>
          {/* Seen from above: two roof planes, a ridge and the chimney */}
          <path d="M50 70 L270 70 L270 210 L50 210 Z" fill={ROOF} stroke={INK} strokeWidth="1.5" />
          <path d="M50 70 L270 70 L270 140 L50 140 Z" fill={SNOW} stroke={INK} strokeWidth="1" opacity="0.92" />
          <line x1="50" y1="140" x2="270" y2="140" stroke={INK} strokeWidth="2" />
          {Array.from({ length: 10 }, (_, i) => (
            <line key={i} x1={50 + i * 22} y1="140" x2={50 + i * 22} y2="210" stroke={INK} strokeWidth="0.5" opacity="0.35" />
          ))}
          <rect x="196" y="112" width="34" height="34" fill="#8a6a50" stroke={INK} strokeWidth="1.5" />
          <rect x="202" y="118" width="22" height="22" fill="#2a1d14" stroke={INK} strokeWidth="1" />
          {/* The note tucked behind the chimney */}
          <g transform="rotate(-10 186 106)">
            <rect x="160" y="96" width="44" height="22" fill="#fbf6ea" stroke={INK} strokeWidth="1" />
            <path d="M164 103 L198 103 M164 108 L194 108 M164 113 L186 113" stroke={INK} strokeWidth="0.6" opacity="0.6" />
          </g>
        </g>
      ) : null}

      <text x="300" y="244" textAnchor="end" fontSize="7" fontFamily="Special Elite, monospace" fill={INK} opacity="0.7">
        {`ELEVATION: ${face.toUpperCase()}`}
      </text>
    </svg>
  );
}
