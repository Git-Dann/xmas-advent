import { useCallback, useEffect, useId, useMemo, useRef, useState, type FormEvent, type KeyboardEvent, type ReactNode } from 'react';
import type { ArchiveResponse, EvidenceSummary, OptionSpec, StageSpec } from '../../shared/api';
import { audio } from '../audio/engine';
import { Glyph } from '../components/Glyph';
import { Paper } from '../components/Paper';
import { Seal } from '../components/Seal';
import { Button } from '../components/ui';
import { api } from '../lib/api';
import { useReducedMotion } from '../lib/prefs';
import { decodeLine, shiftUnder } from '../components/CipherWheel';
import { useCipherKey } from './cipherKey';
import { clearDraft, readDraft, useDrag, writeDraft } from './drag';

export interface StageProps<K extends StageSpec['kind']> {
  spec: Extract<StageSpec, { kind: K }>;
  day: number;
  busy: boolean;
  /** Sends the answer to the server. Resolves true only when the server says it is correct. */
  submit: (answer: unknown) => Promise<boolean>;
}

function useDraftState<T>(key: string, initial: T) {
  const [value, setValue] = useState<T>(() => readDraft(key, initial));
  const set = useCallback((next: T | ((prev: T) => T)) => {
    setValue((prev) => {
      const resolved = typeof next === 'function' ? (next as (p: T) => T)(prev) : next;
      writeDraft(key, resolved);
      return resolved;
    });
  }, [key]);
  return [value, set] as const;
}

export function SubmitRow({ busy, disabled, label = 'Try this answer', children }: { busy: boolean; disabled?: boolean; label?: string; children?: ReactNode }) {
  return (
    <div className="submit-row">
      {children}
      <Button type="submit" busy={busy} disabled={busy || disabled} sound="ui.press">
        {busy ? 'Checking…' : label}
      </Button>
    </div>
  );
}

// ---------------------------------------------------------------- Text

export function TextStage({ spec, day, busy, submit }: StageProps<'text'>) {
  const key = `${day}.${spec.id}`;
  const [value, setValue] = useDraftState(key, '');
  const id = useId();
  async function onSubmit(event: FormEvent) {
    event.preventDefault();
    if (!value.trim()) return;
    if (await submit(value)) clearDraft(key);
  }
  return (
    <form className="stage-form" onSubmit={onSubmit}>
      <label className="field-label" htmlFor={id}>{spec.label}</label>
      <input
        id={id}
        className="input"
        value={value}
        onChange={(e) => setValue(e.target.value)}
        placeholder={spec.placeholder}
        inputMode={spec.inputMode ?? 'text'}
        autoComplete="off"
        autoCorrect="off"
        autoCapitalize="words"
        spellCheck={false}
        enterKeyHint="done"
      />
      <SubmitRow busy={busy} disabled={!value.trim()} />
    </form>
  );
}

// ---------------------------------------------------------------- Code (wheels or typed)

const LETTERS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';

function Wheel({ value, onChange, label, size = 'large', letters = false }: { value: number; onChange: (v: number) => void; label: string; size?: 'large' | 'small'; letters?: boolean }) {
  const drag = useRef<{ y: number; start: number } | null>(null);
  const n = letters ? 26 : 10;
  const show = (v: number) => (letters ? LETTERS[((v % n) + n) % n] : String(((v % n) + n) % n));
  const step = (delta: number) => {
    onChange((value + delta + n) % n);
    void audio.play('dial.tick');
  };
  const onKey = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === 'ArrowUp') { event.preventDefault(); step(1); }
    else if (event.key === 'ArrowDown') { event.preventDefault(); step(-1); }
    else if (!letters && /^\d$/.test(event.key)) { onChange(Number(event.key)); void audio.play('dial.tick'); }
    else if (letters && /^[a-z]$/i.test(event.key)) { onChange(LETTERS.indexOf(event.key.toUpperCase())); void audio.play('dial.tick'); }
  };
  return (
    <div className={`wheel wheel-${size}${letters ? ' wheel-letters' : ''}`}>
      <button type="button" className="wheel-btn" aria-label={`${label}: up`} tabIndex={-1} onClick={() => step(1)}>
        <Glyph name="back" size={18} style={{ transform: 'rotate(90deg)' }} />
      </button>
      <div
        className="wheel-window"
        role="spinbutton"
        tabIndex={0}
        aria-label={label}
        aria-valuemin={0}
        aria-valuemax={n - 1}
        aria-valuenow={value}
        aria-valuetext={show(value)}
        onKeyDown={onKey}
        onPointerDown={(e) => {
          drag.current = { y: e.clientY, start: value };
          (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
        }}
        onPointerMove={(e) => {
          if (!drag.current) return;
          const delta = Math.round((drag.current.y - e.clientY) / 28);
          const next = (((drag.current.start + delta) % n) + n) % n;
          if (next !== value) {
            onChange(next);
            void audio.play('dial.tick');
          }
        }}
        onPointerUp={() => {
          if (drag.current) void audio.play('ui.release');
          drag.current = null;
        }}
        onPointerCancel={() => (drag.current = null)}
      >
        <span className="wheel-digit wheel-prev" aria-hidden="true">{show(value - 1)}</span>
        <span className="wheel-digit wheel-current" key={value}>{show(value)}</span>
        <span className="wheel-digit wheel-next" aria-hidden="true">{show(value + 1)}</span>
      </div>
      <button type="button" className="wheel-btn" aria-label={`${label}: down`} tabIndex={-1} onClick={() => step(-1)}>
        <Glyph name="back" size={18} style={{ transform: 'rotate(-90deg)' }} />
      </button>
    </div>
  );
}

