# Resource audit: motion, sound and texture

Researched 30 November 2026 for a private, single-player gift. The owner has cleared anything found for personal use, but each item's stated licence is recorded so we know what we rely on. Nothing was downloaded. Anything added still goes into the asset register, and the no-AI-assets rule applies (some Pixabay uploads are AI-generated: check each).

Today is the production deadline: items 1 to 4 are small and low risk; the rest are December polish.

## Top 10 upgrades (prioritised)

1. **Three-beat door open** (press, latch, swing with light spill, 420ms) in WAAPI on `.door-leaf`. Sketch below.
2. **Fill single-file sound events** (`door.open`, `door.close`, `seal.break`, `ui.close`) from the Mixkit and Kenney picks below.
3. **Finale music box**: replace or layer `finale-music-box-1` with the Commons *Wooden Christmas Music Box* (Silent Night, CC BY 3.0) and precede it with *Winding a music box* (public domain).
4. **Dial and clock ticks**: Mixkit *Clock ticker single* and *Watch clock knob spin* as extra `dial.tick` variants.
5. **Draggable page peel** on `Paper` letters, built on the existing `--curl` clip-path. Sketch below.
6. **Letter line reveal**: port Animata *Focus Blur Resolve* (MIT) to plain CSS for the Christmas letter lines.
7. **Archive evidence spread**: Animata *Card Spread* (MIT), stacked records that fan out on tap.
8. **Door 25 split reveal**: Animata *Disclose Image* (MIT) two-panel technique for the Christmas double door and the vault.
9. **Winter beds**: Mixkit *Winter wind loop* and *Wind cold interior* as `ambient.winter`/`ambient.wind` variants; *Campfire crackles* for the Christmas Room.
10. **Finale light bloom**: our own small fragment shader (grain plus soft champagne rays), modelled on Scroll Shaders *Light Leak* (paid).

## The five sites

