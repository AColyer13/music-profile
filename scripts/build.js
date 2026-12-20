#!/usr/bin/env node
"use strict";

const fs = require("fs");
const path = require("path");

const ROOT = path.resolve(__dirname, "..");
const SITE_SRC = path.join(ROOT, "site");
const OUT = path.join(ROOT, "_site");

const META = {
  "title": "Music Profile",
  "kicker": "What your music says about you",
  "subtitle": "What peer-reviewed research shows can—and cannot—be inferred from music preferences, listening histories, and audio features.",
  "description": "A primary-source research reading on music preferences and personality: STOMP, the MUSIC model, Big Five correlations, large-sample Spotify analyses, mood regulation, acoustic frequency claims, and the limits of individual inference.",
  "entitiesLabel": "Instruments & Platforms"
};

const ALLOWLIST = [
  "research/wiki/concepts/audio-features.md",
  "research/wiki/concepts/empathizing-systemizing.md",
  "research/wiki/concepts/music-model.md",
  "research/wiki/concepts/stomp.md",
  "research/wiki/entities/big-five-inventory.md",
  "research/wiki/entities/spotify.md",
  "research/wiki/sources/akimoto-2018-528hz.md",
  "research/wiki/sources/anderson-2021-spotify.md",
  "research/wiki/sources/aravena-2020-dental-anxiety.md",
  "research/wiki/sources/flannery-woolhouse-2021.md",
  "research/wiki/sources/garcia-argibay-2019-binaural.md",
  "research/wiki/sources/greenberg-2015-cognitive-styles.md",
  "research/wiki/sources/greenberg-2016-song-is-you.md",
  "research/wiki/sources/marmolaro-2023-432hz-thesis.md",
  "research/wiki/sources/melchiorre-schedl-2020.md",
  "research/wiki/sources/nave-2018-preferences.md",
  "research/wiki/sources/rentfrow-goldberg-levitin-2011-manuscript.md",
  "research/wiki/sources/rentfrow-goldberg-levitin-2011.md",
  "research/wiki/sources/rentfrow-gosling-2003.md",
  "research/wiki/sources/saarikallio-2007-dissertation.md",
  "research/wiki/sources/sachs-2015-sad-music.md",
  "research/wiki/sources/schafer-mehlhorn-2017.md",
  "research/wiki/sources/schellenberg-peretz-vieillard-2008.md",
  "research/wiki/sources/taruffi-koelsch-2014.md",
  "research/wiki/syntheses/frequency-content-and-the-listener.md",
  "research/wiki/syntheses/large-sample-listening-and-personality.md",
  "research/wiki/syntheses/limits-of-individual-inference.md",
  "research/wiki/syntheses/mood-regulation-and-listening-patterns.md",
  "research/wiki/syntheses/preference-dimensions-and-personality.md"
];

function rmrf(dir) { fs.rmSync(dir, { recursive: true, force: true }); }
function mkdirp(dir) { fs.mkdirSync(dir, { recursive: true }); }

function extractTitle(md, slug) {
  const m = md.match(/^#\s+(.+)$/m);
  if (m) return m[1].trim();
  return slug.replace(/-/g, " ").replace(/\b\w/g, c => c.toUpperCase());
}

function extractExcerpt(md) {
  const lines = md.replace(/\r\n/g, "\n").split("\n");
  for (const line of lines) {
    const t = line.trim();
    if (!t || t.startsWith("#") || t.startsWith("|") || t.startsWith("- **") || t.startsWith(">")) continue;
    const cleaned = t
      .replace(/\[\[([^\]|]+)(?:\|([^\]]+))?\]\]/g, (_, s, l) => l || s.replace(/-/g, " "))
      .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
      .replace(/[*_`]/g, "");
    if (cleaned.length > 25) {
      return cleaned.length > 180 ? cleaned.slice(0, 177).trimEnd() + "..." : cleaned;
    }
  }
  return "";
}

function extractLinks(md) {
  const links = new Set();
  const re = /\[\[([^\]|]+)(?:\|[^\]]+)?\]\]/g;
  let m;
  while ((m = re.exec(md)) !== null) links.add(m[1].trim());
  return Array.from(links);
}

const entries = [];
for (const rel of ALLOWLIST) {
  const abs = path.join(ROOT, rel);
  const body = fs.readFileSync(abs, "utf8");
  const parts = rel.split("/");
  const category = parts[2]; // syntheses, concepts, sources, entities
  const slug = path.basename(rel, ".md");
  entries.push({
    slug,
    category,
    title: extractTitle(body, slug),
    excerpt: extractExcerpt(body),
    links: extractLinks(body),
    body,
  });
}

entries.sort((a, b) => a.title.localeCompare(b.title));

rmrf(OUT);
mkdirp(path.join(OUT, "css"));
mkdirp(path.join(OUT, "js"));

fs.copyFileSync(path.join(SITE_SRC, "index.html"), path.join(OUT, "index.html"));
fs.copyFileSync(path.join(SITE_SRC, "favicon.svg"), path.join(OUT, "favicon.svg"));
fs.copyFileSync(path.join(SITE_SRC, "css", "site.css"), path.join(OUT, "css", "site.css"));
fs.copyFileSync(path.join(SITE_SRC, "js", "app.js"), path.join(OUT, "js", "app.js"));
fs.writeFileSync(path.join(OUT, ".nojekyll"), "");
fs.writeFileSync(
  path.join(OUT, "data.js"),
  "window.SITE_DATA = " + JSON.stringify({ meta: META, entries }) + ";\n"
);

console.log("Built " + META.title + " (" + entries.length + " entries) into _site/");