export function CodeStage({ spec, day, busy, submit }: StageProps<'code'>) {
  const key = `${day}.${spec.id}`;
  const [digits, setDigits] = useDraftState<number[]>(`${key}.wheels`, Array(spec.digits).fill(0));
  const [typed, setTyped] = useDraftState(`${key}.typed`, '');
  const [mode, setMode] = useState<'wheels' | 'type'>(spec.wheels ? 'wheels' : 'type');
  const id = useId();
  const groups = spec.format?.split(' ').map((g) => g.length) ?? [spec.digits];
  const letters = spec.alphabet === 'letters';
  const value = mode === 'wheels' ? (letters ? digits.map((d) => LETTERS[d]).join('') : digits.join('')) : typed;
  async function onSubmit(event: FormEvent) {
    event.preventDefault();
    if (letters ? !value.trim() : value.length !== spec.digits) return;
    void audio.play('lock.engage');
    if (await submit(value)) {
      clearDraft(`${key}.wheels`);
      clearDraft(`${key}.typed`);
    }
  }
  let offset = 0;
  return (
    <form className="stage-form" onSubmit={onSubmit}>
      {mode === 'wheels' ? (
        <fieldset className="lock">
          <legend className="field-label">{spec.label}</legend>
          <div className={`lock-plate${letters ? ' lock-plate-letters' : ''}`}>
            {groups.map((length, g) => {
              const start = offset;
              offset += length;
              return (
                <div className="lock-group" key={g}>
                  {Array.from({ length }, (_, i) => start + i).map((index) => (
                    <Wheel
                      key={index}
                      letters={letters}
                      size={letters && spec.digits > 5 ? 'small' : 'large'}
                      value={digits[index] ?? 0}
                      label={`Wheel ${index + 1} of ${spec.digits}`}
                      onChange={(v) => setDigits((prev) => prev.map((d, j) => (j === index ? v : d)))}
                    />
                  ))}
                </div>
              );
            })}
          </div>
          {spec.format ? <p className="lock-format" aria-hidden="true">{spec.format}</p> : null}
          {/* Every lock in the collection checks its own sum: a small engraved counter. */}
          {letters ? null : (
            <p className="lock-sum">
              The wheels add to <strong>{digits.reduce((a, b) => a + b, 0)}</strong>
            </p>
          )}
        </fieldset>
      ) : (
        <>
          <label className="field-label" htmlFor={id}>{spec.label}{spec.format ? ` (${spec.format})` : ''}</label>
          <input
            id={id}
            className="input input-code"
            value={typed}
            onChange={(e) => setTyped(letters ? e.target.value.slice(0, 40) : e.target.value.replace(/\D/g, '').slice(0, spec.digits))}
            inputMode={letters ? 'text' : 'numeric'}
            pattern={letters ? undefined : '[0-9]*'}
            autoComplete="off"
            maxLength={letters ? 40 : spec.digits}
            placeholder={letters ? '' : '0'.repeat(spec.digits)}
            enterKeyHint="done"
          />
        </>
      )}
      <SubmitRow busy={busy} disabled={letters ? !value.trim() : value.length !== spec.digits} label={spec.wheels ? 'Try the lock' : 'Try this answer'}>
        {spec.wheels ? (
          <button type="button" className="btn btn-quiet btn-small" onClick={() => setMode(mode === 'wheels' ? 'type' : 'wheels')}>
            {mode === 'wheels' ? (letters ? 'Type it instead' : 'Type the numbers instead') : 'Use the wheels'}
          </button>
        ) : null}
      </SubmitRow>
    </form>
  );
}

// ---------------------------------------------------------------- Dials (two birth years)

export function DialsStage({ spec, day, busy, submit }: StageProps<'dials'>) {
  const key = `${day}.${spec.id}`;
  const [values, setValues] = useDraftState<Record<string, number[]>>(key, Object.fromEntries(spec.dials.map((d) => [d.id, Array(d.digits).fill(0)])));
  async function onSubmit(event: FormEvent) {
    event.preventDefault();
    const answer = Object.fromEntries(spec.dials.map((d) => [d.id, d.prefix + (values[d.id] ?? []).join('')]));
    if (await submit(answer)) clearDraft(key);
  }
  return (
    <form className="stage-form" onSubmit={onSubmit}>
      <div className="dials">
        {spec.dials.map((dial) => (
          <fieldset key={dial.id} className="dial-card">
            <legend className="field-label">{dial.label}</legend>
            <div className="dial-row">
              <span className="dial-prefix" aria-hidden="true">{dial.prefix}</span>
              {Array.from({ length: dial.digits }, (_, i) => (
                <Wheel
                  key={i}
                  size="small"
                  label={`${dial.label}, digit ${i + 3}`}
                  value={values[dial.id]?.[i] ?? 0}
                  onChange={(v) => setValues((prev) => ({ ...prev, [dial.id]: (prev[dial.id] ?? []).map((d, j) => (j === i ? v : d)) }))}
                />
              ))}
            </div>
            <p className="visually-hidden">Year: {dial.prefix}{(values[dial.id] ?? []).join('')}</p>
          </fieldset>
        ))}
      </div>
      <SubmitRow busy={busy} label="Complete the records" />
    </form>
  );
}

