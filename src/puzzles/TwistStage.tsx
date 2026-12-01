import { useState, type FormEvent } from 'react';
import { audio } from '../audio/engine';
import { Glyph } from '../components/Glyph';
import { announce } from '../components/ui';
import { SubmitRow, type StageProps } from './stages';

/** Rubik's-style sticker colours, assigned per tile so the face looks like a real cube. */
const STICKERS = ['#f4f1e8', '#e8c33a', '#b5302a', '#d9762b', '#2f5f9e', '#3d8a4f'];

type Move = { kind: 'row' | 'col'; index: number; dir: 1 | -1 };

function apply(tiles: string[], size: number, move: Move): string[] {
  const next = [...tiles];
  if (move.kind === 'row') {
    const row = tiles.slice(move.index * size, move.index * size + size);
    for (let c = 0; c < size; c++) next[move.index * size + ((c + move.dir + size) % size)] = row[c]!;
  } else {
    const col = Array.from({ length: size }, (_, r) => tiles[r * size + move.index]!);
    for (let r = 0; r < size; r++) next[((r + move.dir + size) % size) * size + move.index] = col[r]!;
  }
  return next;
}

/**
 * A cube face: slide any row left or right, or any column up or down, with wrap-around, exactly
 * like turning one layer of a Rubik's cube seen face-on. Undo and start again are always there.
 */
export function TwistStage({ spec, busy, submit }: StageProps<'twist'>) {
  const size = spec.size;
  const start = spec.tiles.map((t) => t.id);
  const [tiles, setTiles] = useState(start);
  const [history, setHistory] = useState<string[][]>([]);
  const label = (id: string) => spec.tiles.find((t) => t.id === id)?.label ?? '';
  const colour = (id: string) => STICKERS[spec.tiles.findIndex((t) => t.id === id) % STICKERS.length]!;

  const rowsText = (t: string[]) =>
    Array.from({ length: size }, (_, r) => t.slice(r * size, r * size + size).map(label).join(' ')).join(', ');

  function move(m: Move) {
    const next = apply(tiles, size, m);
    setHistory((h) => [...h, tiles]);
    setTiles(next);
    void audio.play('object.rotate', { gain: 0.8 });
    announce(`Rows now read: ${rowsText(next)}.`);
  }

  async function onSubmit(event: FormEvent) {
    event.preventDefault();
    await submit(tiles.map(label));
  }

  const arrow = (m: Move, name: string, rotate: number, area: string) => (
    <button
      key={`${m.kind}${m.index}${m.dir}`}
      type="button"
      className="twist-arrow"
      style={{ gridArea: area }}
      aria-label={name}
      onClick={() => move(m)}
    >
      <Glyph name="back" size={16} style={{ transform: `rotate(${rotate}deg)` }} />
    </button>
  );

  return (
    <form className="stage-form" onSubmit={onSubmit}>
      <p className="stage-instruction">Use the arrows to slide a row or a column. Whatever slides off one end comes back on the other.</p>
      <div className="twist" style={{ gridTemplateColumns: `36px repeat(${size}, 1fr) 36px`, gridTemplateRows: `36px repeat(${size}, 1fr) 36px` }}>
        {Array.from({ length: size }, (_, c) => arrow({ kind: 'col', index: c, dir: -1 }, `Slide column ${c + 1} up`, 90, `1 / ${c + 2}`))}
        {Array.from({ length: size }, (_, c) => arrow({ kind: 'col', index: c, dir: 1 }, `Slide column ${c + 1} down`, -90, `${size + 2} / ${c + 2}`))}
        {Array.from({ length: size }, (_, r) => arrow({ kind: 'row', index: r, dir: -1 }, `Slide row ${r + 1} left`, 0, `${r + 2} / 1`))}
        {Array.from({ length: size }, (_, r) => arrow({ kind: 'row', index: r, dir: 1 }, `Slide row ${r + 1} right`, 180, `${r + 2} / ${size + 2}`))}
        <div className="twist-face" style={{ gridArea: `2 / 2 / ${size + 2} / ${size + 2}`, gridTemplateColumns: `repeat(${size}, 1fr)` }} role="img" aria-label={`Cube face. Rows read: ${rowsText(tiles)}.`}>
          {tiles.map((id) => (
            <span key={id} className="twist-tile" style={{ background: colour(id) }} aria-hidden="true">
              {label(id)}
            </span>
          ))}
        </div>
      </div>
      <SubmitRow busy={busy} label="These are the words">
        <button
          type="button"
          className="btn btn-quiet btn-small"
          disabled={!history.length}
          onClick={() => {
            const prev = history[history.length - 1];
            if (!prev) return;
            setTiles(prev);
            setHistory((h) => h.slice(0, -1));
            void audio.play('ui.back');
            announce(`Undone. Rows read: ${rowsText(prev)}.`);
          }}
        >
          Undo
        </button>
        <button
          type="button"
          className="btn btn-quiet btn-small"
          disabled={!history.length}
          onClick={() => {
            setTiles(start);
            setHistory([]);
            void audio.play('paper.rustle', { gain: 0.5 });
            announce(`Back to the start. Rows read: ${rowsText(start)}.`);
          }}
        >
          Start again
        </button>
      </SubmitRow>
    </form>
  );
}
