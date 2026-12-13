# Prompts for ChatGPT: extracting the missing approved originals for S01E01

**Where to paste:** in the ChatGPT **Kollectozam Products** conversation, where the approved artworks were made and approved on 5 Dec 2026 (or anywhere you can re-attach those exact files).
**Why it's done this way:** the approved artwork is locked. These prompts ask ChatGPT to **cut out and crop the approved files with Python only**. They forbid image generation, redrawing and "AI cleanup", so the results stay direct composites of the originals.
**Run them in order.** Prompt 1 only looks and reports. Prompts 2–4 produce the files. Prompt 5 is only for a decision you might need to make.

---

## Prompt 1: Inventory (no files changed)

```text
Task: inventory only. Do NOT generate, redraw, edit or "improve" any image. Use Python (code execution) only.

Locate the exact approved files from this conversation:
1. zam_s_colorful_ninja_character_sheet.png
2. mimi_the_magical_bunny_artist.png
3. The approved Kollectozam logo (the purple-and-white logo used unmodified on the storefront). Tell me its exact filename.
4. The HyperFrames Content Studio ZIP from 11 December 2026 (Screen-Free Weekend Challenge project source).

For each image: report the pixel size, the background (transparent, white or coloured), and its SHA-256.
For the two character files, number every full-body pose or figure on the sheet and give each one's bounding box (x, y, w, h) in source pixels. Say whether each pose is:
- Zam: holding the yellow treasure card, or hands free (no card)
- Mimi: holding the giant crayon, or hands free (no crayon)
Note any figure that is cropped, overlapped by text or labels, or touching another figure.

Show me one contact-sheet PNG per file with the numbered boxes drawn on top. If any file can't be found, say so plainly and don't substitute anything.
```

---

## Prompt 2: Zam (3 files)

```text
Using ONLY the approved file zam_s_colorful_ninja_character_sheet.png, produce these with Python (Pillow/NumPy). No image generation, no inpainting, no redrawing, no recolouring, no reshaping, no AI upscaling, and never mirror anything (the KZ plate must stay readable).

A) zam_card.png: the full-body pose where Zam HOLDS the yellow treasure card (use pose #__ from the inventory).
B) zam_free.png: the full-body pose where Zam's hands are FREE, with no card (pose #__). If no such pose exists on the sheet, STOP and tell me. Do not create one.
C) treasure_card.png: the yellow treasure card on its own, cropped from the pose where it is most visible. If a hand covers any part of it, do NOT paint over or complete it. Tell me what percentage is covered and show it to me.

Rules for every output:
- Transparent background: remove ONLY the flat background (flood-fill from the image border with a small tolerance) and keep every outline and interior pixel exactly as in the source. Remove any labels or text that are not part of the character art.
- Tight crop with 8 px transparent padding. For characters, the feet must touch the bottom padding line.
- Keep the source resolution. If a character is under 1,000 px tall, scale up with Lanczos only, at most 2×, and tell me the factor.
- RGBA PNG, sRGB, exact filenames as above.

Then show each result on a checkerboard and on a dark background, list each output's crop box in source pixels, its final size and SHA-256, and confirm in one line that no pixel inside the character was altered.
```

---

## Prompt 3: Mimi (3 files)

```text
Using ONLY the approved file mimi_the_magical_bunny_artist.png, produce these with Python (Pillow/NumPy). Same rules as for Zam: no image generation, no inpainting, no redrawing, no recolouring, no reshaping, no AI upscaling, never mirror (the heart emblem must stay as drawn).

A) mimi_crayon.png: the full-body pose where Mimi HOLDS her giant crayon (pose #__).
B) mimi_free.png: a full-body pose with no crayon in hand (pose #__). If none exists, STOP and tell me. Do not create one.
C) giant_crayon.png: the giant crayon on its own, cropped from the pose where it is most visible. Rotate it to lie horizontally, rotation only. If a hand covers part of it, do NOT complete it. Report the covered percentage and show it.

Same output rules: flat background removed by border flood-fill only, labels removed, 8 px padding, feet on the bottom line, Lanczos ≤2× only if under 1,000 px tall, RGBA sRGB PNG, exact filenames.
Show checkerboard and dark-background previews, crop boxes, final sizes and SHA-256s, and a one-line confirmation that no character pixel was altered.
```

---

## Prompt 4: Logo and handover package

```text
1. Provide the approved Kollectozam logo exactly as supplied, with no changes. If it isn't already a transparent PNG, give me the original file as-is AND, separately, a copy with only the flat background removed by border flood-fill (no other changes). Name the copy kollectozam_logo.png.
2. Package everything into Kollectozam_Chibi_Crew_S01E01_originals.zip with this layout:
   characters/zam_card.png
   characters/zam_free.png
   characters/mimi_crayon.png
   characters/mimi_free.png
   props/treasure_card.png
   props/giant_crayon.png
   brand/kollectozam_logo.png
   brand/<original logo file as supplied>
   provenance.csv   (columns: output_file, source_file, source_sha256, crop_x, crop_y, crop_w, crop_h, rotation_deg, scale_factor, background_removed, output_sha256)
3. Also give me the HyperFrames Content Studio ZIP from 11 December 2026 as a separate download, unchanged.
Leave out any file that couldn't be produced under the rules, and list it with the reason.
```

When you have the ZIPs, upload both to Claude. I'll drop the files into `studio/assets/`, tune the hand offsets, check each shot against the approved references and render the final master.

---

## Prompt 5 (CONDITIONAL; only after you decide): pose without the prop

Use this **only** if Prompt 1 shows there is no approved hands-free pose, **and** you decide to allow a minimal edit instead of the workaround. The workaround needs no edit: Zam keeps the card-holding pose, and the flying card covers the hand at the moment of the gust. A minimal edit is a change to approved artwork, so record your approval in Notion first.

```text
I approve ONE minimal edit for animation use only: remove the [yellow treasure card / giant crayon] from pose #__ of [file]. Use Python only:
- Delete only the prop's pixels.
- Close the hand and paw outline by continuing the EXISTING outline with the same line colour and thickness.
- Fill the newly exposed area with the adjacent flat colour sampled from the same character.
Do not generate, repaint, restyle or touch any other pixel. Show a before/after and a difference mask, and report how many pixels changed. Save as [zam_free.png / mimi_free.png].
```
