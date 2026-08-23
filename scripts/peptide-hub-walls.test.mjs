import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { test } from "node:test";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");

function read(rel) {
  return readFileSync(join(root, rel), "utf8");
}

const SLUGS = ["bpc-157"];
const FORBIDDEN_INVENTIONS = [
  "preclinicalIndex",
  "communitySignal",
  "communityReports",
  "directional signal is real",
  "strongest",
];

test("launch peptide profile exists with zero census", () => {
  const community = read("src/data/community.ts");
  const peptides = read("src/data/peptides.ts");

  for (const slug of SLUGS) {
    assert.match(community, new RegExp(`id: "${slug}"`));
    assert.match(peptides, new RegExp(`id: "${slug}"`));
  }

  const peptideBlocks = community.split('kind: "peptide"');
  assert.equal(peptideBlocks.length - 1, 1);
  const start = community.indexOf('id: "bpc-157"');
  const block = community.slice(start, start + 500);
  assert.match(block, /members:\s*0/);
  assert.match(block, /notesLogged:\s*0/);
});

test("named papers carry DOI, title, and authors — no invented compound scores", () => {
  const peptides = read("src/data/peptides.ts");
  const dois = [...peptides.matchAll(/doi:\s*"([^"]+)"/g)].map((m) => m[1]);
  assert.ok(dois.length >= 1, `expected named DOIs, found ${dois.length}`);
  for (const doi of dois) {
    assert.match(doi, /^10\.\d{4,}\//);
  }

  const paperStarts = [...peptides.matchAll(/doi:\s*"10\./g)];
  assert.equal(paperStarts.length, dois.length);
  for (const match of paperStarts) {
    const block = peptides.slice(match.index, match.index + 1200);
    assert.match(block, /title:\s*"/);
    assert.match(block, /authors:\s*"/);
    assert.match(block, /whatWasStudied:/);
    assert.match(block, /whatPaperReported:/);
    assert.match(block, /limits:/);
  }

  for (const phrase of FORBIDDEN_INVENTIONS) {
    assert.doesNotMatch(peptides, new RegExp(phrase, "i"));
  }
  assert.doesNotMatch(peptides, /High quality/);
  assert.doesNotMatch(peptides, /tb-500/i);
  assert.doesNotMatch(peptides, /ghk-cu/i);
});

test("peptide hub UI has empty reviews and no lived-use CTA", () => {
  const hub = read("src/components/peptide-hub.tsx");
  assert.match(hub, /Member reviews/);
  assert.match(hub, /No consented reviews/);
  assert.doesNotMatch(hub, /Log an observation/);
  assert.doesNotMatch(hub, /to="\/log"/);
  assert.doesNotMatch(hub, /to="\/marketplace"/);
  assert.doesNotMatch(hub, /to="\/points"/);
  assert.doesNotMatch(hub, /Traceabl/);
  assert.doesNotMatch(hub, /Grael/);
  assert.doesNotMatch(hub, /HPLC/);
});

test("palette drops cream backgrounds", () => {
  const css = read("src/styles.css");
  assert.doesNotMatch(css, /#fbf8f1/i);
  assert.doesNotMatch(css, /#f6f1e4/i);
  assert.match(css, /--color-bg:\s*#f4f5f7/);
});
