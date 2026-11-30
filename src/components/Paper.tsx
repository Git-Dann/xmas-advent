import { useMemo, type CSSProperties, type ElementType, type ReactNode } from 'react';

export type PaperVariant = 'letter' | 'record' | 'note' | 'ticket' | 'card';

/** Small deterministic PRNG so each sheet has its own, stable torn edge. */
function rng(seedText: string) {
  let h = 2166136261;
  for (let i = 0; i < seedText.length; i++) h = Math.imul(h ^ seedText.charCodeAt(i), 16777619);
  return () => {
    h ^= h << 13;
    h ^= h >>> 17;
    h ^= h << 5;
    return ((h >>> 0) % 10000) / 10000;
  };
}

/**
 * A torn, deckled outline as a clip-path polygon. Jitter is in pixels (so it looks the same at
 * any size) along percentage positions. The lower corner is cut away for the page curl.
 */
function deckle(seed: string, curl: 'right' | 'left' | 'none', depth: number): string {
  const r = rng(seed);
  // A smoothed random walk reads as torn fibre rather than a zigzag: mostly small wander with
  // the occasional deeper nick.
  let walk = r() * depth;
  const j = () => {
    const nick = r() < 0.07 ? depth * 0.9 : 0;
    walk = walk * 0.62 + r() * depth * 0.38;
    return Math.min(depth * 1.6, walk + nick).toFixed(1);
  };
  const pts: string[] = [];
  const steps = 64;
  const C = 'var(--curl)';
  for (let i = 0; i <= steps; i++) pts.push(`${((i / steps) * 100).toFixed(2)}% ${j()}px`);
  for (let i = 1; i <= steps; i++) {
    if (curl === 'right' && i === steps) break;
    pts.push(`calc(100% - ${j()}px) ${((i / steps) * 100).toFixed(2)}%`);
  }
  if (curl === 'right') {
    pts.push(`calc(100% - ${j()}px) calc(100% - ${C})`);
    pts.push(`calc(100% - ${C}) calc(100% - ${j()}px)`);
  }
  for (let i = steps; i >= 0; i--) {
    if (curl === 'right' && i === steps) continue;
    if (curl === 'left' && i === 0) break;
    pts.push(`${((i / steps) * 100).toFixed(2)}% calc(100% - ${j()}px)`);
  }
  if (curl === 'left') {
    pts.push(`${C} calc(100% - ${j()}px)`);
    pts.push(`${j()}px calc(100% - ${C})`);
  }
  for (let i = steps - 1; i > 0; i--) pts.push(`${j()}px ${((i / steps) * 100).toFixed(2)}%`);
  return `polygon(${pts.join(', ')})`;
}

/**
 * A sheet of aged paper: torn edges, toning at the margins, foxing, a curled corner and a
 * variant-specific stock and typeface (letter, register record, pencil note, ticket, card).
 */
export function Paper({ children, className, as: Tag = 'section', curl = 'right', tilt = 0, label, variant = 'letter', seed }: {
  children: ReactNode;
  className?: string;
  as?: ElementType;
  curl?: 'right' | 'left' | 'none';
  tilt?: number;
  label?: string;
  variant?: PaperVariant;
  seed?: string;
}) {
  const key = seed ?? `${variant}-${label ?? ''}-${className ?? ''}`;
  const style = useMemo(() => {
    const r = rng(key + 'fox');
    const spots = Array.from({ length: 4 }, () => `${Math.round(r() * 90 + 5)}% ${Math.round(r() * 90 + 5)}%`);
    return {
      '--deckle': deckle(key, curl, variant === 'note' ? 4 : variant === 'ticket' ? 1.2 : 2.6),
      '--fox-1': spots[0],
      '--fox-2': spots[1],
      '--fox-3': spots[2],
      '--fox-4': spots[3],
      ...(tilt ? { transform: `rotate(${tilt}deg)` } : {}),
    } as CSSProperties;
  }, [key, curl, variant, tilt]);
  return (
    <Tag className={`sheet sheet-${variant} sheet-curl-${curl}${className ? ` ${className}` : ''}`} style={style} aria-label={label}>
      <div className="sheet-body">{children}</div>
      {curl !== 'none' ? <span className="sheet-fold" aria-hidden="true" /> : null}
    </Tag>
  );
}
