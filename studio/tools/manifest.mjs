#!/usr/bin/env node
// Writes production/<ep>/asset-manifest.json from the asset registry plus the
// fixed list of original/third-party components used by the composition.
// Usage (from studio/): node tools/manifest.mjs s01e01
import { readFileSync, writeFileSync, existsSync, statSync } from "node:fs";
import { createHash } from "node:crypto";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const ep = process.argv[2] || "s01e01";
const reg = JSON.parse(readFileSync(join(root, "assets/asset-registry.source.json"), "utf8"));
const sha = (p) => (existsSync(p) ? createHash("sha256").update(readFileSync(p)).digest("hex") : null);

const artwork = Object.entries(reg.slots).map(([id, s]) => {
  const abs = join(root, s.file);
  const present = existsSync(abs);
  return {
    slot: id, kind: s.kind, character: s.character, file: "studio/" + s.file,
    approvedOriginal: s.approvedOriginal, extraction: s.extraction,
    approval: s.kind === "brand" ? "Approved Kollectozam logo, to be used unmodified (Notion: Kollectables storefront baseline)" : reg.approvalSource,
    present, bytes: present ? statSync(abs).size : null, sha256: sha(abs),
    status: present ? (s.needsDecision ? "PRESENT — awaiting user sign-off of the crop" : "PRESENT — check against approved reference") : "MISSING — shot pending",
    openDecision: s.needsDecision ? s.decision : null,
  };
});

const components = [
  { item: "Kollectoland garden scenery (sky, hills, path, flowers, bushes, tree, branch)", source: "Original vector art drawn in code for this production: studio/lib/kz-stage.js", license: "Kollectozam-owned original work", approval: "Proposed. Needs user approval as the series' working setting." },
  { item: "Effects: wind lines, leaves, stars, hearts, thought bubble, glow, word stickers", source: "Original, studio/lib/kz-stage.js and styles/kz.css", license: "Kollectozam-owned original work", approval: "Proposed" },
  { item: "Typeface Baloo 2 (600, 800)", source: "studio/assets/fonts/ via @fontsource/baloo-2 (EkType)", license: "SIL Open Font License 1.1 (studio/assets/fonts/OFL-Baloo2.txt), commercial use permitted", approval: "Cleared by licence" },
  { item: "GSAP 3.15.1 animation runtime", source: "studio/lib/gsap.min.js via npm gsap", license: "GSAP standard no-charge licence (free, including commercial use)", approval: "Cleared by licence. Not embedded in the video output." },
  { item: "HyperFrames 0.10.40 renderer", source: "npm hyperframes (HeyGen)", license: "Apache-2.0", approval: "Tool only, not in the output" },
  { item: "Audio", source: "None (silent master)", license: "n/a", approval: "Silent master accepted per brief" },
];

const out = {
  episode: ep, title: "The Card That Flew Away", generated: "by studio/tools/manifest.mjs",
  spec: { width: 1080, height: 1920, fps: 30, durationSeconds: 38, frames: 1140, audio: "none" },
  renderState: artwork.every((a) => a.present) ? "FINAL-READY" : "ANIMATIC (approved originals missing)",
  artwork, components,
  notUsedInThisEpisode: reg.notInPilot,
};
const dest = join(root, "..", "production", ep, "asset-manifest.json");
writeFileSync(dest, JSON.stringify(out, null, 2) + "\n");
console.log("Wrote " + dest + " — " + out.renderState);
