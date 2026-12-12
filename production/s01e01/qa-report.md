# S01E01 · QA report (animatic render, 12 Dec 2026)

**Deliverable tested:** `renders/s01e01/KZCC_S01E01_The_Card_That_Flew_Away_ANIMATIC.mp4`
SHA-256 `e995b5f45e7bd98cbee9f4cf9b58f6b637b9262698dfe919f6a7dc0e4cebcddf`
**Verdict:** The story, timing, framing and mute comprehension pass. **Not releasable as a final master**: all seven approved-artwork slots are missing, so every character, prop and logo shot is PENDING.

## 1. Technical and playback

| Check | Result |
|---|---|
| Container / codec | MP4, H.264 High, yuv420p (plays on iOS, Android and web) ✅ |
| Resolution / frame rate | 1080 × 1920, 30/1 constant ✅ |
| Duration / frames | 38.000 s, 1,140 frames, decoded and counted with ffprobe ✅ (target 35–45 s) |
| Full decode | `ffmpeg -v error -i … -f null -` finished with no errors ✅ |
| Audio | None (silent master, as allowed by the brief) ✅ |
| Frozen stretches (`freezedetect`, ≥0.75 s) | None. The first render had a 1.0 s hold on the thought bubble and a 2.9 s hold on the end card; both now have motion, confirmed after the re-render ✅ |
| Bitrate / size | ~5.0 Mb/s, 23.9 MB ✅ |
| HyperFrames `check` (lint, runtime, layout, motion, WCAG contrast) | **Passed.** The only remaining warning is `film_silent`, which is intentional ✅ |

## 2. Clipping and safe zones
- **Fixed:** the ground ended early under zoomed shots; "Too high!", the end-card title and the logo crossed the YouTube Shorts safe area; "Oh!" crossed the right safe edge.
- Story text (stickers, title) now sits inside the TikTok, Reels and Shorts safe areas at every sampled time.
- Characters cross the frame edge only during deliberate moves (S03 entry, S04 dive, S07 walk). The only text affected is placeholder labels, which disappear once the real art is in.
- The ANIMATIC watermark sits in the top UI zone on purpose. It is removed automatically in the final.

## 3. Phone readability (frames scaled to 360 × 640)
Every sticker (WHOOSH!, Oh no!, Oh!, Got it!, Thank you!, Look!, Too high!, Tap!, Together!) and the end-card title can be read at phone size. The smallest story text is the end-card series line at 32 px, above the 28 px floor. The yellow card and pink crayon stay large, high-contrast and easy to follow. The card stays in frame for the whole chase (corrected after the first review).

## 4. Character continuity: PENDING (cannot be signed off without the originals)
Once the approved cutouts are in, check each shot below against the approved full-colour reference. Pass each line only if silhouette, face, ears, proportions, colours, outfit, emblem and signature prop match exactly.

| Shot | Asset(s) | Watch for | Status |
|---|---|---|---|
| S01 | zam-card → zam-free | Hard cut at 0.7 s: same scale and feet position; the card leaves from the correct hand (tune `EP.zamHand`) | PENDING |
| S02, S04, S05, S07 | zam-free | Walk bob and lean ≤ 12°; dive at −16° must not read as distress; **no horizontal flip** (KZ plate) | PENDING |
| S03 | mimi-crayon → mimi-free, prop-crayon | The crayon leaves from Mimi's hand; crop colours match | PENDING |
| S06 | mimi-free → mimi-crayon | The crayon arrives in the correct hand | PENDING |
| S08 | mimi-free + raised prop-crayon | The raised crayon must look held, not floating. If it doesn't, decide whether to keep it or restage | PENDING (needs your eye) |
| S08–S10 | zam-free → zam-card | The card lands in Zam's hands at 26.05 s | PENDING |
| S10, cover | logo | Unmodified, scale only | PENDING |

**Continuity checked in the animatic ✅:** one consistent world (flower bed → Mimi's spot → tree, left to right). The card's path stays continuous: it flies off-frame right and is only revealed on the branch after the pan, never seen in two places. The crayon's ownership is correct in every shot. Zam has the card at the start and end, and Mimi has the crayon at the end.

## 5. Mute comprehension
Five 30-fps contact sheets were reviewed for the story with no captions:
1. Hook inside 2 s: the card leaves Zam's hand at 0.7 s with wind lines and leaves ✅
2. Zam's kind choice reads through the stop, look-up at the card, look-down at the rolling crayon, then a turn back ✅
3. Mimi returning the kindness reads through "!", the pointing lean, a star trail and a camera reveal ✅
4. Teamwork reads through the failed jumps, then the crayon tap, then the catch ✅
5. Ending: card in hand, the friends lean toward each other, hearts ✅

The story also works with the stickers removed. The optional SRT (`KZCC_S01E01_captions_en.srt`) adds descriptive captions for accessibility and platform upload.

## 6. Timing (against the brief)
Hook 0.7 s (target ≤ 2 s) ✅ · Total 38 s (target 35–45 s) ✅ · End card 3.5 s · Sampler end card **omitted** (link not verified) ✅

## 7. Rights
Scenery, effects and on-screen words are original. The font is OFL. No music or SFX. No third-party characters or franchise card symbols. Commercial-rights clearance for the characters is still **unverified** (carried over from Notion).