// ---------------------------------------------------------------- Choice

export function ChoiceStage({ spec, day, busy, submit }: StageProps<'choice'>) {
  const [selected, setSelected] = useState<string | null>(null);
  const [text, setText] = useDraftState(`${day}.${spec.id}.text`, '');
  const id = useId();
  async function onSubmit(event: FormEvent) {
    event.preventDefault();
    const answer = selected ?? text.trim();
    if (!answer) return;
    await submit(answer);
  }
  return (
    <form className="stage-form" onSubmit={onSubmit}>
      <div className={`choices choices-${spec.layout ?? 'grid'}`} role="radiogroup" aria-label={spec.prompt}>
        {spec.options.map((option) => (
          <button
            key={option.id}
            type="button"
            role="radio"
            aria-checked={selected === option.id}
            className={`choice${selected === option.id ? ' is-selected' : ''}`}
            onClick={() => {
              setSelected(selected === option.id ? null : option.id);
              setText('');
              void audio.play('ui.tap');
            }}
          >
            <span className="choice-label">{option.label}</span>
            {option.description ? <span className="choice-desc">{option.description}</span> : null}
          </button>
        ))}
      </div>
      {spec.allowText ? (
        <div className="alt-input">
          <label className="field-label" htmlFor={id}>{spec.textLabel ?? 'Or type your answer'}</label>
          <input id={id} className="input" value={text} onChange={(e) => { setText(e.target.value); setSelected(null); }} autoComplete="off" autoCorrect="off" spellCheck={false} />
        </div>
      ) : null}
      <SubmitRow busy={busy} disabled={!selected && !text.trim()} />
    </form>
  );
}

// ---------------------------------------------------------------- Tiles (ordered words)

export function TilesStage({ spec, day, busy, submit }: StageProps<'tiles'>) {
  const [slots, setSlots] = useState<(string | null)[]>(Array(spec.slots).fill(null));
  const [text, setText] = useDraftState(`${day}.${spec.id}.text`, '');
  const id = useId();
  const byId = useMemo(() => new Map(spec.tiles.map((t) => [t.id, t])), [spec.tiles]);
  const place = useCallback((tileId: string, slotIndex?: number) => {
    setSlots((prev) => {
      const next = prev.map((s) => (s === tileId ? null : s));
      const target = slotIndex ?? next.findIndex((s) => s === null);
      if (target < 0) return prev;
      next[target] = tileId;
      return next;
    });
  }, []);
  const onDrop = useCallback((tileId: string, target: string) => {
    if (target.startsWith('slot-')) place(tileId, Number(target.slice(5)));
  }, [place]);
  const dragStart = useDrag(onDrop);
  const filled = slots.every(Boolean);
  async function onSubmit(event: FormEvent) {
    event.preventDefault();
    if (filled) await submit(slots.map((s) => byId.get(s!)!.label));
    else if (text.trim()) await submit(text.trim());
  }
  return (
    <form className="stage-form" onSubmit={onSubmit}>
      <ol className="tile-slots" aria-label="Your answer, in order">
        {slots.map((tileId, index) => (
          <li key={index} className={`tile-slot${tileId ? ' is-filled' : ''}`} data-drop={`slot-${index}`}>
            {tileId ? (
              <button type="button" className="tile tile-placed" aria-label={`${byId.get(tileId)?.label}, position ${index + 1}. Tap to remove.`} onClick={() => { setSlots((p) => p.map((s, j) => (j === index ? null : s))); void audio.play('object.pickup'); }}>
                {byId.get(tileId)?.label}
              </button>
            ) : (
              <span className="tile-slot-empty" aria-label={`Position ${index + 1}, empty`}>{index + 1}</span>
            )}
          </li>
        ))}
      </ol>
      <ul className="tile-pool" aria-label="Pieces">
        {spec.tiles.map((tile) => {
          const used = slots.includes(tile.id);
          return (
            <li key={tile.id}>
              <button
                type="button"
                className={`tile${used ? ' is-used' : ''}`}
                disabled={used}
                onPointerDown={used ? undefined : dragStart(tile.id)}
                onClick={() => { place(tile.id); void audio.play('object.place'); }}
              >
                {tile.label}
              </button>
            </li>
          );
        })}
      </ul>
      {spec.allowText ? (
        <div className="alt-input">
          <label className="field-label" htmlFor={id}>{spec.textLabel ?? 'Or type it'}</label>
          <input id={id} className="input" value={text} onChange={(e) => setText(e.target.value)} autoComplete="off" autoCorrect="off" spellCheck={false} />
        </div>
      ) : null}
      <SubmitRow busy={busy} disabled={!filled && !text.trim()}>
        <button type="button" className="btn btn-quiet btn-small" onClick={() => setSlots(Array(spec.slots).fill(null))} disabled={!slots.some(Boolean)}>Clear</button>
      </SubmitRow>
    </form>
  );
}

// ---------------------------------------------------------------- Placement (pieces into slots)

