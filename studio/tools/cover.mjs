#!/usr/bin/env node
// Renders a static cover composition to PNG at exactly 1080 x 1920.
// Usage: node tools/cover.mjs s01e01-cover.html ../renders/s01e01/cover.png
import { createRequire } from "node:module";
import { resolve } from "node:path";
import { pathToFileURL } from "node:url";
// Uses the project's playwright if installed, else the globally installed one.
const require = createRequire(import.meta.url);
let pw;
try { pw = require("playwright"); } catch { pw = require(require("node:child_process").execSync("npm root -g").toString().trim() + "/playwright"); }
const { chromium } = pw;
const [src, out] = process.argv.slice(2);
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1080, height: 1920 }, deviceScaleFactor: 1 });
await page.goto(pathToFileURL(resolve(src)).href);
await page.evaluate(() => document.fonts.ready);
await page.waitForTimeout(300);
await page.screenshot({ path: out, clip: { x: 0, y: 0, width: 1080, height: 1920 } });
await browser.close();
console.log("Wrote " + out);
