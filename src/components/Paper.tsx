import { useMemo, useRef, type CSSProperties, type ElementType, type PointerEvent as ReactPointerEvent, type ReactNode } from 'react';
import { audio } from '../audio/engine';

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
  // Edge points that fall under the curl are clamped into the corner, so a big peel leaves no
  // sliver of torn edge behind the flap.
  const pct = (i: number) => `${((i / steps) * 100).toFixed(2)}%`;
  for (let i = 1; i <= steps; i++) {
    if (curl === 'right' && i === steps) break;
    pts.push(`calc(100% - ${j()}px) ${curl === 'right' ? `min(${pct(i)}, 100% - ${C})` : pct(i)}`);
  }
  if (curl === 'right') {
    // The cut runs exactly corner to corner so the flap (same size box) meets it with no seam.
    pts.push(`100% calc(100% - ${C})`);
    pts.push(`calc(100% - ${C}) 100%`);
  }
  for (let i = steps; i >= 0; i--) {
    if (curl === 'right' && i === steps) continue;
    if (curl === 'left' && i === 0) break;
    const x = curl === 'right' ? `min(${pct(i)}, 100% - ${C})` : curl === 'left' ? `max(${pct(i)}, ${C})` : pct(i);
    pts.push(`${x} calc(100% - ${j()}px)`);
  }
  if (curl === 'left') {
    pts.push(`${C} 100%`);
    pts.push(`0 calc(100% - ${C})`);
  }
  for (let i = steps - 1; i > 0; i--) pts.push(`${j()}px ${curl === 'left' ? `min(${pct(i)}, 100% - ${C})` : pct(i)}`);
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
    // One real stain per sheet, chosen by its seed: coffee rings, a water mark, an ink blot or none.
    const stains = ['coffee-rings', 'coffee-rings-2', 'water-stain', 'ink-blot', 'none', 'none'];
    const stain = variant === 'ticket' ? 'none' : stains[Math.floor(r() * stains.length)]!;
    const stainVars: Record<string, string> =
      stain === 'none'
        ? {}
        : {
            '--stain': `url('/assets/paper/overlay-${stain}.webp')`,
            '--stain-pos': `${Math.round(r() * 80 + 10)}% ${Math.round(r() * 70 + 15)}%`,
            '--stain-size': stain === 'water-stain' ? '70%' : stain === 'ink-blot' ? '22%' : '46%',
            '--stain-turn': `${Math.round(r() * 360)}deg`,
          };
    return {
      ...stainVars,
      '--deckle': deckle(key, curl, variant === 'note' ? 4 : variant === 'ticket' ? 1.2 : 2.6),
      '--fox-1': spots[0],
      '--fox-2': spots[1],
      '--fox-3': spots[2],
      '--fox-4': spots[3],
      ...(tilt ? { transform: `rotate(${tilt}deg)` } : {}),
    } as CSSProperties;
  }, [key, curl, variant, tilt]);
  const sheetRef = useRef<HTMLElement>(null);
  const drag = useRef<{ x: number; y: number; max: number } | null>(null);

  // Peel: drag the curled corner to lift the page; it springs back when released.
  const setCurl = (px: number | null) => {
    const el = sheetRef.current;
    if (!el) return;
    if (px === null) el.style.removeProperty('--curl');
    else el.style.setProperty('--curl', `${Math.round(px)}px`);
  };
  const onDown = (e: ReactPointerEvent<HTMLButtonElement>) => {
    const el = sheetRef.current;
    if (!el) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    drag.current = { x: e.clientX, y: e.clientY, max: Math.min(240, el.clientWidth * 0.55, el.clientHeight * 0.55) };
    el.classList.add('is-peeling');
    void audio.play('paper.rustle', { gain: 0.6 });
  };
  const onMove = (e: ReactPointerEvent<HTMLButtonElement>) => {
    const d = drag.current;
    if (!d) return;
    const dx = curl === 'right' ? d.x - e.clientX : e.clientX - d.x;
    const dy = d.y - e.clientY;
    setCurl(Math.max(40, Math.min(d.max, 40 + Math.max(dx, dy, (dx + dy) / 1.4))));
  };
  const onUp = () => {
    if (!drag.current) return;
    drag.current = null;
    sheetRef.current?.classList.remove('is-peeling');
    setCurl(null);
    void audio.play('paper.rustle', { gain: 0.4 });
  };
  const peekByKey = () => {
    const el = sheetRef.current;
    if (!el) return;
    setCurl(Math.min(160, el.clientWidth * 0.4));
    void audio.play('paper.rustle', { gain: 0.5 });
    window.setTimeout(() => setCurl(null), 700);
  };

  return (
    <Tag ref={sheetRef} className={`sheet sheet-${variant} sheet-curl-${curl}${className ? ` ${className}` : ''}`} style={style} aria-label={label}>
      <div className="sheet-body">
        {children}
        {curl !== 'none' ? <span className="sheet-flap" aria-hidden="true" /> : null}
      </div>
      {curl !== 'none' ? (
        <button
          type="button"
          className="sheet-fold"
          aria-label="Lift the corner of the page"
          onPointerDown={onDown}
          onPointerMove={onMove}
          onPointerUp={onUp}
          onPointerCancel={onUp}
          onClick={(e) => {
            if (e.detail === 0) peekByKey();
          }}
        />
      ) : null}
    </Tag>
  );
}
