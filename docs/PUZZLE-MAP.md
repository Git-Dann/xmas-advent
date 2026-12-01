# Puzzle map

Generated from `server/content` by `npm run docs:generate`. Do not edit by hand.

Graph validation: **valid** (no missing references, no cycles, no impossible states).

## Dependency diagram

Thick arrows are mandatory mechanical dependencies (the server refuses attempts without that evidence). Dotted arrows are narrative references or layers revealed later. Every day also requires the previous day (strict sequence), which is not drawn.

```mermaid
flowchart TD
  D1["Day 1: The Invitation"]
  D2["Day 2: A Glimpse of You"]
  D3["Day 3: Admit Two"]
  D4["Day 4: The Two Strangers"]
  D5["Day 5: After Midnight"]
  D6["Day 6: The First Lock"]
  D7["Day 7: The Wind"]
  D8["Day 8: The Squirrel's Secret"]
  D9["Day 9: The Other Side"]
  D10["Day 10: Something Small"]
  D11["Day 11: An Unusual Breakfast"]
  D12["Day 12: One Promise"]
  D13["Day 13: Two Tickets to Paradise"]
  D14["Day 14: The House We Built"]
  D15["Day 15: The Curator's Mistake"]
  D16["Day 16: The Chloe Collection"]
  D17["Day 17: The Incident"]
  D18["Day 18: Home"]
  D19["Day 19: The First Little Mystery"]
  D20["Day 20: The Junior Investigators"]
  D21["Day 21: The Second Little Mystery"]
  D22["Day 22: Our Language"]
  D23["Day 23: Who Is the Curator?"]
  D24["Day 24: The Christmas Key"]
  D25["Day 25: Christmas Morning"]
  D1 ==>|university-record| D2
  D4 ==>|birth-record-chloe| D6
  D4 ==>|birth-record-dan| D6
  D5 ==>|clock| D6
  D1 -.->|university-record| D6
  D7 ==>|coastal-map| D8
  D3 ==>|cinema-ticket| D9
  D6 ==>|grille-card| D9
  D8 ==>|proposal-record| D12
  D9 ==>|wedding-invitation| D12
  D10 ==>|wedding-song-record| D12
  D11 ==>|wedding-menu| D12
  D11 ==>|calendar-fragment| D12
  D2 ==>|dated-record| D15
  D14 ==>|address-label| D18
  D16 ==>|maroon-ornament| D18
  D2 ==>|dated-record| D18
  D14 -.->|house-key| D18
  D15 -.->|intercepted-correction| D18
  D18 ==>|family-record-1| D19
  D18 ==>|family-record-1| D20
  D18 ==>|family-record-2| D20
  D18 ==>|family-record-2| D21
  D10 ==>|wedding-song-record| D23
  D17 ==>|incident-report| D23
  D8 ==>|proposal-record| D23
  D4 ==>|birth-record-dan| D23
  D11 ==>|wedding-menu| D23
  D20 ==>|investigator-dossier| D23
  D18 ==>|family-record-1| D24
  D18 ==>|family-record-2| D24
  D23 ==>|final-instruction| D24
  D6 ==>|star-seal| D24
  D12 ==>|moon-seal| D24
  D18 ==>|home-seal| D24
  D22 ==>|heart-seal| D24
  D24 ==>|christmas-key| D25
  D7 -.->|coastal-map:pencil-rule| D8
  D18 -.->|family-record-1:opened| D19
  D18 -.->|family-record-1:day-value| D19
  D18 -.->|family-record-2:hint| D20
  D18 -.->|family-record-2:opened| D21
  D18 -.->|family-record-2:day-value| D21
```

## Chapters

| Chapter | Title | Days | Seal |
|---|---|---|---|
| 1 | Where It Began | 1–6 | star |
| 2 | One Promise | 7–12 | moon |
| 3 | Home | 13–18 | home |
| 4 | The Little Mysteries | 19–24 | heart |
| 5 | Christmas Morning | 25–25 | Christmas Key |

## Days

