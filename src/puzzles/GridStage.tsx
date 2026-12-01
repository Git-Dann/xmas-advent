import { useMemo, useRef, useState, type FormEvent, type KeyboardEvent } from 'react';
import { audio } from '../audio/engine';
import { announce } from '../components/ui';
import { SubmitRow, type StageProps } from './stages';

/**
 * Thread grid: a red thread runs from the start cell. Tap a neighbouring cell (up, down, left or
 * right) to extend it, tap the last cell to take it back, or tap an earlier cell to cut back to
 * it. Arrow keys move focus; Enter or Space threads the focused cell. The server checks the path.
 */
export function GridStage({ spec, busy, submit }: StageProps<'grid'>) {
  const [path, setPath] = useState<string[]>([spec.start]);
  const [shake, setShake] = useState<string | null>(null);
  const cellRefs = useRef(new Map<string, HTMLButtonElement>());
  const byId = useMemo(() => new Map(spec.cells.map((c) => [c.id, c])), [spec.cells]);
  const pos = useMemo(() => new Map(spec.cells.map((c, i) => [c.id, { r: Math.floor(i / spec.cols), c: i % spec.cols }])), [spec.cells, spec.cols]);

  const describe = (ids: string[]) => ids.map((id) => byId.get(id)?.label ?? id).join(', ');

  function tap(id: string) {
    const last = path[path.length - 1]!;
    const index = path.indexOf(id);
    if (id === last) {
      if (path.length === 1) return;
      const next = path.slice(0, -1);
      setPath(next);
      void audio.play('object.pickup', { gain: 0.6 });
      announce(`Thread taken back. It passes through ${next.length} ${next.length === 1 ? 'cell' : 'cells'}: ${describe(next)}.`);
      return;
    }
    if (index >= 0) {
      const next = path.slice(0, index + 1);
      setPath(next);
      void audio.play('object.pickup', { gain: 0.6 });
      announce(`Thread cut back to ${byId.get(id)?.label}.`);
      return;
    }
    const a = pos.get(last)!;
    const b = pos.get(id)!;
    if (Math.abs(a.r - b.r) + Math.abs(a.c - b.c) !== 1) {
      setShake(id);
      window.setTimeout(() => setShake(null), 380);
      void audio.play('ui.tap', { gain: 0.4 });
      announce('The thread can only reach a square next to its end: up, down, left or right.');
      return;
    }
    const next = [...path, id];
    setPath(next);
    void audio.play('object.place', { gain: 0.7 });
    announce(`Thread passes through ${next.length} cells: ${describe(next)}.`);
  }

  function onKeyDown(event: KeyboardEvent<HTMLButtonElement>, id: string) {
    const p = pos.get(id)!;
    const moves: Record<string, [number, number]> = { ArrowUp: [-1, 0], ArrowDown: [1, 0], ArrowLeft: [0, -1], ArrowRight: [0, 1] };
    const move = moves[event.key];
    if (!move) return;
    event.preventDefault();
    const r = Math.min(spec.rows - 1, Math.max(0, p.r + move[0]));
    const c = Math.min(spec.cols - 1, Math.max(0, p.c + move[1]));
    const target = spec.cells[r * spec.cols + c];
    if (target) cellRefs.current.get(target.id)?.focus();
  }

  async function onSubmit(event: FormEvent) {
    event.preventDefault();
    if (path.length < 2) return;
    await submit(path);
  }

  // Thread geometry in a 0..100 box: cell centres, or the pins at the top of each card on a board.
  const pinY = spec.cells.some((c) => c.title) ? 0.12 : 0.5;
  const points = path
    .map((id) => pos.get(id))
    .filter((p): p is { r: number; c: number } => Boolean(p))
    .map((p) => `${((p.c + 0.5) / spec.cols) * 100},${((p.r + pinY) / spec.rows) * 100}`)
    .join(' ');

  return (
    <form className="stage-form" onSubmit={onSubmit}>
      <p className="stage-instruction">Tap a square next to the end of the thread to extend it. Tap the end again to take a step back.</p>
      <div className="thread-grid-wrap">
        <div className="thread-grid" role="grid" aria-label={spec.prompt} style={{ gridTemplateColumns: `repeat(${spec.cols}, 1fr)` }}>
          {Array.from({ length: spec.rows }, (_, r) => (
            <div role="row" key={r} className="thread-row">
              {spec.cells.slice(r * spec.cols, (r + 1) * spec.cols).map((cell) => {
                const onPath = path.includes(cell.id);
                const isEnd = path[path.length - 1] === cell.id;
                return (
                  <div role="gridcell" key={cell.id} className="thread-gridcell">
                    <button
                      type="button"
                      ref={(el) => {
                        if (el) cellRefs.current.set(cell.id, el);
                        else cellRefs.current.delete(cell.id);
                      }}
                      className={`thread-cell terrain-${cell.terrain ?? 'plain'}${cell.title ? ' has-title' : ''}${onPath ? ' is-threaded' : ''}${isEnd ? ' is-end' : ''}${shake === cell.id ? ' is-shaking' : ''}`}
                      aria-pressed={onPath}
                      aria-label={`${cell.label}${cell.id === spec.start ? ' (start)' : ''}${onPath ? ', threaded' : ''}`}
                      onClick={() => tap(cell.id)}
                      onKeyDown={(e) => onKeyDown(e, cell.id)}
                    >
                      {cell.image ? <img className="thread-cell-image" src={cell.image} alt="" draggable={false} /> : null}
                      {cell.stamp ? <span className="thread-cell-stamp" aria-hidden="true">{cell.stamp}</span> : null}
                      {cell.title ? <span className="thread-cell-title" aria-hidden="true">{cell.title}</span> : null}
                      {cell.terrain === 'gate' ? <span className="thread-cell-gate" aria-hidden="true" /> : null}
                      {cell.terrain === 'pine' && !cell.image ? (
                        <svg className="thread-cell-pine" viewBox="0 0 24 24" aria-hidden="true">
                          <path d="M12 2 6.5 9.5h3L5 15h4l-4.5 5.5h15L15 15h4l-4.5-5.5h3z M11 20.5h2V23h-2z" />
                        </svg>
                      ) : null}
                    </button>
                  </div>
                );
              })}
            </div>
          ))}
        </div>
        <svg className="thread-line" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
          <polyline points={points} />
        </svg>
      </div>
      {spec.cells.some((c) => c.detail) ? (
        <ol className="thread-legend" aria-label="The cards on the board">
          {spec.cells.map((cell) => (
            <li key={cell.id} className={path.includes(cell.id) ? 'is-threaded' : undefined}>
              {cell.stamp ? <span className="thread-legend-stamp" aria-label={`stamped ${cell.stamp}`}>{cell.stamp}</span> : null}
              <span className="thread-legend-title">{cell.title}</span>
              <span className="thread-legend-detail">{cell.detail}</span>
            </li>
          ))}
        </ol>
      ) : null}
      <SubmitRow busy={busy} disabled={path.length < 2} label="Follow this trail">
        <button
          type="button"
          className="btn btn-quiet btn-small"
          disabled={path.length < 2}
          onClick={() => {
            setPath([spec.start]);
            void audio.play('paper.rustle', { gain: 0.5 });
            announce('Thread cleared back to the start.');
          }}
        >
          Clear the thread
        </button>
      </SubmitRow>
    </form>
  );
}