/** A torn edge profile: horizontal offset (0 to 6) at height t (0 to 1). Matching edges share it. */
function edgeOffset(kind: string, t: number): number {
  switch (kind) {
    case 'zigzag': {
      const k = (t * 5) % 1;
      return (k < 0.5 ? k * 2 : (1 - k) * 2) * 6;
    }
    case 'wave':
      return 3 + 3 * Math.sin(t * Math.PI * 3);
    case 'notch':
      return t > 0.36 && t < 0.64 ? 6 : 0;
    default:
      return 0;
  }
}

/** A piece of torn ticket drawn with its edge shapes, so pieces are matched by eye. */
function TicketPiece({ edges, lines }: { edges: string; lines: string[] }) {
  const [left = 'round', right = 'round'] = edges.split('-');
  const W = 100;
  const H = 72;
  const steps = 40;
  const pts: string[] = [];
  // Right edge, top to bottom: the cut sits 6px in from the right and the profile pushes out.
  for (let i = 0; i <= steps; i++) {
    const t = i / steps;
    pts.push(`${(W - 6 + (right === 'round' ? 6 : edgeOffset(right, t))).toFixed(1)},${(t * H).toFixed(1)}`);
  }
  // Left edge, bottom to top: the same profile, so a matching piece interlocks.
  for (let i = steps; i >= 0; i--) {
    const t = i / steps;
    pts.push(`${(left === 'round' ? 0 : edgeOffset(left, t)).toFixed(1)},${(t * H).toFixed(1)}`);
  }
  const rx = left === 'round' || right === 'round';
  return (
    <svg className="ticket-piece" viewBox={`-1 -1 ${W + 2} ${H + 2}`} aria-hidden="true">
      {rx ? (
        <clipPath id={`tp-${edges}`}>
          <rect x={left === 'round' ? 0 : -20} y="0" width={(right === 'round' ? W : W + 20) - (left === 'round' ? 0 : -20)} height={H} rx="7" />
        </clipPath>
      ) : null}
      <polygon points={pts.join(' ')} className="ticket-piece-body" clipPath={rx ? `url(#tp-${edges})` : undefined} />
      {lines.map((line, i) => (
        <text key={i} x={W / 2} y={18 + i * 22} textAnchor="middle" className={i === 1 ? 'ticket-piece-title' : 'ticket-piece-line'}>
          {line}
        </text>
      ))}
    </svg>
  );
}

function OptionFace({ option }: { option: OptionSpec }) {
  if (option.glyph?.startsWith('edge:')) {
    return (
      <>
        <TicketPiece edges={option.glyph.slice(5)} lines={option.label.split(' / ')} />
        <span className="visually-hidden">{option.label.replace(/ \/ /g, ', ')}. {option.description}</span>
      </>
    );
  }
  if (option.swatch) {
    // A coloured object with a mark on a roundel: a race car and its number.
    return (
      <>
        <span className="piece-swatch" style={{ '--swatch': option.swatch } as React.CSSProperties} aria-hidden="true">
          <Glyph name={option.glyph ?? 'car'} size={46} />
          {option.badge ? <span className="piece-roundel">{option.badge}</span> : null}
        </span>
        <span className="piece-label">{option.label}</span>
        {option.description ? <span className="visually-hidden">, {option.description}</span> : null}
      </>
    );
  }
  return (
    <>
      {option.glyph ? (['star', 'moon', 'home', 'heart'].includes(option.glyph) ? <Seal kind={option.glyph} size={52} /> : <Glyph name={option.glyph} />) : null}
      <span className="piece-label">{option.label}</span>
      {option.description ? <span className="piece-desc">{option.description}</span> : null}
    </>
  );
}

