# Puzzle redesign: from a 5 to a 10

A complete redesign of how Chloe reaches each of the 25 answers. The spine, every final answer, the evidence chain and the four chapter seals are unchanged. What changes is the route: every day now has a genuine "aha", most days lean on something she already owns, and four quiet systems run under the whole month so that Christmas Eve feels like everything clicking at once.

All validation stays on the server with explicit aliases, using only the matcher types that already exist in `server/validation/matchers.ts`. No new matcher type is needed.

## Summary

| Day | Title | Mechanic | Difficulty | New interaction |
|---|---|---|---|---|
| 1 | The Invitation | Acrostic letter: paragraph initials spell the place | 1 | n |
| 2 | A Glimpse of You | Six frost panes read in star order; left-to-right gives a false year | 2 | n (small extension) |
| 3 | Admit Two | Four-piece torn ticket matched by tear shapes and the seat row | 2 | n |
| 4 | The Two Strangers | Two routes to the years: memory, or palindrome and digit-sum logic | 2 | n |
| 5 | After Midnight | Lettered clock: only the minute hand tells the truth | 3 | n (small extension) |
| 6 | The First Lock | Two records plus the clock's engraving; lock checks its own sum | 3 | n |
| 7 | The Wind | Wind-blown letters returned to the gaps they left, read top to bottom | 3 | n |
| 8 | The Squirrel's Secret | Thread a trail through the pinewood using the map's pencilled rule | 3 | y (N3) |
| 9 | The Other Side | Lamp plus the windowed card from Day 6 over the ticket's back | 3 | y (N4) |
| 10 | Something Small | Fold-in song card: bring two creases together | 3 | y (N5) |
| 11 | An Unusual Breakfast | Tea-stained bill: prices are letters (A costs £1) | 3 | n |
| 12 | One Promise | Countdown calendar, torn month, lock sum points back to Day 8 | 3 | n |
| 13 | Two Tickets to Paradise | Holiday code: shift back once per seal held (2) | 4 | y (N2) |
| 14 | The House We Built | Rebus on the model house (knocker plus glove), letter wheels | 3 | y (N1) |
| 15 | The Curator's Mistake | Three differences, two are shorthand; the real one is in Roman numerals | 3 | n |
| 16 | The Chloe Collection | Sort eight objects that are described, never named | 3 | n |
| 17 | The Incident | A reading template over the subject's evasive statement | 3 | y (N4) |
| 18 | Home | Three unlabelled slots whose labels are in holiday code (2) | 4 | y (N2) |
| 19 | The First Little Mystery | Rubik's-style row and column slides; a decoy word in the scramble | 4 | y (N6) |
| 20 | The Junior Investigators | Cross-reference personalities with interests, then name them | 3 | n |
| 21 | The Second Little Mystery | Hot Wheels race logic; door numbers in finishing order give the date | 4 | n |
| 22 | Our Language | Holiday code (3), then a silent instruction to be mouthed | 4 | y (N2) |
| 23 | Who Is the Curator? | Evidence-board thread through one man's cards spells HUSBAND | 4 | y (N3, N1) |
| 24 | The Christmas Key | Decode (4), lock sum, then seals whose lamp digits must agree with the lock | 5 | y (N2) |
| 25 | Christmas Morning | Celebration: key, turn, vault | 1 | n |

Estimated play time: Days 1 to 4 about 3 to 6 minutes; Days 5 to 18 about 6 to 12 minutes; Days 19 to 23 about 8 to 14 minutes; Day 24 about 12 to 18 minutes; Day 25 as long as she likes.

## The four systems running under the month

These are what turn 25 separate puzzles into one designed object. None of them is ever explained outright; each is shown once, used again, then trusted.

1. **The Curator's locks check their own sums.** Every four-wheel lock has a second line on its plate saying what its digits add up to, and the target always points to something earlier. Day 6: 9+1+8+6 = 24, "the number of doors before the last one". Day 12: 2+5+1+0 = 8, "the day you found the squirrel". Day 24: 0+1+3+0 = 4, "the number of seals you hold". It gives her a way to know she is right before she submits, which is the single most satisfying thing a lock can do.
2. **Holiday code.** Introduced on Day 13 by a luggage tag: "On holiday, every letter moved forward. To bring one home, move it back once for every seal you hold." It is a Caesar shift whose key is the number of chapter seals in her Archive at the time, so the key changes as she progresses: 2 on Days 13 and 18, 3 on Day 22, 4 on Day 24. The cipher wheel tool (N2) arrives on Day 13.
3. **The lamp and the windowed card.** The lamp (Day 9) reveals hidden ink, as before. The windowed card arrives unexplained in the first drawer on Day 6 and is not used until Day 9: three days of "what is this for?". Day 17 brings a second card of the same kind.
4. **The seals were the key all along.** Under the lamp, the back of each seal carries a single gold figure: Star 0, Moon 1, Home 3, Heart 0. She can see the Star's "0" from Day 9 onwards and the set grows through the month. On Christmas Eve, the seals placed clockwise from the top read 0130, the boys' birth days. "Two incredible boys" were inside the seals from the first drawer.

## New interaction types (six)

Each is specified so an engineer can build it in one to two hours. All are scenes (unvalidated helpers) or stages whose submission is checked with an existing matcher. Every one has a tap alternative to dragging, works with VoiceOver, and needs no sound.

### N1. Letter wheels (cryptex)

An extension of the existing `code` stage, reusing the `Wheel` component with A to Z instead of 0 to 9.

```ts
{ kind: 'code'; id; prompt; label; digits: number; alphabet?: 'digits' | 'letters'; wheels: true; allowText?: boolean; textLabel?: string }
```

- **She sees:** a brass cryptex with `digits` letter wheels in a row (8 wheels fit a 343 px phone width at 40 px each). Wheels spin with a swipe, with up and down buttons, or with the keyboard; typing a letter on a focused wheel jumps to it.
- **Accessible:** each wheel is a `spinbutton` with `aria-valuetext` set to the letter. The optional text field ("Or type it") is the full alternative.
- **Submits:** the letters as one string (for example `"FOXGLOVE"`), or the typed text.
- **Server:** `text` matcher (normalised, explicit aliases). The `code` matcher is not used because `normaliseCode` only accepts digits.
- **Used on:** Day 14 (8 wheels), Day 23 (3 wheels).

### N2. Cipher wheel (Archive tool and `cipher` scene)

```ts
// Scene
{ kind: 'cipher'; title: string; lines: string[]; note?: string }
// Tool entitlement: 'cipher-wheel', granted on opening Day 13
```

- **She sees:** two concentric alphabet rings. The outer ring is fixed; the inner ring turns by drag or with "Turn one step" buttons either way, and a small counter shows the number of steps turned. Above the wheel, the `cipher` scene shows the encoded lines in a typewriter face and the optional note. The same wheel opens from the Archive's tool shelf (needed on Day 24, where the encoded text is an evidence item).
- **It does not decode for her.** There is no "decode" button. For accessibility there is a "Look up a letter" field: type one letter, and a live region says "With the inner ring turned 2 steps, H sits over F." This is the screen-reader equivalent of reading across the rings.
- **Validation:** none in the scene. The decoded meaning is checked by the stage that follows.
- **Used on:** Days 13, 18, 22 (scene) and 24 (Archive tool).

### N3. Thread grid (`grid` stage, path mode)

```ts
{ kind: 'grid'; id; prompt; rows: number; cols: number; start: string;
  cells: { id: string; label: string; description?: string; glyph?: string; image?: string; stamp?: string }[] }
```

- **She sees:** a square grid of cells (min 56 px each). The `start` cell is already threaded. She taps an orthogonally adjacent cell to extend a red thread (an SVG polyline between cell centres); tapping the last cell removes it; "Clear" resets to the start. Diagonal or non-adjacent taps give a gentle shake, never an error message. Cells may show a glyph, an engraving and a small stamped letter in one corner.
- **Accessible:** `role="grid"`; arrow keys move focus; Enter or Space adds the focused cell if adjacent. A live region reads "Thread passes through 4 cells: the gate, pine, pine, pine."
- **Submits:** the ordered array of cell ids, including the start cell.
- **Server:** `sequence` matcher (`compare: 'id'`). Grids are designed so the correct thread is the only simple path.
- **Used on:** Day 8 (5 by 5 pinewood), Day 23 (4 by 4 evidence board).

### N4. Windowed card (`grille` scene)

```ts
{ kind: 'grille';
  base: { title: string; rows: string[][]; lampRequired?: boolean };
  card: { title: string; holes: [row: number, col: number][]; mark: string } }
```

- **She sees:** a document laid out as a grid of cells (letters on Day 9, words on Day 17) and, beside it, a stiff card with square windows and a small printed mark (a star, or a door) in its top-left corner. She drags the card onto the document (or taps "Lay the card over"); it snaps to the grid. "Turn the card" rotates it 90 degrees clockwise. Covered cells are hidden behind card stock; the windows show what is beneath. If `lampRequired`, the document is dark until she taps "Switch on the lamp".
- **Accessible:** a "Read through the windows" button announces the visible cells in reading order (left to right, top to bottom) for the current orientation. She still has to choose the orientation.
- **Validation:** none in the scene; the stage after it checks the words.
- **Rotation maths:** turning clockwise maps a hole at (r, c) to (c, n + 1 - r) on an n by n card. Only the mark-at-top-left orientation produces words; the other three are verified gibberish (see Day 9).
- **Used on:** Day 9 (star card, 6 by 6 letters), Day 17 (door template, 5 by 6 words).

