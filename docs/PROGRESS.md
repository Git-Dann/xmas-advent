# Progress

Last updated: 1 December 2026. Live at https://the-25th-key.pages.dev since 1 December 2026 (auto-deploys from the branch).

## Status

| Area | State |
|---|---|
| Server engine: auth, gating, validation, rewards, hints, archive, finale | Done, 80 unit tests passing |
| All 25 puzzles | Redesigned harder ("5 to 10", see `PUZZLE-REDESIGN.md`) and implemented for every day; final answers unchanged |
| New interactions | Thread grid (Days 8, 23), windowed card (Days 9, 17), fold-in card (Day 10), cipher wheel and holiday code (Days 13, 18, 22, 24), letter cryptex (Days 14, 23), cube face (Day 19), starred frost panes, lettered clock, torn ticket edges, lock sum counter |
| Aged look | Real wax seal photos, paper stocks and stains per sheet, stamps and postmark, OS map, gilt key, page peel, real object photographs for the evidence (ring, clock, music box, key, ornament, postcard, invitation, letters) and Day 14's photo plates (see `ASSET-REGISTER.md`). Day 14 files use opaque names; the privacy check blocks answer words in file names |
| Admin | Done, including tester codes for the preview player |
| Sound | Mixkit, soundkit and !Boring sounds mapped to all 32 events |
| Browser tests (Playwright plus axe) | 22 passing on Chromium; WebKit is not installed in the container |
| Cloudflare deployment | Live (Pages, Functions, D1). R2 not enabled, so media uploads are off |
| Real iPhone verification | Dan to do (checklist in `TESTING.md`) |

## Seals and lamp digits (Day 24 depends on these)

Under the lamp, each chapter seal's back shows one gold figure: Star 0, Moon 1, Home 3, Heart 0. Clockwise from the top they read 0130, which must agree with the final lock. Holiday code shifts back by the number of seals held: 2 on Days 13 and 18, 3 on Day 22, 4 for the Final Instruction.

## Deployment gotcha

Keep commit messages short. A long commit message made Cloudflare fail to publish the Function (see `DEPLOYMENT.md`).

## Decisions worth knowing

- Puzzle content lives in server code with D1 overrides, not in D1 tables. See `ARCHITECTURE.md`.
- No Rive runtime (about 1 MB WASM) and no React Three Fiber; CSS motion and plain Three.js instead.
- The !Boring Sound Kit (CC BY-NC-SA 4.0) is used because this is a personal, non-commercial gift (Dan confirmed). Attribution is in `public/assets/NOTICES.txt`.
- Kenney Holiday Kit (CC0) models build the village (Dan supplied the pack).
- The village is a procedural miniature diorama (programmatic geometry, no AI imagery). It reads as a lit model on a wooden plinth and gets brighter as days are completed; the tree's star appears with the Christmas Key.
- Design rules from Dan's review: no tapering one-sided strokes on rounded elements, no gaps in grids. Recorded in `CLAUDE.md` and `DESIGN-SYSTEM.md`.

## Before launch (Dan)

1. Create Cloudflare resources and deploy (`DEPLOYMENT.md`).
2. Sign in to `/admin`, create Chloe's invitation code.
3. Review and edit the fictional framing lines listed in `STORY.md`, the Junior Investigators' notes and the final letter.
4. Upload Christmas Room photos (`final-photo`), and optionally a recording from you and the boys (`investigators` for Day 20, `final-recording` for Christmas morning) and a honeymoon photo.
5. Play days 1 to 25 as the preview player on your iPhone with a simulated date.
6. Work through the real-iPhone checklist in `TESTING.md`.
7. Run `npx playwright install webkit` and `npm run test:e2e` locally.

## Known gaps and ideas

- WebKit browser tests have not been run in the container.
- Performance has been measured only as bundle sizes; frame rate and Core Web Vitals need a real iPhone.
