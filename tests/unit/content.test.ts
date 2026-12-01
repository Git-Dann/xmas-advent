import { describe, expect, it } from 'vitest';
import { ANSWERS } from '../../server/content/answers';
import { DAYS } from '../../server/content/days';

/** Pieces are served in the order they are written, so that order must never be the answer. */
describe('served order never gives the answer away', () => {
  it('placement pieces are not listed in their solved slot order', () => {
    for (const day of DAYS) {
      for (const stage of day.stages) {
        if (stage.kind !== 'placement' || !stage.pieces.length) continue;
        const matcher = ANSWERS[day.day]?.[stage.id];
        if (matcher?.type !== 'mapping') continue;
        const solved = stage.slots.map((slot) => matcher.map[slot.id]);
        const shown = stage.pieces.map((piece) => piece.id);
        expect(shown, `Day ${day.day} ${stage.id}`).not.toEqual(solved);
      }
    }
  });

  it('tiles do not start with the answer already spelled out', () => {
    for (const day of DAYS) {
      for (const stage of day.stages) {
        if (stage.kind !== 'tiles') continue;
        const matcher = ANSWERS[day.day]?.[stage.id];
        const sequences = matcher?.type === 'sequence' ? [matcher] : matcher?.type === 'any' ? matcher.of.filter((m) => m.type === 'sequence') : [];
        const shown = stage.tiles.map((tile) => tile.label.toLowerCase());
        for (const seq of sequences) {
          if (seq.type !== 'sequence') continue;
          const items = seq.items.map((item) => item.toLowerCase());
          expect(shown.slice(0, items.length), `Day ${day.day} ${stage.id}`).not.toEqual(items);
        }
      }
    }
  });
});
