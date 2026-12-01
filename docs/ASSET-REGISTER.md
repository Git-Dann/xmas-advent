# Asset register

Every third-party asset shipped in the public build. Generated from `docs/asset-register.json` (edit that file, then regenerate). Required notices are in `public/assets/NOTICES.txt`.

No asset is AI-generated. Interface icons, seals, the frost mask, snow particles and the procedural village fallback are programmatic interface graphics drawn in code.

## soundkit UI and cue sounds (THISUX)

- Creator: THISUX Private Limited
- Source: https://github.com/thisuxhq/soundkit
- Licence: MIT (https://github.com/thisuxhq/soundkit/blob/main/LICENSE)
- Downloaded: 2026-11-26
- Attribution: soundkit, Copyright (c) 2026 THISUX Private Limited, MIT License (full licence text in public/assets/NOTICES.txt)
- Permitted usage: MIT: use, copy, modify, merge, publish, distribute, sublicense and sell, provided the copyright notice and permission notice are included.
- Size: 199059 bytes original, 84238 bytes optimised
- Modifications: DSP-generated sounds (not recordings) from the soundkit repository; selected files renamed, mono, trimmed, loudness-normalised and re-encoded AAC .m4a, metadata stripped (previous sourcing run). originalFileSize is the whole downloaded soundkit "full" folder.
- Files: `/assets/audio/ui/back-1.m4a`, `/assets/audio/ui/back-2.m4a`, `/assets/audio/ui/close-1.m4a`, `/assets/audio/ui/error-soft-1.m4a`, `/assets/audio/ui/error-soft-2.m4a`, `/assets/audio/ui/inspect-1.m4a`, `/assets/audio/ui/open-1.m4a`, `/assets/audio/ui/press-1.m4a`, `/assets/audio/ui/press-2.m4a`, `/assets/audio/ui/release-1.m4a`, `/assets/audio/ui/release-2.m4a`, `/assets/audio/ui/tap-1.m4a` and more

## !Boring Sound Kit (18 sounds: Button Clicks, Natural Taps, Musical Taps, Whoosh, Success, Failed/Undo, Atmosphere)

- Creator: Not Boring Software
- Source: https://notbor.ing/soundkit (linked from https://notbor.ing/words/the-sound-of-software; public Notion page andyworksco.notion.site/Boring-Sounds-d92a136378114eceb1898313acb673f0, file "!Boring Sound Kit.zip")
- Licence: CC BY-NC-SA 4.0 (https://creativecommons.org/licenses/by-nc-sa/4.0/)
- Downloaded: 2026-11-26
- Attribution: Sounds from the "!Boring Sound Kit" by Not Boring Software (https://notbor.ing/soundkit), licensed under CC BY-NC-SA 4.0 (https://creativecommons.org/licenses/by-nc-sa/4.0/). These files have been modified (trimmed, normalised and converted) and are distributed under the same CC BY-NC-SA 4.0 licence.
- Permitted usage: Non-commercial use only (owner confirmed this is a private, personal, non-commercial one-time gift). Attribution, indication of changes and ShareAlike (adapted files stay CC BY-NC-SA 4.0) required. Must not be used in anything sold or monetised.
- Size: 3768784 bytes original, 213740 bytes optimised
- Modifications: Source WAVs (44.1 kHz stereo, from the official zip, which contained no licence/readme file) trimmed of silence, mixed to mono, short fades, loudness-normalised (approx. -18 LUFS; fail.wav to -24 LUFS), converted to AAC .m4a 96 kbps, metadata stripped, renamed. Mapping: button-1.wav -> /assets/audio/ui/click-1.m4a; button-2.wav -> /assets/audio/ui/click-2.m4a; button-3.wav -> /assets/audio/ui/click-3.m4a; button-4.wav -> /assets/audio/fx/dial-tick-1.m4a; button-5.wav -> /assets/audio/fx/dial-tick-2.m4a; button-6.wav -> /assets/audio/fx/dial-tick-3.m4a; natural-tap-1.wav -> /assets/audio/fx/wood-tap-1.m4a; natural-tap-2.wav -> /assets/audio/fx/wood-tap-2.m4a; natural-tap-3.wav -> /assets/audio/fx/wood-tap-3.m4a; whoosh-1.wav -> /assets/audio/fx/whoosh-1.m4a; whoosh-2.wav -> /assets/audio/fx/whoosh-2.m4a; musical-tap-1.wav -> /assets/audio/cues/musical-tap-1.m4a; musical-tap-2.wav -> /assets/audio/cues/musical-tap-2.m4a; musical-tap-3.wav -> /assets/audio/cues/musical-tap-3.m4a; success.wav -> /assets/audio/cues/success-1.m4a; atmosphere-1.wav -> /assets/audio/cues/reveal-shimmer-1.m4a; atmostphere-2.wav -> /assets/audio/cues/reveal-shimmer-2.m4a; fail.wav -> /assets/audio/ui/undo-soft-1.m4a. originalFileSize is the sum of the 18 WAVs (zip 2,340,540 bytes).
- Files: `/assets/audio/ui/click-1.m4a`, `/assets/audio/ui/click-2.m4a`, `/assets/audio/ui/click-3.m4a`, `/assets/audio/fx/dial-tick-1.m4a`, `/assets/audio/fx/dial-tick-2.m4a`, `/assets/audio/fx/dial-tick-3.m4a`, `/assets/audio/fx/wood-tap-1.m4a`, `/assets/audio/fx/wood-tap-2.m4a`, `/assets/audio/fx/wood-tap-3.m4a`, `/assets/audio/fx/whoosh-1.m4a`, `/assets/audio/fx/whoosh-2.m4a`, `/assets/audio/cues/musical-tap-1.m4a` and more

## Howling wind.ogg

- Creator: Tvabutzku1234
- Source: https://commons.wikimedia.org/wiki/File:Howling_wind.ogg
- Licence: CC0 (https://creativecommons.org/publicdomain/zero/1.0/)
- Downloaded: 2026-11-26
- Attribution: None required
- Permitted usage: Public domain / CC0: unrestricted use, modification and redistribution, including on a private website.
- Size: 1112243 bytes original, 485051 bytes optimised
- Modifications: Downloaded as Wikimedia Commons MP3 transcode of the original; excerpt of 30-34 s cut, mixed to mono, 44.1 kHz, tail crossfaded into head (1.5 s) for a seamless loop, loudness-normalised (approx. -28 to -35 LUFS, light peak limiting), encoded AAC 128 kbps .m4a, metadata stripped.
- Files: `/assets/audio/ambient/wind-1.m4a`

## Killiney Hill Storm Floris 20250804 1537.ogg

- Creator: Karlunun
- Source: https://commons.wikimedia.org/wiki/File:Killiney_Hill_Storm_Floris_20250804_1537.ogg
- Licence: CC0 (https://creativecommons.org/publicdomain/zero/1.0/)
- Downloaded: 2026-11-26
- Attribution: None required
- Permitted usage: Public domain / CC0: unrestricted use, modification and redistribution, including on a private website.
- Size: 1160895 bytes original, 486568 bytes optimised
- Modifications: Downloaded as Wikimedia Commons MP3 transcode of the original; excerpt of 30-34 s cut, mixed to mono, 44.1 kHz, tail crossfaded into head (1.5 s) for a seamless loop, loudness-normalised (approx. -28 to -35 LUFS, light peak limiting), encoded AAC 128 kbps .m4a, metadata stripped.
- Files: `/assets/audio/ambient/wind-2.m4a`

## Campfire sound ambience.ogg

- Creator: Glaneur de sons
- Source: https://commons.wikimedia.org/wiki/File:Campfire_sound_ambience.ogg
- Licence: CC BY 3.0 (https://creativecommons.org/licenses/by/3.0/)
- Downloaded: 2026-11-26
- Attribution: "Campfire sound ambience" by Glaneur de sons (via Freesound), CC BY 3.0 (https://creativecommons.org/licenses/by/3.0/), via Wikimedia Commons: https://commons.wikimedia.org/wiki/File:Campfire_sound_ambience.ogg. Modified (excerpted, looped, normalised, converted).
- Permitted usage: CC BY: use, modification and redistribution (including commercial) permitted with attribution and indication of changes.
- Size: 554608 bytes original, 588519 bytes optimised
- Modifications: Downloaded as Wikimedia Commons MP3 transcode of the original; excerpt of 30-34 s cut, mixed to mono, 44.1 kHz, tail crossfaded into head (1.5 s) for a seamless loop, loudness-normalised (approx. -28 to -35 LUFS, light peak limiting), encoded AAC 128 kbps .m4a, metadata stripped.
- Files: `/assets/audio/ambient/fireplace-1.m4a`

## Dry grass burning in open fireplace.ogg

- Creator: ezwa
- Source: https://commons.wikimedia.org/wiki/File:Dry_grass_burning_in_open_fireplace.ogg
- Licence: Public domain (https://creativecommons.org/publicdomain/mark/1.0/)
- Downloaded: 2026-11-26
- Attribution: None required
- Permitted usage: Public domain / CC0: unrestricted use, modification and redistribution, including on a private website.
- Size: 511116 bytes original, 484017 bytes optimised
- Modifications: Downloaded as Wikimedia Commons MP3 transcode of the original; excerpt of 30-34 s cut, mixed to mono, 44.1 kHz, tail crossfaded into head (1.5 s) for a seamless loop, loudness-normalised (approx. -28 to -35 LUFS, light peak limiting), encoded AAC 128 kbps .m4a, metadata stripped.
- Files: `/assets/audio/ambient/fireplace-2.m4a`

## Tawny owl calling at night in Tuntorp, Brastad, Sweden.ogg

- Creator: W.carter
- Source: https://commons.wikimedia.org/wiki/File:Tawny_owl_calling_at_night_in_Tuntorp,_Brastad,_Sweden.ogg
- Licence: CC BY 4.0 (https://creativecommons.org/licenses/by/4.0/)
- Downloaded: 2026-11-26
- Attribution: "Tawny owl calling at night in Tuntorp, Brastad, Sweden" by W.carter, CC BY 4.0 (https://creativecommons.org/licenses/by/4.0/), via Wikimedia Commons: https://commons.wikimedia.org/wiki/File:Tawny_owl_calling_at_night_in_Tuntorp,_Brastad,_Sweden.ogg. Modified (excerpted, looped, normalised, converted).
- Permitted usage: CC BY: use, modification and redistribution (including commercial) permitted with attribution and indication of changes.
- Size: 21603448 bytes original, 1006049 bytes optimised
- Modifications: Downloaded as Wikimedia Commons MP3 transcode of the original; excerpt of 30-34 s cut, mixed to mono, 44.1 kHz, tail crossfaded into head (1.5 s) for a seamless loop, loudness-normalised (approx. -28 to -35 LUFS, light peak limiting), encoded AAC 128 kbps .m4a, metadata stripped. Two excerpts (from 102 s and 172 s).
- Files: `/assets/audio/ambient/winter-night-1.m4a`, `/assets/audio/ambient/winter-night-2.m4a`

## Turning a page.ogg

- Creator: planish
- Source: https://commons.wikimedia.org/wiki/File:Turning_a_page.ogg
- Licence: Public domain (https://creativecommons.org/publicdomain/mark/1.0/)
- Downloaded: 2026-11-26
- Attribution: None required
- Permitted usage: Public domain / CC0: unrestricted use, modification and redistribution, including on a private website.
- Size: 49558 bytes original, 11726 bytes optimised
- Modifications: Downloaded as Wikimedia Commons MP3 transcode of the original (originals were rate-limited); trimmed, silence removed, mixed to mono, resampled to 44.1 kHz, short fades added, loudness-normalised (approx. -18 LUFS one-shots / -28 to -32 LUFS loops, light peak limiting where needed), encoded AAC .m4a, metadata stripped.
- Files: `/assets/audio/fx/letter-unfold-1.m4a`

## Book paper pages assorted.ogg

- Creator: stephan
- Source: https://commons.wikimedia.org/wiki/File:Book_paper_pages_assorted.ogg
- Licence: Public domain (https://creativecommons.org/publicdomain/mark/1.0/)
- Downloaded: 2026-11-26
- Attribution: None required
- Permitted usage: Public domain / CC0: unrestricted use, modification and redistribution, including on a private website.
- Size: 2474211 bytes original, 54078 bytes optimised
- Modifications: Downloaded as Wikimedia Commons MP3 transcode of the original (originals were rate-limited); trimmed, silence removed, mixed to mono, resampled to 44.1 kHz, short fades added, loudness-normalised (approx. -18 LUFS one-shots / -28 to -32 LUFS loops, light peak limiting where needed), encoded AAC .m4a, metadata stripped. Four short excerpts.
- Files: `/assets/audio/fx/paper-rustle-1.m4a`, `/assets/audio/fx/paper-rustle-2.m4a`, `/assets/audio/fx/paper-rustle-3.m4a`, `/assets/audio/fx/letter-unfold-2.m4a`

## Tearing off small strip.ogg

- Creator: stephan
- Source: https://commons.wikimedia.org/wiki/File:Tearing_off_small_strip.ogg
- Licence: Public domain (https://creativecommons.org/publicdomain/mark/1.0/)
- Downloaded: 2026-11-26
- Attribution: None required
- Permitted usage: Public domain / CC0: unrestricted use, modification and redistribution, including on a private website.
- Size: 47757 bytes original, 18420 bytes optimised
- Modifications: Downloaded as Wikimedia Commons MP3 transcode of the original (originals were rate-limited); trimmed, silence removed, mixed to mono, resampled to 44.1 kHz, short fades added, loudness-normalised (approx. -18 LUFS one-shots / -28 to -32 LUFS loops, light peak limiting where needed), encoded AAC .m4a, metadata stripped.
- Files: `/assets/audio/fx/seal-break-1.m4a`

## 342618 spacejoe lock-1-close-lock-3.wav

- Creator: SpaceJoe
- Source: https://commons.wikimedia.org/wiki/File:342618_spacejoe_lock-1-close-lock-3.wav
- Licence: CC0 (https://creativecommons.org/publicdomain/zero/1.0/)
- Downloaded: 2026-11-26
- Attribution: None required
- Permitted usage: Public domain / CC0: unrestricted use, modification and redistribution, including on a private website.
- Size: 319576 bytes original, 4709 bytes optimised
- Modifications: Downloaded as Wikimedia Commons MP3 transcode of the original (originals were rate-limited); trimmed, silence removed, mixed to mono, resampled to 44.1 kHz, short fades added, loudness-normalised (approx. -18 LUFS one-shots / -28 to -32 LUFS loops, light peak limiting where needed), encoded AAC .m4a, metadata stripped.
- Files: `/assets/audio/fx/lock-engage-1.m4a`

## 342701 spacejoe lock-3-close-lock-1.wav

- Creator: SpaceJoe
- Source: https://commons.wikimedia.org/wiki/File:342701_spacejoe_lock-3-close-lock-1.wav
- Licence: CC0 (https://creativecommons.org/publicdomain/zero/1.0/)
- Downloaded: 2026-11-26
- Attribution: None required
- Permitted usage: Public domain / CC0: unrestricted use, modification and redistribution, including on a private website.
- Size: 200792 bytes original, 6101 bytes optimised
- Modifications: Downloaded as Wikimedia Commons MP3 transcode of the original (originals were rate-limited); trimmed, silence removed, mixed to mono, resampled to 44.1 kHz, short fades added, loudness-normalised (approx. -18 LUFS one-shots / -28 to -32 LUFS loops, light peak limiting where needed), encoded AAC .m4a, metadata stripped.
- Files: `/assets/audio/fx/lock-engage-2.m4a`

## 342675 spacejoe lock-2-close-lock-1.wav

- Creator: SpaceJoe
- Source: https://commons.wikimedia.org/wiki/File:342675_spacejoe_lock-2-close-lock-1.wav
- Licence: CC0 (https://creativecommons.org/publicdomain/zero/1.0/)
- Downloaded: 2026-11-26
- Attribution: None required
- Permitted usage: Public domain / CC0: unrestricted use, modification and redistribution, including on a private website.
- Size: 233560 bytes original, 5447 bytes optimised
- Modifications: Downloaded as Wikimedia Commons MP3 transcode of the original (originals were rate-limited); trimmed, silence removed, mixed to mono, resampled to 44.1 kHz, short fades added, loudness-normalised (approx. -18 LUFS one-shots / -28 to -32 LUFS loops, light peak limiting where needed), encoded AAC .m4a, metadata stripped.
- Files: `/assets/audio/fx/lock-engage-3.m4a`

## 342706 spacejoe lock-3-open-lock-3.wav

- Creator: SpaceJoe
- Source: https://commons.wikimedia.org/wiki/File:342706_spacejoe_lock-3-open-lock-3.wav
- Licence: CC0 (https://creativecommons.org/publicdomain/zero/1.0/)
- Downloaded: 2026-11-26
- Attribution: None required
- Permitted usage: Public domain / CC0: unrestricted use, modification and redistribution, including on a private website.
- Size: 94296 bytes original, 2172 bytes optimised
- Modifications: Downloaded as Wikimedia Commons MP3 transcode of the original (originals were rate-limited); trimmed, silence removed, mixed to mono, resampled to 44.1 kHz, short fades added, loudness-normalised (approx. -18 LUFS one-shots / -28 to -32 LUFS loops, light peak limiting where needed), encoded AAC .m4a, metadata stripped.
- Files: `/assets/audio/fx/lock-release-1.m4a`

## Lock (Gravity Sound).wav

- Creator: Gravity Sound
- Source: https://commons.wikimedia.org/wiki/File:Lock_(Gravity_Sound).wav
- Licence: CC BY 4.0 (https://creativecommons.org/licenses/by/4.0/)
- Downloaded: 2026-11-26
- Attribution: "lock" by Gravity Sound, CC BY 4.0 (https://creativecommons.org/licenses/by/4.0/), via Wikimedia Commons: https://commons.wikimedia.org/wiki/File:Lock_(Gravity_Sound).wav. Modified (trimmed, normalised, converted).
- Permitted usage: CC BY: use, modification and redistribution (including commercial) permitted with attribution and indication of changes.
- Size: 100452 bytes original, 6092 bytes optimised
- Modifications: Downloaded as Wikimedia Commons MP3 transcode of the original (originals were rate-limited); trimmed, silence removed, mixed to mono, resampled to 44.1 kHz, short fades added, loudness-normalised (approx. -18 LUFS one-shots / -28 to -32 LUFS loops, light peak limiting where needed), encoded AAC .m4a, metadata stripped.
- Files: `/assets/audio/fx/lock-release-2.m4a`

## Lock 2 (Gravity Sound).wav

- Creator: Gravity Sound
- Source: https://commons.wikimedia.org/wiki/File:Lock_2_(Gravity_Sound).wav
- Licence: CC BY 4.0 (https://creativecommons.org/licenses/by/4.0/)
- Downloaded: 2026-11-26
- Attribution: "lock 2" by Gravity Sound, CC BY 4.0 (https://creativecommons.org/licenses/by/4.0/), via Wikimedia Commons: https://commons.wikimedia.org/wiki/File:Lock_2_(Gravity_Sound).wav. Modified (trimmed, normalised, converted).
- Permitted usage: CC BY: use, modification and redistribution (including commercial) permitted with attribution and indication of changes.
- Size: 133560 bytes original, 7467 bytes optimised
- Modifications: Downloaded as Wikimedia Commons MP3 transcode of the original (originals were rate-limited); trimmed, silence removed, mixed to mono, resampled to 44.1 kHz, short fades added, loudness-normalised (approx. -18 LUFS one-shots / -28 to -32 LUFS loops, light peak limiting where needed), encoded AAC .m4a, metadata stripped.
- Files: `/assets/audio/fx/key-insert-1.m4a`

## Keys shaking (Gravity Sound).wav

- Creator: Gravity Sound
- Source: https://commons.wikimedia.org/wiki/File:Keys_shaking_(Gravity_Sound).wav
- Licence: CC BY 4.0 (https://creativecommons.org/licenses/by/4.0/)
- Downloaded: 2026-11-26
- Attribution: "keys shaking" by Gravity Sound, CC BY 4.0 (https://creativecommons.org/licenses/by/4.0/), via Wikimedia Commons: https://commons.wikimedia.org/wiki/File:Keys_shaking_(Gravity_Sound).wav. Modified (trimmed, normalised, converted).
- Permitted usage: CC BY: use, modification and redistribution (including commercial) permitted with attribution and indication of changes.
- Size: 1182304 bytes original, 9562 bytes optimised
- Modifications: Downloaded as Wikimedia Commons MP3 transcode of the original (originals were rate-limited); trimmed, silence removed, mixed to mono, resampled to 44.1 kHz, short fades added, loudness-normalised (approx. -18 LUFS one-shots / -28 to -32 LUFS loops, light peak limiting where needed), encoded AAC .m4a, metadata stripped.
- Files: `/assets/audio/fx/key-insert-2.m4a`

## Key item pick up 2 (Gravity Sound).wav

- Creator: Gravity Sound
- Source: https://commons.wikimedia.org/wiki/File:Key_item_pick_up_2_(Gravity_Sound).wav
- Licence: CC BY 4.0 (https://creativecommons.org/licenses/by/4.0/)
- Downloaded: 2026-11-26
- Attribution: "key item pick up 2" by Gravity Sound, CC BY 4.0 (https://creativecommons.org/licenses/by/4.0/), via Wikimedia Commons: https://commons.wikimedia.org/wiki/File:Key_item_pick_up_2_(Gravity_Sound).wav. Modified (trimmed, normalised, converted).
- Permitted usage: CC BY: use, modification and redistribution (including commercial) permitted with attribution and indication of changes.
- Size: 67324 bytes original, 4387 bytes optimised
- Modifications: Downloaded as Wikimedia Commons MP3 transcode of the original (originals were rate-limited); trimmed, silence removed, mixed to mono, resampled to 44.1 kHz, short fades added, loudness-normalised (approx. -18 LUFS one-shots / -28 to -32 LUFS loops, light peak limiting where needed), encoded AAC .m4a, metadata stripped.
- Files: `/assets/audio/fx/key-pickup-1.m4a`

## Tight door lock (Gravity Sound).wav

- Creator: Gravity Sound
- Source: https://commons.wikimedia.org/wiki/File:Tight_door_lock_(Gravity_Sound).wav
- Licence: CC BY 4.0 (https://creativecommons.org/licenses/by/4.0/)
- Downloaded: 2026-11-26
- Attribution: "tight door lock" by Gravity Sound, CC BY 4.0 (https://creativecommons.org/licenses/by/4.0/), via Wikimedia Commons: https://commons.wikimedia.org/wiki/File:Tight_door_lock_(Gravity_Sound).wav. Modified (trimmed, normalised, converted).
- Permitted usage: CC BY: use, modification and redistribution (including commercial) permitted with attribution and indication of changes.
- Size: 530990 bytes original, 13041 bytes optimised
- Modifications: Downloaded as Wikimedia Commons MP3 transcode of the original (originals were rate-limited); trimmed, silence removed, mixed to mono, resampled to 44.1 kHz, short fades added, loudness-normalised (approx. -18 LUFS one-shots / -28 to -32 LUFS loops, light peak limiting where needed), encoded AAC .m4a, metadata stripped.
- Files: `/assets/audio/fx/key-turn-1.m4a`

## Tight door lock 2 (Gravity Sound).wav

- Creator: Gravity Sound
- Source: https://commons.wikimedia.org/wiki/File:Tight_door_lock_2_(Gravity_Sound).wav
- Licence: CC BY 4.0 (https://creativecommons.org/licenses/by/4.0/)
- Downloaded: 2026-11-26
- Attribution: "tight door lock 2" by Gravity Sound, CC BY 4.0 (https://creativecommons.org/licenses/by/4.0/), via Wikimedia Commons: https://commons.wikimedia.org/wiki/File:Tight_door_lock_2_(Gravity_Sound).wav. Modified (trimmed, normalised, converted).
- Permitted usage: CC BY: use, modification and redistribution (including commercial) permitted with attribution and indication of changes.
- Size: 530988 bytes original, 13043 bytes optimised
- Modifications: Downloaded as Wikimedia Commons MP3 transcode of the original (originals were rate-limited); trimmed, silence removed, mixed to mono, resampled to 44.1 kHz, short fades added, loudness-normalised (approx. -18 LUFS one-shots / -28 to -32 LUFS loops, light peak limiting where needed), encoded AAC .m4a, metadata stripped.
- Files: `/assets/audio/fx/key-turn-2.m4a`

## Squeaky door.ogg

- Creator: leonmire
- Source: https://commons.wikimedia.org/wiki/File:Squeaky_door.ogg
- Licence: Public domain (https://creativecommons.org/publicdomain/mark/1.0/)
- Downloaded: 2026-11-26
- Attribution: None required
- Permitted usage: Public domain / CC0: unrestricted use, modification and redistribution, including on a private website.
- Size: 96166 bytes original, 41883 bytes optimised
- Modifications: Downloaded as Wikimedia Commons MP3 transcode of the original (originals were rate-limited); trimmed, silence removed, mixed to mono, resampled to 44.1 kHz, short fades added, loudness-normalised (approx. -18 LUFS one-shots / -28 to -32 LUFS loops, light peak limiting where needed), encoded AAC .m4a, metadata stripped.
- Files: `/assets/audio/fx/door-open-1.m4a`

## Closing an old door.ogg

- Creator: ezwa
- Source: https://commons.wikimedia.org/wiki/File:Closing_an_old_door.ogg
- Licence: Public domain (https://creativecommons.org/publicdomain/mark/1.0/)
- Downloaded: 2026-11-26
- Attribution: None required
- Permitted usage: Public domain / CC0: unrestricted use, modification and redistribution, including on a private website.
- Size: 82246 bytes original, 16841 bytes optimised
- Modifications: Downloaded as Wikimedia Commons MP3 transcode of the original (originals were rate-limited); trimmed, silence removed, mixed to mono, resampled to 44.1 kHz, short fades added, loudness-normalised (approx. -18 LUFS one-shots / -28 to -32 LUFS loops, light peak limiting where needed), encoded AAC .m4a, metadata stripped.
- Files: `/assets/audio/fx/door-close-1.m4a`

## Door handle creaking.ogg

- Creator: stephan
- Source: https://commons.wikimedia.org/wiki/File:Door_handle_creaking.ogg
- Licence: Public domain (https://creativecommons.org/publicdomain/mark/1.0/)
- Downloaded: 2026-11-26
- Attribution: None required
- Permitted usage: Public domain / CC0: unrestricted use, modification and redistribution, including on a private website.
- Size: 145741 bytes original, 17335 bytes optimised
- Modifications: Downloaded as Wikimedia Commons MP3 transcode of the original (originals were rate-limited); trimmed, silence removed, mixed to mono, resampled to 44.1 kHz, short fades added, loudness-normalised (approx. -18 LUFS one-shots / -28 to -32 LUFS loops, light peak limiting where needed), encoded AAC .m4a, metadata stripped.
- Files: `/assets/audio/fx/door-handle-1.m4a`

## Watch tick.ogg

- Creator: Marble Toast
- Source: https://commons.wikimedia.org/wiki/File:Watch_tick.ogg
- Licence: CC0 (https://creativecommons.org/publicdomain/zero/1.0/)
- Downloaded: 2026-11-26
- Attribution: None required
- Permitted usage: Public domain / CC0: unrestricted use, modification and redistribution, including on a private website.
- Size: 12903 bytes original, 2677 bytes optimised
- Modifications: Downloaded as Wikimedia Commons MP3 transcode of the original (originals were rate-limited); trimmed, silence removed, mixed to mono, resampled to 44.1 kHz, short fades added, loudness-normalised (approx. -18 LUFS one-shots / -28 to -32 LUFS loops, light peak limiting where needed), encoded AAC .m4a, metadata stripped.
- Files: `/assets/audio/fx/dial-tick-4.m4a`

## Chime (1) Sample.wav

- Creator: UnKnownrNone
- Source: https://commons.wikimedia.org/wiki/File:Chime_(1)_Sample.wav
- Licence: CC0 (https://creativecommons.org/publicdomain/zero/1.0/)
- Downloaded: 2026-11-26
- Attribution: None required
- Permitted usage: Public domain / CC0: unrestricted use, modification and redistribution, including on a private website.
- Size: 133754 bytes original, 17915 bytes optimised
- Modifications: Downloaded as Wikimedia Commons MP3 transcode of the original (originals were rate-limited); trimmed, silence removed, mixed to mono, resampled to 44.1 kHz, short fades added, loudness-normalised (approx. -18 LUFS one-shots / -28 to -32 LUFS loops, light peak limiting where needed), encoded AAC .m4a, metadata stripped.
- Files: `/assets/audio/cues/chime-2.m4a`

## Windglockenspiel.Koshi.ogg

- Creator: Membeth.
- Source: https://commons.wikimedia.org/wiki/File:Windglockenspiel.Koshi.ogg
- Licence: CC0 (https://creativecommons.org/publicdomain/zero/1.0/)
- Downloaded: 2026-11-26
- Attribution: None required
- Permitted usage: Public domain / CC0: unrestricted use, modification and redistribution, including on a private website.
- Size: 1420891 bytes original, 86304 bytes optimised
- Modifications: Downloaded as Wikimedia Commons MP3 transcode of the original (originals were rate-limited); trimmed, silence removed, mixed to mono, resampled to 44.1 kHz, short fades added, loudness-normalised (approx. -18 LUFS one-shots / -28 to -32 LUFS loops, light peak limiting where needed), encoded AAC .m4a, metadata stripped. 7 s excerpt from 23.8 s, 2 s fade-out.
- Files: `/assets/audio/cues/wind-chime-1.m4a`

## Stille Nacht.ogg

- Creator: unbekannt, tot seit über 70 Jahren
- Source: https://commons.wikimedia.org/wiki/File:Stille_Nacht.ogg
- Licence: Public domain (https://creativecommons.org/publicdomain/mark/1.0/)
- Downloaded: 2026-11-26
- Attribution: None required
- Permitted usage: Public domain / CC0: unrestricted use, modification and redistribution, including on a private website.
- Size: 396278 bytes original, 148659 bytes optimised
- Modifications: Downloaded as Wikimedia Commons MP3 transcode of the original (originals were rate-limited); trimmed, silence removed, mixed to mono, resampled to 44.1 kHz, short fades added, loudness-normalised (approx. -18 LUFS one-shots / -28 to -32 LUFS loops, light peak limiting where needed), encoded AAC .m4a, metadata stripped. 12 s excerpt from the start, 2.5 s fade-out. Recording of an antique Polyphon music-box disc (c. 1880) playing "Silent Night" (Gruber, public domain).
- Files: `/assets/audio/cues/finale-music-box-1.m4a`

## Sleigh bells.wav

- Creator: The Midnite Wolf
- Source: https://commons.wikimedia.org/wiki/File:Sleigh_bells.wav
- Licence: CC0 (https://creativecommons.org/publicdomain/zero/1.0/)
- Downloaded: 2026-11-26
- Attribution: None required
- Permitted usage: Public domain / CC0: unrestricted use, modification and redistribution, including on a private website.
- Size: 1302830 bytes original, 94916 bytes optimised
- Modifications: Downloaded as Wikimedia Commons MP3 transcode of the original (originals were rate-limited); trimmed, silence removed, mixed to mono, resampled to 44.1 kHz, short fades added, loudness-normalised (approx. -18 LUFS one-shots / -28 to -32 LUFS loops, light peak limiting where needed), encoded AAC .m4a, metadata stripped. First 8 s, 1.2 s fade-out.
- Files: `/assets/audio/cues/finale-sleigh-bells-1.m4a`

## Engraving: red-squirrel

- Creator: Bibliographisches Institut
- Source: https://commons.wikimedia.org/wiki/File:Meyers_b11_s0979a.jpg
- Licence: Public domain (https://creativecommons.org/publicdomain/mark/1.0/)
- Downloaded: 2026-11-26
- Attribution: None required (public domain). Courtesy note: via Wikimedia Commons, https://commons.wikimedia.org/wiki/File:Meyers_b11_s0979a.jpg
- Permitted usage: Public domain (expired copyright, 19th/early-20th-century publication): unrestricted use, modification and redistribution.
- Size: 824206 bytes original, 251710 bytes optimised
- Modifications: Plate "Nagetiere I", Meyers Konversations-Lexikon 4th ed. (1885-90), vol. 11; panel "Eichhorn (Sciurus vulgaris)"; the two smaller squirrels at right were removed. Downloaded a Wikimedia Commons standard-size thumbnail of the scan; cropped to the single subject, unwanted neighbouring figures/captions whited out, paper converted to transparency (luminance-to-alpha), ink re-coloured dark sepia (#261b13), downscaled to <=900 px long edge, exported WebP (quality 70-78) with alpha, metadata stripped.
- Files: `/assets/engravings/red-squirrel.webp`

## Engraving: robin

- Creator: Plate printer Joseph M. Kornheim (1810-1896) published by Frederick Warne & Co.
- Source: https://commons.wikimedia.org/wiki/File:Book_Illustration_of_a_Robin_and_Wren.jpg
- Licence: Public domain (https://creativecommons.org/publicdomain/mark/1.0/)
- Downloaded: 2026-11-26
- Attribution: None required (public domain). Courtesy note: via Wikimedia Commons, https://commons.wikimedia.org/wiki/File:Book_Illustration_of_a_Robin_and_Wren.jpg
- Permitted usage: Public domain (expired copyright, 19th/early-20th-century publication): unrestricted use, modification and redistribution.
- Size: 88652 bytes original, 26324 bytes optimised
- Modifications: Robin and wren book illustration, 1871 (plate printer Joseph M. Kornheim, Frederick Warne & Co.); upper bird (robin) cropped; source image is only 553 px wide so the result is small (285x240). Downloaded a Wikimedia Commons standard-size thumbnail of the scan; cropped to the single subject, unwanted neighbouring figures/captions whited out, paper converted to transparency (luminance-to-alpha), ink re-coloured dark sepia (#261b13), downscaled to <=900 px long edge, exported WebP (quality 70-78) with alpha, metadata stripped.
- Files: `/assets/engravings/robin.webp`

## Engraving: owl

- Creator: various
- Source: https://commons.wikimedia.org/wiki/File:Meyers_b5_s0905a.jpg
- Licence: Public domain (https://creativecommons.org/publicdomain/mark/1.0/)
- Downloaded: 2026-11-26
- Attribution: None required (public domain). Courtesy note: via Wikimedia Commons, https://commons.wikimedia.org/wiki/File:Meyers_b5_s0905a.jpg
- Permitted usage: Public domain (expired copyright, 19th/early-20th-century publication): unrestricted use, modification and redistribution.
- Size: 733607 bytes original, 131764 bytes optimised
- Modifications: Plate "Eulen", Meyers Konversations-Lexikon 4th ed. (1885-90), vol. 5; panel "Waldkauz (Syrnium aluco)" (tawny owl). Downloaded a Wikimedia Commons standard-size thumbnail of the scan; cropped to the single subject, unwanted neighbouring figures/captions whited out, paper converted to transparency (luminance-to-alpha), ink re-coloured dark sepia (#261b13), downscaled to <=900 px long edge, exported WebP (quality 70-78) with alpha, metadata stripped.
- Files: `/assets/engravings/owl.webp`

## Engraving: hare

- Creator: various
- Source: https://commons.wikimedia.org/wiki/File:Die_Gartenlaube_(1871)_b_645.jpg
- Licence: Public domain (https://creativecommons.org/publicdomain/mark/1.0/)
- Downloaded: 2026-11-26
- Attribution: None required (public domain). Courtesy note: via Wikimedia Commons, https://commons.wikimedia.org/wiki/File:Die_Gartenlaube_(1871)_b_645.jpg
- Permitted usage: Public domain (expired copyright, 19th/early-20th-century publication): unrestricted use, modification and redistribution.
- Size: 1865275 bytes original, 291238 bytes optimised
- Modifications: Wood engraving after Guido Hammer, Die Gartenlaube 1871 p. 645; running hare cropped (dog in background excluded). Downloaded a Wikimedia Commons standard-size thumbnail of the scan; cropped to the single subject, unwanted neighbouring figures/captions whited out, paper converted to transparency (luminance-to-alpha), ink re-coloured dark sepia (#261b13), downscaled to <=900 px long edge, exported WebP (quality 70-78) with alpha, metadata stripped.
- Files: `/assets/engravings/hare.webp`

## Engraving: fox

- Creator: Unknown engraver
- Source: https://commons.wikimedia.org/wiki/File:AmCyc_Fox_-_European_Fox.jpg
- Licence: Public domain (https://creativecommons.org/publicdomain/mark/1.0/)
- Downloaded: 2026-11-26
- Attribution: None required (public domain). Courtesy note: via Wikimedia Commons, https://commons.wikimedia.org/wiki/File:AmCyc_Fox_-_European_Fox.jpg
- Permitted usage: Public domain (expired copyright, 19th/early-20th-century publication): unrestricted use, modification and redistribution.
- Size: 403031 bytes original, 131688 bytes optimised
- Modifications: European fox, The American Cyclopaedia vol. 7 (1879) p. 359; cropped to the fox (prey at the bottom of the original excluded); lower alpha cut-off to drop print show-through from the reverse page. Downloaded a Wikimedia Commons standard-size thumbnail of the scan; cropped to the single subject, unwanted neighbouring figures/captions whited out, paper converted to transparency (luminance-to-alpha), ink re-coloured dark sepia (#261b13), downscaled to <=900 px long edge, exported WebP (quality 70-78) with alpha, metadata stripped.
- Files: `/assets/engravings/fox.webp`

## Engraving: hedgehog

- Creator: Butterworth and Heath
- Source: https://commons.wikimedia.org/wiki/File:EB1911_-_Hedgehog.jpg
- Licence: Public domain (https://creativecommons.org/publicdomain/mark/1.0/)
- Downloaded: 2026-11-26
- Attribution: None required (public domain). Courtesy note: via Wikimedia Commons, https://commons.wikimedia.org/wiki/File:EB1911_-_Hedgehog.jpg
- Permitted usage: Public domain (expired copyright, 19th/early-20th-century publication): unrestricted use, modification and redistribution.
- Size: 336625 bytes original, 239106 bytes optimised
- Modifications: Hedgehog engraving by Butterworth & Heath, Encyclopaedia Britannica 11th ed. (1911), vol. 13. Note: published 1911 (early 20th century), engraved in the 19th-century line style. Downloaded a Wikimedia Commons standard-size thumbnail of the scan; cropped to the single subject, unwanted neighbouring figures/captions whited out, paper converted to transparency (luminance-to-alpha), ink re-coloured dark sepia (#261b13), downscaled to <=900 px long edge, exported WebP (quality 70-78) with alpha, metadata stripped.
- Files: `/assets/engravings/hedgehog.webp`

## Engraving: deer

- Creator: Unknown
- Source: https://commons.wikimedia.org/wiki/File:Meyers_b8_s0565a.jpg
- Licence: Public domain (https://creativecommons.org/publicdomain/mark/1.0/)
- Downloaded: 2026-11-26
- Attribution: None required (public domain). Courtesy note: via Wikimedia Commons, https://commons.wikimedia.org/wiki/File:Meyers_b8_s0565a.jpg
- Permitted usage: Public domain (expired copyright, 19th/early-20th-century publication): unrestricted use, modification and redistribution.
- Size: 727894 bytes original, 135056 bytes optimised
- Modifications: Plate "Hirsche", Meyers Konversations-Lexikon 4th ed. (1885-90), vol. 8; panel "Renntier (Rangifer tarandus)" (reindeer, antlered); neighbouring figures (Axis deer legs, Sami herder and tent) whited out. Downloaded a Wikimedia Commons standard-size thumbnail of the scan; cropped to the single subject, unwanted neighbouring figures/captions whited out, paper converted to transparency (luminance-to-alpha), ink re-coloured dark sepia (#261b13), downscaled to <=900 px long edge, exported WebP (quality 70-78) with alpha, metadata stripped.
- Files: `/assets/engravings/deer.webp`

## Engraving: elephant

- Creator: Unknown engraver
- Source: https://commons.wikimedia.org/wiki/File:PSM_V02_D156_Asiatic_elephant.jpg
- Licence: Public domain (https://creativecommons.org/publicdomain/mark/1.0/)
- Downloaded: 2026-11-26
- Attribution: None required (public domain). Courtesy note: via Wikimedia Commons, https://commons.wikimedia.org/wiki/File:PSM_V02_D156_Asiatic_elephant.jpg
- Permitted usage: Public domain (expired copyright, 19th/early-20th-century publication): unrestricted use, modification and redistribution.
- Size: 354367 bytes original, 231160 bytes optimised
- Modifications: Head and trunk of an Asiatic elephant, Popular Science Monthly vol. 2 (1872-73). Downloaded a Wikimedia Commons standard-size thumbnail of the scan; cropped to the single subject, unwanted neighbouring figures/captions whited out, paper converted to transparency (luminance-to-alpha), ink re-coloured dark sepia (#261b13), downscaled to <=900 px long edge, exported WebP (quality 70-78) with alpha, metadata stripped.
- Files: `/assets/engravings/elephant.webp`

## Engraving: foxglove

- Creator: Unknown engraver
- Source: https://commons.wikimedia.org/wiki/File:Britannica_Scrophulariaceae,_Foxglove.jpg
- Licence: Public domain (https://creativecommons.org/publicdomain/mark/1.0/)
- Downloaded: 2026-11-26
- Attribution: None required (public domain). Courtesy note: via Wikimedia Commons, https://commons.wikimedia.org/wiki/File:Britannica_Scrophulariaceae,_Foxglove.jpg
- Permitted usage: Public domain (expired copyright, 19th/early-20th-century publication): unrestricted use, modification and redistribution.
- Size: 343344 bytes original, 50002 bytes optimised
- Modifications: Foxglove (Digitalis purpurea), Encyclopaedia Britannica 11th ed. (1911) vol. 24 p. 485; botanical detail figures 1-3 and numerals removed, main flowering plant kept. Note: published 1911. Downloaded a Wikimedia Commons standard-size thumbnail of the scan; cropped to the single subject, unwanted neighbouring figures/captions whited out, paper converted to transparency (luminance-to-alpha), ink re-coloured dark sepia (#261b13), downscaled to <=900 px long edge, exported WebP (quality 70-78) with alpha, metadata stripped.
- Files: `/assets/engravings/bloom-tall.webp`

## Brown Leather (Poly Haven)

- Creator: Rob Tuytel
- Source: https://polyhaven.com/a/brown_leather
- Licence: CC0 1.0 (https://creativecommons.org/publicdomain/zero/1.0/)
- Downloaded: 2026-11-26
- Attribution: None required (CC0). Courtesy credit: Poly Haven (polyhaven.com)
- Permitted usage: Public domain / CC0: unrestricted use, modification and redistribution, including on a private website.
- Size: 503348 bytes original, 243898 bytes optimised
- Modifications: From the 1K albedo map; re-encoded as JPEG and WebP for the web, metadata stripped (previous sourcing run). Source identified by pixel correlation with the downloaded originals (r>=0.89; normal map is a re-processed version, r=0.35).
- Files: `/assets/textures/leather-brown.jpg`, `/assets/textures/leather-brown.webp`

## Snow 02 (Poly Haven)

- Creator: Rob Tuytel
- Source: https://polyhaven.com/a/snow_02
- Licence: CC0 1.0 (https://creativecommons.org/publicdomain/zero/1.0/)
- Downloaded: 2026-11-26
- Attribution: None required (CC0). Courtesy credit: Poly Haven (polyhaven.com)
- Permitted usage: Public domain / CC0: unrestricted use, modification and redistribution, including on a private website.
- Size: 325497 bytes original, 146046 bytes optimised
- Modifications: From the 1K diffuse map; re-encoded as JPEG and WebP for the web, metadata stripped (previous sourcing run). Source identified by pixel correlation with the downloaded originals (r>=0.89; normal map is a re-processed version, r=0.35).
- Files: `/assets/textures/snow.jpg`, `/assets/textures/snow.webp`

## Velour Velvet (Poly Haven)

- Creator: colormass (photography), Rico Cilliers (processing)
- Source: https://polyhaven.com/a/velour_velvet
- Licence: CC0 1.0 (https://creativecommons.org/publicdomain/zero/1.0/)
- Downloaded: 2026-11-26
- Attribution: None required (CC0). Courtesy credit: Poly Haven (polyhaven.com)
- Permitted usage: Public domain / CC0: unrestricted use, modification and redistribution, including on a private website.
- Size: 735556 bytes original, 83479 bytes optimised
- Modifications: From the 1K diffuse map, cropped and colour-adjusted toward maroon; re-encoded as JPEG and WebP for the web, metadata stripped (previous sourcing run). Source identified by pixel correlation with the downloaded originals (r>=0.89; normal map is a re-processed version, r=0.35).
- Files: `/assets/textures/velvet-maroon.jpg`, `/assets/textures/velvet-maroon.webp`

## Wood Table 001 (Poly Haven)

- Creator: Dimitrios Savva (photography), Rico Cilliers (processing)
- Source: https://polyhaven.com/a/wood_table_001
- Licence: CC0 1.0 (https://creativecommons.org/publicdomain/zero/1.0/)
- Downloaded: 2026-11-26
- Attribution: None required (CC0). Courtesy credit: Poly Haven (polyhaven.com)
- Permitted usage: Public domain / CC0: unrestricted use, modification and redistribution, including on a private website.
- Size: 267500 bytes original, 302293 bytes optimised
- Modifications: From the 1K diffuse and normal (GL) maps; re-encoded as JPEG and WebP for the web, metadata stripped (previous sourcing run). Source identified by pixel correlation with the downloaded originals (r>=0.89; normal map is a re-processed version, r=0.35).
- Files: `/assets/textures/wood-table.jpg`, `/assets/textures/wood-table.webp`, `/assets/textures/wood-table-normal.jpg`, `/assets/textures/wood-table-normal.webp`

## Paper 001 (ambientCG)

- Creator: ambientCG (Lennart Demes)
- Source: https://ambientcg.com/a/Paper001
- Licence: CC0 1.0 (https://creativecommons.org/publicdomain/zero/1.0/)
- Downloaded: 2026-11-26
- Attribution: None required (CC0). Courtesy credit: ambientCG.com
- Permitted usage: Public domain / CC0: unrestricted use, modification and redistribution, including on a private website.
- Size: 398173 bytes original, 48592 bytes optimised
- Modifications: From the 1K colour map, cropped to 1024x600; re-encoded as JPEG and WebP for the web, metadata stripped (previous sourcing run). Source identified by pixel correlation with the downloaded originals (r>=0.89; normal map is a re-processed version, r=0.35).
- Files: `/assets/textures/paper-fine.jpg`, `/assets/textures/paper-fine.webp`

## Paper 003 (ambientCG)

- Creator: ambientCG (Lennart Demes)
- Source: https://ambientcg.com/a/Paper003
- Licence: CC0 1.0 (https://creativecommons.org/publicdomain/zero/1.0/)
- Downloaded: 2026-11-26
- Attribution: None required (CC0). Courtesy credit: ambientCG.com
- Permitted usage: Public domain / CC0: unrestricted use, modification and redistribution, including on a private website.
- Size: 116443 bytes original, 20145 bytes optimised
- Modifications: From the 1K colour map; re-encoded as JPEG and WebP for the web, metadata stripped (previous sourcing run). Source identified by pixel correlation with the downloaded originals (r>=0.89; normal map is a re-processed version, r=0.35).
- Files: `/assets/textures/paper-crumpled.jpg`, `/assets/textures/paper-crumpled.webp`

## Holiday Kit 2.0 (27 models and shared colour map)

- Creator: Kenney (www.kenney.nl)
- Source: https://kenney.nl/assets/holiday-kit
- Licence: CC0 1.0 (http://creativecommons.org/publicdomain/zero/1.0/)
- Downloaded: 2026-11-26
- Attribution: None required (credit to Kenney given voluntarily)
- Permitted usage: Personal, educational and commercial use; modification and redistribution allowed
- Size: 4482244 bytes original, 728029 bytes optimised
- Modifications: Supplied by Dan as the official zip. Subset of GLB models used unchanged. Colour map recoloured to the project palette (greens to forest, orange timber to aged timber, pinks to gold, reds to maroon).
- Files: `public/assets/models/holiday/cabin-corner-logs.glb`, `public/assets/models/holiday/cabin-doorway.glb`, `public/assets/models/holiday/cabin-roof-snow-chimney.glb`, `public/assets/models/holiday/cabin-roof-snow-point.glb`, `public/assets/models/holiday/cabin-roof-snow.glb`, `public/assets/models/holiday/cabin-roof-top.glb`, `public/assets/models/holiday/cabin-wall-roof-center.glb`, `public/assets/models/holiday/cabin-wall-roof.glb`, `public/assets/models/holiday/cabin-wall-wreath.glb`, `public/assets/models/holiday/cabin-wall.glb`, `public/assets/models/holiday/cabin-window-a.glb`, `public/assets/models/holiday/cabin-window-b.glb` and more

## Mixkit sound effects (19 clips: page turns, paper, creaky door, old lock, gear and safe locks, clock tick, knob spin, key insert and turn, crystal chime, wood chime, Christmas bell, winter wind, cold interior, campfire)

- Creator: Mixkit (Envato)
- Source: https://mixkit.co/free-sound-effects/ (ids 1104 1105 2385 1530 195 189 187 2856 2853 1061 1064 2842 202 3108 1065 939 1175 1172 1330)
- Licence: Mixkit Sound Effects Free License (https://mixkit.co/license/#sfxFree)
- Downloaded: 2026-11-30
- Attribution: None required
- Permitted usage: Free use in projects, no attribution required
- Size: 0 bytes original, 0 bytes optimised
- Modifications: Trimmed, mono, loudness-normalised, faded, converted to AAC .m4a
- Files: `public/assets/audio/ambient/mk-campfire-1.m4a`, `public/assets/audio/ambient/mk-cold-interior-1.m4a`, `public/assets/audio/ambient/mk-winter-wind-1.m4a`, `public/assets/audio/cues/mk-christmas-bell-1.m4a`, `public/assets/audio/cues/mk-crystal-chime-1.m4a`, `public/assets/audio/cues/mk-wood-chime-1.m4a`, `public/assets/audio/fx/mk-door-close-1.m4a`, `public/assets/audio/fx/mk-door-creak-1.m4a`, `public/assets/audio/fx/mk-gear-lock-1.m4a`, `public/assets/audio/fx/mk-key-insert-1.m4a`, `public/assets/audio/fx/mk-key-turn-1.m4a`, `public/assets/audio/fx/mk-knob-spin-1.m4a` and more

## Wax seal photo: gold wax seals with tree emblem (Unsplash)

- Creator: Diana Light
- Source: https://unsplash.com/photos/a-white-envelope-with-a-wax-stamp-and-a-wax-seal-Fcd6LJ4HDNk
- Licence: Unsplash License (https://unsplash.com/license)
- Downloaded: 2026-11-30
- Attribution: Photo by Diana Light on Unsplash (not required)
- Permitted usage: Unsplash License: free to use, copy, modify and distribute, including commercially, without permission or attribution; may not be sold unaltered or used to build a competing image service.
- Size: 3124247 bytes original, 37526 bytes optimised
- Modifications: Top seal only. Wax seal cut out to a transparent background (hue/saturation segmentation, hole fill, 1px feathered edge), cropped square, resized to 360px, WebP with alpha, metadata stripped. Paper fleck removed from the rim.
- Files: `public/assets/seals/seal-gold-tree.webp`

## Wax seal photo: dark red wax seal with floral monogram (Unsplash)

- Creator: Olha Vilkha
- Source: https://unsplash.com/photos/a-wax-stamp-sitting-on-top-of-a-piece-of-paper-94veBM1K1UI
- Licence: Unsplash License (https://unsplash.com/license)
- Downloaded: 2026-11-30
- Attribution: Photo by Olha Vilkha on Unsplash (not required)
- Permitted usage: Unsplash License: free to use, copy, modify and distribute, including commercially, without permission or attribution; may not be sold unaltered or used to build a competing image service.
- Size: 2938482 bytes original, 64772 bytes optimised
- Modifications: Wax seal cut out to a transparent background (hue/saturation segmentation, hole fill, 1px feathered edge), cropped square, resized to 360px, WebP with alpha, metadata stripped. Tint variants recoloured with a luminance gradient map to the palette: maroon #641D35, forest #203B30, champagne gold #D3B477.
- Files: `public/assets/seals/seal-maroon-floral.webp`, `public/assets/seals/seal-tint-maroon.webp`, `public/assets/seals/seal-tint-green.webp`, `public/assets/seals/seal-tint-gold.webp`

## Wax seal photo: red wax seal with clasped hands and stars (Unsplash)

- Creator: SHAN LU
- Source: https://unsplash.com/photos/round-brown-stamp-_IBWeoe1VAA
- Licence: Unsplash License (https://unsplash.com/license)
- Downloaded: 2026-11-30
- Attribution: Photo by SHAN LU on Unsplash (not required)
- Permitted usage: Unsplash License: free to use, copy, modify and distribute, including commercially, without permission or attribution; may not be sold unaltered or used to build a competing image service.
- Size: 1448242 bytes original, 34266 bytes optimised
- Modifications: Wax seal cut out to a transparent background (hue/saturation segmentation, hole fill, 1px feathered edge), cropped square, resized to 360px, WebP with alpha, metadata stripped.
- Files: `public/assets/seals/seal-red-hands.webp`

## FR-631136102 Pascal Scio Cui Credidi Wax Seal (Blaise Pascal's seal, red wax)

- Creator: Clermont Auvergne Metropole
- Source: https://commons.wikimedia.org/wiki/File:FR-631136102_Pascal_Scio_Cui_Credidi_Wax_Seal.jpg
- Licence: CC BY-SA 4.0 (https://creativecommons.org/licenses/by-sa/4.0/)
- Downloaded: 2026-11-30
- Attribution: "FR-631136102 Pascal Scio Cui Credidi Wax Seal" by Clermont Auvergne Metropole, CC BY-SA 4.0, via Wikimedia Commons; cut out and resized (adaptation also CC BY-SA 4.0)
- Permitted usage: CC BY-SA 4.0: use and adapt with attribution; adaptations must be shared under the same licence and changes indicated.
- Size: 293326 bytes original, 18054 bytes optimised
- Modifications: 960px Commons thumbnail. Wax seal cut out to a transparent background (hue/saturation segmentation, hole fill, 1px feathered edge), cropped square, resized to 360px, WebP with alpha, metadata stripped.
- Files: `public/assets/seals/seal-red-pascal.webp`

## 1842 wax seal of hat maker guild in Sombor

- Creator: Unknown (scanned by Ravnoplov)
- Source: https://commons.wikimedia.org/wiki/File:1842_wax_seal_of_hat_maker_guild_in_Sombor.jpg
- Licence: Public domain (https://creativecommons.org/publicdomain/mark/1.0/)
- Downloaded: 2026-11-30
- Attribution: 1842 wax seal of hat maker guild in Sombor, public domain, via Wikimedia Commons
- Permitted usage: Public domain: no copyright restrictions; free to use and modify.
- Size: 438324 bytes original, 42332 bytes optimised
- Modifications: 960px Commons thumbnail. Wax seal cut out to a transparent background (hue/saturation segmentation, hole fill, 1px feathered edge), cropped square, resized to 360px, WebP with alpha, metadata stripped.
- Files: `public/assets/seals/seal-red-guild-1842.webp`

## Late 18th century wax seal from municipality Sonta in Vojvodina

- Creator: Unknown author
- Source: https://commons.wikimedia.org/wiki/File:Late_18th_century_wax_seal_from_municipality_Sonta_in_Vojvodina.jpg
- Licence: Public domain (https://creativecommons.org/publicdomain/mark/1.0/)
- Downloaded: 2026-11-30
- Attribution: Late 18th century wax seal from Sonta, public domain, via Wikimedia Commons
- Permitted usage: Public domain: no copyright restrictions; free to use and modify.
- Size: 335199 bytes original, 32370 bytes optimised
- Modifications: 960px Commons thumbnail. Wax seal cut out to a transparent background (hue/saturation segmentation, hole fill, 1px feathered edge), cropped square, resized to 360px, WebP with alpha, metadata stripped.
- Files: `public/assets/seals/seal-vermilion-sonta.webp`

## Blank beige textured parchment paper (Unsplash)

- Creator: Safwan Thottoli
- Source: https://unsplash.com/photos/blank-beige-textured-parchment-paper-FZBoZOmI9hs
- Licence: Unsplash License (https://unsplash.com/license)
- Downloaded: 2026-11-30
- Attribution: Photo by Safwan Thottoli on Unsplash (not required)
- Permitted usage: Unsplash License: free to use, copy, modify and distribute, including commercially, without permission or attribution; may not be sold unaltered or used to build a competing image service.
- Size: 644552 bytes original, 78673 bytes optimised
- Modifications: Illumination flattened (luminance only), centre square, made seamlessly tileable (half-offset blend), 1024px; WebP q78 + JPEG fallback, metadata stripped.
- Files: `public/assets/paper/parchment.webp`, `public/assets/paper/parchment.jpg`

## Light beige paper with fibrous texture (Unsplash)

- Creator: Kiwihug
- Source: https://unsplash.com/photos/beige-paper-with-fibrous-texture-3gifzboyZk0
- Licence: Unsplash License (https://unsplash.com/license)
- Downloaded: 2026-11-30
- Attribution: Photo by Kiwihug on Unsplash (not required)
- Permitted usage: Unsplash License: free to use, copy, modify and distribute, including commercially, without permission or attribution; may not be sold unaltered or used to build a competing image service.
- Size: 1318582 bytes original, 131932 bytes optimised
- Modifications: Illumination flattened, centre square, tileable, 1024px; WebP + JPEG, metadata stripped.
- Files: `public/assets/paper/letter-yellowed.webp`, `public/assets/paper/letter-yellowed.jpg`

## Plain beige cardboard / recycled paper texture (Unsplash)

- Creator: Kiwihug
- Source: https://unsplash.com/photos/plain-beige-cardboard-or-recycled-paper-texture-qv05FvdE26k
- Licence: Unsplash License (https://unsplash.com/license)
- Downloaded: 2026-11-30
- Attribution: Photo by Kiwihug on Unsplash (not required)
- Permitted usage: Unsplash License: free to use, copy, modify and distribute, including commercially, without permission or attribution; may not be sold unaltered or used to build a competing image service.
- Size: 1546224 bytes original, 200842 bytes optimised
- Modifications: Illumination flattened, centre square, tileable, 1024px; WebP + JPEG, metadata stripped.
- Files: `public/assets/paper/card-stock.webp`, `public/assets/paper/card-stock.jpg`

## An old paper with a grungy background (Unsplash)

- Creator: Annie Spratt
- Source: https://unsplash.com/photos/an-old-paper-with-a-grungy-background-yorwIcw6IR0
- Licence: Unsplash License (https://unsplash.com/license)
- Downloaded: 2026-11-30
- Attribution: Photo by Annie Spratt on Unsplash (not required)
- Permitted usage: Unsplash License: free to use, copy, modify and distribute, including commercially, without permission or attribution; may not be sold unaltered or used to build a competing image service.
- Size: 459397 bytes original, 236984 bytes optimised
- Modifications: Full sheet resized to 1600x1450; WebP + JPEG, metadata stripped.
- Files: `public/assets/paper/aged-sheet.webp`, `public/assets/paper/aged-sheet.jpg`

## An old piece of paper with torn edges (tea-stained sheet) (Unsplash)

- Creator: Heather Green
- Source: https://unsplash.com/photos/an-old-piece-of-paper-with-torn-edges-sJAhA7oAkeY
- Licence: Unsplash License (https://unsplash.com/license)
- Downloaded: 2026-11-30
- Attribution: Photo by Heather Green on Unsplash (not required)
- Permitted usage: Unsplash License: free to use, copy, modify and distribute, including commercially, without permission or attribution; may not be sold unaltered or used to build a competing image service.
- Size: 880507 bytes original, 209092 bytes optimised
- Modifications: Bottom strip (background beyond the paper edge) cropped off, resized to 1200px wide; WebP + JPEG, metadata stripped.
- Files: `public/assets/paper/stained-sheet.webp`, `public/assets/paper/stained-sheet.jpg`

## A piece of lined paper with red lines (Unsplash)

- Creator: Heather Green
- Source: https://unsplash.com/photos/a-piece-of-lined-paper-with-red-lines-hKfKmfvPY44
- Licence: Unsplash License (https://unsplash.com/license)
- Downloaded: 2026-11-30
- Attribution: Photo by Heather Green on Unsplash (not required)
- Permitted usage: Unsplash License: free to use, copy, modify and distribute, including commercially, without permission or attribution; may not be sold unaltered or used to build a competing image service.
- Size: 915127 bytes original, 160134 bytes optimised
- Modifications: Cropped to 3:4, resized to 1200x1600, white balance shifted to a yellowed ledger tone (ruling kept); WebP + JPEG, metadata stripped.
- Files: `public/assets/paper/lined-ledger.webp`, `public/assets/paper/lined-ledger.jpg`

## Old creased blank paper texture (Unsplash)

- Creator: Heather Green
- Source: https://unsplash.com/photos/old-creased-blank-paper-texture-3ch06Zm4bV0
- Licence: Unsplash License (https://unsplash.com/license)
- Downloaded: 2026-11-30
- Attribution: Photo by Heather Green on Unsplash (not required)
- Permitted usage: Unsplash License: free to use, copy, modify and distribute, including commercially, without permission or attribution; may not be sold unaltered or used to build a competing image service.
- Size: 892509 bytes original, 501464 bytes optimised
- Modifications: creased-sheet: resized to 1200px wide and warmed. overlay-fold-creases: darkness relative to local paper converted to alpha (paper white transparent), single crease colour, edges feathered.
- Files: `public/assets/paper/creased-sheet.webp`, `public/assets/paper/creased-sheet.jpg`, `public/assets/paper/overlay-fold-creases.webp`

## A group of rings sitting on top of a white surface (coffee rings) (Unsplash)

- Creator: Glen Carrie
- Source: https://unsplash.com/photos/Sgsl-RlI9Dg
- Licence: Unsplash License (https://unsplash.com/license)
- Downloaded: 2026-11-30
- Attribution: Photo by Glen Carrie on Unsplash (not required)
- Permitted usage: Unsplash License: free to use, copy, modify and distribute, including commercially, without permission or attribution; may not be sold unaltered or used to build a competing image service.
- Size: 262151 bytes original, 45432 bytes optimised
- Modifications: Converted to a multiply-friendly overlay: darkness relative to the local paper level becomes alpha (paper white fully transparent), single stain colour, low-level noise removed, edges feathered; WebP with alpha.
- Files: `public/assets/paper/overlay-coffee-rings.webp`

## A couple of rings sitting on top of a piece of paper (coffee rings) (Unsplash)

- Creator: Glen Carrie
- Source: https://unsplash.com/photos/feWpBrd3TT8
- Licence: Unsplash License (https://unsplash.com/license)
- Downloaded: 2026-11-30
- Attribution: Photo by Glen Carrie on Unsplash (not required)
- Permitted usage: Unsplash License: free to use, copy, modify and distribute, including commercially, without permission or attribution; may not be sold unaltered or used to build a competing image service.
- Size: 626153 bytes original, 49254 bytes optimised
- Modifications: Converted to a multiply-friendly overlay: darkness relative to the local paper level becomes alpha (paper white fully transparent), single stain colour, low-level noise removed, edges feathered; WebP with alpha.
- Files: `public/assets/paper/overlay-coffee-rings-2.webp`

## Off-white paper with brown water stains (Unsplash)

- Creator: Annie Spratt
- Source: https://unsplash.com/photos/off-white-paper-with-brown-stains-xvU-X0GV9-o
- Licence: Unsplash License (https://unsplash.com/license)
- Downloaded: 2026-11-30
- Attribution: Photo by Annie Spratt on Unsplash (not required)
- Permitted usage: Unsplash License: free to use, copy, modify and distribute, including commercially, without permission or attribution; may not be sold unaltered or used to build a competing image service.
- Size: 602022 bytes original, 126810 bytes optimised
- Modifications: Converted to a multiply-friendly overlay: darkness relative to the local paper level becomes alpha (paper white fully transparent), single stain colour, low-level noise removed, edges feathered; WebP with alpha.
- Files: `public/assets/paper/overlay-water-stain.webp`

## Light beige paper texture with small dark specks (Unsplash)

- Creator: Ayush Design
- Source: https://unsplash.com/photos/light-beige-paper-texture-aWBT9CO386c
- Licence: Unsplash License (https://unsplash.com/license)
- Downloaded: 2026-11-30
- Attribution: Photo by Ayush Design on Unsplash (not required)
- Permitted usage: Unsplash License: free to use, copy, modify and distribute, including commercially, without permission or attribution; may not be sold unaltered or used to build a competing image service.
- Size: 487677 bytes original, 44520 bytes optimised
- Modifications: Converted to a multiply-friendly overlay: darkness relative to the local paper level becomes alpha (paper white fully transparent), single stain colour, low-level noise removed, edges feathered; WebP with alpha. Specks recoloured foxing brown #7A4E2C; tileable 1024px.
- Files: `public/assets/paper/overlay-foxing.webp`

## Ink blot and spatter on paper (Unsplash)

- Creator: FIA YANG
- Source: https://unsplash.com/photos/35QSeYHlMr8
- Licence: Unsplash License (https://unsplash.com/license)
- Downloaded: 2026-11-30
- Attribution: Photo by FIA YANG on Unsplash (not required)
- Permitted usage: Unsplash License: free to use, copy, modify and distribute, including commercially, without permission or attribution; may not be sold unaltered or used to build a competing image service.
- Size: 339855 bytes original, 82502 bytes optimised
- Modifications: Upper blot and spatter cropped. Converted to a multiply-friendly overlay: darkness relative to the local paper level becomes alpha (paper white fully transparent), single stain colour, low-level noise removed, edges feathered; WebP with alpha. Ink colour #1B1712.
- Files: `public/assets/paper/overlay-ink-blot.webp`

## Scattered dark particles on a light background (Unsplash)

- Creator: Linus Belanger
- Source: https://unsplash.com/photos/scattered-dark-particles-on-a-light-background-TfD8K-fChbA
- Licence: Unsplash License (https://unsplash.com/license)
- Downloaded: 2026-11-30
- Attribution: Photo by Linus Belanger on Unsplash (not required)
- Permitted usage: Unsplash License: free to use, copy, modify and distribute, including commercially, without permission or attribution; may not be sold unaltered or used to build a competing image service.
- Size: 518854 bytes original, 10588 bytes optimised
- Modifications: Centre square to 512px, dark specks to alpha (multiply-friendly), seamlessly tileable.
- Files: `public/assets/paper/grain.webp`

## Dark surface with scratches and dust particles (Unsplash)

- Creator: mehdi shafaei
- Source: https://unsplash.com/photos/scratched-black-surface-texture-TDqtIst6SNg
- Licence: Unsplash License (https://unsplash.com/license)
- Downloaded: 2026-11-30
- Attribution: Photo by mehdi shafaei on Unsplash (not required)
- Permitted usage: Unsplash License: free to use, copy, modify and distribute, including commercially, without permission or attribution; may not be sold unaltered or used to build a competing image service.
- Size: 883219 bytes original, 112650 bytes optimised
- Modifications: Centre square to 512px, light dust and scratches to alpha (ivory colour, for dark screens with normal or screen blending), seamlessly tileable.
- Files: `public/assets/paper/grain-light.webp`

## Ordnance Survey Old Series sheet 90, Southport (Formby and Sefton coast)

- Creator: Great Britain. Ordnance Survey (Mudge, Colby et al.); scan via David Rumsey Map Collection / Internet Archive
- Source: https://commons.wikimedia.org/wiki/File:90._Southport._(IA_dr_90-southport-6916094).jpg
- Licence: Public domain (https://creativecommons.org/publicdomain/mark/1.0/)
- Downloaded: 2026-11-30
- Attribution: Ordnance Survey Old Series sheet 90 (Southport), 19th century, public domain, via Wikimedia Commons (scan: David Rumsey Map Collection)
- Permitted usage: Public domain: no copyright restrictions; free to use and modify.
- Size: 31085731 bytes original, 273952 bytes optimised
- Modifications: 3840px Commons thumbnail; cropped to the Formby Point, Altcar, Ince Blundell, Crosby and Sefton coast; resized to 890x1200; WebP q78.
- Files: `public/assets/ephemera/map-coast-os90.webp`

## Penny Black, block of four (1840)

- Creator: William Wyon (engraved die); The Metropolitan Museum of Art 2002.236.1
- Source: https://www.metmuseum.org/art/collection/search/211407
- Licence: CC0 1.0 (The Met Open Access, public domain) (https://creativecommons.org/publicdomain/zero/1.0/)
- Downloaded: 2026-11-30
- Attribution: The Metropolitan Museum of Art, Gift of Assunta Sommella Peluso, Ada Peluso, and Romano I. Peluso, in memory of Ignazio Peluso, 2002 (Open Access)
- Permitted usage: The Met Open Access: public-domain artwork images released under CC0; free to use, modify and distribute for any purpose.
- Size: 4373499 bytes original, 85136 bytes optimised
- Modifications: Single stamp (B-D) cropped from the block, resized to 600px tall, WebP.
- Files: `public/assets/ephemera/stamp-penny-black.webp`

## Two Penny Blue, block of four (1840)

- Creator: William Wyon; The Metropolitan Museum of Art
- Source: https://www.metmuseum.org/art/collection/search/211425
- Licence: CC0 1.0 (The Met Open Access, public domain) (https://creativecommons.org/publicdomain/zero/1.0/)
- Downloaded: 2026-11-30
- Attribution: The Metropolitan Museum of Art, Gift of the Peluso family, 2002 (Open Access)
- Permitted usage: The Met Open Access: public-domain artwork images released under CC0; free to use, modify and distribute for any purpose.
- Size: 517011 bytes original, 51478 bytes optimised
- Modifications: Single stamp (M-E) cropped, resized to 600px tall, WebP.
- Files: `public/assets/ephemera/stamp-twopenny-blue.webp`

## Penny Red-Brown, block of twelve (1841)

- Creator: William Wyon; The Metropolitan Museum of Art
- Source: https://www.metmuseum.org/art/collection/search/211423
- Licence: CC0 1.0 (The Met Open Access, public domain) (https://creativecommons.org/publicdomain/zero/1.0/)
- Downloaded: 2026-11-30
- Attribution: The Metropolitan Museum of Art, Gift of the Peluso family, 2002 (Open Access)
- Permitted usage: The Met Open Access: public-domain artwork images released under CC0; free to use, modify and distribute for any purpose.
- Size: 322644 bytes original, 15534 bytes optimised
- Modifications: Single stamp (Q-I) cropped at native size (296x346; source scan is small), WebP.
- Files: `public/assets/ephemera/stamp-penny-red.webp`

## Penny Red with black Maltese Cross cancellation (1841)

- Creator: Charles and Frederick Heath (engravers); crop by User:WissensDurster
- Source: https://commons.wikimedia.org/wiki/File:Penny_Red_Black_Maltese_Cross.png
- Licence: Public domain (https://creativecommons.org/publicdomain/mark/1.0/)
- Downloaded: 2026-11-30
- Attribution: Penny Red Black Maltese Cross, public domain, via Wikimedia Commons
- Permitted usage: Public domain: no copyright restrictions; free to use and modify.
- Size: 2818667 bytes original, 110182 bytes optimised
- Modifications: 960px Commons thumbnail, white margin trimmed, resized to 600px, WebP.
- Files: `public/assets/ephemera/stamp-penny-red-maltese-cancel.webp`

## Great Britain 1840 1d Mulready envelope postmarked Leicester 4 May 1840

- Creator: Design: William Mulready; engraving: John Thompson (Smithsonian National Postal Museum)
- Source: https://commons.wikimedia.org/wiki/File:Great_Britain_1840_1d_Mulready_envelope_postmarked_Leicester_4_May_1840.jpg
- Licence: Public domain (https://creativecommons.org/publicdomain/mark/1.0/)
- Downloaded: 2026-11-30
- Attribution: Mulready envelope postmarked Leicester 1840, public domain, via Wikimedia Commons (Smithsonian National Postal Museum)
- Permitted usage: Public domain: no copyright restrictions; free to use and modify.
- Size: 1291617 bytes original, 18648 bytes optimised
- Modifications: 1920px Commons thumbnail; the red Maltese Cross cancellation lifted off the envelope (red-ink hue mask to alpha, single red #B03428), WebP with alpha.
- Files: `public/assets/ephemera/postmark-maltese-cross.webp`

## Penny Black cover, first ever First Day Cover from 6th May 1840

- Creator: General Post Office
- Source: https://commons.wikimedia.org/wiki/File:Penny_Black_cover,_first_ever_First_Day_Cover_from_6th_May_1840.jpg
- Licence: Public domain (https://creativecommons.org/publicdomain/mark/1.0/)
- Downloaded: 2026-11-30
- Attribution: Penny Black first day cover 1840, public domain, via Wikimedia Commons
- Permitted usage: Public domain: no copyright restrictions; free to use and modify.
- Size: 784642 bytes original, 24108 bytes optimised
- Modifications: 1280px Commons thumbnail resized to 900px wide, WebP q78.
- Files: `public/assets/ephemera/cover-penny-black-1840.webp`

## Benefit Ticket for Joe Miller (Theatre Royal, Drury Lane)

- Creator: Samuel Ireland (etcher), after William Hogarth; The Metropolitan Museum of Art 17.3.2746
- Source: https://www.metmuseum.org/art/collection/search/396306
- Licence: CC0 1.0 (The Met Open Access, public domain) (https://creativecommons.org/publicdomain/zero/1.0/)
- Downloaded: 2026-11-30
- Attribution: The Metropolitan Museum of Art, Harris Brisbane Dick Fund, 1917 (Open Access)
- Permitted usage: The Met Open Access: public-domain artwork images released under CC0; free to use, modify and distribute for any purpose.
- Size: 3697434 bytes original, 78276 bytes optimised
- Modifications: Trimmed, resized to 600px wide, WebP.
- Files: `public/assets/ephemera/ticket-drury-lane.webp`

## Ladies' Ticket of Admission to the Annual Caledonian Ball (1824)

- Creator: Asher Brown Durand; The Metropolitan Museum of Art 30.15.51
- Source: https://www.metmuseum.org/art/collection/search/394439
- Licence: CC0 1.0 (The Met Open Access, public domain) (https://creativecommons.org/publicdomain/zero/1.0/)
- Downloaded: 2026-11-30
- Attribution: The Metropolitan Museum of Art, Gift of Mrs. Frederic F. Durand, 1930 (Open Access)
- Permitted usage: The Met Open Access: public-domain artwork images released under CC0; free to use, modify and distribute for any purpose.
- Size: 3035818 bytes original, 29798 bytes optimised
- Modifications: Trimmed, resized to 600px wide, WebP.
- Files: `public/assets/ephemera/ticket-caledonian-ball.webp`

## Christmas card: 'Buy my holly green and gay' (robin with holly cart, 1874)

- Creator: Anonymous; The Metropolitan Museum of Art 1981.1138.838
- Source: https://www.metmuseum.org/art/collection/search/768558
- Licence: CC0 1.0 (The Met Open Access, public domain) (https://creativecommons.org/publicdomain/zero/1.0/)
- Downloaded: 2026-11-30
- Attribution: The Metropolitan Museum of Art, Gift of Mrs. Richard Riddell, 1981 (Open Access)
- Permitted usage: The Met Open Access: public-domain artwork images released under CC0; free to use, modify and distribute for any purpose.
- Size: 1569167 bytes original, 45410 bytes optimised
- Modifications: Trimmed, resized to 600px wide, WebP.
- Files: `public/assets/ephemera/card-robin-holly.webp`

## Merry Christmas and Happy New Year (Christmas pudding), New Years 1890 series (N227)

- Creator: Kinney Brothers Tobacco Company; The Met, Jefferson R. Burdick Collection
- Source: https://www.metmuseum.org/art/collection/search/726900
- Licence: CC0 1.0 (The Met Open Access, public domain) (https://creativecommons.org/publicdomain/zero/1.0/)
- Downloaded: 2026-11-30
- Attribution: The Metropolitan Museum of Art, The Jefferson R. Burdick Collection, Gift of Jefferson R. Burdick (Open Access)
- Permitted usage: The Met Open Access: public-domain artwork images released under CC0; free to use, modify and distribute for any purpose.
- Size: 170397 bytes original, 25916 bytes optimised
- Modifications: Trimmed, resized to 600px wide, WebP.
- Files: `public/assets/ephemera/card-christmas-pudding.webp`

## Happy New Year, Mr. Holly and Miss Mistletoe, New Years 1890 series (N227)

- Creator: Kinney Brothers Tobacco Company; The Met, Jefferson R. Burdick Collection
- Source: https://www.metmuseum.org/art/collection/search/726843
- Licence: CC0 1.0 (The Met Open Access, public domain) (https://creativecommons.org/publicdomain/zero/1.0/)
- Downloaded: 2026-11-30
- Attribution: The Metropolitan Museum of Art, The Jefferson R. Burdick Collection, Gift of Jefferson R. Burdick (Open Access)
- Permitted usage: The Met Open Access: public-domain artwork images released under CC0; free to use, modify and distribute for any purpose.
- Size: 201750 bytes original, 31138 bytes optimised
- Modifications: Trimmed, resized to 600px wide, WebP.
- Files: `public/assets/ephemera/card-holly-mistletoe.webp`

## Chamberlain's key (gilt, 18th century)

- Creator: Unknown maker; The Metropolitan Museum of Art 87.11.637
- Source: https://www.metmuseum.org/art/collection/search/187104
- Licence: CC0 1.0 (The Met Open Access, public domain) (https://creativecommons.org/publicdomain/zero/1.0/)
- Downloaded: 2026-11-30
- Attribution: The Metropolitan Museum of Art, Gift of Henry G. Marquand, 1887 (Open Access)
- Permitted usage: The Met Open Access: public-domain artwork images released under CC0; free to use, modify and distribute for any purpose.
- Size: 1885223 bytes original, 25766 bytes optimised
- Modifications: Cut out from the grey studio background (saturation mask, 1px feather), cropped, resized to 600px tall, WebP with alpha.
- Files: `public/assets/ephemera/key-gilt.webp`

## A bundle of twine on a white background (raffia knot) (Unsplash)

- Creator: Jurga Ka
- Source: https://unsplash.com/photos/_l-bUC-1HqU
- Licence: Unsplash License (https://unsplash.com/license)
- Downloaded: 2026-11-30
- Attribution: Photo by Jurga Ka on Unsplash (not required)
- Permitted usage: Unsplash License: free to use, copy, modify and distribute, including commercially, without permission or attribution; may not be sold unaltered or used to build a competing image service.
- Size: 231632 bytes original, 31784 bytes optimised
- Modifications: Cut out from the white background (saturation mask), cut ends faded out, resized to 600px wide, WebP with alpha.
- Files: `public/assets/ephemera/twine-knot.webp`

## Game-icons.net object icons (32 icons via @iconify-json/game-icons)

- Creator: Lorc, Delapouite and Game-icons.net contributors
- Source: https://game-icons.net (npm @iconify-json/game-icons 1.2.4)
- Licence: CC BY 3.0 (https://creativecommons.org/licenses/by/3.0/)
- Downloaded: 2026-12-01
- Attribution: Icons by Lorc, Delapouite and contributors, from game-icons.net, licensed under CC BY 3.0.
- Permitted usage: Use and adapt with attribution.
- Size: 0 bytes original, 0 bytes optimised
- Modifications: Only the icons used are extracted at build time (scripts/gen-icons.mjs); rendered in a single colour.
- Files: `src/components/icons.generated.ts`

## Phosphor interface icons (12 icons via @iconify-json/ph)

- Creator: Phosphor Icons (Helena Zhang and Tobias Fried)
- Source: https://phosphoricons.com (npm @iconify-json/ph 1.2.2)
- Licence: MIT (https://github.com/phosphor-icons/core/blob/main/LICENSE)
- Downloaded: 2026-12-01
- Attribution: Phosphor Icons, MIT License.
- Permitted usage: MIT: use, copy, modify with the notice included.
- Size: 0 bytes original, 0 bytes optimised
- Modifications: Only the icons used are extracted at build time (scripts/gen-icons.mjs).
- Files: `src/components/icons.generated.ts`

## Village still (render of the Kenney Holiday Kit village)

- Creator: Rendered in this project from Kenney Holiday Kit models (Kenney, CC0)
- Source: https://kenney.nl/assets/holiday-kit
- Licence: CC0 1.0 (https://creativecommons.org/publicdomain/zero/1.0/)
- Downloaded: 2026-12-01
- Attribution: Models by Kenney (kenney.nl), CC0.
- Permitted usage: Any use.
- Size: 0 bytes original, 91964 bytes optimised
- Modifications: Screenshot of the site's own Three.js village scene, used as the no-3D fallback image.
- Files: `/assets/textures/village-still.webp`

## Engagement ring on white cloth (rose-gold solitaire) (Unsplash)

- Creator: Micah & Sammie Chaffin
- Source: https://unsplash.com/photos/a-close-up-of-a-ring-on-a-white-cloth-hj1vdchQpy0
- Licence: Unsplash License (https://unsplash.com/license)
- Downloaded: 2026-12-01
- Attribution: Photo by Micah & Sammie Chaffin on Unsplash (not required)
- Permitted usage: Unsplash License: free to use, copy, modify and distribute, including commercially, without permission or attribution; may not be sold unaltered or used to build a competing image service.
- Size: 709765 bytes original, 41178 bytes optimised
- Modifications: Real photograph (Canon EOS 80D per Unsplash). Downloaded at 2400px wide; cropped to the ring (white-on-white, so kept as a rectangular photo rather than a cut-out), resized to 720x628, WebP quality 82.
- Files: `public/assets/objects/obj-ring-1.webp`

## Ring, 19th century, gold and diamonds (The Met 198724)

- Creator: Unknown maker; The Metropolitan Museum of Art
- Source: https://www.metmuseum.org/art/collection/search/198724
- Licence: CC0 1.0 (The Met Open Access, public domain) (https://creativecommons.org/publicdomain/zero/1.0/)
- Downloaded: 2026-12-01
- Attribution: The Metropolitan Museum of Art, Gift of Susan Dwight Bliss, 1941 (Open Access)
- Permitted usage: The Met Open Access: public-domain artwork images released under CC0; free to use, modify and distribute for any purpose.
- Size: 1261624 bytes original, 39676 bytes optimised
- Modifications: Cut out to a transparent background (background model + GrabCut, studio shadow suppressed, 1px feather), cropped, resized to 720x478 (long edge 720px max), WebP quality 82 with alpha.
- Files: `public/assets/objects/obj-ring-2.webp`

## Mantel clock, ca. 1791-1806 (The Met 204556)

- Creator: Firm of John and Myles Brockbanks (London); The Metropolitan Museum of Art
- Source: https://www.metmuseum.org/art/collection/search/204556
- Licence: CC0 1.0 (The Met Open Access, public domain) (https://creativecommons.org/publicdomain/zero/1.0/)
- Downloaded: 2026-12-01
- Attribution: The Metropolitan Museum of Art, Bequest of Bernard M. Baruch, 1965 (Open Access)
- Permitted usage: The Met Open Access: public-domain artwork images released under CC0; free to use, modify and distribute for any purpose.
- Size: 1849168 bytes original, 33324 bytes optimised
- Modifications: Cut out to a transparent background (background model + GrabCut, cast shadow to the right removed, 1px feather; the soft contact shadow between the feet is kept), cropped, resized to 433x720 (long edge 720px max), WebP quality 82 with alpha.
- Files: `public/assets/objects/obj-clock.webp`

## Music box (cylinder, six airs), Geneva, later 19th century (Auckland Museum 1998.60.252)

- Creator: Unknown maker; Auckland War Memorial Museum Tāmaki Paenga Hira
- Source: https://commons.wikimedia.org/wiki/File:Music_box_(AM_1998.60.252-1).jpg
- Licence: CC BY 4.0 (https://creativecommons.org/licenses/by/4.0/)
- Downloaded: 2026-12-01
- Attribution: "Music box (AM 1998.60.252-1)", Auckland War Memorial Museum Tāmaki Paenga Hira, CC BY 4.0, via Wikimedia Commons. Modified (cut out, cropped, resized).
- Permitted usage: CC BY 4.0: share and adapt for any purpose, with attribution, a link to the licence and an indication of changes.
- Size: 269452 bytes original, 86054 bytes optimised
- Modifications: Source is the 960px Commons thumbnail of the 1704x2272 original (2195728 bytes). Cut out to a transparent background (blue backdrop keyed out, blue shadow removed, museum number tag cropped off, 1px feather), cropped, resized to 720x708 (long edge 720px max), WebP quality 82 with alpha. The repertoire card inside the lid is legible only at full size.
- Files: `public/assets/objects/obj-music-box.webp`

## Key, second half 15th century, iron (The Met 463368)

- Creator: Unknown maker; The Metropolitan Museum of Art
- Source: https://www.metmuseum.org/art/collection/search/463368
- Licence: CC0 1.0 (The Met Open Access, public domain) (https://creativecommons.org/publicdomain/zero/1.0/)
- Downloaded: 2026-12-01
- Attribution: The Metropolitan Museum of Art, Rogers Fund, 1910 (Open Access)
- Permitted usage: The Met Open Access: public-domain artwork images released under CC0; free to use, modify and distribute for any purpose.
- Size: 701498 bytes original, 14238 bytes optimised
- Modifications: Cut out to a transparent background (background model + GrabCut, shadow suppressed, 1px feather), cropped, resized to 720x229 (long edge 720px max), WebP quality 82 with alpha.
- Files: `public/assets/objects/obj-house-key.webp`

## Christmas bauble (deep red with gold glitter stripes)

- Creator: Andy Mabbett
- Source: https://commons.wikimedia.org/wiki/File:Christmas_baubles_-_2022-01-02_-_Andy_Mabbett_-_01.jpg
- Licence: CC BY-SA 4.0 (https://creativecommons.org/licenses/by-sa/4.0/)
- Downloaded: 2026-12-01
- Attribution: "Christmas baubles - 2022-01-02 - Andy Mabbett - 01" by Andy Mabbett, CC BY-SA 4.0, via Wikimedia Commons. Modified (cut out, cropped, resized); the adapted file is also CC BY-SA 4.0.
- Permitted usage: CC BY-SA 4.0: share and adapt for any purpose, with attribution, a link to the licence, an indication of changes, and adaptations under the same licence.
- Size: 376626 bytes original, 57540 bytes optimised
- Modifications: Source is the 1280px Commons thumbnail of the 2592x3872 original (4363107 bytes). Cut out to a transparent background (blue backdrop keyed out, body fitted to an ellipse for a smooth rim, blue spill removed, 1.2px feather), cropped, resized to 602x720 (long edge 720px max), WebP quality 82 with alpha.
- Files: `public/assets/objects/obj-ornament.webp`

## Linen postcard of a beach under palm trees, 1938 (Tichnor Brothers No. 67)

- Creator: Tichnor Brothers, Inc. (Boston Public Library, Tichnor Brothers collection)
- Source: https://commons.wikimedia.org/wiki/File:Miami_Beach_-_Under_the_shady_palms_of_Lummus_Park_01.jpg
- Licence: Public domain (https://creativecommons.org/publicdomain/mark/1.0/)
- Downloaded: 2026-12-01
- Attribution: Tichnor Brothers, Inc., postcard, 1938; Boston Public Library, via Wikimedia Commons (public domain; credit not required)
- Permitted usage: Public domain: free to use, modify and distribute for any purpose.
- Size: 498731 bytes original, 142334 bytes optimised
- Modifications: Source is the 1280px Commons thumbnail of the 1580x1022 original. The printed caption band along the top (which names the place) was cropped off, along with the edges, so no text remains; resized to 720x480, WebP quality 82. Rectangular, no alpha.
- Files: `public/assets/objects/obj-postcard.webp`

## Envelope with red wax seal, 12 January 1842 (Henry W. L. Dana papers, LONG 17314)

- Creator: Anna E. Ticknor (1823-1896); scan by the National Park Service, Longfellow House-Washington's Headquarters NHS (NPGallery)
- Source: https://commons.wikimedia.org/wiki/File:Anna_E._Ticknor_to_Sarah_(Watson)_Dana,_12_January_1842_(0f8e28c4-7ff2-42a6-a926-76e9e254d882).jpg
- Licence: Public domain (https://creativecommons.org/publicdomain/mark/1.0/)
- Downloaded: 2026-12-01
- Attribution: Envelope, Anna E. Ticknor to Sarah (Watson) Dana, 1842; National Park Service (NPGallery), via Wikimedia Commons (public domain; credit not required)
- Permitted usage: Public domain: free to use, modify and distribute for any purpose.
- Size: 136545 bytes original, 29838 bytes optimised
- Modifications: Source is the 1280px Commons thumbnail (original 1771x1290, 389159 bytes). Pencilled archive number in the lower-right corner removed by inpainting; Cut out to a transparent background (white scan background removed, 1px feather), cropped, resized to 720x487 (long edge 720px max), WebP quality 82 with alpha.
- Files: `public/assets/objects/obj-invitation.webp`

## Bundle of old letters tied with string (Unsplash)

- Creator: Joanna Kosinska
- Source: https://unsplash.com/photos/B6yDtYs2IgY
- Licence: Unsplash License (https://unsplash.com/license)
- Downloaded: 2026-12-01
- Attribution: Photo by Joanna Kosinska on Unsplash (not required)
- Permitted usage: Unsplash License: free to use, copy, modify and distribute, including commercially, without permission or attribution; may not be sold unaltered or used to build a competing image service.
- Size: 245320 bytes original, 37388 bytes optimised
- Modifications: Real photograph (Nikon D750 per Unsplash), downloaded at 2000px wide. Cut out to a transparent background (hand-traced outline refined with GrabCut; pen, inkwell and photographs excluded, 1px feather), cropped, resized to 720x563 (long edge 720px max), WebP quality 82 with alpha.
- Files: `public/assets/objects/obj-letters.webp`

## 19th-century doll's house, The Higgins Bedford

- Creator: Simon Speed
- Source: https://commons.wikimedia.org/wiki/File:DollsHouseHiggins.JPG
- Licence: CC0 1.0 (https://creativecommons.org/publicdomain/zero/1.0/)
- Downloaded: 2026-12-01
- Attribution: "DollsHouseHiggins" by Simon Speed, CC0, via Wikimedia Commons (credit not required)
- Permitted usage: CC0 1.0: no rights reserved; free to use, modify and distribute for any purpose.
- Size: 339669 bytes original, 58410 bytes optimised
- Modifications: Source is the 1280px Commons thumbnail of the 2352x2784 original (2912780 bytes). Photographed in a museum case; Cut out to a transparent background (hand-traced outline refined with GrabCut, display case and fire extinguisher behind removed, a white museum label dot on the roof inpainted, 1px feather), cropped, resized to 598x720 (long edge 720px max), WebP quality 82 with alpha.
- Files: `public/assets/objects/house/h-front.webp`

## Brass fox-head door knocker on a green door (Pexels)

- Creator: Petra Nesti
- Source: https://www.pexels.com/photo/artistic-fox-head-door-knocker-on-green-door-32385270/
- Licence: Pexels License (https://www.pexels.com/license/)
- Downloaded: 2026-12-01
- Attribution: Photo by Petra Nesti on Pexels (not required)
- Permitted usage: Pexels License: free to use and modify without attribution; may not be sold unaltered, used to imply endorsement, or redistributed as a stock-photo service.
- Size: 464373 bytes original, 37500 bytes optimised
- Modifications: Downloaded at 1800px wide (original 3735x4980). Cut out to a transparent background (warm brass keyed against the green door with GrabCut, green spill removed, 1px feather), cropped, resized to 295x720 (long edge 720px max), WebP quality 82 with alpha.
- Files: `public/assets/objects/house/h-front-detail.webp`

## Wooden picket gate in a hedge archway (Pexels)

- Creator: Kelly (pexels.com/@kelly)
- Source: https://www.pexels.com/photo/garden-pathway-through-hedge-archway-28541796/
- Licence: Pexels License (https://www.pexels.com/license/)
- Downloaded: 2026-12-01
- Attribution: Photo by Kelly on Pexels (not required)
- Permitted usage: Pexels License: free to use and modify without attribution; may not be sold unaltered, used to imply endorsement, or redistributed as a stock-photo service.
- Size: 779605 bytes original, 138526 bytes optimised
- Modifications: Real photograph (Fujifilm X100VI per Pexels), downloaded at 1400px wide (original 5152x7728). Cropped, resized to 552x720, WebP quality 82. Rectangular, no alpha.
- Files: `public/assets/objects/house/h-back.webp`

## Gloves (Finland), ca. 1875 (Cooper Hewitt 18407111)

- Creator: Unknown maker; Cooper Hewitt, Smithsonian Design Museum (catalogue photo)
- Source: https://commons.wikimedia.org/wiki/File:Gloves_(Finland),_ca._1875_(CH_18407111).jpg
- Licence: Public domain (https://creativecommons.org/publicdomain/zero/1.0/)
- Downloaded: 2026-12-01
- Attribution: Gloves (Finland), ca. 1875, Cooper Hewitt, Smithsonian Design Museum, via Wikimedia Commons (public domain; credit not required)
- Permitted usage: Public domain: free to use, modify and distribute for any purpose.
- Size: 491764 bytes original, 74778 bytes optimised
- Modifications: Source is the 1280px Commons thumbnail of the 4096x3895 original. Only the right-hand glove of the pair kept; Cut out to a transparent background (background model + GrabCut, neutral shadows under the fingertips removed, 1px feather), cropped, resized to 388x720 (long edge 720px max), WebP quality 82 with alpha.
- Files: `public/assets/objects/house/h-back-detail.webp`

## Stone chimneys on a snow-covered roof, Friburge, Savoie

- Creator: Rémih
- Source: https://commons.wikimedia.org/wiki/File:Friburge_winter_33.jpg
- Licence: CC BY-SA 4.0 (https://creativecommons.org/licenses/by-sa/4.0/)
- Downloaded: 2026-12-01
- Attribution: "Friburge winter 33" by Rémih, CC BY-SA 4.0, via Wikimedia Commons. Modified (cropped, resized); the adapted file is also CC BY-SA 4.0.
- Permitted usage: CC BY-SA 4.0: share and adapt for any purpose, with attribution, a link to the licence, an indication of changes, and adaptations under the same licence.
- Size: 268474 bytes original, 42458 bytes optimised
- Modifications: Source is the 1280px Commons thumbnail of the 5184x3888 original (7336182 bytes). Cropped to the gable and chimneys, resized to 720x563, WebP quality 82. Rectangular, no alpha.
- Files: `public/assets/objects/house/h-roof.webp`
