import type { RecordSpec, SceneSpec, StageSpec } from '../../shared/api';

/**
 * Player-facing content for all 25 days. This module is server-only: it is bundled into the
 * Pages Functions worker and never into the browser build. Answers live in ./answers.ts.
 *
 * Every fact used here comes from the canonical family brief. Anything the Curator says that is
 * not a fact (tone, staging, the Junior Investigators' notes) is clearly fictional framing.
 * Dan can override any text from the admin area without a redeploy.
 */

export interface DayContent {
  day: number;
  id: string;
  title: string;
  chapter: 1 | 2 | 3 | 4 | 5;
  intro: string[];
  objective: string;
  scene: SceneSpec;
  stages: StageSpec[];
  hints: [string, string, string];
  reveal: { title: string; body: string[]; message?: string };
  /** Evidence ids awarded atomically when the day is completed. */
  rewards: string[];
  /** Evidence layers revealed when the day is completed (evidenceId:layerId). */
  revealsLayers?: string[];
  /** Entitlements awarded when the day is completed. */
  entitlements?: string[];
  /** Entitlements granted as soon as the day becomes available (for example a new tool). */
  grantsOnOpen?: string[];
  /** Mandatory mechanical dependencies: evidence the player must own to attempt the day. */
  requiresEvidence: string[];
  /** Optional narrative references, shown in the dependency map but not enforced. */
  narrativeRefs?: string[];
}

export const CHAPTERS: Record<number, { title: string; seal: string | null; days: [number, number] }> = {
  1: { title: 'Where It Began', seal: 'star', days: [1, 6] },
  2: { title: 'One Promise', seal: 'moon', days: [7, 12] },
  3: { title: 'Home', seal: 'home', days: [13, 18] },
  4: { title: 'The Little Mysteries', seal: 'heart', days: [19, 24] },
  5: { title: 'Christmas Morning', seal: null, days: [25, 25] },
};

const originalRecord: RecordSpec = {
  title: 'University Record',
  caption: 'From the Archive. Filed on day 2.',
  fields: [
    { id: 'f-a', label: 'Institution', value: 'Edge Hill University' },
    { id: 'f-b', label: 'Town', value: 'Ormskirk, Lancashire' },
    { id: 'f-c', label: 'Year', value: '2010' },
    { id: 'f-d', label: 'Observation', value: 'Wonderfully beautiful. Mysterious.' },
    { id: 'f-e', label: 'Filed by', value: 'The Curator' },
  ],
};

const alteredRecord: RecordSpec = {
  title: 'University Record (copy)',
  caption: 'Newly made by the Curator. Possibly in a hurry.',
  fields: [
    { id: 'f-a', label: 'Institution', value: 'Edge Hill University' },
    { id: 'f-b', label: 'Town', value: 'Ormskirk, Lancs.' },
    { id: 'f-c', label: 'Year', value: 'MMXII' },
    { id: 'f-d', label: 'Observation', value: 'Wonderfully beautiful. Mysterious.' },
    { id: 'f-e', label: 'Filed by', value: 'C.' },
  ],
};

