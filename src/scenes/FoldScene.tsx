import { useEffect, useState } from 'react';
import { audio } from '../audio/engine';
import { Button, announce } from '../components/ui';
import { Paper } from '../components/Paper';
import { useReducedMotion } from '../lib/prefs';
import type { SceneProps } from './scenes';

/**
 * Fold-in card: each line is printed across the same columns, with dotted creases between them.
 * Choose two creases to bring together; the columns between them fold away and the outer
 * columns meet. Nothing is validated here: the stage after it checks the answer.
 */
export function FoldScene({ scene, onReady }: SceneProps<'fold'>) {
  const [first, setFirst] = useState<number | null>(null);
  const [fold, setFold] = useState<[number, number] | null>(null);
  const reduced = useReducedMotion();
  const segments = scene.lines[0]?.length ?? 0;

  useEffect(() => {
    onReady();
  }, [onReady]);

  // Crease k sits between segment k and segment k + 1 (both 0-indexed creases and segments).
  const hiddenSeg = (s: number) => fold !== null && s > fold[0] && s <= fold[1];
  const hiddenCrease = (k: number) => fold !== null && k > fold[0] && k <= fold[1];

  function choose(k: number) {
    if (fold) return;
    if (first === null) {
      setFirst(k);
      void audio.play('paper.rustle', { gain: 0.5 });
      announce(`${scene.creases[k]} chosen. Now choose the crease to bring it to.`);
      return;
    }
    if (first === k) {
      setFirst(null);
      announce('Crease let go.');
      return;
    }
    const pair: [number, number] = first < k ? [first, k] : [k, first];
    setFold(pair);
    setFirst(null);
    void audio.play('letter.unfold');
    const read = scene.lines.map((line) => line.filter((_, s) => !(s > pair[0] && s <= pair[1])).join('').replace(/\s+/g, ' ').trim());
    announce(`Folded. The card now reads: ${read.join(' / ')}.`);
  }

  const columns: string[] = [];
  for (let s = 0; s < segments; s++) {
    columns.push(hiddenSeg(s) ? '0px' : 'auto');
    if (s < segments - 1) columns.push(hiddenCrease(s) ? '0px' : '22px');
  }

  return (
    <div className={`fold-scene${fold ? ' is-folded' : ''}${reduced ? ' is-instant' : ''}`}>
      <Paper variant="card" seed="fold-card" curl="none" className="fold-card" label={scene.title}>
        <p className="fold-title">{scene.title}</p>
        <div className="fold-grid" style={{ gridTemplateColumns: columns.join(' ') }}>
          {scene.creases.map((name, k) => (
            <button
              key={`b${k}`}
              type="button"
              className={`fold-crease-button${first === k ? ' is-chosen' : ''}${fold && (fold[0] === k) ? ' is-fold' : ''}`}
              style={{ gridColumn: 2 * k + 2, gridRow: 1, display: hiddenCrease(k) ? 'none' : undefined }}
              aria-pressed={first === k}
              disabled={Boolean(fold)}
              onClick={() => choose(k)}
            >
              <span className="visually-hidden">{name}</span>
              <span aria-hidden="true">{k + 1}</span>
            </button>
          ))}
          {scene.creases.map((_, k) => (
            <span
              key={`c${k}`}
              className={`fold-crease${fold && fold[0] === k ? ' is-fold' : ''}`}
              aria-hidden="true"
              style={{ gridColumn: 2 * k + 2, gridRow: `2 / span ${scene.lines.length}`, display: hiddenCrease(k) ? 'none' : undefined }}
            />
          ))}
          {scene.lines.map((line, r) =>
            line.map((seg, s) => (
              <span
                key={`${r}-${s}`}
                className={`fold-seg${hiddenSeg(s) ? ' is-hidden' : ''}`}
                style={{ gridColumn: 2 * s + 1, gridRow: r + 2, display: hiddenSeg(s) ? 'none' : undefined }}
                aria-hidden={hiddenSeg(s)}
              >
                {seg.trim()}
              </span>
            )),
          )}
        </div>
      </Paper>
      <p className="fold-caption">{fold ? 'The card is folded.' : first !== null ? 'Now choose the crease to bring it to.' : 'Tap a numbered crease, then another, to fold them together.'}</p>
      {fold ? (
        <Button
          variant="secondary"
          sound={null}
          onClick={() => {
            setFold(null);
            void audio.play('paper.rustle');
            announce('Unfolded.');
          }}
        >
          Unfold the card
        </Button>
      ) : null}
    </div>
  );
}