### N5. Fold-in card (`fold` scene)

```ts
{ kind: 'fold'; title: string; lines: string[][]; creases: string[] }
```

- **She sees:** a printed card of several lines. Each line is split into the same number of segments, laid out in columns, with faint dotted crease lines between the columns. She taps two creases to bring them together; the card animates a valley fold, hiding the columns between them and pushing the outer columns together. "Unfold" restores it. With reduced motion the fold is an instant swap.
- **Accessible:** crease buttons are labelled "First crease", "Second crease", "Third crease"; after a fold, a live region reads the folded lines.
- **Validation:** none in the scene.
- **Used on:** Day 10.

### N6. Slide puzzle (`twist` stage)

```ts
{ kind: 'twist'; id; prompt; size: 3; tiles: OptionSpec[] } // tiles in scrambled row-major order
```

- **She sees:** a 3 by 3 face of chunky cube tiles, each with a letter. Small arrow buttons sit at both ends of each row and column. A row slides one step left or right with wrap-around; a column slides up or down with wrap-around (exactly like turning one layer of a Rubik's cube seen face-on). Swiping a row or column does the same. "Undo" and "Start again" (back to the served scramble) are always there. No move counter.
- **Accessible:** buttons "Slide row 2 left", "Slide column 3 up" and so on; after each move a live region reads the three rows.
- **Submits:** the nine tile labels in current row-major order.
- **Server:** `any` of `sequence` matchers with `compare: 'text'`, so duplicate letters are interchangeable.
- **Used on:** Day 19.

### Small extensions to existing types (not new interactions)

- **Frost:** `panes[].stars?: number`, rendered as tiny etched stars in the pane frame, with `aria-label="Frame etched with 3 stars"` (Day 2). Six panes in a 2 by 3 grid on phones and 3 by 2 wider, so no orphans.
- **Clock:** `fragments[].minute?: number` and `rim?: string[]` (12 letters, clockwise from the top). The winding slider steps through fragments; at each, both hands are set to that exact time. An always-visible line lists the rim letters for screen readers (Day 5).
- **Emblem:** `lines?: string[]` for the lock plate text (Day 24).
- **Evidence:** seals gain a `back` face and a lamp layer; new evidence items listed per day and in the evidence summary at the end.

---

## Chapter 1: Where It Began

### Day 1: The Invitation

- **Difficulty:** 1. **Mechanic:** acrostic. **Time:** 3 to 5 minutes.
- **Hook:** the letter tells her where it began, if she reads the first letter of each paragraph.
- **Requires:** nothing. **Awards:** `university-record`; entitlement `archive`.

**Intro**
- "An envelope has arrived, sealed in maroon wax. It is addressed to you, in handwriting you almost recognise."

**Objective:** "Read the letter properly, then name the place where the story began."

**Scene:** `envelope`, seal `star`. Render each paragraph flush left with no drop caps or emphasis on the first letter: the acrostic must be found, not shown.

Letter (paragraph initials spell EDGE HILL, verified):
1. "Every collection begins somewhere, Chloe, and this one begins with you."
2. "Do forgive the intrusion. My name is not important yet. You may call me the Curator."
3. "Gathered here, over a great many years, is a collection that is old in places, untidy in others and, I am sorry to say, unfinished."
4. "Each day until Christmas, one more door in the village will open, and behind each one is something that belongs in the collection."
5. "Hold on to everything. Some objects will make sense at once; others only later."
6. "I am told that only you can finish it."
7. "Look carefully, always. I like to hide things in plain sight, usually at the start of things."
8. "Let us begin, as all good collections do, with a record."

Signature: "The Curator"

Enclosure (`RecordSpec`):
- Title: "Register of Arrivals". Caption: "Water damage has taken the name. Whoever sent this seems to have expected that."
- Institution: "[illegible] University" · Town: "Ormskirk, Lancashire" · Entry: "The beginning of a story" · Status: "Unfinished"

**Stage**
- `text`, id `place`. Prompt: "Where did the story begin?" Label: "Name the place". Placeholder: "The letter knows".
- Matcher: `text`, accept `["Edge Hill", "Edgehill", "Edge Hill University", "Edgehill University", "Edge Hill Uni"]`.

**Hints**
1. "The Curator says he hides things 'at the start of things'. He means it literally."
2. "Read only the first letter of each paragraph of the letter, from top to bottom. The register confirms the town."
3. "The first letters spell EDGE HILL. The answer is Edge Hill."

**Reveal:** "Edge Hill"
- "Of course it was. The record has been filed, and the collection has its first entry."
- "You will find that the Curator rarely says anything plainly. The Archive is now open: everything you find this month is kept there, and you will want to return to it more often than you expect."

**Evidence:** `university-record` unchanged.

### Day 2: A Glimpse of You

- **Difficulty:** 2. **Mechanic:** order by stars; misdirection. **Time:** 3 to 6 minutes.
- **Hook:** read left to right and you get 1020; read in star order and you get the year.
- **Requires:** `university-record`. **Awards:** `dated-record`.

**Intro**
- "Every collection has a first sighting. This one was recorded on six small windows, and the windows have frosted over with the cold of a long time ago."
- "The glazier, a tidy sort, etched a few stars into every frame."

**Objective:** "Clear the frost and find the year the story began."

**Scene:** `frost`, six panes in this visual order (2 by 3 on phones, 3 by 2 wider). Digit panes show a single large figure in Cormorant Garamond.

| Visual position | id | Stars | Text |
|---|---|---|---|
| 1 | `pane-a` | 5 | "1" |
| 2 | `pane-b` | 1 | "A corridor at Edge Hill. A crowd of people. Someone glimpsed for a moment, and then gone." |
| 3 | `pane-c` | 4 | "0" |
| 4 | `pane-d` | 3 | "2" |
| 5 | `pane-e` | 6 | "0" |
| 6 | `pane-f` | 2 | "'Wonderfully beautiful,' the observer wrote. 'And mysterious.' Then he dated the note, one figure to a window." |

Reading the figures in visual order gives 1020 (the trap). In star order: text, text, 2, 0, 1, 0.

**Stage**
- `code`, id `year`, 4 digits, format `YYYY`. Prompt: "In which year did the story begin?" Label: "Year".
- Matcher: `code`, value `"2010"`.

**Hints**
1. "Left to right, the windows give a year nobody in this story was alive for. Look at the frames, not just the glass."
2. "Every frame is etched with between one and six stars. Read the windows in star order, one star first."
3. "In star order the figures read 2, 0, 1, 0. Enter 2010."

**Reveal:** "2010"
- "The university record now carries a date, and someone has drawn a small star beside it."
- "Nobody will say who. The Curator insists it was already there."

**Evidence:** `dated-record` unchanged (the star beside 2010 now matters on Day 18).

### Day 3: Admit Two

- **Difficulty:** 2. **Mechanic:** jigsaw by tear shape and printed continuity. **Time:** 4 to 6 minutes.
- **Hook:** a ticket in four pieces; the tears and the seat row only line up one way.
- **Requires:** nothing. **Awards:** `cinema-ticket`.

**Intro**
- "The next object arrived in four pieces, which is not how cinema tickets are supposed to arrive."
- "Someone has been careless with the collection. Or careful, depending on how you look at it."

**Objective:** "Put the ticket back together, then name the film."

**Scene:** `none`. The whole ticket, once assembled, reads:
- Line 1: "ADMIT TWO · EVENING · 2010"
- Line 2: "GULLIVER'S TRAVELS"
- Line 3: "ROW F · SEATS 9 & 10"

**Stage 1**
- `placement`, id `pieces`. Prompt: "Put the four pieces back in order, left to right."
- Slots: `left` "First", `second` "Second", `third` "Third", `right` "Fourth".
- Pieces (served in this order; glyphs show the edge shapes):

| id | Label | Description |
|---|---|---|
| `tp-k2` | "EVENING · / TRAV / 9 &" | "Left edge torn in a gentle wave. Right edge cut with a square notch." |
| `tp-x4` | "2010 / ELS / 10" | "Left edge cut with a square notch. Right edge clean and rounded." |
| `tp-r5` | "ADMIT / GULL / ROW F" | "Left edge clean and rounded. Right edge torn in a zigzag." |
| `tp-m7` | "TWO · / IVER'S / · SEATS" | "Left edge torn in a zigzag. Right edge torn in a gentle wave." |

- Matcher: `mapping`, `{ left: 'tp-r5', second: 'tp-m7', third: 'tp-k2', right: 'tp-x4' }`.

**Stage 2**
- `text`, id `film`. Prompt: "Which film did you see?" Label: "Name the film". Placeholder: "The title on the ticket".
- Matcher: `text`, accept `["Gulliver's Island", "Gullivers Island", "Gulliver's Travels", "Gullivers Travels", "Gulliver"]`.

**Hints**
1. "Every torn edge has a partner: zigzag meets zigzag, wave meets wave, notch meets notch. Only one piece has a clean left edge."
2. "Check the bottom line as you go: ROW F, then SEATS, then 9 and 10. The title runs across the middle: a man washed up among very small people."
3. "In order: ADMIT / GULL / ROW F, then TWO / IVER'S / SEATS, then EVENING / TRAV / 9 &, then 2010 / ELS / 10. The film is Gulliver's Travels; Gulliver's Island works too."

**Reveal:** "Gulliver's Island"
- "Officially Gulliver's Travels. In this family, forever Gulliver's Island."
- "Two seats, one film, and on the back a faint marking and a tiny printed star that refuse to be read in ordinary light. The Curator has filed it carefully. It will matter later."

**Evidence:** `cinema-ticket` front lines become the three assembled lines plus "A cinema near Edge Hill". Back: "A faint, unexplained marking, and a tiny star printed in the top-left corner. It will not read in ordinary light." The lamp layer changes on Day 9 (see there).

### Day 4: The Two Strangers

- **Difficulty:** 2. **Mechanic:** two routes (memory or logic). **Time:** 3 to 5 minutes.
- **Hook:** she may simply know; the records prove it anyway.
- **Requires:** nothing. **Awards:** `birth-record-chloe`, `birth-record-dan`.

**Intro**
- "Two records have been found in the same drawer, although they were never filed together. Each describes a stranger. Each is missing the end of a year."
- "The Curator suspects you know both of these strangers rather well. In case you do not, the records have left you a way in."

**Objective:** "Complete both birth years."

**Scene:** `clues`
- Record A: "She would grow up to love maroon, curry, gin, board games and Winnie-the-Pooh, and to distrust cake. Born 19··. Her year reads the same forwards and backwards."
- Record B: "He would one day catch glimpses of her at university and never quite recover. Born 19··, five years before her. The last two figures of his year add up to fourteen."

(1991 is the only palindromic year from 1900 to 1999; 1986 is five years earlier and 8 + 6 = 14.)

**Stage**
- `dials`, id `years`. Prompt: "Turn the dials to complete each year." Dials: `her` "Record A: her year" prefix 19, 2 digits; `his` "Record B: his year" prefix 19, 2 digits.
- Matcher: `fields`, `{ her: code '1991', his: code '1986' }` (partial feedback "one of the two years is right" as now).

**Hints**
1. "Record A is you. Record B is the man who glimpsed you at Edge Hill. If you would rather not rely on memory, each record gives a test."
2. "Only one year between 1900 and 1999 reads the same backwards. His is five years earlier, and its last two figures add to fourteen."
3. "Hers is 1991. His is 1986."

**Reveal:** "Two strangers" (unchanged text).

**Evidence:** unchanged.

### Day 5: After Midnight

- **Difficulty:** 3. **Mechanic:** clock positions encode letters; the hour hand is a decoy. **Time:** 5 to 8 minutes.
- **Hook:** a clock with letters for numbers; only the long hand spells anything.
- **Requires:** nothing. **Awards:** `clock`.

**Intro**
- "This clock stopped a long time ago, at some unreasonable hour of the night. Someone has replaced its numbers with letters."
- "A note is tied to the key, in the Curator's hand: 'The little hand wanders. The long hand never lies.'"

**Objective:** "Wind the clock through the night. Then say what these two did for hours."

**Scene:** `clock` with `rim` and minutes.
- Rim, clockwise from the top: `["G","L","E","I","S","T","O","N","A","H","K","W"]`.
- Fragments (the slider stops at each; both hands are set to that exact time):

| Time | Text | Long hand points to |
|---|---|---|
| 21:25 | "Twenty-five past nine. 'Just one more minute.'" | T |
| 22:40 | "Twenty to eleven. Neither of them has noticed the time." | A |
| 23:05 | "Five past eleven. Still going." | L |
| 00:50 | "Ten to one in the morning. Somehow the conversation is only getting started." | K |
| 01:15 | "Quarter past one. There is always one more thing to say." | I |
| 02:35 | "Twenty-five to three. Nobody has mentioned sleep." | N |
| 04:00 | "Four o'clock. The sky is getting lighter, and nobody wants to be the first to stop." | G |

Reading the hour hand instead gives HKWGLES (verified gibberish).

Accessible line under the clock: "Around the rim, clockwise from the top: G, L, E, I, S, T, O, N, A, H, K, W."

**Stage**
- `text`, id `activity`. Prompt: "What did they do all night?" Label: "One word will do". Placeholder: "All night long, they were...".
- Matcher: `text`, accept as now: `["Talking", "Chatting", "Texting", "Talking all night", "Staying up talking", "Talking to each other", "Talk", "Chat", "Talked", "Chatted", "Staying up all night talking", "Talking all night long", "Talking for hours"]`.

**Hints**
1. "Take the Curator's note literally: ignore the short hand. At each stop, see which letter the long hand points at."
2. "At twenty-five past, the long hand points at the sixth letter round from the top, T. Collect one letter per stop, in order."
3. "The letters spell TALKING. You stayed up all night talking."

**Reveal:** "Talking all night"
- "All night, more nights than anyone sensible would admit to."
- "As the hands settle, an engraving appears on the back of the clock: 'Her story comes first.' The Curator suggests you remember that. Tomorrow, it will matter."

**Evidence:** `clock` front: "Letters where the numbers should be." / "Stopped somewhere after midnight. Still talking." Back unchanged: "Her story comes first."

### Day 6: The First Lock

- **Difficulty:** 3. **Mechanic:** combine three items; the lock checks its own sum. **Time:** 5 to 8 minutes.
- **Hook:** the first lock that tells you when you are right.
- **Requires:** `birth-record-chloe`, `birth-record-dan`, `clock`. **Awards:** `star-seal`, `note-withheld`, `grille-card` (new).

**Intro**
- "The first lock in the collection is a small brass thing with four wheels and a great deal of self-importance. It guards a drawer."
- "It will open for anyone who reads the records properly."

**Objective:** "Find what the lock is asking for in the Archive, then set the combination."

**Scene:** `clues`
- Engraved on the lock plate: "Two strangers. Two figures each. Only the last two."
- Below it, smaller: "The order is engraved on something that stopped."
- Along the bottom edge: "Like every lock in this collection, my wheels check their own sum. They add up to the number of doors before the last one."

**Stage**
- `code`, id `combination`, 4 digits, wheels. Prompt: "Set the four wheels." Label: "Combination".
- Matcher: `code`, value `"9186"`. (8619 also sums to 24, so the order still has to come from the clock.)

**Hints**
1. "Two figures from each birth record. 'Something that stopped' is the clock: turn it over in the Archive."
2. "Take the last two figures of each year. The clock says her story comes first. If you are right, the wheels add to 24, the doors before the last."
3. "91, then 86: 9186."

**Reveal:** "The drawer opens"
- "Click. The drawer slides open on a breath of cedar."
- "Inside: a star seal, warm gold and heavier than it looks; a folded note in an unfamiliar hand; and a stiff card with small square windows cut into it, a tiny star printed in one corner."
- "The note says only: 'The Curator has not told you everything.' The Curator offers no explanation for the card. Keep it."

**Evidence**
- New `grille-card` (kind `tool`, glyph `card`): "The Windowed Card". Description: "From the first drawer. Nineteen small windows, a star in one corner, and no instructions." Front lines: "A stiff card the size of a ticket, ruled six by six." / "Windows, row by row: 1, 3, 6 / 2, 4, 5 / 1, 3, 6 / 2, 3, 5 / 1, 4, 6 / 2, 3, 5, 6." / "A tiny star is printed in the top-left corner."
- `star-seal` gains a back face ("Reverse: smooth gold.") and a lamp layer `lamp-digit` (face back, requires entitlement `lamp`): `["In lamplight, a single gold figure: 0"]`.

---

## Chapter 2: One Promise

### Day 7: The Wind

- **Difficulty:** 3. **Mechanic:** restore blown letters to their gaps, then read them in line order. **Time:** 5 to 8 minutes.
- **Hook:** the wind has taken one letter from every line, and the name of the place from the front.
- **Requires:** nothing. **Awards:** `coastal-map`.

**Intro**
- "The next object is a postcard, and it will not keep still. Wherever this was, the wind was in charge."
- "It has blown the name of the place clean off the front, and taken a letter from every line on the back for good measure."

**Objective:** "Hold the postcard steady, put every letter back where it came from, and name the place."

**Scene:** `postcard`. Front: "Greetings from ______". Beneath the front, six loose letters lie scattered: "Y · M · F · B · O · R".

Layers (each revealed by holding steady):
1. "Dunes and tall pines on the Se_ton coast, north of Liverpool."
2. "A trail through the pinewoods towards the P_int."
3. "A painted sign by the path: '_ed squirrels. Please take care.'"
4. "The wind did not stop for a single _oment."
5. "Some_ody was very nervous."
6. "Windiest da_ of the year."

Each gap takes exactly one letter: F, O, R, M, B, Y.

**Stage**
- `tiles`, id `place`, slots 6, `allowText: true`, textLabel "Or type the place". Prompt: "Put the letters back in the order of the lines they fell from."
- Tiles: `w-k1` "Y", `w-p4` "M", `w-a8` "F", `w-z3` "B", `w-m6` "O", `w-e2` "R".
- Matcher: `any` of `sequence` `["F","O","R","M","B","Y"]` (`compare: 'text'`) and `text` accept `["Formby", "Formby Beach", "Formby Point"]`.

**Hints**
1. "Hold the card steady until all six lines are readable. Each line has lost exactly one letter."
2. "Put each scattered letter into the gap it fits: Se_ton needs an F, P_int needs an O. Then read the restored letters from the top line down."
3. "F, O, R, M, B, Y. It is Formby."

**Reveal:** "Formby"
- "The postcard finally settles. On the reverse, a small map unfolds: a coastline, a pinewood, and a tiny red squirrel inked into one corner like a signature."

**Evidence:** `coastal-map` gains a layer `pencil-rule` (face front, requires `dayAvailable: 8`): `["Pencilled beside the symbol: 'The red one keeps to the pines. It will not set foot on open sand.'", "And underneath: 'Begin at the gate.'"]`.

### Day 8: The Squirrel's Secret

- **Difficulty:** 3. **Mechanic:** thread a trail (N3) under a rule from yesterday's map. **Time:** 5 to 8 minutes.
- **Hook:** three squirrels; in an engraving every squirrel looks grey.
- **Requires:** `coastal-map`. **Awards:** `proposal-record`, `ring-token`.

**Intro**
- "The map points into the pinewoods. The Curator has gone ahead and reports, a little out of breath, that there are three squirrels up there."
- "Unhelpfully, in an engraving, every squirrel looks grey."

**Objective:** "Start at the gate and thread a trail to the squirrel the map means."

**Scene:** `none` (the grid is the scene).

**Stage:** `grid` (N3), id `trail`, 5 rows by 5 columns, `start: 'c53'`. Prompt: "Thread a trail from the gate to the right squirrel."

Cells (r = row from the top, c = column from the left). P = pine (glyph `pine`), S = open sand (glyph `sand`).

| | c1 | c2 | c3 | c4 | c5 |
|---|---|---|---|---|---|
| r1 | `c11` P, squirrel | `c12` S | `c13` P | `c14` P, owl in a hollow | `c15` P |
| r2 | `c21` P | `c22` S, hare | `c23` P | `c24` S | `c25` S |
| r3 | `c31` P | `c32` P | `c33` P | `c34` S | `c35` P, squirrel |
| r4 | `c41` S | `c42` S, fox | `c43` P | `c44` S | `c45` S |
| r5 | `c51` P, squirrel | `c52` S | `c53` the gate | `c54` P, robin | `c55` P, deer |

Every cell has a label for screen readers, for example `c35`: "Pine, a squirrel with tufted ears, high up". All three squirrel cells use the same engraving and the same wording. The pine squares form a tree from the gate, so there is exactly one simple path to a squirrel; the other two are walled in by sand.

- Matcher: `sequence`, `["c53","c43","c33","c32","c31","c21","c11"]`.

**Hints**
1. "Open the coastal map in the Archive. Something has been pencilled beside the squirrel symbol since yesterday."
2. "The trail may only pass through pine squares, never sand. Two of the squirrels are cut off by sand on every side."
3. "From the gate: up two, left two, then up two. The squirrel in the top-left corner is the red one."

**Reveal:** "Found you" (unchanged text: the record notes wind, a question asked, and a very nervous asker).

**Evidence:** unchanged. The old `woodland` scene can be retired or kept for another use.

### Day 9: The Other Side

- **Difficulty:** 3. **Mechanic:** lamp plus the windowed card from Day 6 (N4). **Time:** 6 to 10 minutes.
- **Hook:** the strange card from the first drawer finally has a job.
- **Requires:** `cinema-ticket`, `grille-card`. **Grants on open:** `lamp`. **Awards:** `wedding-invitation`.

**Intro**
- "A new tool has arrived in the Archive: a small lamp that shows what ordinary light cannot."
- "The Curator recommends using it on something with an unexplained marking on the back. He also asks whether you kept everything from the first drawer. He hopes you did."

**Objective:** "Light the back of the ticket, find a use for the windowed card, and set the hidden words in order."

**Scene:** `grille` (N4), `lampRequired: true`.
- Base title: "Back of the cinema ticket". Rows (6 by 6):
  - `T K W A R O`
  - `S P N E O L`
  - `P U L H D E`
  - `G O N V E T`
  - `P Y A R F O`
  - `C M I W S E`
- Card: "The windowed card (star side)", mark `star`. Holes (row, col): (1,1) (1,3) (1,6) (2,2) (2,4) (2,5) (3,1) (3,3) (3,6) (4,2) (4,3) (4,5) (5,1) (5,4) (5,6) (6,2) (6,3) (6,5) (6,6).
- Star at top left reads TWOPEOPLEONEPROMISE. Turned once: KAOSNOPLHEOEPAFCMWE; twice: TKARSNLUHDGVTYAFCWE; three times: TWROPELUDGNVTYROCIS (all verified).

**Stage**
- `tiles`, id `phrase`, 4 slots. Prompt: "Set the words in the order the windows showed them."
- Tiles: `t-one` ONE, `t-forever` FOREVER, `t-two` TWO, `t-three` THREE, `t-promise` PROMISE, `t-wishes` WISHES, `t-people` PEOPLE, `t-and` AND.
- Matcher: `sequence`, `["TWO","PEOPLE","ONE","PROMISE"]`, `compare: 'text'` (unchanged).

**Hints**
1. "The windowed card from the first drawer is meant for this. Lay it over the back of the ticket while the lamp is on."
2. "Turn the card until its star sits over the star in the ticket's corner. Read the letters in the windows left to right, top to bottom, and split them into words."
3. "TWO PEOPLE ONE PROMISE."

**Reveal:** "Two people, one promise"
- "The marking on the ticket was never a mistake. It was waiting for the right light, and the right card."
- "Behind the words, a sealed wedding invitation, addressed in gold."
- "While the lamp is out, you might try it on the star seal. The Curator says nothing further on the subject."

**Evidence:** `cinema-ticket` lamp layer `lamp-words` now shows the six rows above, not the plain phrase. `wedding-invitation` unchanged.

### Day 10: Something Small

- **Difficulty:** 3. **Mechanic:** fold-in (N5). **Time:** 5 to 8 minutes.
- **Hook:** a song card creased three times, as if someone meant it to be folded.
- **Requires:** nothing. **Awards:** `music-box`, `wedding-song-record`.

**Intro**
- "A music box. Wind it, and nothing plays: the song card inside has been taken out and creased three times."
- "The Curator would very much like to know what it used to play, and who used to sing it."

**Objective:** "Fold the song card the right way, rebuild the title, then name the artist."

**Scene:** `fold` (N5), title "The song card", creases `["First crease", "Second crease", "Third crease"]`.

| Line | Segment 1 | Segment 2 | Segment 3 | Segment 4 |
|---|---|---|---|---|
| 1 | "LITTLE" | " BY LITTLE, THE ROOM" | " WENT QUIET. OF ALL THE" | " THINGS" |
| 2 | "SUNG" | " AT WEDDINGS, ONE WAS" | " CHOSEN, AND IT WAS SUNG" | " BY" |
| 3 | "THE" | " PERSON WHO HAD THE MOST TO LOSE:" | " NOT A BAND. THE" | " GROOM." |

Unfolded it reads: "Little by little, the room went quiet. Of all the things sung at weddings, one was chosen, and it was sung by the person who had the most to lose: not a band. The groom."

- First crease onto third: "LITTLE THINGS / SUNG BY / THE GROOM." (the answer)
- First onto second: "LITTLE WENT QUIET. OF ALL THE THINGS / ..." (nonsense)
- Second onto third: "LITTLE BY LITTLE, THE ROOM THINGS / ..." (nonsense)

**Stage 1**
- `tiles`, id `title`, 2 slots. Prompt: "Rebuild the title." Tiles as now: Moments, Things, Big, Little, Simple, Days.
- Matcher: `sequence`, `["Little","Things"]`, `compare: 'text'`.

**Stage 2**
- `choice`, id `artist`, layout `list`, `allowText`, textLabel "Or type the artist". Prompt: "Who recorded it?" Options as now (`a-4n` Take That, `a-7q` One Direction, `a-2k` Westlife, `a-9c` Ed Sheeran, `a-5m` McFly).
- Matcher: `any` of `choice` `a-7q` and `text` `["One Direction", "1D", "1 Direction"]`.

**Hints**
1. "The card has three creases. Bring two of them together so part of every line disappears."
2. "Fold the first crease onto the third. What is left of each line is a short message."
3. "Folded, it reads LITTLE THINGS, SUNG BY THE GROOM. It is Little Things, by One Direction."

**Reveal:** "Little Things" (unchanged text, "Bravery: considerable").

**Evidence:** unchanged.

### Day 11: An Unusual Breakfast

- **Difficulty:** 3. **Mechanic:** A1Z26 hidden in prices; the Curator's cake is worth nothing. **Time:** 4 to 7 minutes.
- **Hook:** the dish names are lost to tea; the prices are not.
- **Requires:** nothing. **Awards:** `wedding-menu` (now the kitchen bill), `calendar-fragment`.

**Intro**
- "The kitchen's bill for the wedding breakfast has been found, but someone has spilled tea over every dish name."
- "The Curator, who has strong opinions about weddings, insists the wedding breakfast must have been cake. The Curator is often wrong."

**Objective:** "Work out what was really served."

**Scene:** `clues` with record.
- Clue: "A sticky note from the Curator": "It was cake. I am almost certain."
- Record "Kitchen Bill: Wedding Breakfast", caption "Tea-stained. Every dish name is unreadable.":
  - Item 1: "£3" · Item 2: "£21" · Item 3: "£18" · Item 4: "£18" · Item 5: "£25"
  - Item 6: "Cake (added by the Curator). £0. Struck out in a different pen."
  - Footnote: "This kitchen keeps its accounts in letters. A costs £1. You can work out the rest."

**Stage**
- `text`, id `dish`. Prompt: "What was served?" Label: "The dish". Placeholder: "Not cake".
- Matcher: `text`, accept `["Curry", "A curry", "Curries"]`.

**Hints**
1. "The dish names are lost, but the prices are not. Read the footnote at the bottom of the bill."
2. "A costs £1, B costs £2, and so on up to Z at £26. Turn each price into a letter. (Cake, at £0, is not a letter at all.)"
3. "3, 21, 18, 18, 25 spell CURRY."

**Reveal:** "Curry, obviously"
- "Cake was never in with a chance. On this bill it is worth precisely nothing."
- "Tucked behind the bill is a page torn from a calendar. Most of its days have been crossed off in pencil, very neatly, one at a time."

**Evidence**
- `wedding-menu`: title "Kitchen Bill", front heading "Wedding Breakfast", lines `["£3 · £21 · £18 · £18 · £25: Curry", "Item 6: cake. Added by the Curator. Struck out by the bride."]`. (Item 6 reappears on Day 23.)
- `calendar-fragment`: heading "··TOBER 2014" (the first letters are torn away). Lines: `["Mon to Sun. The 1st falls on a Wednesday.", "1 to 24: each crossed off in pencil, one neat line a day.", "25: not crossed off.", "26 to 31: not crossed off either."]`.

### Day 12: One Promise

- **Difficulty:** 3. **Mechanic:** countdown deduction, torn month, lock sum pointing to Day 8. **Time:** 5 to 8 minutes.
- **Hook:** someone counted down to a day; the lock checks itself against the squirrel.
- **Requires:** `proposal-record`, `wedding-invitation`, `wedding-song-record`, `wedding-menu`, `calendar-fragment` (unchanged). **Awards:** `moon-seal`, `wedding-record`, `intercepted-message`.

**Intro**
- "The wedding invitation is fastened with a lock of its own. Four wheels again."
- "The proposal, the promise, the song and the breakfast are all in the Archive. Only one thing is missing: the date."

**Objective:** "Find the day someone was counting down to, and set it on the lock."

**Scene:** `clues`
- Printed on the lock: "Day first, then month. Two wheels each."
- Along the bottom edge: "My wheels add up to the day you found the squirrel."

**Stage**
- `code`, id `combination`, 4 digits, format `DD MM`, wheels. Prompt: "Set the date." Label: "Day and month".
- Matcher: `code`, value `"2510"`. (2 + 5 + 1 + 0 = 8.)

**Hints**
1. "Look at the calendar fragment in the Archive. Someone was crossing off days, waiting for one in particular."
2. "The first day nobody crossed off is the day. Only one month ends in '…TOBER'. Day first, then month, and the four figures should add to 8: you found the squirrel on Day 8."
3. "25 October: 2510."

**Reveal:** "The invitation opens" (unchanged text, including the Junior Investigators' pencilled note).

**Evidence**
- `moon-seal` gains a back face and lamp layer `lamp-digit`: `["In lamplight, a single gold figure: 1"]`.
- Others unchanged.

---

## Chapter 3: Home

### Day 13: Two Tickets to Paradise

- **Difficulty:** 4. **Mechanic:** Caesar shift keyed to seals held (2); introduces the cipher wheel (N2). **Time:** 8 to 12 minutes.
- **Hook:** on holiday, every letter moved forward.
- **Requires:** nothing (she holds `star-seal` and `moon-seal` by sequence). **Grants on open:** `cipher-wheel`. **Awards:** `honeymoon-postcard`.

**Intro**
- "A travel wallet, emptied out on the Curator's desk: two ticket stubs and a luggage tag."
- "The stubs are written in what the Curator calls holiday code. A new tool has appeared in your Archive to help with that."

**Objective:** "Bring the stubs home, then fill in where you went and what you went to see."

**Scene:** `cipher` (N2), title "The travel wallet".
- Lines: `["Stub one: HNQTKFC", "Stub two: WPKXGTUCN UVWFKQU"]`.
- Note (the luggage tag): "On holiday, every letter moved forward. To bring one home, move it back once for every seal you hold."

(She holds two seals: shift back 2. HNQTKFC is FLORIDA; WPKXGTUCN UVWFKQU is UNIVERSAL STUDIOS. Verified.)

**Stage**
- `fields`, id `trip`. Prompt: "Fill in the travel ticket."
- Fields: `destination` "Destination" (text, placeholder "Stub one"); `attraction` "Attraction" (text, placeholder "Stub two").
- Matcher: `fields`, `{ destination: text ["Florida", "Orlando", "Orlando Florida"], attraction: text ["Universal Studios", "Universal", "Universal Orlando", "Universal Orlando Resort", "Universal Studios Florida", "Universal Studios Orlando"] }`.

**Hints**
1. "Read the luggage tag, then count the seals in your Archive. The cipher wheel is on your tool shelf."
2. "You hold two seals, the star and the moon, so move every letter back two places: H becomes F, N becomes L. Turning the inner ring two steps does it for you."
3. "HNQTKFC is FLORIDA. WPKXGTUCN UVWFKQU is UNIVERSAL STUDIOS."

**Reveal:** "Florida"
- "Sunshine, rollercoasters, Universal Studios and absolutely nothing to worry about."
- "The Curator has filed this one under 'happiest', and asks you to keep the cipher wheel close. He likes his holiday code more than is reasonable."

**Evidence:** `honeymoon-postcard` unchanged. New tool `cipher-wheel` in `TOOLS`: "The Cipher Wheel": "Two alphabets, one inside the other. Turn the inner ring to bring holiday code home."

### Day 14: The House We Built

- **Difficulty:** 3. **Mechanic:** rebus across the faces of a model; letter wheels (N1). **Time:** 4 to 7 minutes.
- **Hook:** what knocks at the front, plus what was left at the back.
- **Requires:** nothing. **Awards:** `house-key`, `address-label`.

**Intro**
- "A tiny model house sits on the Curator's desk. The Curator would like it to be clear that this is only a model, not a portrait of anywhere in particular."
- "The street sign has lost its words. The house, however, has kept a few things for you."

**Objective:** "Turn the house, put two of its objects together, and name the street."

**Scene:** `house`
- `front` "Front": "A front door with a brass knocker in the shape of a narrow-faced animal with a bushy tail. A small card on the step reads 'First home'." image `/assets/engravings/fox.webp`.
- `side` "Side": "A small enamel street sign with no words on it at all, only a flower: tall, with bell-shaped blooms climbing the stem." image `/assets/engravings/foxglove.webp`.
- `back` "Back": "A garden gate. On the latch hangs a single woollen thing with five fingers, waiting for its owner. Chalked on the gate: '________ WAY'." glyph `glove` (programmatic icon).
- `roof` "Roof": "Tucked behind the chimney: 'What knocks at the front, and what was left at the back. The side will tell you if you are right.'"

**Stage**
- `code` with `alphabet: 'letters'` (N1), id `street`, 8 wheels, `allowText: true`, textLabel "Or type the street". Prompt: "Set the street name on the wheels." Label: "Street".
- Matcher: `text`, accept `["Foxglove", "Foxglove Way"]`.

**Hints**
1. "Turn the house. Two faces each show you an object; the side shows you a flower."
2. "The knocker is a fox. What was left on the gate is a glove. Put them together, front first."
3. "FOX plus GLOVE: Foxglove Way."

**Reveal:** "Foxglove Way" (unchanged text).

**Evidence:** unchanged.

### Day 15: The Curator's Mistake

- **Difficulty:** 3. **Mechanic:** spot the difference with two harmless decoys; the real change hides in Roman numerals. **Time:** 5 to 8 minutes.
- **Hook:** three lines differ; only one changes a fact.
- **Requires:** `dated-record`. **Awards:** `intercepted-correction`.

**Intro**
- "The Curator has been copying the collection in a hurry, and has, apparently, made a small error."
- "He would like to point out that most of the differences are just his shorthand. He would prefer you did not look too closely at the rest."

**Objective:** "Find the one line where a fact has changed, and restore it."

**Scene:** `none`.

**Stage:** `compare`, id `correction`, valueLabel "Original value". Prompt: "Three lines look different. Two are only shorthand. Select the line where a fact has changed, then enter what the original says."

| id | Label | Original (`dated-record`) | Copy |
|---|---|---|---|
| `f-a` | Institution | Edge Hill University | Edge Hill University |
| `f-b` | Town | Ormskirk, Lancashire | Ormskirk, Lancs. |
| `f-c` | Year | 2010 | MMXII |
| `f-d` | Observation | Wonderfully beautiful. Mysterious. | Wonderfully beautiful. Mysterious. |
| `f-e` | Filed by | The Curator | C. |

(Three lines look different: Town and Filed by are only shortened; Year changes a fact, because MMXII is 2012.)

- Matcher: `fields`, `{ field: choice 'f-c', value: any [code '2010', text ['MMX']] }`.

**Hints**
1. "Open the dated university record in the Archive and compare it with the copy line by line."
2. "'Lancs.' and 'C.' are only shortenings. The third difference is written in Roman numerals, and it does not say what the original says."
3. "MMXII is 2012. The original says 2010. Select the year and enter 2010."

**Reveal:** "Corrected" (unchanged text, including the pencilled correction to the correction).

**Evidence:** unchanged.

### Day 16: The Chloe Collection

- **Difficulty:** 3. **Mechanic:** decode descriptions, then sort; one cross-reference to Day 11. **Time:** 5 to 8 minutes.
- **Hook:** eight objects, described but never named.
- **Requires:** nothing. **Awards:** `maroon-ornament`.

**Intro**
- "Eight objects have been delivered to the Curator in a single box marked 'C'. He has catalogued them without once writing down what they are."
- "Some of them belong in a collection about you. Some of them very much do not."

**Objective:** "Work out what each object is, then sort all eight: things you love, and things you dislike."

**Scene:** `none`.

**Stage:** `sorting`, id `sort`. Prompt: "Place each object in a drawer." All items use the neutral glyph `parcel` (the existing named glyphs would give the answer away); real names appear in the reveal.

| id | Label | (What it is) |
|---|---|---|
| `o-7f` | "Three tiers and a great deal of icing. The Curator's favourite argument." | cake |
| `o-2k` | "Clear, botanical, and best with tonic." | gin |
| `o-9d` | "Six legs. Uninvited." | bugs |
| `o-4r` | "A purple wrapper, and a glass and a half inside." | Cadbury chocolate |
| `o-1m` | "The chewy bit that ties muscle to bone." | tendons |
| `o-6c` | "Whatever was really served at the wedding breakfast." | curry |
| `o-3x` | "What a walk in the woods leaves on your hands." | dirt |
| `o-8w` | "A colour named after the French word for chestnut." | maroon |

Bins: `bin-a` "Things Chloe loves", `bin-b` "Things Chloe dislikes".

- Matcher: `mapping` (unchanged): `o-4r, o-6c, o-2k, o-8w → bin-a`; `o-7f, o-1m, o-9d, o-3x → bin-b`.

**Hints**
1. "Each object is described rather than named. Work out what each one is first; then the sorting is easy."
2. "One is Day 11's answer. One is a colour whose name comes from the French for chestnut. Four are favourites and four are not."
3. "Loves: Cadbury chocolate (the purple wrapper), curry, gin and maroon. Dislikes: cake, tendons, bugs and dirt."

**Reveal:** "Sorted"
- "Cadbury, curry, gin and maroon in one drawer. Cake, tendons, bugs and dirt in the other."
- "The Curator has filed 'cake' under 'dislikes', with visible confusion."
- "In the bottom of the box, wrapped in tissue, is a single maroon ornament."

**Evidence:** unchanged.

### Day 17: The Incident

- **Difficulty:** 3. **Mechanic:** reading template over an evasive statement (N4, second use). **Time:** 5 to 8 minutes.
- **Hook:** the subject's statement denies everything; the template finds the truth inside it.
- **Requires:** nothing. **Awards:** `incident-report`.

**Intro**
- "The Curator has received a confidential report concerning an incident at your parents' house."
- "The conclusion has been redacted. The subject's own statement is attached, and is not to be trusted. Folded inside it is a card with windows, like the one from the first drawer, but with a small door printed in the corner."

**Objective:** "Find the truth inside the statement, then restore the report's conclusion."

**Scene:** `grille` (N4).
- Base title: "Statement of the subject". Rows (5 rows by 6 words):

| | 1 | 2 | 3 | 4 | 5 | 6 |
|---|---|---|---|---|---|---|
| 1 | Statement | of | the | subject, | Dan. | Nothing |
| 2 | crashed. | I | simply | walked | into | the |
| 3 | evening | air. | The | light | by | the |
| 4 | porch | was | dim. | Anyone | could | have |
| 5 | misjudged | a | closed | door. | Case | closed. |

- Card: "The reading template", mark `door`. Holes: (1,5) (2,1) (2,5) (3,3) (4,1) (5,4).
- With the door at the top left the windows read: "Dan. crashed. into The porch door."

**Stage:** `fields`, id `conclusion`, `sentence: true`, textAlternative "Or write the conclusion yourself". Prompt: "Complete the conclusion." Fields and options unchanged (`w-7p` The postman, `w-3d` Dan, `w-9r` A reindeer; `v-2l` locked himself out of, `v-6p` painted, `v-4c` crashed into; `b-5s` the garden shed, `b-1d` the porch door, `b-8t` the Christmas tree).

- Matcher: unchanged (`any` of the three-choice `fields` and the explicit text list).

**Hints**
1. "The statement is not to be trusted, but the template is. Lay it over the statement."
2. "Keep the little door at the top left. The windows show six words, one after another."
3. "Dan crashed into the porch door."

**Reveal:** "Official Incident Report" (unchanged text).

**Evidence:** `incident-report` unchanged. The template stays inside the day's scene; it is not an Archive item.

### Day 18: Home

- **Difficulty:** 4. **Mechanic:** slot labels in holiday code (shift 2); evidence placement. **Time:** 8 to 12 minutes.
- **Hook:** the third lock speaks the Curator's holiday code.
- **Requires:** `address-label`, `maroon-ornament`, `dated-record` (unchanged). **Awards:** `home-seal`, `family-record-1`, `family-record-2`.

**Intro**
- "The third lock is different. It has no wheels, only three empty slots."
- "Their labels are written in holiday code. The Curator says you know the rule by now."

**Objective:** "Bring each label home, then fill its slot with the right evidence, or type what that evidence shows."

**Scene:** `cipher` (N2), title "The third lock".
- Lines: `["First slot: YJGTG VJG HKTUV FQQT YCU", "Second slot: VJG EQNQWT VJCV KU PGXGT ECMG", "Third slot: YJGP VJG HKTUV UVCT YCU FTCYP"]`.
- Note: "Move back once for every seal you hold."

(Two seals held, shift back 2: WHERE THE FIRST DOOR WAS; THE COLOUR THAT IS NEVER CAKE; WHEN THE FIRST STAR WAS DRAWN. Verified.)

**Stage:** `evidence-slots`, id `slots`. Prompt: "Fill each slot." Slot ids are now opaque and the numeric input hint is removed so nothing gives the third slot away:
- `s-1` label "First slot", hint "YJGTG VJG HKTUV FQQT YCU"
- `s-2` label "Second slot", hint "VJG EQNQWT VJCV KU PGXGT ECMG"
- `s-3` label "Third slot", hint "YJGP VJG HKTUV UVCT YCU FTCYP"

- Matcher: `fields`:
  - `s-1`: `evidenceOrText`, evidence `["address-label", "house-key"]`, text `text ["Foxglove Way", "Foxglove"]`
  - `s-2`: `evidenceOrText`, evidence `["maroon-ornament"]`, text `text ["Maroon"]`
  - `s-3`: `evidenceOrText`, evidence `["dated-record", "intercepted-correction"]`, text `code "2010"`

**Hints**
1. "The labels are in holiday code. You hold two seals, so move each letter back two places, as on Day 13."
2. "They read WHERE THE FIRST DOOR WAS, THE COLOUR THAT IS NEVER CAKE, and WHEN THE FIRST STAR WAS DRAWN. That last star is on a record from Day 2."
3. "The address label (Foxglove Way), the maroon ornament (maroon), and the 2010 university record with the star (2010)."

**Reveal:** "Home" (unchanged text).

**Evidence:** `home-seal` gains a back face and lamp layer `lamp-digit`: `["In lamplight, a single gold figure: 3"]`.

---

## Chapter 4: The Little Mysteries

### Day 19: The First Little Mystery

- **Difficulty:** 4. **Mechanic:** Rubik's-style slides (N6) with a decoy word; then the date. **Time:** 6 to 12 minutes.
- **Hook:** a cube face that hides a date; the word already showing is a trap.
- **Requires:** `family-record-1`. **Awards:** none (reveals layer `family-record-1:day-value`).

**Intro**
- "The first family record breaks its seal."
- "'Analytical. Thoughtful. Inquisitive. Never far from a puzzle, a fidget or a Rubik's cube, and suspected of doing actual magic.'"
- "The record has a name: Oliver. The date of his arrival has been locked in exactly the kind of puzzle he would approve of."

**Objective:** "Slide the rows and columns until every row is a word. Then find Oliver's birthday."

**Scene:** `none`.

**Stage 1:** `twist` (N6), id `cube`. Prompt: "Slide the rows and columns until every row reads as a word."
- Tiles in served (scrambled) row-major order:
  - Row 1: `t-91` A, `t-34` C, `t-57` D
  - Row 2: `t-12` E, `t-88` O, `t-40` Y
  - Row 3: `t-26` D, `t-73` E, `t-65` N
- The bottom row already reads DEN: a decoy. Solution in three moves: top row right once; right-hand column up once; middle row left once. Result: DAY / ONE / DEC (verified).
- Matcher: `any` of six `sequence` matchers (`compare: 'text'`), one for each order of the three rows:
  - `D A Y O N E D E C`, `D A Y D E C O N E`, `O N E D A Y D E C`, `O N E D E C D A Y`, `D E C D A Y O N E`, `D E C O N E D A Y` (each as nine single letters).

**Stage 2:** `date`, id `birthday`, year 2016. Prompt: "When did Oliver arrive?" Label: "Oliver's birthday".
- Matcher: `date`, day 1, month 12.

**Hints**
1. "Every row should be a three-letter word. One row already is, but it is not one of the three you need."
2. "The words are DAY, ONE and DEC. It takes only three slides."
3. "Slide the top row right once, the right-hand column up once, and the middle row left once: DAY ONE DEC. Oliver arrived on 1 December."

**Reveal:** "1 December"
- "Day one of December. The first door of this calendar opened on Oliver's birthday. That was not an accident."
- "His record now shows a day value, in gold: 01."

**Evidence:** unchanged (`family-record-1` layers as now).

### Day 20: The Junior Investigators

- **Difficulty:** 3. **Mechanic:** cross-reference two sources (case files and family records); sort, then name. **Time:** 5 to 8 minutes. A deliberate breather before the last four days.
- **Hook:** the case files describe personalities; the records list interests. Only together do they say who is who.
- **Requires:** `family-record-1`, `family-record-2`. **Awards:** `investigator-dossier`.

**Intro**
- "The Junior Investigators have been leaving notes all month. Today they have left their case files, and the contents of their desks."
- "The case files are anonymous. The family records in your Archive are not."

**Objective:** "Return each object to the right desk, then match each investigator to a name."

**Scene:** `media`, slot `investigators` (recording optional, as now), transcriptTitle "Case files":
- "Investigator One. Arrived first. Thinks carefully before answering. Asks 'why?' more than anyone in the building."
- "Investigator Two. Arrived second. Laughs the loudest. Has an imagination roughly the size of a planet."

**Stage 1:** `sorting`, id `desks`. Prompt: "Put each object back on the right desk." Bins: `bin-1` "Investigator One's desk", `bin-2` "Investigator Two's desk".

| id | Label |
|---|---|
| `d-q3` | "A cube with nine little squares on every face. One face is still muddled." |
| `d-c6` | "A cape, for emergencies." |
| `d-h8` | "A pack of cards that always seems to know which card you picked." |
| `d-w2` | "A very small car with flames down the side." |
| `d-z1` | "Something small to fiddle with while thinking hard." |
| `d-t9` | "A loop of bright orange track with a jump at the end." |

- Matcher: `mapping`, `{ d-q3: bin-1, d-h8: bin-1, d-z1: bin-1, d-c6: bin-2, d-w2: bin-2, d-t9: bin-2 }`.

**Stage 2:** `placement`, id `match` (unchanged pieces `inv-a` Investigator One, `inv-b` Investigator Two; slots `slot-o` Oliver, `slot-g` George). Prompt: "Place each investigator's case file with the right name."
- Matcher: `mapping`, `{ slot-o: inv-a, slot-g: inv-b }`.

**Hints**
1. "The case files describe personalities. Oliver's record, and what shows through the wax on the second record, list interests. Put the two together."
2. "Oliver is thoughtful and inquisitive and loves magic, cubes, fidgets and puzzles; he is also the elder. The second record mentions superheroes and very small, very fast cars."
3. "Desk One: the cube, the cards and the fidget. Desk Two: the cape, the car and the orange track. Investigator One is Oliver; Investigator Two is George."

**Reveal:** "Case closed" (unchanged text).

**Evidence:** unchanged.

### Day 21: The Second Little Mystery

- **Difficulty:** 4. **Mechanic:** Hot Wheels race logic; door numbers in finishing order give the date. **Time:** 6 to 10 minutes.
- **Hook:** four very small, very fast cars; the finishing order spells a birthday.
- **Requires:** `family-record-2`. **Awards:** none (reveals layer `family-record-2:day-value`).

**Intro**
- "The second family record breaks its seal."
- "'Energetic. Funny. Imaginative. Superheroes and Hot Wheels, often at the same time.'"
- "The name on it: George. Where his date of arrival should be, someone has pinned the results of a race instead."

**Objective:** "Work out the finishing order, then read George's birthday from the cars."

**Scene:** `clues`
- "The cars": "Red, number 3. Blue, number 0. Silver, number 0. Green, number 9."
- "Steward's note 1": "The green car did not win, and it did not beat anyone."
- "Steward's note 2": "The silver car crossed the line directly behind the blue car."
- "Steward's note 3": "The red car finished ahead of the blue car."
- "Pinned underneath": "Read the door numbers in finishing order, in two pairs: day, then month."

(Unique order: red, blue, silver, green. Numbers 3, 0, 0, 9: 30 09.)

**Stage 1:** `placement`, id `race`. Prompt: "Put the cars in finishing order."
- Pieces: `hw-5k` "Red car, number 3", `hw-2p` "Blue car, number 0", `hw-8d` "Silver car, number 0", `hw-1t` "Green car, number 9".
- Slots: `place-1` "First", `place-2` "Second", `place-3` "Third", `place-4` "Fourth".
- Matcher: `mapping`, `{ place-1: hw-5k, place-2: hw-2p, place-3: hw-8d, place-4: hw-1t }`.

**Stage 2:** `date`, id `birthday`, year 2019. Prompt: "When did George arrive?" Label: "George's birthday".
- Matcher: `date`, day 30, month 9.

**Hints**
1. "Start with the green car: it did not beat anyone. Then use the other two notes to place red, blue and silver."
2. "Blue and silver finish together, blue first, and red is ahead of blue. Read the door numbers in that order and split them into two pairs."
3. "Red, blue, silver, green: 3, 0, 0, 9. 30 09: George arrived on 30 September."

**Reveal:** "30 September"
- "The last day of September, and the beginning of a great deal of noise."
- "His record now shows a day value, in gold: 30."

**Evidence:** unchanged.

### Day 22: Our Language

- **Difficulty:** 4. **Mechanic:** holiday code with a new key (3), then a physical, silent instruction. **Time:** 6 to 10 minutes.
- **Hook:** the decoded card asks her to say something without a sound.
- **Requires:** nothing. **Awards:** `heart-seal`, `personal-letter`.

**Intro**
- "Every family has words that mean more than they say."
- "The Curator has left a small card in a heart-shaped box, in holiday code. He notes, for the record, that you hold one more seal than last time."

**Objective:** "Bring the card home, do exactly what it says, and put the two words together."

**Scene:** `cipher` (N2), title "The heart-shaped box".
- Lines: `["PRXWK WKUHH OLWWOH ZRUGV LQ D PLUURU, ZLWKRXW D VRXQG.", "ZKDW HOVH FRXOG WKHB EH?"]`.
- Note: "Move back once for every seal you hold."

(Three seals held, shift back 3: MOUTH THREE LITTLE WORDS IN A MIRROR, WITHOUT A SOUND. WHAT ELSE COULD THEY BE? Verified.)

**Stage:** `tiles`, id `phrase`, 2 slots, `allowText`, textLabel "Or type the phrase". Prompt: "Choose the two words, in order."
- Tiles: `p-trunk` Trunk, `p-juice` Juice, `p-olive` Olive, `p-elephant` Elephant, `p-orange` Orange, `p-peanut` Peanut. ("Olive" is a deliberate red herring.)
- Matcher: `any` of `sequence` `["Elephant","Juice"]` (`compare: 'text'`) and `text` `["Elephant Juice"]`.

**Hints**
1. "The card is in holiday code. You hold three seals now: star, moon and home."
2. "Move each letter back three places. It asks you to mouth three little words in a mirror, silently."
3. "Mouthed without a sound, those three words look exactly like Elephant Juice."

**Reveal:** "Elephant Juice"
- "A heart seal, an engraving of an elephant drawn with great seriousness, and a letter."
- "Some words mean much more to two people than they do to everyone else. To anyone else, this is nonsense. To us, it never has been."

**Evidence:** `heart-seal` gains a back face and lamp layer `lamp-digit`: `["In lamplight, a single gold figure: 0"]`. `personal-letter` unchanged.

### Day 23: Who Is the Curator?

- **Difficulty:** 4. **Mechanic:** evidence-board thread (N3) through one man's cards; the stamps spell HUSBAND; letter wheels (N1) to name him. **Time:** 8 to 12 minutes.
- **Hook:** pull the right thread and the board tells you who he is to you before it tells you his name.
- **Requires:** `wedding-song-record`, `incident-report`, `proposal-record`, `birth-record-dan`, `wedding-menu`, `investigator-dossier`. **Awards:** `final-instruction`, `curator-identity`.

**Intro**
- "It is time to look at the evidence properly."
- "The Curator has pinned sixteen cards to a board, which is either very brave or very careless. Two new notes went up overnight. Every card carries a small stamped letter in its corner, from the Archive's filing system."

**Objective:** "Tie a thread through every card that describes one man, and nobody else. Then name him."

**Scene:** `none` (the board is the stage).

**Stage 1:** `grid` (N3), id `thread`, 4 by 4, `start: 'b11'`. Prompt: "The thread is tied to the top-left card. Run it only through cards about the same man. Leave out anything about you, and anything about you both."

| | c1 | c2 | c3 | c4 |
|---|---|---|---|---|
| r1 | `b11` **H** Note: "Morning, Bub." (Pinned overnight. Unsigned. Written to you.) | `b12` **U** Record B (Born 1986. Caught glimpses of her at university.) | `b13` E Record A (Born 1991. Loves maroon. Distrusts cake.) | `b14` R The maroon ornament (Your colour.) |
| r2 | `b21` O Things you dislike (Cake, tendons, bugs, dirt.) | `b22` **S** Proposal record (Formby. Extremely windy. The person asking: very, very nervous.) | `b23` **B** Wedding song record (Little Things, sung live by the groom.) | `b24` Y Box marked "C" (Eight objects, sorted.) |
| r3 | `b31` L Cinema ticket (Admit two.) | `b32` T Honeymoon postcard (Florida. No cares at all.) | `b33` **A** Incident report PORCH/001 (Subject crashed into the porch door.) | `b34` M Calendar fragment (October 2014, counted down.) |
| r4 | `b41` K House key (A first front door of your own.) | `b42` C Wedding record (25 October 2014.) | `b43` **N** Note, addressed to the Curator: "Night night, Chunky and Grey." | `b44` **D** Kitchen bill, item 6 (Cake. Added by the Curator. Struck out by the bride.) |

Bold cells describe him. They form the only continuous path from `b11`, and their stamps read H U S B A N D. The "Chunky and Grey" note is the key: it is addressed to the Curator, so the Curator is the man she calls Chunky and Grey.

- Matcher: `sequence`, `["b11","b12","b22","b23","b33","b43","b44"]`.

**Stage 2:** `code` with `alphabet: 'letters'` (N1), id `name`, 3 wheels, `allowText: true`, textLabel "Or type his name". Prompt: "Who is the Curator?" Label: "The Curator".
- Matcher: `text`, accept `["Dan", "Daniel", "Dan Lindsay", "Daniel Lindsay", "My husband", "Husband", "Chunky and Grey"]` (unchanged list).

**Hints**
1. "Thread only the cards about one man: who writes 'Morning, Bub', who is called Chunky and Grey, who sang, who crashed, who asked, who was born in 1986, and who keeps suggesting cake. Leave out you, and leave out the two of you together."
2. "The thread never jumps or goes diagonally. Read the stamped letters along it as you go."
3. "Bub, Record B, the proposal, the song, the porch, Chunky and Grey, the cake: H U S B A N D. The Curator is Dan."

**Reveal:** "Hello, Bub"
- "Yes. It was me, all along."
- "The man who glimpsed you at Edge Hill, sang Little Things in front of everyone and crashed into your parents' porch door. I am the Curator."
- "My two Junior Investigators are Oliver and George, who have been helping me hide all of this from you."
- "There is one more thing to find. I have left you instructions, in holiday code, of course."

**Evidence**
- `final-instruction`: title "Final Instruction", description "In the Curator's hand, in holiday code." Front lines: `["FIKMR AMXL XLI IPHIWX.", "XEOI XLI HEC IEGL SJ XLIQ EVVMZIH.", "XAS HMKMXW JSV IEGL.", "JSYV HMKMXW JSV IZIVCXLMRK XLEX QEXXIVW."]`. (Shift back 4: BEGIN WITH THE ELDEST. TAKE THE DAY EACH OF THEM ARRIVED. TWO DIGITS FOR EACH. FOUR DIGITS FOR EVERYTHING THAT MATTERS. Verified.) Reattributed from the Junior Investigators to the Curator, so no words are put in the boys' mouths.
- `curator-identity` unchanged. `note-bub` and `note-chunky` are no longer needed as board-only evidence (their text lives in the grid cells); `BOARD_ONLY` can be removed.

### Day 24: The Christmas Key

- **Difficulty:** 5. **Mechanic:** everything at once: decode with the newest key (4), two family records, the lock's own sum, then seals whose lamp figures must agree with the lock. **Time:** 12 to 18 minutes.
- **Hook:** the seals she has carried all month spell the boys' birthdays.
- **Requires:** `family-record-1`, `family-record-2`, `final-instruction`, `star-seal`, `moon-seal`, `home-seal`, `heart-seal` (unchanged). **Awards:** `christmas-key`; entitlement `christmas-key`.

**Intro**
- "Christmas Eve. Everything in the collection has led here."
- "One last lock, and four sockets around it. Whatever outlines they once had have been worn perfectly smooth."

**Objective:** "Bring the Final Instruction home and set the last combination. Then return the four seals so that they agree with it."

**Scene:** `emblem` with `lines`:
- "On the lock: 'Four digits for everything that matters. My wheels add up to the number of seals you hold.'"
- "Around the sockets: 'Begin at the top with the beginning. Read the seals clockwise, in lamplight. They must agree with the lock.'"

**Stage 1:** `code`, id `combination`, 4 digits, wheels. Prompt: "Set the final combination." Label: "Final combination".
- Matcher: `code`, value `"0130"`. (0 + 1 + 3 + 0 = 4.)

**Stage 2:** `placement`, id `seals`, `source: 'evidence'`. Prompt: "Return each seal to a socket." Slots carry no glyphs now:
- `pos-n` "Top socket", `pos-e` "Right socket", `pos-s` "Bottom socket", `pos-w` "Left socket".
- Matcher: `mapping` (unchanged), `{ pos-n: star-seal, pos-e: moon-seal, pos-s: home-seal, pos-w: heart-seal }`.

(Under the lamp: Star 0, Moon 1, Home 3, Heart 0. "Begin at the top with the beginning" puts the Star, from Chapter 1, at the top; reading clockwise must give 0, 1, 3, 0, which leaves exactly one place for each of the others, including the second 0.)

**Hints**
1. "The Final Instruction in your Archive is in holiday code. You now hold four seals."
2. "Shifted back four, it says to begin with the eldest and take the day each of them arrived, two figures each. Oliver's record shows 01 and George's shows 30. The wheels should add up to 4."
3. "Set 0130. Then put the Star at the top and the Moon, Home and Heart clockwise after it: in lamplight their backs read 0, 1, 3, 0."

**Reveal:** "The Christmas Key"
- "All those little moments. All those ridiculous memories. Everything that brought us here."
- "The seals you have been carrying since the first drawer were never just seals. Oliver's day and George's day were inside them all along."
- "Two people. One promise. Two incredible boys."
- "Keep this key safe until Christmas morning."

**Evidence:** `christmas-key` unchanged.

---

## Chapter 5: Christmas Morning

### Day 25: Christmas Morning

- **Difficulty:** 1. **Mechanic:** celebration, not a test. **Time:** as long as she likes.
- **Requires:** `christmas-key`. **Awards:** none.

**Intro**
- "Merry Christmas."
- "The vault is waiting, and you are holding the key. All four seals are already glowing around its door."

**Objective:** "Take the Christmas Key from the Archive and open the vault."

**Scene:** `vault` (unchanged).

**Stage:** `key`, id `unlock`. Prompt: "Insert the key and turn it." Matcher: `evidence`, id `christmas-key` (unchanged).

**Hints:** unchanged ("The Christmas Key is in your Archive...", "Drag the key into the lock, or use the 'Insert the key' button.", "Insert the key, then turn it. That is all. Merry Christmas.").

**Reveal:** unchanged (the Christmas Room, the full title, the final letter).

---

## Evidence and tools: summary of changes

| Id | Day | Change |
|---|---|---|
| `cinema-ticket` | 3 | Front: the three assembled lines. Back mentions the printed star. Lamp layer becomes the 6 by 6 letter grid. |
| `clock` | 5 | Front mentions the lettered rim. |
| `grille-card` | 6 | **New**, kind `tool`, awarded on Day 6, required on Day 9. |
| `star-seal` | 6 | Back face plus lamp layer "0". |
| `coastal-map` | 7 | Layer `pencil-rule`, available from Day 8. |
| `wedding-menu` | 11 | Becomes the Kitchen Bill, including item 6 (the Curator's cake). |
| `calendar-fragment` | 11 | "··TOBER 2014" countdown, 1 to 24 crossed off. |
| `moon-seal` | 12 | Back face plus lamp layer "1". |
| `cipher-wheel` | 13 | **New tool** (entitlement), granted on opening Day 13. |
| `home-seal` | 18 | Back face plus lamp layer "3". |
| `heart-seal` | 22 | Back face plus lamp layer "0". |
| `final-instruction` | 23 | Encoded with shift 4; attributed to the Curator. |
| `note-bub`, `note-chunky` | 23 | No longer needed; `BOARD_ONLY` can go. |

`actionsFor` already adds `overlay` when a layer needs the lamp and `turn` when there is a back face, so the seals pick these up without changes. Dependency edges all point forward (`grille-card` 6 to 9; everything else as before), so the graph test stays valid.

## Fictional framing for Dan to review

Add these to the list in `docs/STORY.md`. They are staging, not family facts.

- Day 1: the acrostic letter's wording.
- Day 2: the six panes and the glazier's stars.
- Day 3: "EVENING", "ROW F · SEATS 9 & 10" on the ticket.
- Day 5: the exact times on the clock and their captions.
- Day 7: the postcard lines (place geography is real; "the wind did not stop for a single moment" is staging).
- Day 10: the fold-in card's prose ("the room went quiet", "the person who had the most to lose").
- Day 11: the kitchen bill and its prices (a puzzle device; no dishes are named except curry and the Curator's cake).
- Day 12: the countdown crossings on the calendar.
- Day 14: the fox knocker and the glove on the gate.
- Day 17: the subject's statement. These are invented words for Dan, the author, written as comedy; he should approve or rewrite them.
- Day 20: the desk objects (inferred from the canonical interests: Rubik's cube, magic, fidgets; superheroes, Hot Wheels).
- Day 21: the race and the stewards' notes.
- Day 22: "Mouth three little words in a mirror."
- Day 23: the board's cards and stamps.

Nothing new is attributed to Oliver or George. The Final Instruction moves from the boys to the Curator for the same reason.

## Implementation notes

- **Files to change:** `server/content/days.ts`, `answers.ts`, `evidence.ts` (content and matchers); `shared/api.ts` (N1 to N6 and the small extensions); `src/puzzles/stages.tsx` (letter wheels, grid, twist); `src/scenes/scenes.tsx` (cipher, grille, fold; frost stars; clock rim; emblem lines); the Archive tool shelf (cipher wheel); `tests/unit` playthrough answers; then `npm test` and `npm run docs:generate`.
- **No new matcher types.** Everything uses `text`, `code`, `choice`, `sequence`, `mapping`, `date`, `fields`, `any`, `evidenceOrText` and `evidence`.
- **Option ids stay opaque.** Ticket piece ids were reshuffled so their alphabetical order no longer matches the answer. Day 18's slot ids no longer name what they want. Day 16 drops its telling glyphs.
- **Privacy check:** extend `scripts/check-bundle.mjs` with the new plaintext answers and distinctive puzzle strings (for example `FOXGLOVE`, `HUSBAND`, `DAYONEDEC`, `TKWARO`, `HNQTKFC`, `FIKMR AMXL`) so none can leak into `dist/`. All scene content is still served per day by the server.
- **Design rules:** every new grid is complete with no orphans (6 panes, 5 by 5, 6 by 6, 5 by 6, 4 by 4, 3 by 3). The thread, windows and creases are programmatic geometry; engravings reuse registered assets; the glove and parcel glyphs are programmatic icons.
- **Gentleness:** no timers, move counters or attempt limits anywhere. Wrong answers keep the existing calm responses. Field-based stages keep their "one of the two is right" partial feedback.
