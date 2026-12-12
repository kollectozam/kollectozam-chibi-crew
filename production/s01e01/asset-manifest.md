# S01E01 · Asset manifest, sources and approvals

Machine-readable version: `asset-manifest.json` (regenerate with `cd studio && npm run assets`).
**Approval authority:** Notion, *Kollectozam Chibi Crew — Colouring Book Vol. 1*. Five character artworks were approved on 5 Dec 2026. The rule recorded on 6 Dec 2026 is mandatory: "approved artwork is locked; use actual approved source files through direct compositing … no character regeneration or redraw. If source inaccessible, do not invent replacement."

## 1. Approved originals: MISSING in this session

No artwork binaries, logo or HyperFrames Content Studio ZIP were available. Notion holds filenames only ("image binaries not attached"), and the session's upload and attachment folders were empty. Each slot below therefore renders as a labelled placeholder, and the video is watermarked **ANIMATIC**.

| Slot (drop-in path under `studio/`) | Needed from approved original (exact filename) | Used in shots | Status | Decision needed from you |
|---|---|---|---|---|
| `assets/characters/zam_card.png` | **zam_s_colorful_ninja_character_sheet.png**: full-body pose holding the yellow treasure card | S01, S08–S10 | MISSING | — |
| `assets/characters/zam_free.png` | **zam_s_colorful_ninja_character_sheet.png**: full-body pose *without* the card | S01–S08 | MISSING | If the sheet has no card-free pose, approve either a clean-plate removal of the card from one pose, or a cover-the-hand workaround |
| `assets/characters/mimi_crayon.png` | **mimi_the_magical_bunny_artist.png**: full-body pose with the giant crayon | S03, S06–S10 | MISSING | — |
| `assets/characters/mimi_free.png` | **mimi_the_magical_bunny_artist.png**: pose *without* the crayon | S03–S06, S08 | MISSING | Same as zam_free |
| `assets/props/treasure_card.png` | **zam_s_colorful_ninja_character_sheet.png**: crop of the card only | S01–S08 | MISSING | Approve the stand-alone crop (a hand may cover part of it) |
| `assets/props/giant_crayon.png` | **mimi_the_magical_bunny_artist.png**: crop of the crayon only | S03–S08 | MISSING | Approve the stand-alone crop |
| `assets/brand/kollectozam_logo.png` | **Approved Kollectozam logo as supplied** (filename not recorded in Notion) | S10, cover | MISSING | Supply the file |
| *ZIP* | **Existing HyperFrames Content Studio project** (Screen-Free Weekend Challenge, 11 Dec 2026) | — | MISSING | Supply the ZIP so `studio/` can be merged into it (see `studio/README.md`) |

Not needed for the pilot, but needed for Episodes 2–6: **momo_nature_guardian_character_sheet.png**, **piko_s_kawaii_star_character_sheet.png** and **a_clean_bold_cartoon_chibi_mascot_illustration_on.png** (Bubu).

### Rules for preparing the drop-in files
- Transparent PNG, cut straight from the approved file. No repainting, regeneration, recolouring or re-proportioning. Feet at the bottom edge; at least 1,000 px tall for characters.
- **Never mirror** Zam (KZ plate), Mimi (heart emblem) or any prop. The composition only moves, rotates and scales them and never flips them horizontally.
- After dropping in files: run `npm run assets`, then tune the hand offsets `EP.zamHand` and `EP.mimiHand` at the top of the composition, then compare snapshots against the approved reference (QA §4).

## 2. Original and third-party components in this episode

| Item | Source | Licence / clearance | Approval |
|---|---|---|---|
| Kollectoland garden scenery: sky, hills, path, flowers, bushes, tree with separate branch | Original vector art in code (`studio/lib/kz-stage.js`) | Kollectozam-owned original | **Proposed.** Please approve it as the working setting. |
| Effects: wind, leaves, stars, hearts, glow, thought bubble, word stickers | Original (`kz-stage.js`, `styles/kz.css`) | Kollectozam-owned original | Proposed |
| Baloo 2 typeface (600, 800) | `studio/assets/fonts/` from @fontsource/baloo-2 | SIL OFL 1.1, commercial use OK | Cleared |
| GSAP 3.15.1 | `studio/lib/gsap.min.js` | GSAP no-charge licence (commercial OK) | Cleared (runtime only) |
| HyperFrames 0.10.40 | npm | Apache-2.0 | Tool only |
| Music / SFX | none | — | Silent master |

**No third-party characters, logos or franchise card symbols appear.** The placeholder card is a plain yellow rectangle labelled "CARD".

## 3. Outstanding clearances (carried from Notion)
- Commercial-rights and trademark clearance for the characters: **unverified**.
- Free sampler link: **unpublished/unverified**, so the sampler end card is disabled.