export const DAYS: DayContent[] = [
  {
    day: 1,
    id: 'the-invitation',
    title: 'The Invitation',
    chapter: 1,
    intro: [
      'The first snow of December has settled on the village, and with it, an envelope. It is sealed in maroon wax and addressed to you, in handwriting you almost recognise.',
      'There is no stamp. Whoever left it came to the door themselves, and did not stay to be thanked.',
    ],
    objective: 'Open the envelope. The register has lost the name of the place where the story began. The letter has not.',
    scene: {
      kind: 'envelope',
      seal: 'star',
      letter: [
        'Every collection begins somewhere, Chloe. This one begins with you.',
        'Don\'t be alarmed. My name is not important yet. You may call me the Curator.',
        'Gathered here, in no particular order, are letters, tickets, records and a few things I cannot quite explain. The collection is unfinished, and I am told only you can finish it.',
        'Each day until Christmas, one more door in the village will open. Behind each one is something that belongs here.',
        'Hold on to everything you find. Some objects make sense at once. Others only make sense later.',
        'If you look closely, you will find this letter already knows where the story began.',
        'Look at it the way you would look at a puzzle box: not at what it says, but at how it is made.',
        'Lastly, a small courtesy. Answer in your own words. The register will understand.',
      ],
      signature: 'The Curator',
      enclosure: {
        title: 'Register of Arrivals',
        caption: 'Water damage has made the name of the institution unreadable.',
        fields: [
          { id: 'r1', label: 'Institution', value: '(illegible)' },
          { id: 'r2', label: 'Town', value: 'Ormskirk, Lancashire' },
          { id: 'r3', label: 'Entry', value: 'The beginning of a story' },
          { id: 'r4', label: 'Status', value: 'Unfinished' },
        ],
      },
    },
    stages: [
      { kind: 'text', id: 'place', prompt: 'Where did the story begin?', label: 'Name the place', placeholder: 'The name the register has lost' },
    ],
    hints: [
      'The letter is more carefully made than it looks. Notice how each paragraph begins.',
      'Read only the first letter of every paragraph, from top to bottom.',
      'The first letters spell EDGE HILL.',
    ],
    reveal: {
      title: 'Edge Hill',
      body: [
        'Of course it was. The record has been filed, and the collection has its first entry.',
        'The Archive is now open. Everything you find this month will be kept there, and you will want to return to it more often than you expect.',
      ],
    },
    rewards: ['university-record'],
    entitlements: ['archive'],
    requiresEvidence: [],
  },
  {
    day: 2,
    id: 'a-glimpse-of-you',
    title: 'A Glimpse of You',
    chapter: 1,
    intro: [
      'Every collection has a first sighting. This one was set down on six small windows a long time ago, and the cold has kept it ever since.',
      'The glazier was a tidy sort. He etched a few stars into every frame, and never once explained why.',
    ],
    objective: 'Clear the frost and find the year the story began.',
    scene: {
      kind: 'frost',
      panes: [
        { id: 'pane-a', stars: 5, text: '1' },
        { id: 'pane-b', stars: 1, text: 'A corridor at Edge Hill. A crowd of people. Someone glimpsed for a moment, and then gone.' },
        { id: 'pane-c', stars: 4, text: '0' },
        { id: 'pane-d', stars: 3, text: '2' },
        { id: 'pane-e', stars: 6, text: '0' },
        { id: 'pane-f', stars: 2, text: '“Wonderfully beautiful,” the observer wrote. “And mysterious.” Then he dated the note, one figure to a window.' },
      ],
    },
    stages: [
      { kind: 'code', id: 'year', prompt: 'In which year did the story begin?', label: 'Year', digits: 4, format: 'YYYY' },
    ],
    hints: [
      'Left to right, the windows give a year nobody in this story was alive for. Look at the frames, not just the glass.',
      'Every frame is etched with between one and six stars. Read the windows in star order, one star first.',
      'In star order the figures read 2, 0, 1, 0. Enter 2010.',
    ],
    reveal: {
      title: '2010',
      body: [
        'The university record now carries a date, and someone has drawn a small star beside it.',
        'Nobody will say who. The Curator insists it was already there.',
      ],
    },
    rewards: ['dated-record'],
    requiresEvidence: ['university-record'],
  },
  {
    day: 3,
    id: 'admit-two',
    title: 'Admit Two',
    chapter: 1,
    intro: [
      'The next object came in an envelope marked FRAGILE, which was optimistic. It is a cinema ticket, and it is in four pieces.',
      'The Curator insists he found it like this. The Curator also has glue on his fingers.',
    ],
    objective: 'Put the ticket back together, then name the film.',
    scene: { kind: 'none' },
    stages: [
      {
        kind: 'placement',
        id: 'pieces',
        prompt: 'Put the four pieces back in order, left to right.',
        pieces: [
          { id: 'tp-k2', label: 'EVENING · / TRAV / HA', glyph: 'edge:wave-notch', description: 'Left edge torn in a gentle wave. Right edge cut with a square notch.' },
          { id: 'tp-x4', label: '2010 / ELS / LF', glyph: 'edge:notch-round', description: 'Left edge cut with a square notch. Right edge clean and rounded.' },
          { id: 'tp-r5', label: 'ADMIT / GULL / KEEP', glyph: 'edge:round-zigzag', description: 'Left edge clean and rounded. Right edge torn in a zigzag.' },
          { id: 'tp-m7', label: 'TWO · / IVER\'S / THIS', glyph: 'edge:zigzag-wave', description: 'Left edge torn in a zigzag. Right edge torn in a gentle wave.' },
        ],
        slots: [
          { id: 'left', label: 'First' },
          { id: 'second', label: 'Second' },
          { id: 'third', label: 'Third' },
          { id: 'right', label: 'Fourth' },
        ],
      },
      { kind: 'text', id: 'film', prompt: 'Which film did you see?', label: 'Name the film', placeholder: 'The title on the ticket' },
    ],
    hints: [
      'Every torn edge has a partner: zigzag meets zigzag, wave meets wave, notch meets notch. Only one piece has a clean left edge.',
      'Check the bottom line as you go: it reads KEEP THIS HALF. The title runs across the middle: a man washed up among very small people.',
      'In order: ADMIT, then TWO, then EVENING, then 2010. The film is Gulliver\'s Travels; Gulliver\'s Island works too.',
    ],
    reveal: {
      title: 'Gulliver\'s Island',
      body: [
        'Officially Gulliver\'s Travels. In this family, forever Gulliver\'s Island.',
        'Two seats, one film, and on the back a faint marking and a tiny printed star that refuse to be read in ordinary light. The Curator has filed it carefully. It will matter later.',
      ],
    },
    rewards: ['cinema-ticket'],
    requiresEvidence: [],
  },
  {
    day: 4,
    id: 'the-two-strangers',
    title: 'The Two Strangers',
    chapter: 1,
    intro: [
      'Two records turned up in the same drawer, although nobody ever filed them together. Each describes a stranger. Each has lost the end of a year.',
      'The Curator suspects you know both strangers rather well. Just in case, the records have left you a way in.',
    ],
    objective: 'Complete both birth years.',
    scene: {
      kind: 'clues',
      clues: [
        { title: 'Record A', text: 'She would grow up to love maroon, curry, gin, board games and Winnie-the-Pooh, and to distrust cake. Born 19··. Her year reads the same forwards and backwards.', glyph: 'record' },
        { title: 'Record B', text: 'He would one day catch glimpses of her at university and never quite recover. Born 19··, five years before her. The last two figures of his year add up to fourteen.', glyph: 'record' },
      ],
    },
    stages: [
      {
        kind: 'dials',
        id: 'years',
        prompt: 'Turn the dials to complete each year.',
        dials: [
          { id: 'her', label: 'Record A: her year', prefix: '19', digits: 2 },
          { id: 'his', label: 'Record B: his year', prefix: '19', digits: 2 },
        ],
      },
    ],
    hints: [
      'Record A is you. Record B is the man who glimpsed you at Edge Hill. If you would rather not rely on memory, each record gives a test.',
      'Only one year between 1900 and 1999 reads the same backwards. His is five years earlier, and its last two figures add to fourteen.',
      'Hers is 1991. His is 1986.',
    ],
    reveal: {
      title: 'Two strangers',
      body: [
        'Two records, two years, one drawer. Both are complete.',
        'Keep them close. The Curator has a feeling they will be asked for again very soon.',
      ],
    },
    rewards: ['birth-record-chloe', 'birth-record-dan'],
    requiresEvidence: [],
  },
  {
    day: 5,
    id: 'after-midnight',
    title: 'After Midnight',
    chapter: 1,
    intro: [
      'Somewhere in the collection is a clock that stopped at an unreasonable hour of the night and has refused to go again. Someone has taken its numbers off and painted letters in their place.',
      'A note hangs from the winding key, in the Curator\'s hand: “The little hand wanders. The long hand never lies.”',
    ],
    objective: 'Wind the clock through the night. Then say what these two did for hours.',
    scene: {
      kind: 'clock',
      rim: ['G', 'L', 'E', 'I', 'S', 'T', 'O', 'N', 'A', 'H', 'K', 'W'],
      fragments: [
        { hour: 21, minute: 25, text: 'Twenty-five past nine. “Just one more minute.”' },
        { hour: 22, minute: 40, text: 'Twenty to eleven. Neither of them has noticed the time.' },
        { hour: 23, minute: 5, text: 'Five past eleven. Still going.' },
        { hour: 0, minute: 50, text: 'Ten to one in the morning. Somehow the conversation is only getting started.' },
        { hour: 1, minute: 15, text: 'Quarter past one. There is always one more thing to say.' },
        { hour: 2, minute: 35, text: 'Twenty-five to three. Nobody has mentioned sleep.' },
        { hour: 4, minute: 0, text: 'Four o\'clock. The sky is getting lighter, and nobody wants to be the first to stop.' },
      ],
    },
    stages: [
      { kind: 'text', id: 'activity', prompt: 'What did they do all night?', label: 'One word will do', placeholder: 'All night long, they were...' },
    ],
    hints: [
      'Take the Curator\'s note literally: ignore the short hand. At each stop, see which letter the long hand points at.',
      'At twenty-five past, the long hand points at the sixth letter round from the top, T. Collect one letter per stop, in order.',
      'The letters spell TALKING. You stayed up all night talking.',
    ],
    reveal: {
      title: 'Talking all night',
      body: [
        'All night, more nights than anyone sensible would admit to.',
        'As the hands settle, an engraving appears on the back of the clock: "Her story comes first." The Curator suggests you remember that. Tomorrow, it will matter.',
      ],
    },
    rewards: ['clock'],
    requiresEvidence: [],
  },
  {
    day: 6,
    id: 'the-first-lock',
    title: 'The First Lock',
    chapter: 1,
    intro: [
      'At the back of the Archive stands a desk with one locked drawer. The lock is small, brass, four wheels wide, and full of its own importance.',
      'It will open for anyone who reads the records properly. It is in no hurry to help anyone who does not.',
    ],
    objective: 'Find what the lock is asking for in the Archive, then set the combination.',
    scene: {
      kind: 'clues',
      clues: [
        { title: 'Engraved on the lock plate', text: 'Two strangers. Two figures each. Only the last two.', glyph: 'lock' },
        { title: 'Below it, smaller', text: 'The order is engraved on something that stopped.', glyph: 'lock' },
        { title: 'Along the bottom edge', text: 'Like every lock in this collection, my wheels check their own sum. They add up to the number of doors before the last one.', glyph: 'lock' },
      ],
    },
    stages: [
      { kind: 'code', id: 'combination', prompt: 'Set the four wheels.', label: 'Combination', digits: 4, wheels: true },
    ],
    hints: [
      'Two figures from each birth record. “Something that stopped” is the clock: turn it over in the Archive.',
      'Take the last two figures of each year. The clock says her story comes first. If you are right, the wheels add to 24, the doors before the last.',
      '91, then 86: 9186.',
    ],
    reveal: {
      title: 'The drawer opens',
      body: [
        'Click. The drawer slides open on a breath of cedar.',
        'Inside: a star seal, warm gold and heavier than it looks; a folded note in an unfamiliar hand; and a stiff card with small square windows cut into it, a tiny star printed in one corner.',
        'The note says only: “The Curator has not told you everything.” The Curator offers no explanation for the card. Keep it.',
      ],
    },
    rewards: ['star-seal', 'note-withheld', 'grille-card'],
    requiresEvidence: ['birth-record-chloe', 'birth-record-dan', 'clock'],
    narrativeRefs: ['university-record'],
  },
  {
    day: 7,
    id: 'the-wind',
    title: 'The Wind',
    chapter: 2,
    intro: [
      'Chapter two begins with a postcard that has blown in under the door, and it will not keep still. Wherever this was, the wind was in charge.',
      'It has torn the name of the place clean off the front, and taken a letter from every line on the back for good measure.',
    ],
    objective: 'Hold the postcard steady, put every letter back where it came from, and name the place.',
    scene: {
      kind: 'postcard',
      front: 'Greetings from ______',
      layers: [
        { id: 'l1', text: 'Dunes and tall pines on the Se_ton coast, north of Liverpool.' },
        { id: 'l2', text: 'A trail through the pinewoods towards the P_int.' },
        { id: 'l3', text: 'A painted sign by the path: “_ed squirrels. Please take care.”' },
        { id: 'l4', text: 'The wind did not stop for a single _oment.' },
        { id: 'l5', text: 'Some_ody was very nervous.' },
        { id: 'l6', text: 'Windiest da_ of the year.' },
      ],
    },
    stages: [
      {
        kind: 'tiles',
        id: 'place',
        prompt: 'Put the letters back in the order of the lines they fell from.',
        slots: 6,
        allowText: true,
        textLabel: 'Or type the place',
        tiles: [
          { id: 'w-k1', label: 'Y' },
          { id: 'w-p4', label: 'M' },
          { id: 'w-a8', label: 'F' },
          { id: 'w-z3', label: 'B' },
          { id: 'w-m6', label: 'O' },
          { id: 'w-e2', label: 'R' },
        ],
      },
    ],
    hints: [
      'Hold the card steady until all six lines are readable. Each line has lost exactly one letter.',
      'Put each scattered letter into the gap it fits: Se_ton needs an F, P_int needs an O. Then read the restored letters from the top line down.',
      'F, O, R, M, B, Y. It is Formby.',
    ],
    reveal: {
      title: 'Formby',
      body: [
        'The postcard finally settles. On the reverse, a small map unfolds: a coastline, a pinewood, and a tiny red squirrel inked into one corner like a signature.',
      ],
    },
    rewards: ['coastal-map'],
    requiresEvidence: [],
  },
  {
    day: 8,
    id: 'the-squirrels-secret',
    title: 'The Squirrel\'s Secret',
    chapter: 2,
    intro: [
      'Yesterday\'s map points into the pinewoods. The Curator went ahead at first light and has come back a little out of breath, with pine needles in his hair, to report that there are three squirrels up there.',
      'Unhelpfully, in an engraving, every squirrel looks grey.',
    ],
    objective: 'Start at the gate and thread a trail to the squirrel the map means.',
    scene: { kind: 'none' },
    stages: [
      {
        kind: 'grid',
        id: 'trail',
        prompt: 'Thread a trail from the gate to the right squirrel.',
        rows: 5,
        cols: 5,
        start: 'c53',
        cells: [
          { id: 'c11', terrain: 'pine', label: 'Pine, a squirrel with tufted ears, high up', image: '/assets/engravings/red-squirrel.webp' },
          { id: 'c12', terrain: 'sand', label: 'Open sand' },
          { id: 'c13', terrain: 'pine', label: 'Pine' },
          { id: 'c14', terrain: 'pine', label: 'Pine, an owl in a hollow', image: '/assets/engravings/owl.webp' },
          { id: 'c15', terrain: 'pine', label: 'Pine' },
          { id: 'c21', terrain: 'pine', label: 'Pine' },
          { id: 'c22', terrain: 'sand', label: 'Open sand, a hare', image: '/assets/engravings/hare.webp' },
          { id: 'c23', terrain: 'pine', label: 'Pine' },
          { id: 'c24', terrain: 'sand', label: 'Open sand' },
          { id: 'c25', terrain: 'sand', label: 'Open sand' },
          { id: 'c31', terrain: 'pine', label: 'Pine' },
          { id: 'c32', terrain: 'pine', label: 'Pine' },
          { id: 'c33', terrain: 'pine', label: 'Pine' },
          { id: 'c34', terrain: 'sand', label: 'Open sand' },
          { id: 'c35', terrain: 'pine', label: 'Pine, a squirrel with tufted ears, high up', image: '/assets/engravings/red-squirrel.webp' },
          { id: 'c41', terrain: 'sand', label: 'Open sand' },
          { id: 'c42', terrain: 'sand', label: 'Open sand, a fox', image: '/assets/engravings/fox.webp' },
          { id: 'c43', terrain: 'pine', label: 'Pine' },
          { id: 'c44', terrain: 'sand', label: 'Open sand' },
          { id: 'c45', terrain: 'sand', label: 'Open sand' },
          { id: 'c51', terrain: 'pine', label: 'Pine, a squirrel with tufted ears, high up', image: '/assets/engravings/red-squirrel.webp' },
          { id: 'c52', terrain: 'sand', label: 'Open sand' },
          { id: 'c53', terrain: 'gate', label: 'The gate' },
          { id: 'c54', terrain: 'pine', label: 'Pine, a robin', image: '/assets/engravings/robin.webp' },
          { id: 'c55', terrain: 'pine', label: 'Pine, a deer', image: '/assets/engravings/deer.webp' },
        ],
      },
    ],
    hints: [
      'Open the coastal map in the Archive. Something has been pencilled beside the squirrel symbol since yesterday.',
      'The trail may only pass through pine squares, never sand. Two of the squirrels are cut off by sand on every side.',
      'From the gate: up two, left two, then up two. The squirrel in the top-left corner is the red one.',
    ],
    reveal: {
      title: 'Found you',
      body: [
        'The squirrel was guarding a record, and a very small ring-shaped token.',
        'The record notes only three things. It was extremely windy. A question was asked. And the person asking it was very, very nervous.',
      ],
    },
    rewards: ['proposal-record', 'ring-token'],
    requiresEvidence: ['coastal-map'],
  },
  {
    day: 9,
    id: 'the-other-side',
    title: 'The Other Side',
    chapter: 2,
    intro: [
      'A parcel has arrived for the Archive: a small lamp, still warm, that shows what ordinary light cannot.',
      'The Curator suggests trying it on something with an unexplained marking on the back. He also asks whether you kept everything from the first drawer. He very much hopes you did.',
    ],
    objective: 'Light the back of the ticket, find a use for the windowed card, and set the hidden words in order.',
    scene: {
      kind: 'grille',
      startTurns: 2,
      base: {
        title: 'Back of the cinema ticket',
        lampRequired: true,
        mark: 'star',
        rows: [
          ['T', 'K', 'W', 'A', 'R', 'O'],
          ['S', 'P', 'N', 'E', 'O', 'L'],
          ['P', 'U', 'L', 'H', 'D', 'E'],
          ['G', 'O', 'N', 'V', 'E', 'T'],
          ['P', 'Y', 'A', 'R', 'F', 'O'],
          ['C', 'M', 'I', 'W', 'S', 'E'],
        ],
      },
      card: {
        title: 'The windowed card',
        mark: 'star',
        holes: [[1, 1], [1, 3], [1, 6], [2, 2], [2, 4], [2, 5], [3, 1], [3, 3], [3, 6], [4, 2], [4, 3], [4, 5], [5, 1], [5, 4], [5, 6], [6, 2], [6, 3], [6, 5], [6, 6]],
      },
    },
    stages: [
      {
        kind: 'tiles',
        id: 'phrase',
        prompt: 'Set the words in the order the windows showed them.',
        tiles: [
          { id: 't-one', label: 'ONE' },
          { id: 't-forever', label: 'FOREVER' },
          { id: 't-two', label: 'TWO' },
          { id: 't-three', label: 'THREE' },
          { id: 't-promise', label: 'PROMISE' },
          { id: 't-wishes', label: 'WISHES' },
          { id: 't-people', label: 'PEOPLE' },
          { id: 't-and', label: 'AND' },
        ],
        slots: 4,
      },
    ],
    hints: [
      'The windowed card from the first drawer is meant for this. Lay it over the back of the ticket while the lamp is on.',
      'Turn the card until its star sits over the star in the ticket\'s corner. Read the letters in the windows left to right, top to bottom, and split them into words.',
      'TWO PEOPLE ONE PROMISE.',
    ],
    reveal: {
      title: 'Two people, one promise',
      body: [
        'The marking on the ticket was never a mistake. It was waiting for the right light, and the right card.',
        'Behind the words, a sealed wedding invitation, addressed in gold.',
        'While the lamp is out, you might try it on the star seal. The Curator says nothing further on the subject.',
      ],
    },
    rewards: ['wedding-invitation'],
    grantsOnOpen: ['lamp'],
    requiresEvidence: ['cinema-ticket', 'grille-card'],
  },
  {
    day: 10,
    id: 'something-small',
    title: 'Something Small',
    chapter: 2,
    intro: [
      'On a shelf in the Archive sits a music box with a velvet lining. Wind it, and nothing plays.',
      'The song card inside has been taken out, creased three times and put back the wrong way. The Curator would dearly like to know what it used to play, and who used to sing it.',
    ],
    objective: 'Fold the song card the right way, rebuild the title, then name the artist.',
    scene: {
      kind: 'fold',
      title: 'The song card',
      creases: ['First crease', 'Second crease', 'Third crease'],
      lines: [
        ['LITTLE', ' BY LITTLE, THE ROOM', ' WENT QUIET. OF ALL THE', ' THINGS'],
        ['SUNG', ' AT WEDDINGS, ONE WAS', ' CHOSEN, AND IT WAS SUNG', ' BY'],
        ['THE', ' PERSON WHO HAD THE MOST TO LOSE:', ' NOT A BAND. THE', ' GROOM.'],
      ],
    },
    stages: [
      {
        kind: 'tiles',
        id: 'title',
        prompt: 'Rebuild the title.',
        tiles: [
          { id: 's-moments', label: 'Moments' },
          { id: 's-things', label: 'Things' },
          { id: 's-big', label: 'Big' },
          { id: 's-little', label: 'Little' },
          { id: 's-simple', label: 'Simple' },
          { id: 's-days', label: 'Days' },
        ],
        slots: 2,
      },
      {
        kind: 'choice',
        id: 'artist',
        prompt: 'Who recorded it?',
        layout: 'list',
        allowText: true,
        textLabel: 'Or type the artist',
        options: [
          { id: 'a-4n', label: 'Take That' },
          { id: 'a-7q', label: 'One Direction' },
          { id: 'a-2k', label: 'Westlife' },
          { id: 'a-9c', label: 'Ed Sheeran' },
          { id: 'a-5m', label: 'McFly' },
        ],
      },
    ],
    hints: [
      'The card has three creases. Bring two of them together so part of every line disappears.',
      'Fold the first crease onto the third. What is left of each line is a short message.',
      'Folded, it reads LITTLE THINGS, SUNG BY THE GROOM. It is Little Things, by One Direction.',
    ],
    reveal: {
      title: 'Little Things',
      body: [
        'The song card is whole again, and the music box gives a small, satisfied click.',
        'Under the velvet lining, a wedding record: performed by the groom, live, in front of everyone. Bravery: considerable.',
      ],
    },
    rewards: ['music-box', 'wedding-song-record'],
    requiresEvidence: [],
  },
  {
    day: 11,
    id: 'an-unusual-breakfast',
    title: 'An Unusual Breakfast',
    chapter: 2,
    intro: [
      'The kitchen\'s bill for the wedding breakfast has turned up in an old cookery book, used as a bookmark. Somebody has since spilled tea over every dish name.',
      'The Curator, who has strong opinions about weddings, insists the breakfast must have been cake. The Curator is often wrong.',
    ],
    objective: 'Work out what was really served.',
    scene: {
      kind: 'clues',
      clues: [
        { title: 'A sticky note from the Curator', text: 'It was cake. I am almost certain.', glyph: 'note' },
      ],
      record: {
        title: 'Kitchen Bill: Wedding Breakfast',
        caption: 'Tea-stained. Every dish name is unreadable.',
        fields: [
          { id: 'k1', label: 'Item 1', value: '£3' },
          { id: 'k2', label: 'Item 2', value: '£21' },
          { id: 'k3', label: 'Item 3', value: '£18' },
          { id: 'k4', label: 'Item 4', value: '£18' },
          { id: 'k5', label: 'Item 5', value: '£25' },
          { id: 'k6', label: 'Item 6', value: 'Cake (added by the Curator). £0. Struck out in a different pen.' },
          { id: 'k7', label: 'Footnote', value: 'This kitchen keeps its accounts in letters. A costs £1. You can work out the rest.' },
        ],
      },
    },
    stages: [
      { kind: 'text', id: 'dish', prompt: 'What was served?', label: 'The dish', placeholder: 'Not cake' },
    ],
    hints: [
      'The dish names are lost, but the prices are not. Read the footnote at the bottom of the bill.',
      'A costs £1, B costs £2, and so on up to Z at £26. Turn each price into a letter. (Cake, at £0, is not a letter at all.)',
      '3, 21, 18, 18, 25 spell CURRY.',
    ],
    reveal: {
      title: 'Curry, obviously',
      body: [
        'Cake was never in with a chance. On this bill it is worth precisely nothing.',
        'Tucked behind the bill is a page torn from a calendar. Most of its days have been crossed off in pencil, very neatly, one at a time.',
      ],
    },
    rewards: ['wedding-menu', 'calendar-fragment'],
    requiresEvidence: [],
  },
  {
    day: 12,
    id: 'one-promise',
    title: 'One Promise',
    chapter: 2,
    intro: [
      'The wedding invitation has been found at last, but it is fastened with a lock of its own. Four wheels again.',
      'The proposal, the promise, the song and the breakfast are all safe in the Archive. Only one thing is missing: the date.',
    ],
    objective: 'Find the day someone was counting down to, and set it on the lock.',
    scene: {
      kind: 'clues',
      clues: [
        { title: 'Printed on the lock', text: 'Day first, then month. Two wheels each.', glyph: 'lock' },
        { title: 'Along the bottom edge', text: 'My wheels add up to the number on the door behind which you found the squirrel.', glyph: 'lock' },
      ],
    },
    stages: [
      { kind: 'code', id: 'combination', prompt: 'Set the date.', label: 'Day and month', digits: 4, format: 'DD MM', wheels: true },
    ],
    hints: [
      'Look at the calendar fragment in the Archive. Someone was crossing off days, waiting for one in particular.',
      'The first day nobody crossed off is the day. Only one month ends in \u2026TOBER. Day first, then month. The four figures should add up to 8, because the squirrel was behind door 8.',
      '25 October: 2510.',
    ],
    reveal: {
      title: 'The invitation opens',
      body: [
        'Inside: a silver moon seal and the wedding record itself, pressed flat like a flower.',
        'And then something that should not be there at all. A note, in pencil, from two people who are definitely not the Curator:',
        '"We are the Junior Investigators. We are not supposed to be in here. Keep looking. There are more secret things."',
      ],
    },
    rewards: ['moon-seal', 'wedding-record', 'intercepted-message'],
    requiresEvidence: ['proposal-record', 'wedding-invitation', 'wedding-song-record', 'wedding-menu', 'calendar-fragment'],
  },
  {
    day: 13,
    id: 'two-tickets-to-paradise',
    title: 'Two Tickets to Paradise',
    chapter: 3,
    intro: [
      'Chapter three begins with a travel wallet, emptied out across the Curator\'s desk: two ticket stubs, a little sand, and a luggage tag.',
      'The stubs are written in what the Curator calls holiday code. A new tool has appeared in your Archive to help with it, and the tag tells you how to use it.',
    ],
    objective: 'Bring the stubs home, then fill in where you went and what you went to see.',
    scene: {
      kind: 'cipher',
      title: 'The travel wallet',
      lines: ['Stub one: HNQTKFC', 'Stub two: WPKXGTUCN UVWFKQU'],
      note: 'On holiday, every letter moved forward. To bring one home, move it back once for every seal you hold.',
    },
    stages: [
      {
        kind: 'fields',
        id: 'trip',
        prompt: 'Fill in the travel ticket.',
        fields: [
          { id: 'destination', label: 'Destination', type: 'text', placeholder: 'Stub one' },
          { id: 'attraction', label: 'Attraction', type: 'text', placeholder: 'Stub two' },
        ],
      },
    ],
    hints: [
      'Read the luggage tag, then count the seals in your Archive. Turn the wheel that many steps back and watch the stubs underneath it.',
      'You hold two seals, the star and the moon, so move every letter back two places: H becomes F, N becomes L. Turn the inner ring two steps back and the stubs read themselves.',
      'HNQTKFC is FLORIDA. WPKXGTUCN UVWFKQU is UNIVERSAL STUDIOS.',
    ],
    reveal: {
      title: 'Florida',
      body: [
        'Sunshine, rollercoasters, Universal Studios and absolutely nothing to worry about.',
        'The Curator has filed this one under \u201chappiest\u201d, and asks you to keep the cipher wheel close. He likes his holiday code more than is reasonable.',
      ],
    },
    rewards: ['honeymoon-postcard'],
    grantsOnOpen: ['cipher-wheel'],
    requiresEvidence: [],
  },
  {
    day: 14,
    id: 'the-house-we-built',
    title: 'The House We Built',
    chapter: 3,
    intro: [
      'A tiny model house has appeared on the Curator\'s desk, no taller than a teacup. He would like it to be clear that it is only a model, not a portrait of anywhere in particular.',
      'The street sign on its side has lost its words. The house, however, has kept a few things for you.',
    ],
    objective: 'Turn the house, put two of its objects together, and name the street.',
    scene: {
      kind: 'house',
      faces: [
        {
          id: 'front', label: 'Front', text: 'A front door with a brass knocker in the shape of a narrow-faced animal with a bushy tail. A small card on the step reads \u201cFirst home\u201d.',
          image: '/assets/objects/house/h-front.webp', imageAlt: 'A Victorian model house with a green roof and bay windows',
          detail: '/assets/objects/house/h-front-detail.webp', detailAlt: 'The brass door knocker, close up',
        },
        {
          id: 'side', label: 'Side', text: 'A small enamel street sign with no words on it at all, only a flower: tall, with bell-shaped blooms climbing the stem.',
          sign: '/assets/engravings/bloom-tall.webp', imageAlt: 'An enamel street sign showing only an engraved flower',
        },
        {
          id: 'back', label: 'Back', text: 'A garden gate. On the latch hangs a single woollen thing with five fingers, waiting for its owner. Chalked on the gate: \u201c________ WAY\u201d.',
          image: '/assets/objects/house/h-back.webp', imageAlt: 'A wooden garden gate in a hedge arch',
          detail: '/assets/objects/house/h-back-detail.webp', detailAlt: 'The woollen thing left on the latch, close up',
        },
        {
          id: 'roof', label: 'Roof', text: 'Tucked behind the chimney: \u201cWhat knocks at the front, and what was left at the back. The side will tell you if you are right.\u201d',
          image: '/assets/objects/house/h-roof.webp', imageAlt: 'Stone chimneys on a snowy roof',
        },
      ],
    },
    stages: [
      { kind: 'code', id: 'street', prompt: 'Set the street name on the wheels.', label: 'Street', digits: 8, wheels: true, alphabet: 'letters' },
    ],
    hints: [
      'Turn the house. Two faces each show you an object; the side shows you a flower.',
      'The knocker is a fox. What was left on the gate is a glove. Put them together, front first.',
      'FOX plus GLOVE: Foxglove Way.',
    ],
    reveal: {
      title: 'Foxglove Way',
      body: [
        'The front door of the little house swings open and a key drops out, along with a neat address label.',
        'First homes are like that: small, a bit chaotic, and full of things you will want to keep.',
      ],
    },
    rewards: ['house-key', 'address-label'],
    requiresEvidence: [],
  },
  {
    day: 15,
    id: 'the-curators-mistake',
    title: 'The Curator\'s Mistake',
    chapter: 3,
    intro: [
      'The Curator has been copying out the collection by candlelight, in a hurry, and has, apparently, made a small error.',
      'He would like it noted that most of the differences are just his shorthand. He would prefer you did not look too closely at the rest.',
    ],
    objective: 'Find the one line where a fact has changed, and restore it.',
    scene: { kind: 'none' },
    stages: [
      {
        kind: 'compare',
        id: 'correction',
        prompt: 'Three lines look different. Two are only shorthand. Select the line where a fact has changed, then enter what the original says.',
        left: originalRecord,
        right: alteredRecord,
        valueLabel: 'Original value',
      },
    ],
    hints: [
      'Open the dated university record in the Archive and compare it with the copy line by line.',
      '\u201cLancs.\u201d and \u201cC.\u201d are only shortenings. The third difference is written in Roman numerals, and it does not say what the original says.',
      'MMXII is 2012. The original says 2010. Select the year and enter 2010.',
    ],
    reveal: {
      title: 'Corrected',
      body: [
        'And then, in the margin, a correction to the correction, in pencil:',
        '"He didn\'t make a mistake. He wanted to see if you would notice. You always notice."',
        'The Curator, it seems, knows you personally. The Junior Investigators would like that noted.',
      ],
    },
    rewards: ['intercepted-correction'],
    requiresEvidence: ['dated-record'],
  },
  {
    day: 16,
    id: 'the-chloe-collection',
    title: 'The Chloe Collection',
    chapter: 3,
    intro: [
      'A box marked “C” has been delivered to the Archive. Inside are eight objects, which the Curator has catalogued with great care, without once writing down what any of them are.',
      'Some of them belong in a collection about you. Some of them very much do not.',
    ],
    objective: 'Work out what each object is, then sort all eight: things you love, and things you dislike.',
    scene: { kind: 'none' },
    stages: [
      {
        kind: 'sorting',
        id: 'sort',
        prompt: 'Place each object in a drawer.',
        items: [
          { id: 'o-7f', label: 'Three tiers and a great deal of icing. The Curator\'s favourite argument.' },
          { id: 'o-2k', label: 'Clear, botanical, and best with tonic.' },
          { id: 'o-9d', label: 'Six legs. Uninvited.' },
          { id: 'o-4r', label: 'A purple wrapper, and a glass and a half inside.' },
          { id: 'o-1m', label: 'The chewy bit that ties muscle to bone.' },
          { id: 'o-6c', label: 'Whatever was really served at the wedding breakfast.' },
          { id: 'o-3x', label: 'What a walk in the woods leaves on your hands.' },
          { id: 'o-8w', label: 'A colour named after the French word for chestnut.' },
        ],
        bins: [
          { id: 'bin-a', label: 'Things Chloe loves', short: 'Loves' },
          { id: 'bin-b', label: 'Things Chloe dislikes', short: 'Dislikes' },
        ],
      },
    ],
    hints: [
      'Each object is described rather than named. Work out what each one is first; then the sorting is easy.',
      'One is Day 11\'s answer. One is a colour whose name comes from the French for chestnut. Four are favourites and four are not.',
      'Loves: Cadbury chocolate (the purple wrapper), curry, gin and maroon. Dislikes: cake, tendons, bugs and dirt.',
    ],
    reveal: {
      title: 'Sorted',
      body: [
        'Cadbury, curry, gin and maroon in one drawer. Cake, tendons, bugs and dirt in the other.',
        'The Curator has filed \u201ccake\u201d under \u201cdislikes\u201d, with visible confusion.',
        'In the bottom of the box, wrapped in tissue, is a single maroon ornament.',
      ],
    },
    rewards: ['maroon-ornament'],
    requiresEvidence: [],
  },
  {
    day: 17,
    id: 'the-incident',
    title: 'The Incident',
    chapter: 3,
    intro: [
      'A confidential report has reached the Curator concerning an incident at your parents\' house. It is stamped, sealed and, in places, redacted.',
      'The subject\'s own statement is attached, and is not to be trusted. Folded inside it is a card with windows, like the one from the first drawer, but with a small door printed in the corner.',
    ],
    objective: 'Find the truth inside the statement, then restore the report\'s conclusion.',
    scene: {
      kind: 'grille',
      startTurns: 2,
      base: {
        title: 'Statement of the subject',
        mark: 'door',
        rows: [
          ['Statement', 'of', 'the', 'subject,', 'Dan.', 'Nothing'],
          ['crashed.', 'I', 'simply', 'walked', 'into', 'the'],
          ['evening', 'air.', 'The', 'light', 'by', 'the'],
          ['porch', 'was', 'dim.', 'Anyone', 'could', 'have'],
          ['misjudged', 'a', 'closed', 'door.', 'Case', 'closed.'],
        ],
      },
      card: {
        title: 'The reading template',
        mark: 'door',
        holes: [[1, 5], [2, 1], [2, 5], [3, 3], [4, 1], [5, 4]],
      },
    },
    stages: [
      {
        kind: 'fields',
        id: 'conclusion',
        prompt: 'Complete the conclusion.',
        sentence: true,
        textAlternative: { label: 'Or write the conclusion yourself' },
        fields: [
          {
            id: 'who', label: 'Who', type: 'choice',
            options: [
              { id: 'w-7p', label: 'The postman' },
              { id: 'w-3d', label: 'Dan' },
              { id: 'w-9r', label: 'A reindeer' },
            ],
          },
          {
            id: 'what', label: 'Did what', type: 'choice',
            options: [
              { id: 'v-2l', label: 'locked himself out of' },
              { id: 'v-6p', label: 'painted' },
              { id: 'v-4c', label: 'crashed into' },
            ],
          },
          {
            id: 'object', label: 'To what', type: 'choice',
            options: [
              { id: 'b-5s', label: 'the garden shed' },
              { id: 'b-1d', label: 'the porch door' },
              { id: 'b-8t', label: 'the Christmas tree' },
            ],
          },
        ],
      },
    ],
    hints: [
      'The statement is not to be trusted, but the template is. Lay it over the statement.',
      'Keep the little door at the top left, over the door printed on the statement. The windows show six words, one after another.',
      'Dan crashed into the porch door.',
    ],
    reveal: {
      title: 'Official Incident Report',
      body: [
        'Reference: PORCH/001. Classification: deeply embarrassing.',
        'Finding: the subject made contact with the porch door of the residence. The porch door did not move out of the way.',
        'Recommendation: this incident is never to be mentioned again, except at Christmas, on birthdays, and whenever it would be funny.',
      ],
    },
    rewards: ['incident-report'],
    requiresEvidence: [],
  },
  {
    day: 18,
    id: 'home',
    title: 'Home',
    chapter: 3,
    intro: [
      'Deep in the Archive is a third lock, and it is different. It has no wheels at all, only three empty slots.',
      'Their labels are written in holiday code, but the tag tied to this lock reads a little differently. The Curator says you will know what to do.',
    ],
    objective: 'Turn the wheel until the labels make sense, then fill each slot with the piece of evidence it asks for.',
    scene: {
      kind: 'cipher',
      title: 'The third lock',
      lines: ['First slot: RFC QRPCCR MD RFC DGPQR FMKC', 'Second slot: RFC AMJMSP RFYR GQ LCTCP AYIC', 'Third slot: RFC WCYP GR YJJ ZCEYL'],
      note: 'This lock was coded the other way. Move forward once for every seal you hold.',
    },
    stages: [
      {
        kind: 'evidence-slots',
        id: 'slots',
        prompt: 'Fill each slot from the Archive.',
        slots: [
          { id: 's-1', label: 'First slot', hint: 'RFC QRPCCR MD RFC DGPQR FMKC' },
          { id: 's-2', label: 'Second slot', hint: 'RFC AMJMSP RFYR GQ LCTCP AYIC' },
          { id: 's-3', label: 'Third slot', hint: 'RFC WCYP GR YJJ ZCEYL' },
        ],
      },
    ],
    hints: [
      'The labels are in holiday code, coded the other way this time. You hold two seals, so turn the ring two steps on, not back.',
      'They read THE STREET OF THE FIRST HOME, THE COLOUR THAT IS NEVER CAKE, and THE YEAR IT ALL BEGAN. That year is on a record from Day 2, with a little star drawn beside it.',
      'The address label (Foxglove Way), the maroon ornament (maroon), and the 2010 university record with the star (2010).',
    ],
    reveal: {
      title: 'Home',
      body: [
        'The slots glow, one after another, and the lock gives way.',
        'Behind it: a home seal, and a drawer the Curator swears was never there before.',
        'Inside are two family records, sealed with wax. Their labels say only "The first little mystery" and "The second little mystery".',
      ],
    },
    rewards: ['home-seal', 'family-record-1', 'family-record-2'],
    requiresEvidence: ['address-label', 'maroon-ornament', 'dated-record'],
    narrativeRefs: ['house-key', 'intercepted-correction'],
  },
  {
    day: 19,
    id: 'the-first-little-mystery',
    title: 'The First Little Mystery',
    chapter: 4,
    intro: [
      'Chapter four. The drawer that was never there before is still open, and the first of its two family records has broken its seal.',
      '“Analytical. Thoughtful. Inquisitive. Never far from a puzzle, a fidget or a Rubik\'s cube, and suspected of doing actual magic.”',
      'The record has a name: Oliver. The date of his arrival has been locked in exactly the kind of puzzle he would approve of.',
    ],
    objective: 'Slide the rows and columns until every row is a word. Then find Oliver\'s birthday.',
    scene: { kind: 'none' },
    stages: [
      {
        kind: 'twist',
        id: 'cube',
        prompt: 'Slide the rows and columns until every row reads as a word.',
        size: 3,
        tiles: [
          { id: 't-91', label: 'A' },
          { id: 't-34', label: 'C' },
          { id: 't-57', label: 'D' },
          { id: 't-12', label: 'E' },
          { id: 't-88', label: 'O' },
          { id: 't-40', label: 'Y' },
          { id: 't-26', label: 'D' },
          { id: 't-73', label: 'E' },
          { id: 't-65', label: 'N' },
        ],
      },
      { kind: 'date', id: 'birthday', prompt: 'When did Oliver arrive?', label: 'Oliver\'s birthday', year: 2016 },
    ],
    hints: [
      'Every row should be a three-letter word. One row already is, but it is not one of the three you need.',
      'The words are DAY, ONE and DEC. It takes only three slides.',
      'Slide the top row right once, the right-hand column up once, and the middle row left once: DAY ONE DEC. Oliver arrived on 1 December.',
    ],
    reveal: {
      title: '1 December',
      body: [
        'Day one of December. The first door of this calendar opened on Oliver\'s birthday. That was not an accident.',
        'His record now shows a day value, in gold: 01.',
      ],
    },
    rewards: [],
    revealsLayers: ['family-record-1:day-value'],
    requiresEvidence: ['family-record-1'],
  },
  {
    day: 20,
    id: 'the-junior-investigators',
    title: 'The Junior Investigators',
    chapter: 4,
    intro: [
      'The Junior Investigators have been leaving pencilled notes in the collection all month. Today they have left their case files, and the contents of their desks.',
      'The case files are anonymous. The family records in your Archive are not.',
    ],
    objective: 'Return each object to the right desk, then match each investigator to a name.',
    scene: {
      kind: 'media',
      slot: 'investigators',
      transcriptTitle: 'Case files',
      transcript: [
        'Investigator One. Arrived first. Thinks carefully before answering. Asks \u201cwhy?\u201d more than anyone in the building.',
        'Investigator Two. Arrived second. Laughs the loudest. Has an imagination roughly the size of a planet.',
      ],
      isRecording: false,
    },
    stages: [
      {
        kind: 'sorting',
        id: 'desks',
        prompt: 'Put each object back on the right desk.',
        look: 'desks',
        items: [
          { id: 'd-q3', label: 'A cube with nine little squares on every face. One face is still muddled.' },
          { id: 'd-c6', label: 'A cape, for emergencies.' },
          { id: 'd-h8', label: 'A pack of cards that always seems to know which card you picked.' },
          { id: 'd-w2', label: 'A very small car with flames down the side.' },
          { id: 'd-z1', label: 'Something small to fiddle with while thinking hard.' },
          { id: 'd-t9', label: 'A loop of bright orange track with a jump at the end.' },
        ],
        bins: [
          { id: 'bin-1', label: 'Investigator One\'s desk', short: 'Desk one' },
          { id: 'bin-2', label: 'Investigator Two\'s desk', short: 'Desk two' },
        ],
      },
      {
        kind: 'placement',
        id: 'match',
        prompt: 'Place each investigator\'s case file with the right name.',
        pieces: [
          { id: 'inv-b', label: 'Investigator Two' },
          { id: 'inv-a', label: 'Investigator One' },
        ],
        slots: [
          { id: 'slot-o', label: 'Oliver' },
          { id: 'slot-g', label: 'George' },
        ],
      },
    ],
    hints: [
      'The case files describe personalities. Oliver\'s record, and what shows through the wax on the second record, list interests. Put the two together.',
      'Oliver is thoughtful and inquisitive and loves magic, cubes, fidgets and puzzles; he is also the elder. The second record mentions superheroes and very small, very fast cars.',
      'Desk One: the cube, the cards and the fidget. Desk Two: the cape, the car and the orange track. Investigator One is Oliver; Investigator Two is George.',
    ],
    reveal: {
      title: 'Case closed',
      body: [
        'The Junior Investigators are Oliver and George, and they have been working for the Curator all along.',
        'Which raises a rather obvious question about who the Curator might be.',
      ],
    },
    rewards: ['investigator-dossier'],
    requiresEvidence: ['family-record-1', 'family-record-2'],
  },
  {
    day: 21,
    id: 'the-second-little-mystery',
    title: 'The Second Little Mystery',
    chapter: 4,
    intro: [
      'The second family record breaks its seal, rather loudly.',
      '“Energetic. Funny. Imaginative. Superheroes and Hot Wheels, often at the same time.”',
      'The name on it: George. Where his date of arrival should be, someone has pinned up the results of a race instead.',
    ],
    objective: 'Work out the finishing order, then read George\'s birthday from the cars.',
    scene: {
      kind: 'clues',
      clues: [
        { title: 'The cars', text: 'Red, number 3. Blue, number 0. Silver, number 0. Green, number 9.', glyph: 'note' },
        { title: 'Steward\'s note 1', text: 'The green car did not win, and it did not beat anyone.', glyph: 'note' },
        { title: 'Steward\'s note 2', text: 'The silver car crossed the line directly behind the blue car.', glyph: 'note' },
        { title: 'Steward\'s note 3', text: 'The red car finished ahead of the blue car.', glyph: 'note' },
        { title: 'Pinned underneath', text: 'Read the door numbers in finishing order, in two pairs: day, then month.', glyph: 'note' },
      ],
    },
    stages: [
      {
        kind: 'placement',
        id: 'race',
        prompt: 'Put the cars in finishing order.',
        pieces: [
          { id: 'hw-5k', label: 'Red car', badge: '3', glyph: 'car', swatch: '#b0262e', description: 'Number 3' },
          { id: 'hw-2p', label: 'Blue car', badge: '0', glyph: 'car', swatch: '#2b5597', description: 'Number 0' },
          { id: 'hw-8d', label: 'Silver car', badge: '0', glyph: 'car', swatch: '#7b848d', description: 'Number 0' },
          { id: 'hw-1t', label: 'Green car', badge: '9', glyph: 'car', swatch: '#2f6b3d', description: 'Number 9' },
        ],
        slots: [
          { id: 'place-1', label: 'First' },
          { id: 'place-2', label: 'Second' },
          { id: 'place-3', label: 'Third' },
          { id: 'place-4', label: 'Fourth' },
        ],
      },
      { kind: 'date', id: 'birthday', prompt: 'When did George arrive?', label: 'George\'s birthday', year: 2019 },
    ],
    hints: [
      'Start with the green car: it did not beat anyone. Then use the other two notes to place red, blue and silver.',
      'Blue and silver finish together, blue first, and red is ahead of blue. Read the door numbers in that order and split them into two pairs.',
      'Red, blue, silver, green: 3, 0, 0, 9. 30 09: George arrived on 30 September.',
    ],
    reveal: {
      title: '30 September',
      body: [
        'The last day of September, and the beginning of a great deal of noise.',
        'His record now shows a day value, in gold: 30.',
      ],
    },
    rewards: [],
    revealsLayers: ['family-record-2:day-value'],
    requiresEvidence: ['family-record-2'],
  },
  {
    day: 22,
    id: 'our-language',
    title: 'Our Language',
    chapter: 4,
    intro: [
      'Every family has words that mean more than they say. This one has a few.',
      'The Curator has left a small card in a heart-shaped box, in holiday code. He notes, for the record, that you hold one more seal than last time.',
    ],
    objective: 'Bring the card home, do exactly what it says, and put the two words together.',
    scene: {
      kind: 'cipher',
      title: 'The heart-shaped box',
      lines: ['PRXWK WKUHH OLWWOH ZRUGV LQ D PLUURU, ZLWKRXW D VRXQG.', 'ZKDW HOVH FRXOG WKHB EH?'],
      note: 'Move back once for every seal you hold.',
    },
    stages: [
      {
        kind: 'tiles',
        id: 'phrase',
        prompt: 'Choose the two words, in order.',
        allowText: true,
        textLabel: 'Or type the phrase',
        tiles: [
          { id: 'p-trunk', label: 'Trunk' },
          { id: 'p-juice', label: 'Juice' },
          { id: 'p-olive', label: 'Olive' },
          { id: 'p-elephant', label: 'Elephant' },
          { id: 'p-orange', label: 'Orange' },
          { id: 'p-peanut', label: 'Peanut' },
        ],
        slots: 2,
      },
    ],
    hints: [
      'The card is in holiday code. You hold three seals now: star, moon and home.',
      'Move each letter back three places. It asks you to mouth three little words in a mirror, silently.',
      'Mouthed without a sound, those three words look exactly like Elephant Juice.',
    ],
    reveal: {
      title: 'Elephant Juice',
      body: [
        'A heart seal, an engraving of an elephant drawn with great seriousness, and a letter.',
        'Some words mean much more to two people than they do to everyone else. To anyone else, this is nonsense. To us, it never has been.',
      ],
    },
    rewards: ['heart-seal', 'personal-letter'],
    requiresEvidence: [],
  },
  {
    day: 23,
    id: 'who-is-the-curator',
    title: 'Who Is the Curator?',
    chapter: 4,
    intro: [
      'Two days to go, and it is time to look at the evidence properly.',
      'The Curator has pinned sixteen cards to a board, which is either very brave or very careless. Two new notes went up overnight. Every card carries a small stamped letter in its corner, from the Archive\'s filing system.',
    ],
    objective: 'Tie a thread through every card that describes one man, and nobody else. Then name him.',
    scene: { kind: 'none' },
    stages: [
      {
        kind: 'grid',
        id: 'thread',
        prompt: 'The thread is tied to the top-left card. Run it only through cards about the same man. Leave out anything about you, and anything about you both.',
        rows: 4,
        cols: 4,
        start: 'b11',
        cells: [
          { id: 'b11', terrain: 'card', stamp: 'H', title: 'Morning, Bub', detail: 'Pinned overnight. Unsigned. Written to you.', label: 'Note: “Morning, Bub.”. Pinned overnight. Unsigned. Written to you. Stamped H.' },
          { id: 'b12', terrain: 'card', stamp: 'U', title: 'Record B', detail: 'Born 1986. Caught glimpses of her at university.', label: 'Record B. Born 1986. Caught glimpses of her at university. Stamped U.' },
          { id: 'b13', terrain: 'card', stamp: 'E', title: 'Record A', detail: 'Born 1991. Loves maroon. Distrusts cake.', label: 'Record A. Born 1991. Loves maroon. Distrusts cake. Stamped E.' },
          { id: 'b14', terrain: 'card', stamp: 'R', title: 'The maroon ornament', detail: 'Your colour.', label: 'The maroon ornament. Your colour. Stamped R.' },
          { id: 'b21', terrain: 'card', stamp: 'O', title: 'Things you dislike', detail: 'Cake, tendons, bugs, dirt.', label: 'Things you dislike. Cake, tendons, bugs, dirt. Stamped O.' },
          { id: 'b22', terrain: 'card', stamp: 'S', title: 'Proposal record', detail: 'Formby. Extremely windy. The person asking: very, very nervous.', label: 'Proposal record. Formby. Extremely windy. The person asking: very, very nervous. Stamped S.' },
          { id: 'b23', terrain: 'card', stamp: 'B', title: 'Wedding song record', detail: 'Little Things, sung live by the groom.', label: 'Wedding song record. Little Things, sung live by the groom. Stamped B.' },
          { id: 'b24', terrain: 'card', stamp: 'Y', title: 'Box marked “C”', detail: 'Eight objects, sorted.', label: 'Box marked “C”. Eight objects, sorted. Stamped Y.' },
          { id: 'b31', terrain: 'card', stamp: 'L', title: 'Cinema ticket', detail: 'Admit two.', label: 'Cinema ticket. Admit two. Stamped L.' },
          { id: 'b32', terrain: 'card', stamp: 'T', title: 'Honeymoon postcard', detail: 'Florida. No cares at all.', label: 'Honeymoon postcard. Florida. No cares at all. Stamped T.' },
          { id: 'b33', terrain: 'card', stamp: 'A', title: 'Incident report PORCH/001', detail: 'Subject crashed into the porch door.', label: 'Incident report PORCH/001. Subject crashed into the porch door. Stamped A.' },
          { id: 'b34', terrain: 'card', stamp: 'M', title: 'Calendar fragment', detail: 'October 2014, counted down.', label: 'Calendar fragment. October 2014, counted down. Stamped M.' },
          { id: 'b41', terrain: 'card', stamp: 'K', title: 'House key', detail: 'A first front door of your own.', label: 'House key. A first front door of your own. Stamped K.' },
          { id: 'b42', terrain: 'card', stamp: 'C', title: 'Wedding record', detail: '25 October 2014.', label: 'Wedding record. 25 October 2014. Stamped C.' },
          { id: 'b43', terrain: 'card', stamp: 'N', title: 'Night night, Chunky and Grey', detail: 'Pinned overnight.', label: 'Note, addressed to the Curator: “Night night, Chunky and Grey.”. Pinned overnight. Stamped N.' },
          { id: 'b44', terrain: 'card', stamp: 'D', title: 'Kitchen bill, item 6', detail: 'Cake. Added by the Curator. Struck out in a different pen.', label: 'Kitchen bill, item 6. Cake. Added by the Curator. Struck out in a different pen. Stamped D.' },
        ],
      },
      { kind: 'code', id: 'name', prompt: 'Who is the Curator?', label: 'The Curator', digits: 3, wheels: true, alphabet: 'letters' },
    ],
    hints: [
      'Thread only the cards about one man: who writes \u201cMorning, Bub\u201d, who is called Chunky and Grey, who sang, who crashed, who asked, who was born in 1986, and who keeps suggesting cake. Leave out you, and leave out the two of you together.',
      'The thread never jumps or goes diagonally. Read the stamped letters along it as you go.',
      'Bub, Record B, the proposal, the song, the porch, Chunky and Grey, the cake: H U S B A N D. The Curator is Dan.',
    ],
    reveal: {
      title: 'Hello, Bub',
      body: [
        'Yes. It was me, all along.',
        'The man who glimpsed you at Edge Hill, sang Little Things in front of everyone and crashed into your parents\' porch door. I am the Curator.',
        'My two Junior Investigators are Oliver and George, who have been helping me hide all of this from you.',
        'There is one more thing to find. I have left you instructions, in holiday code, of course.',
      ],
    },
    rewards: ['final-instruction', 'curator-identity'],
    requiresEvidence: ['wedding-song-record', 'incident-report', 'proposal-record', 'birth-record-dan', 'wedding-menu', 'investigator-dossier'],
  },
  {
    day: 24,
    id: 'the-christmas-key',
    title: 'The Christmas Key',
    chapter: 4,
    intro: [
      'Christmas Eve. The village is lit from end to end, and everything in the collection has led here.',
      'One last lock waits in the Vault, with four sockets around it. Whatever outlines they once had have been worn perfectly smooth.',
    ],
    objective: 'Bring the Final Instruction home and set the last combination. Then return the four seals so that they agree with it.',
    scene: {
      kind: 'clues',
      clues: [
        { title: 'On the lock', text: 'Four digits for everything that matters. My wheels add up to the number of seals you hold.', glyph: 'lock' },
        { title: 'Around the sockets', text: 'Begin at the top with the beginning. Read the seals clockwise, in lamplight. They must agree with the lock.', glyph: 'lamp' },
      ],
    },
    stages: [
      { kind: 'code', id: 'combination', prompt: 'Set the final combination.', label: 'Final combination', digits: 4, wheels: true },
      {
        kind: 'placement',
        id: 'seals',
        prompt: 'Return each seal to a socket.',
        source: 'evidence',
        pieces: [],
        slots: [
          { id: 'pos-n', label: 'Top socket', glyph: 'socket' },
          { id: 'pos-e', label: 'Right socket', glyph: 'socket' },
          { id: 'pos-s', label: 'Bottom socket', glyph: 'socket' },
          { id: 'pos-w', label: 'Left socket', glyph: 'socket' },
        ],
      },
    ],
    hints: [
      'The Final Instruction in your Archive is in holiday code. You now hold four seals.',
      'Shifted back four, it says to begin with the eldest and take the day each of them arrived, two figures each. Oliver\'s record shows 01 and George\'s shows 30. The wheels should add up to 4.',
      'Set 0130. Then put the Star at the top and the Moon, Home and Heart clockwise after it: in lamplight their backs read 0, 1, 3, 0.',
    ],
    reveal: {
      title: 'The Christmas Key',
      body: [
        'All those little moments. All those ridiculous memories. Everything that brought us here.',
        'The seals you have been carrying since the first drawer were never just seals. Oliver\'s day and George\'s day were inside them all along.',
        'Two people. One promise. Two incredible boys.',
        'Keep this key safe until Christmas morning.',
      ],
    },
    rewards: ['christmas-key'],
    entitlements: ['christmas-key'],
    requiresEvidence: ['family-record-1', 'family-record-2', 'final-instruction', 'star-seal', 'moon-seal', 'home-seal', 'heart-seal'],
  },
  {
    day: 25,
    id: 'christmas-morning',
    title: 'Christmas Morning',
    chapter: 5,
    intro: [
      'Merry Christmas.',
      'The snow has stopped, the village is awake, and the Vault is waiting. You are holding the key.',
    ],
    objective: 'Take the Christmas Key from the Archive and open the vault.',
    scene: { kind: 'vault' },
    stages: [
      { kind: 'key', id: 'unlock', prompt: 'Insert the key and turn it.' },
    ],
    hints: [
      'The Christmas Key is in your Archive. Bring it to the vault.',
      'Drag the key into the lock, or use the "Insert the key" button.',
      'Insert the key, then turn it. That is all. Merry Christmas.',
    ],
    reveal: {
      title: 'Merry Christmas, Bub',
      body: [],
    },
    rewards: [],
    requiresEvidence: ['christmas-key'],
  },
];

export function getDay(day: number): DayContent | undefined {
  return DAYS.find((entry) => entry.day === day);
}