export function PlacementStage({ spec, busy, submit }: StageProps<'placement'>) {
  const [mapping, setMapping] = useState<Record<string, string>>({});
  const [selected, setSelected] = useState<string | null>(null);
  const byId = useMemo(() => new Map(spec.pieces.map((p) => [p.id, p])), [spec.pieces]);
  const emblem = spec.slots.every((s) => s.glyph);
  const ticket = spec.pieces.every((p) => p.glyph?.startsWith('edge:'));
  const swatches = spec.pieces.every((p) => p.swatch);
  const assign = useCallback((pieceId: string, slotId: string) => {
    setMapping((prev) => {
      const next: Record<string, string> = {};
      for (const [k, v] of Object.entries(prev)) if (v !== pieceId && k !== slotId) next[k] = v;
      next[slotId] = pieceId;
      return next;
    });
    setSelected(null);
  }, []);
  const dragStart = useDrag(useCallback((pieceId: string, target: string) => assign(pieceId, target), [assign]));
  const placed = new Set(Object.values(mapping));
  const complete = spec.slots.every((slot) => mapping[slot.id]);
  async function onSubmit(event: FormEvent) {
    event.preventDefault();
    if (!complete) return;
    await submit(mapping);
  }
  return (
    <form className="stage-form" onSubmit={onSubmit}>
      <p className="stage-instruction">{selected ? `Now choose where "${byId.get(selected)?.label}" goes.` : 'Choose a piece, then choose its place. You can also drag.'}</p>
      <ul className={`placement-slots${swatches ? ' placement-swatches' : ''}${emblem ? ' placement-emblem' : ''}${ticket ? ' placement-ticket' : ''}${!emblem && !ticket ? ` placement-count-${spec.slots.length}` : ''}`} aria-label="Places">
        {spec.slots.map((slot) => {
          const piece = mapping[slot.id] ? byId.get(mapping[slot.id]!) : undefined;
          return (
            <li key={slot.id} className={`placement-slot-wrap${slot.glyph ? ` slot-glyph-${slot.glyph}` : ''}`}>
              <button
                type="button"
                className={`placement-slot${piece ? ' is-filled' : ''}${selected ? ' is-ready' : ''}`}
                data-drop={slot.id}
                aria-label={`${slot.label}${piece ? `: ${piece.label}. Tap to remove.` : selected ? '. Tap to place here.' : ', empty'}`}
                onClick={() => {
                  if (selected) {
                    assign(selected, slot.id);
                    void audio.play('object.place');
                  } else if (piece) {
                    setMapping((prev) => {
                      const { [slot.id]: _, ...rest } = prev;
                      return rest;
                    });
                    void audio.play('object.pickup');
                  }
                }}
              >
                {piece ? <OptionFace option={piece} /> : slot.glyph ? <span className="slot-outline"><Glyph name={slot.glyph} size={34} /></span> : <span className="slot-name">{slot.label}</span>}
              </button>
              {!emblem && piece ? <span className="slot-caption" aria-hidden="true">{slot.label}</span> : null}
            </li>
          );
        })}
        {emblem ? <li className="emblem-centre" aria-hidden="true"><Glyph name="key" size={28} /></li> : null}
      </ul>
      <ul className={`placement-pool${ticket ? ' placement-pool-ticket' : ''}${swatches ? ' placement-pool-swatches' : ''}`} aria-label="Pieces">
        {spec.pieces.map((piece) => (
          <li key={piece.id}>
            <button
              type="button"
              className={`piece${selected === piece.id ? ' is-selected' : ''}${placed.has(piece.id) ? ' is-placed' : ''}`}
              aria-pressed={selected === piece.id}
              onPointerDown={dragStart(piece.id)}
              onClick={() => {
                setSelected(selected === piece.id ? null : piece.id);
                void audio.play('object.pickup');
              }}
            >
              <OptionFace option={piece} />
              {placed.has(piece.id) ? <span className="visually-hidden"> (placed)</span> : null}
            </button>
          </li>
        ))}
      </ul>
      <SubmitRow busy={busy} disabled={!complete} label={emblem ? 'Set the seals' : 'Check the order'} />
    </form>
  );
}

// ---------------------------------------------------------------- Sorting (items into bins)

export function SortingStage({ spec, busy, submit }: StageProps<'sorting'>) {
  const [mapping, setMapping] = useState<Record<string, string>>({});
  const [cursor, setCursor] = useState(0);
  const [flying, setFlying] = useState<number | null>(null);
  const reduced = useReducedMotion();
  const unsorted = spec.items.filter((item) => !mapping[item.id]);
  const current = unsorted.length ? unsorted[Math.min(cursor, unsorted.length - 1)]! : null;
  const complete = spec.items.every((item) => mapping[item.id]);
  const desks = spec.look === 'desks';
  const noun = desks ? 'item' : 'card';

  const file = useCallback(
    (itemId: string, binId: string) => {
      const binIndex = spec.bins.findIndex((b) => b.id === binId);
      void audio.play('object.place');
      const commit = () => {
        setMapping((prev) => ({ ...prev, [itemId]: binId }));
        setFlying(null);
      };
      if (reduced) commit();
      else {
        setFlying(binIndex);
        window.setTimeout(commit, 320);
      }
    },
    [spec.bins, reduced],
  );
  const dragStart = useDrag(file);

  function takeBack(itemId: string) {
    setMapping((prev) => {
      const { [itemId]: _, ...rest } = prev;
      return rest;
    });
    void audio.play('object.pickup');
  }

  async function onSubmit(event: FormEvent) {
    event.preventDefault();
    if (complete) await submit(mapping);
  }

  return (
    <form className={`stage-form${desks ? ' look-desks' : ''}`} onSubmit={onSubmit}>
      <div className="drawers">
        {spec.bins.map((bin) => {
          const filed = spec.items.filter((item) => mapping[item.id] === bin.id);
          return (
            <section key={bin.id} className="drawer" aria-label={bin.label}>
              <button
                type="button"
                className="drawer-front"
                data-drop={bin.id}
                disabled={!current}
                onClick={() => current && file(current.id, bin.id)}
                aria-label={current ? `Put the ${noun} on ${bin.label}` : bin.label}
              >
                <span className="drawer-label">{bin.label}</span>
                <span className="drawer-pull" aria-hidden="true" />
                <span className="drawer-count">{filed.length} {filed.length === 1 ? noun : `${noun}s`}</span>
              </button>
              {filed.length ? (
                <ul className="drawer-cards" aria-label={`Filed under ${bin.label}`}>
                  {filed.map((item) => (
                    <li key={item.id}>
                      <button type="button" className="drawer-tab" onClick={() => takeBack(item.id)} aria-label={`${item.label} Take it back out.`}>
                        {item.label}
                      </button>
                    </li>
                  ))}
                </ul>
              ) : null}
            </section>
          );
        })}
      </div>

      {current ? (
        <div className="catalogue" aria-live="polite">
          {desks ? null : <p className="catalogue-count">From the box: {spec.items.length - unsorted.length + 1} of {spec.items.length}</p>}
          <div
            className={`catalogue-card${flying !== null ? ` is-filing-${flying === 0 ? 'left' : 'right'}` : ''}`}
            onPointerDown={dragStart(current.id)}
            key={current.id}
          >
            {desks ? (
              <p className="bag-header" aria-hidden="true">
                <span className="bag-stamp">Evidence</span>
                <span className="bag-number">Item {spec.items.length - unsorted.length + 1} of {spec.items.length}</span>
              </p>
            ) : (
              <span className="catalogue-card-rule" aria-hidden="true" />
            )}
            <p className="catalogue-card-text">{current.label}</p>
          </div>
          <div className="catalogue-actions">
            {spec.bins.map((bin, i) => (
              <button key={bin.id} type="button" className="btn btn-secondary catalogue-file" onClick={() => file(current.id, bin.id)}>
                {i === 0 ? <Glyph name="back" size={16} /> : null}
                <span className="visually-hidden">{desks ? `Put it on ${bin.label}` : `File under ${bin.label}`}</span>
                <span aria-hidden="true">{bin.short ?? bin.label}</span>
                {i === 1 ? <Glyph name="next" size={16} /> : null}
              </button>
            ))}
          </div>
          {unsorted.length > 1 ? (
            <button type="button" className="btn btn-quiet btn-small" onClick={() => { setCursor((c) => (c + 1) % unsorted.length); void audio.play('paper.rustle', { gain: 0.5 }); }}>
              {desks ? 'Look at the next bag first' : 'Look at the next card first'}
            </button>
          ) : null}
        </div>
      ) : (
        <p className="catalogue-empty">
          {desks ? 'Every bag is back on a desk. Tap one on a desk to take it back.' : 'The box is empty. Every card is filed: tap a card in a drawer to take it back out.'}
        </p>
      )}
      <SubmitRow busy={busy} disabled={!complete} label={desks ? 'Close the case' : 'Close the box'} />
    </form>
  );
}

