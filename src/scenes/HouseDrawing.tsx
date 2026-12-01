/**
 * Architect's elevations of the model house, drawn in code (puzzle graphics, not artwork), in the
 * style of an inked plate. Engravings for the knocker and the sign come from the day's content.
 */
const INK = '#3a2a1c';
const WALL = '#e9dcc0';
const ROOF = '#7a2f2a';
const SNOW = '#f7f3ea';
const GLASS = '#f4c16a';

function Roof({ x, y, w, h }: { x: number; y: number; w: number; h: number }) {
  return (
    <g>
      <path d={`M${x - 10} ${y} L${x + w / 2} ${y - h} L${x + w + 10} ${y} Z`} fill={ROOF} stroke={INK} strokeWidth="1.5" strokeLinejoin="round" />
      <path d={`M${x - 10} ${y} L${x + w / 2} ${y - h} L${x + w + 10} ${y} L${x + w + 2} ${y - 6} L${x + w / 2} ${y - h + 8} L${x - 2} ${y - 6} Z`} fill={SNOW} stroke={INK} strokeWidth="1" opacity="0.95" />
      {Array.from({ length: 6 }, (_, i) => (
        <line key={i} x1={x + (w / 7) * (i + 1)} y1={y - 3} x2={x + w / 2} y2={y - h + 10} stroke={INK} strokeWidth="0.4" opacity="0.35" />
      ))}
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
        <clipPath id="knocker-clip"><circle cx="160" cy="166" r="15" /></clipPath>
        <clipPath id="sign-clip"><rect x="130" y="120" width="60" height="62" rx="4" /></clipPath>
      </defs>
      {/* Ground line */}
      <line x1="20" y1="226" x2="300" y2="226" stroke={INK} strokeWidth="1.5" />
      <path d="M20 226 Q60 220 100 226 T180 226 T300 226" fill="none" stroke={INK} strokeWidth="0.6" opacity="0.4" />

      {face === 'front' ? (
        <g>
          <rect x="70" y="100" width="180" height="126" fill={WALL} stroke={INK} strokeWidth="1.5" />
          <Hatching x={70} y={100} w={180} h={126} />
          <rect x="200" y="52" width="18" height="40" fill="#8a6a50" stroke={INK} strokeWidth="1.5" />
          <Roof x={70} y={100} w={180} h={62} />
          <Window x={88} y={122} />
          <Window x={202} y={122} />
          {/* Door, with a brass fox-head knocker */}
          <rect x="136" y="140" width="48" height="86" fill="#2d4a36" stroke={INK} strokeWidth="1.5" />
          <path d="M136 140 Q160 124 184 140" fill="#2d4a36" stroke={INK} strokeWidth="1.5" />
          <circle cx="160" cy="166" r="17" fill="#c9a24e" stroke={INK} strokeWidth="1.5" />
          {image ? <image href={image} x="143" y="149" width="34" height="34" clipPath="url(#knocker-clip)" preserveAspectRatio="xMidYMid slice" style={{ mixBlendMode: 'multiply' }} /> : null}
          <circle cx="160" cy="166" r="17" fill="none" stroke="#f3dca0" strokeWidth="1" opacity="0.6" />
          <circle cx="176" cy="196" r="2.5" fill="#c9a24e" stroke={INK} strokeWidth="0.8" />
          {/* A card on the step */}
          <rect x="124" y="226" width="72" height="8" fill="#cfc2a6" stroke={INK} strokeWidth="1" />
          <g transform="rotate(-4 160 222)">
            <rect x="146" y="214" width="30" height="12" fill="#fbf6ea" stroke={INK} strokeWidth="0.8" />
            <text x="161" y="223" textAnchor="middle" fontSize="5.5" fontFamily="Special Elite, monospace" fill={INK}>First home</text>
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
          <rect x="102" y="52" width="18" height="40" fill="#8a6a50" stroke={INK} strokeWidth="1.5" />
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
            <text x="160" y="191" textAnchor="middle" fontSize="10" fontFamily="Special Elite, monospace" fill="#f4f1ea" letterSpacing="0.5">________ WAY</text>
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
