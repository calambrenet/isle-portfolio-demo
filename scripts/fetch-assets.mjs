#!/usr/bin/env node
// Downloads the models declared in assets.manifest.json into public/assets/ and
// regenerates public/assets/CREDITS.md.
//
// Each asset resolves in one of two ways:
//   1. Direct URL     — set "url" to the direct .glb link (right-click the Download
//                       button on the model's Poly Pizza page and copy the address).
//   2. Poly Pizza API — leave "url" empty, keep "polyPizzaId", and export a key:
//                       POLY_PIZZA_KEY=xxxx npm run fetch-assets
//                       (free key from https://poly.pizza/docs/api/v1.1)
//
// Node 22+ (uses global fetch). No dependencies.

import { mkdir, writeFile } from 'node:fs/promises';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const outDir = join(root, 'public', 'assets');
const manifest = JSON.parse(readFileSync(join(root, 'assets.manifest.json'), 'utf8'));
const KEY = process.env.POLY_PIZZA_KEY;
const API = 'https://api.poly.pizza/v1.1';

function findGlbUrl(obj) {
  // Deep-scan an arbitrary JSON object for a string that looks like a .glb URL.
  const seen = new Set();
  const stack = [obj];
  while (stack.length) {
    const cur = stack.pop();
    if (!cur || typeof cur !== 'object' || seen.has(cur)) continue;
    seen.add(cur);
    for (const v of Object.values(cur)) {
      if (typeof v === 'string' && /^https?:\/\/\S+\.glb(\?\S*)?$/i.test(v)) return v;
      if (v && typeof v === 'object') stack.push(v);
    }
  }
  return null;
}

async function resolveUrl(asset) {
  if (asset.url) return asset.url;
  if (asset.polyPizzaId && KEY) {
    const res = await fetch(`${API}/model/${asset.polyPizzaId}`, {
      headers: { 'x-auth-token': KEY },
    });
    if (!res.ok) throw new Error(`API ${res.status} for ${asset.polyPizzaId}`);
    const url = findGlbUrl(await res.json());
    if (!url) throw new Error(`no .glb URL in API response for ${asset.polyPizzaId}`);
    return url;
  }
  throw new Error('no "url" set and POLY_PIZZA_KEY missing (needed for polyPizzaId)');
}

async function download(url, dest) {
  const res = await fetch(url);
  if (!res.ok) throw new Error(`download ${res.status} ${url}`);
  const buf = Buffer.from(await res.arrayBuffer());
  await writeFile(dest, buf);
  return buf.length;
}

async function writeCredits(results) {
  const lines = [
    '# Asset Credits',
    '',
    'Models used in this project. All CC0 unless noted.',
    '',
    '| Model | Author | License | Source |',
    '| ----- | ------ | ------- | ------ |',
    ...manifest.assets.map(
      (a) => `| ${a.name} | ${a.author} | ${a.license} | ${a.page || a.url} |`
    ),
    '',
  ];
  await writeFile(join(outDir, 'CREDITS.md'), lines.join('\n'));
}

async function main() {
  await mkdir(outDir, { recursive: true });
  let failures = 0;
  const results = [];

  for (const asset of manifest.assets) {
    try {
      const url = await resolveUrl(asset);
      const bytes = await download(url, join(outDir, asset.file));
      console.log(`✓ ${asset.file}  (${(bytes / 1024).toFixed(0)} KB)`);
      results.push({ asset, ok: true });
    } catch (err) {
      failures++;
      console.error(`✗ ${asset.file}: ${err.message}`);
      results.push({ asset, ok: false });
    }
  }

  await writeCredits(results);
  console.log(`\nCredits written to public/assets/CREDITS.md`);

  if (failures > 0) {
    console.error(
      `\n${failures} asset(s) could not be downloaded. Fill "url" in assets.manifest.json ` +
        `or set POLY_PIZZA_KEY, then re-run. The app still works with placeholders.`
    );
    process.exit(1);
  }
  console.log('\nAll assets downloaded.');
}

main();