// ---------------------------------------------------------------- Fields (structured choices)

export function FieldsStage({ spec, day, busy, submit }: StageProps<'fields'>) {
  const [values, setValues] = useState<Record<string, string>>({});
  const [freeText, setFreeText] = useDraftState(`${day}.${spec.id}.free`, '');
  const [mode, setMode] = useState<'build' | 'write'>('build');
  const id = useId();
  const complete = spec.fields.every((f) => values[f.id]);
  async function onSubmit(event: FormEvent) {
    event.preventDefault();
    if (mode === 'write') {
      if (freeText.trim()) await submit(freeText.trim());
    } else if (complete) {
      await submit(values);
    }
  }
  return (
    <form className="stage-form" onSubmit={onSubmit}>
      {mode === 'build' ? (
        spec.sentence ? (
          <p className="sentence">
            {spec.fields.map((field) => (
              <label key={field.id} className="sentence-slot">
                <span className="visually-hidden">{field.label}</span>
                {field.type === 'choice' ? (
                  <select className="select" value={values[field.id] ?? ''} onChange={(e) => { setValues((p) => ({ ...p, [field.id]: e.target.value })); void audio.play('ui.tap'); }}>
                    <option value="" disabled>{field.label}…</option>
                    {field.options.map((o) => <option key={o.id} value={o.id}>{o.label}</option>)}
                  </select>
                ) : null}
              </label>
            ))}
            <span aria-hidden="true">.</span>
          </p>
        ) : (
          spec.fields.map((field) => (
            <fieldset key={field.id} className="field-group">
              <legend className="field-label">{field.label}</legend>
              {field.type === 'choice' ? (
                <div className="choices choices-grid" role="radiogroup" aria-label={field.label}>
                  {field.options.map((o) => (
                    <button
                      key={o.id}
                      type="button"
                      role="radio"
                      aria-checked={values[field.id] === o.id}
                      className={`choice choice-ticket${values[field.id] === o.id ? ' is-selected' : ''}`}
                      onClick={() => { setValues((p) => ({ ...p, [field.id]: o.id })); void audio.play('paper.rustle'); }}
                    >
                      <span className="choice-label">{o.label}</span>
                    </button>
                  ))}
                </div>
              ) : (
                <input className="input" value={values[field.id] ?? ''} onChange={(e) => setValues((p) => ({ ...p, [field.id]: e.target.value }))} />
              )}
            </fieldset>
          ))
        )
      ) : (
        <div className="alt-input">
          <label className="field-label" htmlFor={id}>{spec.textAlternative?.label}</label>
          <input id={id} className="input" value={freeText} onChange={(e) => setFreeText(e.target.value)} autoComplete="off" spellCheck={false} />
        </div>
      )}
      <SubmitRow busy={busy} disabled={mode === 'build' ? !complete : !freeText.trim()}>
        {spec.textAlternative ? (
          <button type="button" className="btn btn-quiet btn-small" onClick={() => setMode(mode === 'build' ? 'write' : 'build')}>
            {mode === 'build' ? 'Write it instead' : 'Build the sentence'}
          </button>
        ) : null}
      </SubmitRow>
    </form>
  );
}

// ---------------------------------------------------------------- Date (calendar picker)

const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