| Day | Title | Interaction | Stages | Requires (mandatory) | Rewards |
|---|---|---|---|---|---|
| 1 | The Invitation | envelope | place (text) | - | Register of Arrivals, entitlement: archive |
| 2 | A Glimpse of You | frost | year (code) | Register of Arrivals | University Record, 2010 |
| 3 | Admit Two | - | pieces (placement), film (text) | - | Cinema Ticket |
| 4 | The Two Strangers | clues | years (dials) | - | Record A, Record B |
| 5 | After Midnight | clock | activity (text) | - | The Night Clock |
| 6 | The First Lock | clues | combination (code) | Record A, Record B, The Night Clock | Star Seal, Folded Note, The Windowed Card |
| 7 | The Wind | postcard | place (tiles) | - | Coastal Map |
| 8 | The Squirrel's Secret | - | trail (grid) | Coastal Map | Proposal Record, Ring Token |
| 9 | The Other Side | grille | phrase (tiles) | Cinema Ticket, The Windowed Card | Wedding Invitation, on open: lamp |
| 10 | Something Small | fold | title (tiles), artist (choice) | - | Music Box, Wedding Song Record |
| 11 | An Unusual Breakfast | clues | dish (text) | - | Kitchen Bill, Calendar Fragment |
| 12 | One Promise | clues | combination (code) | Proposal Record, Wedding Invitation, Wedding Song Record, Kitchen Bill, Calendar Fragment | Moon Seal, Wedding Record, Intercepted Message |
| 13 | Two Tickets to Paradise | cipher | trip (fields) | - | Honeymoon Postcard, on open: cipher-wheel |
| 14 | The House We Built | house | street (code) | - | House Key, Address Label |
| 15 | The Curator's Mistake | - | correction (compare) | University Record, 2010 | Intercepted Correction |
| 16 | The Chloe Collection | - | sort (sorting) | - | Maroon Ornament |
| 17 | The Incident | grille | conclusion (fields) | - | Incident Report PORCH/001 |
| 18 | Home | cipher | slots (evidence-slots) | Address Label, Maroon Ornament, University Record, 2010 | Home Seal, The First Little Mystery, The Second Little Mystery |
| 19 | The First Little Mystery | - | cube (twist), birthday (date) | The First Little Mystery | reveals family-record-1:day-value |
| 20 | The Junior Investigators | media | desks (sorting), match (placement) | The First Little Mystery, The Second Little Mystery | Investigators' Dossier |
| 21 | The Second Little Mystery | clues | race (placement), birthday (date) | The Second Little Mystery | reveals family-record-2:day-value |
| 22 | Our Language | cipher | phrase (tiles) | - | Heart Seal, A Letter |
| 23 | Who Is the Curator? | - | thread (grid), name (code) | Wedding Song Record, Incident Report PORCH/001, Proposal Record, Record B, Kitchen Bill, Investigators' Dossier | Final Instruction, The Curator |
| 24 | The Christmas Key | clues | combination (code), seals (placement) | The First Little Mystery, The Second Little Mystery, Final Instruction, Star Seal, Moon Seal, Home Seal, Heart Seal | The Christmas Key, entitlement: christmas-key |
| 25 | Christmas Morning | vault | unlock (key) | The Christmas Key | - |

## All edges

| From | To | Via | Kind |
|---|---|---|---|
| 1 | 2 | university-record | mandatory |
| 4 | 6 | birth-record-chloe | mandatory |
| 4 | 6 | birth-record-dan | mandatory |
| 5 | 6 | clock | mandatory |
| 1 | 6 | university-record | narrative |
| 7 | 8 | coastal-map | mandatory |
| 3 | 9 | cinema-ticket | mandatory |
| 6 | 9 | grille-card | mandatory |
| 8 | 12 | proposal-record | mandatory |
| 9 | 12 | wedding-invitation | mandatory |
| 10 | 12 | wedding-song-record | mandatory |
| 11 | 12 | wedding-menu | mandatory |
| 11 | 12 | calendar-fragment | mandatory |
| 2 | 15 | dated-record | mandatory |
| 14 | 18 | address-label | mandatory |
| 16 | 18 | maroon-ornament | mandatory |
| 2 | 18 | dated-record | mandatory |
| 14 | 18 | house-key | narrative |
| 15 | 18 | intercepted-correction | narrative |
| 18 | 19 | family-record-1 | mandatory |
| 18 | 20 | family-record-1 | mandatory |
| 18 | 20 | family-record-2 | mandatory |
| 18 | 21 | family-record-2 | mandatory |
| 10 | 23 | wedding-song-record | mandatory |
| 17 | 23 | incident-report | mandatory |
| 8 | 23 | proposal-record | mandatory |
| 4 | 23 | birth-record-dan | mandatory |
| 11 | 23 | wedding-menu | mandatory |
| 20 | 23 | investigator-dossier | mandatory |
| 18 | 24 | family-record-1 | mandatory |
| 18 | 24 | family-record-2 | mandatory |
| 23 | 24 | final-instruction | mandatory |
| 6 | 24 | star-seal | mandatory |
| 12 | 24 | moon-seal | mandatory |
| 18 | 24 | home-seal | mandatory |
| 22 | 24 | heart-seal | mandatory |
| 24 | 25 | christmas-key | mandatory |
| 7 | 8 | coastal-map:pencil-rule | layer |
| 18 | 19 | family-record-1:opened | layer |
| 18 | 19 | family-record-1:day-value | layer |
| 18 | 20 | family-record-2:hint | layer |
| 18 | 21 | family-record-2:opened | layer |
| 18 | 21 | family-record-2:day-value | layer |
