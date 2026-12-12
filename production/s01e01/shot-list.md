# S01E01 · The Card That Flew Away · Timed shot list

**Format:** 1080 × 1920 vertical · 30 fps · 38.0 s (1,140 frames) · silent master
**Source:** `studio/compositions/s01e01-the-card-that-flew-away.html`. Shot IDs S01–S10 are marked as comments in the timeline.
**Setting:** Kollectoland garden path. One continuous 3,240 px world: Zam's flower bed (x≈540), Mimi's spot (x≈1,820) and the big tree with a low branch (x≈2,830). The camera travels left to right, so geography and continuity stay consistent.
**Status:** Animatic. Every character, prop and logo shot is **PENDING** until the approved originals are dropped into their slots (see `asset-manifest.md`).

| Shot | In → Out (s) | Frames | Camera | Action (what a muted viewer sees) | On-screen words | Slots used | Final-export status |
|---|---|---|---|---|---|---|---|
| **S01 Hook: The gust** | 0.0 → 3.2 | 0–95 | Close on Zam (zoom 1.25), eases out to 1.05 | Zam holds his yellow treasure card. At **0.3 s** white wind lines and leaves sweep in. At **0.7 s** the card pops out of his hand and spins up and away (the hook lands inside 2 s). Zam jolts, then hops in alarm. | WHOOSH! · Oh no! | zam-card → zam-free, prop-card | PENDING (Zam, card) |
| **S02 The chase** | 3.2 → 5.8 | 96–173 | Pans right with Zam (zoom 1.0) | Zam runs after the card, leaning forward. The card flutters ahead, always in frame. | — | zam-free, prop-card | PENDING |
| **S03 Mimi's crayon** | 5.2 → 6.8 | 156–203 | Continues the pan; Mimi in frame | The same gust swirls past Mimi just as the card flies over her. Her giant crayon is knocked from her hand, drops to the path and starts rolling. Mimi jolts. | Oh! | mimi-crayon → mimi-free, prop-crayon | PENDING (Mimi, crayon) |
| **S04 The choice** | 6.8 → 9.5 | 204–284 | Slow push-in toward Zam (zoom 1.12) | Zam skids to a stop and looks up at the card disappearing top right. The crayon rolls past his feet toward a big bush. He looks down, turns back and dashes for it. Off-shot, the card lodges on the low branch (9.2 s). | — | zam-free, prop-card, prop-crayon | PENDING |
| **S05 The catch** | 9.5 → 12.0 | 285–359 | Settles to a two-shot (zoom 1.0) | Zam dives and stops the crayon just before the bush. Stars burst, he stands up holding it, and Mimi hops over. | Got it! | zam-free, prop-crayon, mimi-free | PENDING |
| **S06 Thank you** | 12.0 → 16.0 | 360–479 | Two-shot hold | Zam hands the crayon back (it arcs into Mimi's hand), hearts pop and Mimi bounces. Then Zam droops: a thought bubble shows his card and a "?". | Thank you! · (bubble: card + ?) | mimi-crayon, zam-free, prop-card (mini) | PENDING |
| **S07 Mimi spots it** | 16.0 → 20.8 | 480–623 | Whip-pan right along a trail of stars to the tree (zoom 1.15) | A yellow "!" over Mimi. She leans and points, stars trace a path to the tree, and the camera follows to reveal the card caught on a low branch, wiggling and glowing. Both friends walk over. | ! · Look! | mimi-crayon, zam-free, prop-card | PENDING |
| **S08 Together** | 20.8 → 27.8 | 624–833 | Wide under the tree (zoom 1.0) | Zam jumps twice and can't reach. Mimi has an idea (stars) and lifts her crayon to tap the branch. The branch shakes, the card tumbles down and Zam catches it, now back in his hands. Hearts and stars. | Too high! · Tap! · Together! | zam-free → zam-card, mimi-crayon ↔ mimi-free, prop-crayon, prop-card | PENDING |
| **S09 Sharing a smile** | 27.8 → 34.5 | 834–1034 | Gentle push-in two-shot (zoom 1.15 → 1.22) | The friends lean toward each other, smiling, with the card safe in Zam's hands. Hearts and stars float up. | — | zam-card, mimi-crayon | PENDING |
| **S10 End card** | 34.5 → 38.0 | 1035–1139 | Eases out to show title and friends | Title card drops in; the friends hop and sway below it. | KOLLECTOZAM CHIBI CREW · EPISODE 1 · The Card That Flew Away · Little Friends. Big Adventures. | logo, zam-card, mimi-crayon | PENDING (logo) |

**Optional sampler end card: omitted.** The free sampler link is not verified (Notion, 6 Dec 2026: "Sampler link omitted until published"). The switch is `EP.samplerEndCard` in the composition; add a 2 s card only once the link is live and verified.

## Story beats for mute comprehension

1. **Want:** Zam loves his card (S01, 0–0.7 s).
2. **Problem:** The wind takes it (S01). Shown with picture, motion and a WHOOSH! sticker.
3. **Kind choice:** The same gust takes Mimi's crayon, and Zam stops chasing his card to save it (S03–S05). The choice reads through his look-up, look-down, turn-back pause.
4. **Kindness returned:** Mimi spots the card for him (S07). Shown with "!", her pointing lean, a star trail and a camera reveal.
5. **Teamwork:** Zam can't reach, so Mimi's crayon taps the branch and they win it back together (S08).
6. **Warm resolution:** The card is safe in Zam's hands and the friends share a smile (S09).

On-screen words are short exclamations a parent can read aloud. The story still reads without them.

## Reusable layers (for Episodes 2–6)

| Layer | Where | Reuse |
|---|---|---|
| Sky, sun, parallax clouds and hills | `studio/lib/kz-stage.js` → `KZ.garden`, `KZ.clouds`; `styles/kz.css` | Any Kollectoland exterior |
| Garden path ground, stepping stones, grass, flowers, bushes | `KZ.garden({ flowers, bushes, seed })` | Ep 2 (Momo's garden), Ep 3 (path), Ep 6 (picnic) |
| Tree with separately animated low branch | `KZ.garden({ tree })` → `scene.branch` | Ep 3, Ep 4, Ep 6 |
| Camera with parallax | `KZ.camera(world, layers)` | All |
| Actors with pose variants, walk bob, pose cuts | `KZ.actor`, `KZ.bob`, `KZ.pose` | All five characters |
| Props (direct crops of approved art) | `KZ.prop` | Watering can, map, storybook |
| Wind gust, stars, hearts, bursts, word stickers, thought bubble | `KZ.wind/gust/star/heart/burst/sticker`, `.kz-bubble` | All |
| Animatic watermark (automatic while any slot is missing) | `KZ.watermark` | All |
