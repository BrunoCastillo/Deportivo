// Uso: node render.mjs [id-del-episodio]  (sin argumento renderiza todos)
import { bundle } from '@remotion/bundler';
import { renderMedia, selectComposition, getCompositions } from '@remotion/renderer';
import path from 'node:path';
import fs from 'node:fs';

const chromium = '/opt/pw-browsers/chromium_headless_shell';
const serveUrl = await bundle({ entryPoint: path.resolve('src/index.ts') });
const only = process.argv[2];
const comps = (await getCompositions(serveUrl, { browserExecutable: chromium })).filter(c => !only || c.id === only);
fs.mkdirSync('out', { recursive: true });
for (const c of comps) {
  const composition = await selectComposition({ serveUrl, id: c.id, browserExecutable: chromium });
  await renderMedia({ composition, serveUrl, codec: 'h264', crf: 18, outputLocation: `out/${c.id}.mp4`, browserExecutable: chromium, chromiumOptions: { gl: 'swangle' } });
  console.log('✔', `out/${c.id}.mp4`);
}
