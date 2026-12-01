import { useEffect, useState, type CSSProperties } from 'react';
import { audio } from '../audio/engine';
import { Button, announce } from '../components/ui';
import type { SceneProps } from './scenes';

/** Rotate a 0-indexed hole a quarter turn clockwise on an n by n card. */
function turn([r, c]: [number, number], n: number): [number, number] {
  return [c, n - 1 - r];
}

function Mark({ kind }: { kind: string }) {
  if (kind === 'door') {
    return (
      <svg viewBox="0 0 10 10" aria-hidden="true">
        <path d="M2.5 9.5V4a2.5 2.5 0 015 0v5.5z" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 10 10" aria-hidden="true">
      <path d="M5 0.6 6.2 3.8 9.6 3.9 6.9 6 7.9 9.3 5 7.4 2.1 9.3 3.1 6 0.4 3.9 3.8 3.8Z" />
    </svg>
  );
}

/**
 * The windowed card: lay a card with square windows over a document, turn it, and read what the
 * windows show. The scene never says which way is right; the stage after it checks the words.
 */
export function GrilleScene({ scene, onReady }: SceneProps<'grille'>) {
  const n = scene.base.rows.length;
  const cols = scene.base.rows[0]?.length ?? n;
  const [lamp, setLamp] = useState(!scene.base.lampRequired);
  const [laid, setLaid] = useState(false);
  const [turns, setTurns] = useState(scene.startTurns ?? 0);

  useEffect(() => {
    if (lamp && laid) onReady();
  }, [lamp, laid, onReady]);

  // A square card turns a quarter at a time; an oblong one can only be turned upside down.
  const square = n === cols;
  const words = scene.base.rows.some((row) => row.some((cell) => cell.length > 1));
  const holes = new Set(
    scene.card.holes.map(([r, c]) => {
      let h: [number, number] = [r - 1, c - 1];
      if (square) for (let i = 0; i < turns % 4; i++) h = turn(h, n);
      else if (turns % 4 === 2) h = [n - 1 - h[0], cols - 1 - h[1]];
      return `${h[0]},${h[1]}`;
    }),
  );
  const tracks = {
    gridTemplateColumns: `9fr repeat(${cols}, ${82 / cols}fr) 9fr`,
    gridTemplateRows: `9fr repeat(${n}, ${82 / n}fr) 9fr`,
  };

  function readWindows() {
    if (!lamp) {
      announce('It is too dark to read anything. Switch on the lamp first.');
      return;
    }
    if (!laid) {
      announce('The card is not on the document yet.');
      return;
    }
    const seen: string[] = [];
    scene.base.rows.forEach((row, r) => row.forEach((cell, c) => holes.has(`${r},${c}`) && seen.push(cell)));
    announce(`Through the windows, left to right and top to bottom: ${seen.join(' ')}.`);
  }

  return (
    <div className="grille-scene">
      <div
        className={`grille-stage${lamp ? ' is-lit' : ''}${laid ? ' is-laid' : ''}${words ? ' is-words' : ''}`}
        style={square ? undefined : { aspectRatio: `${cols} / ${n * (words ? 0.62 : 1)}` }}
      >
        <div className="grille-base" role="img" aria-label={`${scene.base.title}${lamp ? '' : ', too dark to read'}`}>
          {scene.base.mark ? <span className="grille-mark grille-mark-base"><Mark kind={scene.base.mark} /></span> : null}
          <div className="grille-cells" style={tracks} aria-hidden="true">
            {scene.base.rows.flatMap((row, r) =>
              row.map((cell, c) => (
                <span key={`${r}-${c}`} style={{ gridRow: r + 2, gridColumn: c + 2 }} className={`grille-cell${laid && holes.has(`${r},${c}`) ? ' is-window' : ''}`}>
                  {cell}
                </span>
              )),
            )}
          </div>
        </div>
        <div className="grille-card" aria-hidden="true" style={{ '--turns': turns } as CSSProperties}>
          <span className="grille-mark grille-mark-card"><Mark kind={scene.card.mark} /></span>
          {/* The card is drawn cell by cell, margin included, so its windows are truly see-through. */}
          <div
            className="grille-card-cells"
            style={tracks}
          >
            {Array.from({ length: (n + 2) * (cols + 2) }, (_, i) => {
              const r = Math.floor(i / (cols + 2));
              const c = i % (cols + 2);
              const hole = scene.card.holes.some(([hr, hc]) => hr === r && hc === c);
              return <span key={i} className={hole ? 'grille-hole' : 'grille-solid'} />;
            })}
          </div>
        </div>
      </div>
      <p className="grille-caption">
        {scene.base.title}. {laid ? `${scene.card.title} lies on top${turns % 4 ? `, turned ${turns % 4 === 2 ? 'upside down' : turns % 4 === 1 ? 'a quarter turn to the right' : 'a quarter turn to the left'}` : ''}.` : `${scene.card.title} waits beside it.`}
      </p>
      <div className="grille-controls">
        {scene.base.lampRequired ? (
          <Button
            variant="secondary"
            sound={null}
            aria-pressed={lamp}
            onClick={() => {
              setLamp((on) => !on);
              void audio.play(lamp ? 'ui.close' : 'secret.reveal');
            }}
          >
            {lamp ? 'Switch off the lamp' : 'Switch on the lamp'}
          </Button>
        ) : null}
        <Button
          variant="secondary"
          sound={null}
          onClick={() => {
            setLaid((l) => !l);
            void audio.play(laid ? 'object.pickup' : 'object.place');
          }}
        >
          {laid ? 'Lift the card off' : 'Lay the card over'}
        </Button>
        <Button
          variant="secondary"
          sound={null}
          onClick={() => {
            setTurns((t) => t + (square ? 1 : 2));
            void audio.play('object.rotate');
          }}
        >
          Turn the card
        </Button>
        <Button variant="quiet" sound={null} onClick={readWindows}>Read through the windows</Button>
      </div>
    </div>
  );
}
