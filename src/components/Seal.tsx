import { Glyph } from './Glyph';

/**
 * A wax seal: a photographed wax impression (sourced, see the asset register) with the chapter's
 * emblem pressed into a smooth centre. Empty sockets are drawn programmatically.
 * kind: star | moon | home | heart | key.
 */
const WAX: Record<string, string> = {
  star: 'gold',
  moon: 'green',
  home: 'maroon',
  heart: 'red',
  key: 'gold',
};

const PHOTO: Record<string, string> = {
  gold: '/assets/seals/seal-tint-gold.webp',
  green: '/assets/seals/seal-tint-green.webp',
  maroon: '/assets/seals/seal-maroon-floral.webp',
  red: '/assets/seals/seal-red-pascal.webp',
};

export function Seal({ kind, size = 72, className, label, empty }: { kind: string; size?: number; className?: string; label?: string; empty?: boolean }) {
  const wax = WAX[kind] ?? 'gold';
  return (
    <span
      className={`seal ${empty ? 'seal-empty' : `seal-photo seal-wax-${wax}`}${className ? ` ${className}` : ''}`}
      style={{ width: size, height: size }}
      role={label ? 'img' : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
    >
      {empty ? <span className="seal-rim" /> : <img className="seal-photo-img" src={PHOTO[wax]} alt="" draggable={false} decoding="async" />}
      {empty ? null : <span className="seal-face" />}
      <Glyph name={kind} size={Math.round(size * 0.34)} className="seal-glyph" />
    </span>
  );
}