export function DateStage({ spec, day, busy, submit }: StageProps<'date'>) {
  const [month, setMonth] = useState(1);
  const [picked, setPicked] = useState<{ day: number; month: number } | null>(null);
  const [text, setText] = useDraftState(`${day}.${spec.id}.text`, '');
  const id = useId();
  const daysInMonth = new Date(Date.UTC(spec.year, month, 0)).getUTCDate();
  const firstWeekday = (new Date(Date.UTC(spec.year, month - 1, 1)).getUTCDay() + 6) % 7; // Monday first
  async function onSubmit(event: FormEvent) {
    event.preventDefault();
    if (picked) await submit(picked);
    else if (text.trim()) await submit(text.trim());
  }
  return (
    <form className="stage-form" onSubmit={onSubmit}>
      <div className="calendar-picker" aria-label={spec.label}>
        <div className="calendar-picker-head">
          <button type="button" className="icon-button" aria-label="Previous month" onClick={() => { setMonth(month === 1 ? 12 : month - 1); void audio.play('paper.rustle'); }}>
            <Glyph name="back" />
          </button>
          <p className="calendar-picker-title" aria-live="polite">{MONTHS[month - 1]} {spec.year}</p>
          <button type="button" className="icon-button" aria-label="Next month" onClick={() => { setMonth(month === 12 ? 1 : month + 1); void audio.play('paper.rustle'); }}>
            <Glyph name="next" />
          </button>
        </div>
        <div className="calendar-picker-grid" role="grid" aria-label={`${MONTHS[month - 1]} ${spec.year}`}>
          {['M', 'T', 'W', 'T', 'F', 'S', 'S'].map((d, i) => <span key={i} className="cal-dow" aria-hidden="true">{d}</span>)}
          {Array.from({ length: firstWeekday }, (_, i) => <span key={`b${i}`} aria-hidden="true" />)}
          {Array.from({ length: daysInMonth }, (_, i) => i + 1).map((d) => {
            const isPicked = picked?.day === d && picked.month === month;
            return (
              <button
                key={d}
                type="button"
                className={`cal-day${isPicked ? ' is-selected' : ''}`}
                aria-pressed={isPicked}
                aria-label={`${d} ${MONTHS[month - 1]}`}
                onClick={() => { setPicked({ day: d, month }); setText(''); void audio.play('ui.tap'); }}
              >
                {d}
              </button>
            );
          })}
        </div>
      </div>
      <div className="alt-input">
        <label className="field-label" htmlFor={id}>Or type the date</label>
        <input id={id} className="input" value={text} placeholder="For example, 14 February" onChange={(e) => { setText(e.target.value); setPicked(null); }} autoComplete="off" />
      </div>
      <SubmitRow busy={busy} disabled={!picked && !text.trim()} label={picked ? `Choose ${picked.day} ${MONTHS[picked.month - 1]}` : 'Try this date'} />
    </form>
  );
}

// ---------------------------------------------------------------- Select many (evidence board)

export function SelectManyStage({ spec, busy, submit }: StageProps<'select-many'>) {
  const [chosen, setChosen] = useState<string[]>([]);
  async function onSubmit(event: FormEvent) {
    event.preventDefault();
    if (chosen.length > 0) await submit(chosen);
  }
  return (
    <form className="stage-form" onSubmit={onSubmit}>
      <div className="board">
        <div className="board-centre" aria-hidden="true">
          <Glyph name="magnifier" size={28} />
          <span>{spec.centreLabel}</span>
        </div>
        <ul className="board-cards">
          {spec.options.map((option, index) => {
            const on = chosen.includes(option.id);
            return (
              <li key={option.id} className={`board-card-wrap pin-${index % 4}`}>
                <button
                  type="button"
                  className={`board-card${on ? ' is-on' : ''}`}
                  aria-pressed={on}
                  onClick={() => {
                    setChosen(on ? chosen.filter((c) => c !== option.id) : [...chosen, option.id]);
                    void audio.play(on ? 'object.pickup' : 'object.place');
                  }}
                >
                  <span className="board-thread" aria-hidden="true" />
                  <span className="board-card-title">{option.label}</span>
                  {option.description ? <span className="board-card-desc">{option.description}</span> : null}
                </button>
              </li>
            );
          })}
        </ul>
      </div>
      <p className="stage-instruction" aria-live="polite">{chosen.length} {chosen.length === 1 ? 'clue' : 'clues'} connected to the Curator.</p>
      <SubmitRow busy={busy} disabled={chosen.length === 0} label="Connect the evidence" />
    </form>
  );
}

// ---------------------------------------------------------------- Compare (spot the altered record)

export function CompareStage({ spec, day, busy, submit }: StageProps<'compare'>) {
  const [field, setField] = useState<string | null>(null);
  const [value, setValue] = useDraftState(`${day}.${spec.id}`, '');
  const id = useId();
  async function onSubmit(event: FormEvent) {
    event.preventDefault();
    if (field && value.trim()) await submit({ field, value: value.trim() });
  }
  return (
    <form className="stage-form" onSubmit={onSubmit}>
      <div className="compare">
        <Paper variant="record" className="record" label={spec.left.title} seed={`compare-left-${spec.id}`} curl="left">
          <p className="record-kicker">{spec.left.caption}</p>
          <h3>{spec.left.title}</h3>
          <dl className="record-fields">
            {spec.left.fields.map((f) => (
              <div key={f.id}><dt>{f.label}</dt><dd>{f.value}</dd></div>
            ))}
          </dl>
        </Paper>
        <Paper variant="record" className="record record-copy" label={spec.right.title} seed={`compare-right-${spec.id}`} curl="right" tilt={0.6}>
          <p className="record-kicker">{spec.right.caption}</p>
          <h3>{spec.right.title}</h3>
          <div className="record-fields" role="radiogroup" aria-label="Select the altered line">
            {spec.right.fields.map((f) => (
              <button
                key={f.id}
                type="button"
                role="radio"
                aria-checked={field === f.id}
                className={`record-line${field === f.id ? ' is-selected' : ''}`}
                onClick={() => { setField(f.id); void audio.play('object.inspect'); }}
              >
                <span className="record-line-label">{f.label}</span>
                <span className="record-line-value">{f.value}</span>
              </button>
            ))}
          </div>
        </Paper>
      </div>
      <div className="alt-input">
        <label className="field-label" htmlFor={id}>{spec.valueLabel}</label>
        <input id={id} className="input" value={value} onChange={(e) => setValue(e.target.value)} autoComplete="off" inputMode="text" disabled={!field} placeholder={field ? '' : 'Select a line first'} />
      </div>
      <SubmitRow busy={busy} disabled={!field || !value.trim()} label="Correct the record" />
    </form>
  );
}

