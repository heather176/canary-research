import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { test } from "node:test";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");

function read(rel) {
  return readFileSync(join(root, rel), "utf8");
}

const SLUGS = ["bpc-157", "tb-500", "ghk-cu"];
const FORBIDDEN_INVENTIONS = [
  "preclinicalIndex",
  "communitySignal",
  "communityReports",
  "directional signal is real",
  "strongest",
];

test("Phase 1 peptide hubs exist in seed order with zero census", () => {
  const community = read("src/data/community.ts");
  const peptides = read("src/data/peptides.ts");

  for (const slug of SLUGS) {
    assert.match(community, new RegExp(`id: "${slug}"`));
    assert.match(peptides, new RegExp(`id: "${slug}"`));
  }

  const bpcAt = community.indexOf('id: "bpc-157"');
  const tbAt = community.indexOf('id: "tb-500"');
  const ghkAt = community.indexOf('id: "ghk-cu"');
  assert.ok(bpcAt > 0 && bpcAt < tbAt && tbAt < ghkAt, "seed order is BPC-157, TB-500, GHK-Cu");

  const peptideBlocks = community.split('kind: "peptide"');
  assert.equal(peptideBlocks.length - 1, 3);
  for (const slug of SLUGS) {
    const start = community.indexOf(`id: "${slug}"`);
    const block = community.slice(start, start + 500);
    assert.match(block, /members:\s*0/);
    assert.match(block, /notesLogged:\s*0/);
  }
});

test("named papers carry DOI, title, and authors — no invented compound scores", () => {
  const peptides = read("src/data/peptides.ts");
  const dois = [...peptides.matchAll(/doi:\s*"([^"]+)"/g)].map((m) => m[1]);
  assert.ok(dois.length >= 6, `expected several named DOIs, found ${dois.length}`);
  for (const doi of dois) {
    assert.match(doi, /^10\.\d{4,}\//);
  }

  const paperStarts = [...peptides.matchAll(/doi:\s*"10\./g)];
  assert.equal(paperStarts.length, dois.length);
  for (const match of paperStarts) {
    const block = peptides.slice(match.index, match.index + 1800);
    assert.match(block, /title:\s*"/);
    assert.match(block, /authors:\s*"/);
    assert.match(block, /whatWasStudied:/);
    assert.match(block, /whatPaperReported:/);
    assert.match(block, /whatItDidNotStudy:/);
    assert.match(block, /limits:/);
  }

  for (const phrase of FORBIDDEN_INVENTIONS) {
    assert.doesNotMatch(peptides, new RegExp(phrase, "i"));
  }
  assert.doesNotMatch(peptides, /High quality/);
});

test("peptide hub UI has empty accounts and no lived-use CTA", () => {
  const hub = read("src/components/peptide-hub.tsx");
  assert.match(hub, /What this page is/);
  assert.match(hub, /What this page is not/);
  assert.match(hub, /Grey-market prevalence/);
  assert.match(hub, /No consented accounts/);
  assert.doesNotMatch(hub, /Log an observation/);
  assert.doesNotMatch(hub, /to="\/log"/);
  assert.doesNotMatch(hub, /to="\/marketplace"/);
  assert.doesNotMatch(hub, /to="\/points"/);
  assert.doesNotMatch(hub, /Traceabl/);
  assert.doesNotMatch(hub, /Grael/);
  assert.doesNotMatch(hub, /HPLC/);
});
