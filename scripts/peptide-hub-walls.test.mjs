import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { test } from "node:test";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");

function read(rel) {
  return readFileSync(join(root, rel), "utf8");
}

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

  assert.match(community, /id: "bpc-157"/);
  assert.match(peptides, /id: "bpc-157"/);

  const peptideBlocks = community.split('kind: "peptide"');
  assert.equal(peptideBlocks.length - 1, 1);
  const start = community.indexOf('id: "bpc-157"');
  const block = community.slice(start, start + 500);
  assert.match(block, /members:\s*0/);
  assert.match(block, /notesLogged:\s*0/);
});

test("ten decade studies with DOI and discovery timeline", () => {
  const peptides = read("src/data/peptides.ts");
  const dois = [...peptides.matchAll(/doi:\s*"([^"]+)"/g)].map((m) => m[1]);
  assert.ok(dois.length >= 13, `expected discovery + decade DOIs, found ${dois.length}`);

  const paperStarts = [...peptides.matchAll(/topic:\s*"/g)];
  assert.equal(paperStarts.length, 10, "expected 10 categorized decade studies");

  assert.match(peptides, /discovery:/);
  assert.match(peptides, /research:/);
  assert.match(peptides, /safetyRelevant: true/);

  for (const phrase of FORBIDDEN_INVENTIONS) {
    assert.doesNotMatch(peptides, new RegExp(phrase, "i"));
  }
});

test("peptide hub UI has research sections and no lived-use CTA", () => {
  const hub = read("src/components/peptide-hub.tsx");
  assert.match(hub, /How it was found/);
  assert.match(hub, /Safety & side-effect studies/);
  assert.match(hub, /Key studies \(last 10 years\)/);
  assert.match(hub, /Where we are/);
  assert.match(hub, /Member reviews/);
  assert.doesNotMatch(hub, /Log an observation/);
  assert.doesNotMatch(hub, /to="\/log"/);
  assert.doesNotMatch(hub, /to="\/marketplace"/);
  assert.doesNotMatch(hub, /Traceabl/);
  assert.doesNotMatch(hub, /Grael/);
});

test("palette drops cream backgrounds", () => {
  const css = read("src/styles.css");
  assert.doesNotMatch(css, /#fbf8f1/i);
  assert.match(css, /--color-bg:\s*#f4f5f7/);
});