// ---------------------------------------------------------------- Evidence slots

export function EvidenceSlotsStage({ spec, day, busy, submit }: StageProps<'evidence-slots'>) {
  const [archive, setArchive] = useState<EvidenceSummary[]>([]);
  const [values, setValues] = useState<Record<string, { evidence?: string; text?: string }>>({});
  const [picking, setPicking] = useState<string | null>(null);
  const [typing, setTyping] = useState<Record<string, boolean>>({});
  const k = useCipherKey();
  useEffect(() => {
    api<ArchiveResponse>('/api/archive').then((a) => setArchive(a.evidence)).catch(() => setArchive([]));
  }, []);
  const byId = new Map(archive.map((e) => [e.id, e]));
  const placed = new Set(Object.values(values).map((v) => v.evidence).filter(Boolean));
  const complete = spec.slots.every((s) => values[s.id]?.evidence || values[s.id]?.text?.trim());
  const set = (id: string, v: { evidence?: string; text?: string }) => setValues((p) => ({ ...p, [id]: v }));
  async function onSubmit(event: FormEvent) {
    event.preventDefault();
    if (complete) await submit(values);
  }
  return (
    <form className="stage-form" onSubmit={onSubmit}>
      <p className="evidence-slots-lede">Read each label through the wheel above, then choose the piece of evidence it describes.</p>
      <ul className="evidence-slots">
        {spec.slots.map((slot) => {
          const v = values[slot.id];
          const ev = v?.evidence ? byId.get(v.evidence) : undefined;
          const label = slot.hint ? decodeLine(slot.hint, k, shiftUnder(k)).text : null;
          return (
            <li key={slot.id} className={`evidence-slot${ev || v?.text?.trim() ? ' is-filled' : ''}`}>
              <p className="evidence-slot-label">{slot.label}</p>
              {label ? <p className="evidence-slot-hint" aria-live="polite">{label}</p> : null}
              {ev ? (
                <div className="evidence-slot-placed">
                  <span className="evidence-chip is-placed">
                    <Glyph name={ev.glyph ?? 'note'} size={18} /> {ev.title}
                  </span>
                  <button type="button" className="btn btn-quiet btn-small" onClick={() => set(slot.id, {})} aria-label={`Take ${ev.title} out of the ${slot.label.toLowerCase()}`}>
                    Change
                  </button>
                </div>
              ) : typing[slot.id] ? (
                <div className="evidence-slot-type">
                  <label className="field-label" htmlFor={`${day}-${slot.id}`}>What does the evidence show?</label>
                  <input
                    id={`${day}-${slot.id}`}
                    className="input"
                    inputMode={slot.inputMode ?? 'text'}
                    value={v?.text ?? ''}
                    onChange={(e) => set(slot.id, { text: e.target.value })}
                    autoComplete="off"
                  />
                  <button type="button" className="btn btn-quiet btn-small" onClick={() => { setTyping((p) => ({ ...p, [slot.id]: false })); set(slot.id, {}); }}>
                    Choose from the Archive instead
                  </button>
                </div>
              ) : (
                <>
                  <div className="evidence-slot-actions">
                    <button type="button" className="btn btn-secondary btn-small" aria-expanded={picking === slot.id} onClick={() => setPicking(picking === slot.id ? null : slot.id)}>
                      {picking === slot.id ? 'Close the Archive' : 'Choose from the Archive'}
                    </button>
                    <button type="button" className="btn btn-quiet btn-small" onClick={() => { setTyping((p) => ({ ...p, [slot.id]: true })); setPicking(null); }}>
                      Type it instead
                    </button>
                  </div>
                  {picking === slot.id ? (
                    <ul className="evidence-picker" aria-label={`Evidence for the ${slot.label.toLowerCase()}`}>
                      {archive.filter((item) => !placed.has(item.id)).map((item) => (
                        <li key={item.id}>
                          <button type="button" className="evidence-chip" onClick={() => { set(slot.id, { evidence: item.id }); setPicking(null); void audio.play('object.place'); }}>
                            <Glyph name={item.glyph ?? 'note'} size={18} /> {item.title}
                          </button>
                        </li>
                      ))}
                    </ul>
                  ) : null}
                </>
              )}
            </li>
          );
        })}
      </ul>
      <SubmitRow busy={busy} disabled={!complete} label="Try the lock" />
    </form>
  );
}