| Site | What it is | Obtainable? | Licence / terms |
|---|---|---|---|
| [snapblocks.site](https://snapblocks.site) | 136 scroll and interaction React components | 3 free (Dot Field, Scramble Text, Magnetic Button) with an account; rest paid ($79 per 3 months, $139/yr, $249 lifetime). Delivered as source plus "rebuild prompts" | [Licence](https://snapblocks.site/license): unlimited personal and commercial use, no redistribution, no AI training; per person |
| [scrollshaders.com](https://scrollshaders.com) | WebGL2 single-file fragment-shader backgrounds | Fully paid ($29/mo, $129/yr, $239 lifetime); previews free | [Licence](https://scrollshaders.com/license): personal and commercial, no redistribution or AI training |
| [audiocn.dev](https://audiocn.dev) | 26 audio UI components (shadcn registry) | Open source: [github.com/audiocn/ui](https://github.com/audiocn/ui) | MIT (`license.md`). Needs Tailwind v4, Base UI, shadcn |
| [animata.design](https://animata.design) | 157+ animated React components | Open source, copy-paste: [github.com/codse/animata](https://github.com/codse/animata) | MIT (`LICENSE.md`). Tailwind classes; we would port to our CSS |
| [scrolltide.co](https://scrolltide.co) | Scroll-driven templates, 133 components, shaders | Paid ($39/mo, $144/yr, $299 lifetime). 8 [free templates](https://scrolltide.co/free) are generic heroes; copying more than one needs an account | [Terms](https://scrolltide.co/terms): personal and client use, no redistribution |

We use plain CSS with no Tailwind or motion library, so every pick is a pattern to port, not a drop-in.

### Specific picks

**Snapblocks** (paid, reference only)
- [Tear Ticket](https://snapblocks.site/components/cards/tear-ticket): perforated stub tears off on drag. Evidence viewer, ticket records.
- [Card Folder](https://snapblocks.site/components/cards/card-folder) / [Photo Stack](https://snapblocks.site/components/cards/photo-stack): the Archive as a dossier.
- [Ink Reveal](https://snapblocks.site/components/scroll/ink-reveal): ink-bleed reveal for letter headings.

**Scroll Shaders** (paid, reference only)
- *Light Leak* and *Ember Bloom*: finale bloom behind the vault door.
- *Grain Gradients* in midnight and forest: still for the village when WebGL is off.
- *Caustics*: warm shimmer inside an opened door.

**audiocn** (MIT)
- [Knob](https://audiocn.dev/docs/components/knob): brass rotary volume per channel in Settings (focusable slider, `aria-valuetext`, double-tap reset).
- [Channel Toggle](https://audiocn.dev/docs/components/channel-toggle): `aria-pressed` per-channel mute. Skip meters and waveforms: studio mood.

**Animata** (MIT)
- [Focus Blur Resolve](https://animata.design/docs/text/focus-blur-resolve) / [Mask Reveal Up](https://animata.design/docs/text/mask-reveal-up): letter lines resolving from blur (add reduced-motion handling).
- [Card Spread](https://animata.design/docs/card/card-spread): deck to row, transform only, slight overshoot. Evidence viewer.
- [Disclose Image](https://animata.design/docs/image/disclose-image): two panels part over an image. Door 25 and the vault.
- [Shooting Stars](https://animata.design/docs/background/shooting-stars): one, rarely, over the finale sky.

**Scrolltide** (paid, reference only; item pages need an account)
- *Match Strike*: strike a match to light the fire. Christmas Room ambience.
- *Hand-Wound*: wind a watch crown with ratchet clicks. Clock scene, sound-on invitation.
- *Quarto*: cloth-bound book turned in CSS 3D. A multi-page letter.
- *Kisscut*: stickers that curl back and lift. Visual reference for the peel.

## Page curl recommendation

**Use a custom pointer-driven corner peel on our existing `Paper` component.** No dependency, about 80 lines, real DOM text (selectable, readable by VoiceOver), and it reuses the static curl already cut by `deckle()`.

Why not the alternatives: [`page-flip`](https://www.npmjs.com/package/page-flip) (StPageFlip, MIT, v2.0.7, 10.3 kB gzip, [demo](https://nodlik.github.io/StPageFlip/)) suits a *book* and handles touch, but needs fixed sizes and clones pages in portrait mode (duplicate text for VoiceOver); keep it in reserve for a true multi-page book. WebGL curls ([turngl](https://github.com/oguzhanT/turngl), MIT) turn text into a texture and cost a GPU context. CSS hover curls do not track a finger.

**Geometry.** Corner `C = (W, H)`, finger `P`. The fold is the perpendicular bisector of `CP`. It cuts the bottom edge at `xa` and the right edge at `yb`. The page keeps polygon `0 0, W 0, W yb, xa H, 0 H`; the flap (paper back) is the triangle `xa H, W yb, P`. That is the whole trick.

```tsx
// src/components/PeelSheet.tsx (sketch)
export function PeelSheet({ children, onTurn }: { children: ReactNode; onTurn: () => void }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const set = (px: number, py: number) => {
    const el = ref.current!; const { width: W, height: H } = el.getBoundingClientRect();
    px = Math.min(px, W - 1); py = Math.min(py, H - 1);
    const mx = (W + px) / 2, my = (H + py) / 2, dx = W - px, dy = H - py;
    const xa = Math.max(0, mx - ((H - my) * dy) / dx);
    const yb = Math.max(0, my - ((W - mx) * dx) / dy);
    el.style.setProperty('--page', `polygon(0 0,${W}px 0,${W}px ${yb}px,${xa}px ${H}px,0 ${H}px)`);
    el.style.setProperty('--flap', `polygon(${xa}px ${H}px,${W}px ${yb}px,${px}px ${py}px)`);
    el.style.setProperty('--fold', `${Math.atan2(dy, dx)}rad`);
    return Math.hypot(dx, dy) / Math.hypot(W, H);
  };
  const onDown = (e: React.PointerEvent) => {
    if (reduced) return;
    const el = ref.current!; el.setPointerCapture(e.pointerId);
    const r = el.getBoundingClientRect(); let frame = 0, amount = 0;
    const move = (ev: PointerEvent) => { cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => (amount = set(ev.clientX - r.left, ev.clientY - r.top))); };
    const up = () => { el.removeEventListener('pointermove', move);
      if (amount > 0.4) { audio.play('paper.rustle'); onTurn(); } else el.classList.add('is-settling'); };
    el.addEventListener('pointermove', move); el.addEventListener('pointerup', up, { once: true });
  };
  return (
    <div ref={ref} className="peel">
      <div className="peel-page">{children}</div>
      <div className="peel-flap" aria-hidden="true" />
      <button className="peel-corner" aria-label="Turn the page" onPointerDown={onDown} onClick={onTurn} />
    </div>
  );
}
```

```css
.peel { position: relative; filter: drop-shadow(0 6px 10px rgb(16 29 24 / .25)); }
.peel-page { clip-path: var(--page, none); }
.peel-flap { position: absolute; inset: 0; clip-path: var(--flap, polygon(0 0)); pointer-events: none;
  background: linear-gradient(calc(var(--fold) + 90deg), #e9dcc6, var(--ivory) 55%, #d8c8ad); }
.peel-corner { position: absolute; right: 0; bottom: 0; inline-size: 56px; block-size: 56px; touch-action: none; }
.peel.is-settling :is(.peel-page, .peel-flap) { transition: clip-path var(--t-ui) var(--ease-out); }
```

`touch-action: none` sits on the corner only, so the letter still scrolls. The turn slides the sheet away to reveal the next. Degrades cleanly: the corner is a real 56px button (tap or Enter); reduced motion crossfades; no JavaScript leaves the static curl. Nested clip-paths work in Safari; check drop-shadow cost on device.

## Door open (420ms)

Three beats on the existing door markup. References: [raw.org CSS 3D advent calendar](https://raw.org/software/graphics/css-3d-advent-calendar/) (perspective on the cell, hinge on the left edge), [Linear Easing Generator](https://linear-easing-generator.netlify.app/) for the spring.

```ts
function openDoor(leaf: HTMLElement, light: HTMLElement, reduced: boolean) {
  if (reduced) return Promise.resolve();
  audio.play('ui.press');
  setTimeout(() => audio.play('door.unlock'), 90);   // latch
  setTimeout(() => audio.play('door.open'), 150);     // short creak tail
  light.animate([{ opacity: 0, transform: 'scale(.6)' }, { opacity: 1, transform: 'scale(1.08)' }],
    { delay: 150, duration: 270, easing: 'ease-out', fill: 'forwards' });
  return leaf.animate([
    { transform: 'rotateY(0) scale(1)', offset: 0 },
    { transform: 'rotateY(0) scale(.97) translateY(1px)', offset: .21 },   // press, 90ms
    { transform: 'rotateY(-4deg) scale(.98)', offset: .36 },              // latch jolt, 150ms
    { transform: 'rotateY(-82deg) scale(1)', offset: 1 },                 // swing
  ], { duration: 420, easing: 'cubic-bezier(.3,.7,.15,1)', fill: 'forwards' }).finished;
}
```

Light spill: `.door-light` as a radial gradient from `#F6DFA6` to transparent, `mix-blend-mode: screen`. Navigate on `finished`; a second tap skips.

## Sounds

Mixkit files resolve at `https://assets.mixkit.co/active_storage/sfx/{id}/{id}.wav` (checked by HEAD request, no login). Mixkit Sound Effects Free License: reported free for any use, no attribution; confirm in the [licence modal](https://mixkit.co/license/#sfxFree).

| Need | Pick (Mixkit id) |
|---|---|
| Page turn, paper | Page turn single (1104), Big paper page turn (1105), Paper slide (1530), Paper crinkle (2385) |
| Door creak, latch | Creaky door open (195), Creaky closing wood door (189), Old medieval door lock (187) |
| Brass lock, dial | Gear lock sound (2856), Safe lock (2853), Clock ticker single (1061), Watch clock knob spin (1064) |
| Key | Door key in door lock (2842), Locking a shop door with keys (202) |
| Chimes | Crystal chime (3108), Antique wood chime bell ring (1065), Christmas magic bell hit (939) |
| Loops | Winter wind loop (1175), Wind cold interior (1172), Campfire crackles (1330) |

Wikimedia Commons (direct via `Special:FilePath`, no login):
- [Wooden Christmas Music Box (Silent Night)](https://commons.wikimedia.org/wiki/Special:FilePath/Wooden_Christmas_Music_Box_Mark_Robotham_2021.opus), CC BY 3.0, Mark Robotham. 3m45s; trim. Licence review pending on Commons.
- [Winding a music box](https://commons.wikimedia.org/wiki/Special:FilePath/Winding_a_music_box.ogg), public domain (ezwa, PDSounds).
- [Jingle Bells (Calm)](https://commons.wikimedia.org/wiki/Special:FilePath/Jingle_Bells_(Calm)_(ISRC_USUAN1100188).mp3), celesta and violin, CC BY 3.0, credit "Kevin MacLeod (incompetech.com)". Finale bed under the letter.
- [Cascading arpeggios on celesta (Sugar Plum Fairy)](https://commons.wikimedia.org/wiki/Special:FilePath/Cascading_arpeggios_on_celesta_from_Sugar_Plum_Fairy.wav), 8.7s, marked public domain (performance rights unclear: low risk for private use). A discovery cue.
- [Cracking peanuts](https://commons.wikimedia.org/wiki/Special:FilePath/Cracking_peanuts.ogg), public domain: layer a 60ms snap under paper for `seal.break`.

Kenney (CC0, no login; the zip appears after "Continue without donating"): [RPG Audio](https://kenney.nl/assets/rpg-audio) (book flips, door open and close, metal latch, creaks, cloth) and [Interface Sounds](https://kenney.nl/assets/interface-sounds).

Sonniss GDC bundles (royalty free, no attribution or login; [licence](https://sonniss.com/gdc-bundle-license/)): direct zips such as `https://downloads.sonniss.com/Sonniss.com-GDC2024-GameAudioBundle1of9.zip` (9 parts, 23.5 GB). Only worth it for a true wax-seal crack.

Pixabay (Content Licence, no attribution; skip if it asks for login): [Envelope Opening](https://pixabay.com/sound-effects/film-special-effects-envelope-opening-625132/), [symphonion O Christmas Tree](https://pixabay.com/sound-effects/musical-symphonion-o-christmas-tree-34316/).

## Textures and engravings

- **Paper**: [ambientCG](https://ambientcg.com/list?q=paper) (CC0, already used for Paper001 and Paper003); try further numbered Paper sets for letter variety.
- **Brass**: no CC0 brass texture found on Poly Haven or ambientCG. Keep brass programmatic (CSS gradients) and give the Three.js village a CC0 [Poly Haven HDRI](https://polyhaven.com/hdris) environment map at 1k for metallic reflections.
- **Wax seals**: [Commons Category:Wax seals](https://commons.wikimedia.org/wiki/Category:Wax_seals) (203 files, mostly CC BY-SA, e.g. [Cursive G wax stamp](https://commons.wikimedia.org/wiki/File:Cursive_G_wax_stamp_(16144378068).jpg)). Reference for our programmatic seal's sheen.
- **Engravings**: [Old Book Illustrations](https://www.oldbookillustrations.com/terms-of-use/) (no restrictions on illustrations, no login). John Leech's 1843 *A Christmas Carol* plates are public domain on Commons (e.g. [The Last of the Spirits](https://commons.wikimedia.org/wiki/File:The_Last_of_the_Spirits-John_Leech,_1843.jpg)); chapter vignettes only.

## Not obtainable or not useful

No site blocked fetching. Paid sources were not opened. Kenney's zip URL sits behind the donate step; Mixkit's licence text is in a modal that did not render. Repository licences were read from GitHub web pages.
