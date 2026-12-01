import { useId, useRef, useState, type PointerEvent as ReactPointerEvent } from 'react';
import { audio } from '../audio/engine';

const ABC = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
const STEP = 360 / 26;

/**
 * The cipher wheel: two alphabets, one inside the other. The outer ring is fixed; the inner ring
 * turns. With the inner ring turned k steps back, each outer letter sits over the letter k places
 * before it. It never decodes for the player: she reads across the rings herself.
 */
/** Shift a coded line back by k, keeping any "Label: " prefix and punctuation as written. */
function decodeLine(line: string, k: number, under: (l: string) => string) {
  const m = /^([^:]+:\s)(.*)$/.exec(line);
  const label = m ? m[1]! : '';
  const body = m ? m[2]! : line;
  return { label, text: body.replace(/[A-Za-z]/g, (ch) => under(ch.toUpperCase())) };
}

export function CipherWheel({ lines }: { lines?: string[] }) {
  const [steps, setSteps] = useState(0);
  const [query, setQuery] = useState('');
  const svgRef = useRef<SVGSVGElement>(null);
  const drag = useRef<{ angle: number; steps: number } | null>(null);
  const id = useId();

  const k = ((steps % 26) + 26) % 26;
  const under = (letter: string) => ABC[(ABC.indexOf(letter) - k + 26) % 26]!;

  function turnBy(delta: number) {
    setSteps((s) => s + delta);
    void audio.play('dial.tick', { gain: 0.7 });
  }

  function angleOf(e: ReactPointerEvent) {
    const r = svgRef.current!.getBoundingClientRect();
    return (Math.atan2(e.clientY - (r.top + r.height / 2), e.clientX - (r.left + r.width / 2)) * 180) / Math.PI;
  }


  return (
    <div className="cipher-wheel">
      <svg
        ref={svgRef}
        className="cipher-wheel-svg"
        viewBox="0 0 220 220"
        aria-hidden="true"
        onPointerDown={(e) => {
          e.currentTarget.setPointerCapture(e.pointerId);
          drag.current = { angle: angleOf(e), steps };
        }}
        onPointerMove={(e) => {
          const d = drag.current;
          if (!d) return;
          let delta = angleOf(e) - d.angle;
          if (delta > 180) delta -= 360;
          if (delta < -180) delta += 360;
          const next = d.steps + Math.round(delta / STEP);
          if (next !== steps) {
            setSteps(next);
            void audio.play('dial.tick', { gain: 0.5 });
          }
        }}
        onPointerUp={() => (drag.current = null)}
        onPointerCancel={() => (drag.current = null)}
      >
        <circle cx="110" cy="110" r="106" className="cipher-outer-disc" />
        {ABC.split('').map((letter, i) => {
          const a = ((i * STEP - 90) * Math.PI) / 180;
          return (
            <text key={letter} x={110 + Math.cos(a) * 92} y={110 + Math.sin(a) * 92 + 5} textAnchor="middle" className="cipher-outer-letter">
              {letter}
            </text>
          );
        })}
        <g className="cipher-inner" style={{ transform: `rotate(${steps * STEP}deg)` }}>
          <circle cx="110" cy="110" r="78" className="cipher-inner-disc" />
          {ABC.split('').map((letter, i) => {
            const a = ((i * STEP - 90) * Math.PI) / 180;
            return (
              <text key={letter} x={110 + Math.cos(a) * 64} y={110 + Math.sin(a) * 64 + 4} textAnchor="middle" className="cipher-inner-letter" transform={`rotate(${i * STEP} ${110 + Math.cos(a) * 64} ${110 + Math.sin(a) * 64})`}>
                {letter}
              </text>
            );
          })}
          <circle cx="110" cy="46" r="2.4" className="cipher-inner-pip" />
        </g>
        <circle cx="110" cy="110" r="40" className="cipher-hub" />
        <text x="110" y="106" textAnchor="middle" className="cipher-hub-count">{k}</text>
        <text x="110" y="120" textAnchor="middle" className="cipher-hub-label">BACK</text>
      </svg>
      <p className="cipher-status" aria-live="polite">Inner ring turned {k} {k === 1 ? 'step' : 'steps'} back.</p>
      <div className="cipher-buttons">
        <button type="button" className="btn btn-secondary btn-small" onClick={() => turnBy(1)}>Turn back one step</button>
        <button type="button" className="btn btn-secondary btn-small" onClick={() => turnBy(-1)}>Turn on one step</button>
      </div>
      {lines?.length ? (
        <div className="cipher-readout" aria-live="polite">
          <p className="cipher-readout-title">Read through the wheel</p>
          {lines.map((line, i) => {
            const d = decodeLine(line, k, under);
            return (
              <p key={i} className="cipher-readout-line">
                {d.label ? <span className="cipher-readout-label">{d.label}</span> : null}
                <span className="cipher-readout-text">{d.text}</span>
              </p>
            );
          })}
        </div>
      ) : (
        <div className="cipher-lookup">
          <label className="field-label" htmlFor={id}>Copy any coded words here to read them through the wheel</label>
          <textarea
            id={id}
            className="input cipher-lookup-input"
            value={query}
            rows={3}
            autoComplete="off"
            autoCapitalize="characters"
            spellCheck={false}
            onChange={(e) => setQuery(e.target.value.slice(0, 400))}
          />
          {query.trim() ? (
            <p className="cipher-lookup-result" aria-live="polite">{decodeLine(query.toUpperCase(), k, under).text}</p>
          ) : null}
        </div>
      )}
    </div>
  );
}
